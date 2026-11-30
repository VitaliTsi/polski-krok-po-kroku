const fs = require('fs');
const vm = require('vm');
const path = require('path');
// Проверка данных уроков всех курсов (B1, A2, A1): индексы ответов, пропуски, объяснения, ссылки на правила и учебник.
const root = path.resolve(__dirname, '..');
const ctx = { window: {}, encodeURIComponent };
vm.createContext(ctx);
for (const f of ['js/data/resources.js', 'js/data/rules.js', 'js/data/lessons.js', 'js/data/a1.js', 'js/data/a2.js', 'js/data/wordlists.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}
const B1 = ctx.window.PL_LESSONS;
const A1 = ctx.window.PL_A1;
const A2 = ctx.window.PL_A2 || { lessons: [] };
const RULES = ctx.window.PL_RULES;
const ALL = B1.concat(A1.lessons, A2.lessons);
const allIds = new Set(ALL.map((l) => l.id));
const errs = [];
const parts = new Set(['S', 'C', 'G', 'P', 'M']);
const localPdf = /^materials_a1\/[^#]+\.pdf#page=\d+$/;

function checkLessons(L, label) {
  const ids = new Set();
  let exCount = 0, vocabCount = 0;
  for (const l of L) {
    if (ids.has(l.id)) errs.push('dup id ' + l.id);
    ids.add(l.id);
    for (const k of ['title', 'ru', 'theme', 'theory']) if (!l[k]) errs.push(l.id + ' missing ' + k);
    (l.parts || []).forEach((p) => parts.has(p) || errs.push(l.id + ' bad part ' + p));
    (l.vocab || []).forEach((v) => { vocabCount++; if (v.length !== 2 || !v[0] || !v[1]) errs.push(l.id + ' bad vocab ' + v); });
    (l.exercises || []).forEach((e, i) => {
      exCount++;
      const at = l.id + ':' + i;
      if (!parts.has(e.part)) errs.push(at + ' bad part');
      if (!e.ex) errs.push(at + ' missing explanation');
      if (!e.r) errs.push(at + ' missing rule');
      else if (!RULES[e.r]) errs.push(at + ' unknown rule ' + e.r);
      else if (RULES[e.r].lesson && !allIds.has(RULES[e.r].lesson)) errs.push(at + ' rule points to missing lesson ' + RULES[e.r].lesson);
      if (e.type === 'choice') {
        if (!(e.a >= 0 && e.a < e.o.length)) errs.push(at + ' answer index out of range');
        if (new Set(e.o).size !== e.o.length) errs.push(at + ' duplicate options');
      } else if (e.type === 'gap') {
        if (!e.q.includes('___')) errs.push(at + ' gap without ___');
        if (!e.a.length || e.a.some((x) => !x)) errs.push(at + ' empty answers');
      } else if (e.type === 'match') {
        if (e.pairs.length < 2) errs.push(at + ' few pairs');
        if (new Set(e.pairs.map((p) => p[1])).size !== e.pairs.length) errs.push(at + ' duplicate right side');
      } else errs.push(at + ' unknown type ' + e.type);
    });
    (l.homework || []).forEach((h, i) => {
      if (!parts.has(h.part)) errs.push(l.id + ' hw' + i + ' bad part');
      if (h.res && !/^https:\/\//.test(h.res.url) && !localPdf.test(h.res.url)) errs.push(l.id + ' hw bad url ' + h.res.url);
    });
    (l.resources || []).forEach((r) => { if (!r || (!/^https:\/\//.test(r.url) && !localPdf.test(r.url) && !/^materials_a1\/[^#]+\.pdf$/.test(r.url))) errs.push(l.id + ' bad resource ' + JSON.stringify(r)); });
    const hasS = (l.exercises || []).some((e) => e.part === 'S');
    if (hasS && !l.listening) errs.push(l.id + ' S exercises without listening');
    if (l.listening && !hasS) errs.push(l.id + ' listening without S exercises');
  }
  console.log(label + ': lessons ' + L.length + ', exercises ' + exCount + ', vocab ' + vocabCount);
}

checkLessons(B1, 'B1');
checkLessons(A1.lessons, 'A1');
checkLessons(A2.lessons, 'A2');
if (new Set(ALL.map((l) => l.id)).size !== ALL.length) errs.push('lesson id used in two courses');
if (A2.lessons.length && A2.lessons.length !== 20) errs.push('A2 course should have 20 lessons, got ' + A2.lessons.length);
// правила A2 ведут на уроки A2
Object.entries(RULES).filter(([k]) => /^a2-dd-/.test(k)).forEach(([k, r]) => { if (r.lesson !== 'm' + k.slice(3, 5)) errs.push('rule ' + k + ' should point to lesson m' + k.slice(3, 5)); });

// A1: страницы учебника идут подряд и не выходят за пределы PDF (172 стр.); разделы сборника существуют
let prevEnd = 0;
A1.lessons.forEach((l) => {
  const [from, to] = l.book || [];
  if (!(from >= 1 && to <= 172 && from <= to)) errs.push(l.id + ' bad book pages ' + l.book);
  if (from !== prevEnd + 1) errs.push(l.id + ' book pages not contiguous (starts at ' + from + ', previous ended at ' + prevEnd + ')');
  prevEnd = to;
  (l.wb || []).forEach((k) => { if (!A1.wbSections[k]) errs.push(l.id + ' unknown workbook section ' + k); });
});
['book', 'workbook', 'reader'].forEach((k) => {
  if (!fs.existsSync(path.join(root, A1[k]))) console.log('(info) A1 file not found: ' + A1[k]);
});

// слова для ДЗ (все курсы): есть у каждого урока, без дублей и без повтора словаря того же урока
const WL = ctx.window.PL_WORDLISTS;
let wlCount = 0;
ALL.filter((l) => !l.special).forEach((l) => {
  const list = WL[l.id];
  if (!list || list.length < 5) { errs.push(l.id + ' has no homework word list'); return; }
  const seen = new Set();
  const lessonVocab = new Set((l.vocab || []).map((v) => v[0]));
  list.forEach((w, i) => {
    wlCount++;
    if (w.length !== 3 || w.some((x) => !x)) errs.push(l.id + ' word ' + i + ' must be [pl, ru, example]');
    if (seen.has(w[0])) errs.push(l.id + ' duplicate word ' + w[0]);
    if (lessonVocab.has(w[0])) errs.push(l.id + ' homework word repeats lesson vocab: ' + w[0]);
    seen.add(w[0]);
  });
});
Object.keys(WL).forEach((id) => { if (!allIds.has(id)) errs.push('word list for unknown lesson ' + id); });
console.log('homework words: ' + wlCount);
console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'OK');
if (errs.length) process.exitCode = 1;
