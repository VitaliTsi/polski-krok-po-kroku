const fs = require('fs');
const vm = require('vm');
const path = require('path');
// Проверка статей: у каждого слова есть офлайн-перевод, вопросы корректны.
const root = path.resolve(__dirname, '..');
const ctx = { window: {}, encodeURIComponent };
vm.createContext(ctx);
for (const f of ['js/data/resources.js', 'js/data/rules.js', 'js/data/dictionary.js', 'js/data/articles.js', 'js/data/wordlists.js', 'js/data/lessons.js', 'js/data/a1.js', 'js/data/a2.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}
const { PL_ARTICLES: A, PL_DICT: D, PL_LESSONS: L, PL_RULES: RULES, PL_WORDLISTS: WL = {}, PL_A1: A1 = { lessons: [] }, PL_A2: A2 = { lessons: [] } } = ctx.window;
const errs = [];
// тот же порядок поиска, что в приложении (app.js, GLOBAL_GLOSS): глоссарии всех статей + слова уроков
const G = {};
A.forEach((a) => Object.keys(a.gloss).forEach((k) => { if (!(k in G)) G[k] = a.gloss[k]; }));
L.concat(A1.lessons, A2.lessons).forEach((l) => (l.vocab || []).concat(WL[l.id] || []).forEach(([pl, ru]) => {
  const k = pl.toLowerCase();
  if (/^\p{L}+$/u.test(k) && !(k in G)) G[k] = pl + '|' + ru;
}));
const MIN_WORDS = { A2: 150, 'A2+': 230, B1: 280, 'B1+': 310 };
// статьи привязываются к урокам B1 или A2 (ДЗ урока)
const lessonIds = new Set(L.concat(A2.lessons).map((l) => l.id));
for (const [k, v] of Object.entries(D)) {
  if (k !== k.toLowerCase() || /\s/.test(k)) errs.push('dict bad key "' + k + '"');
  if (v.split('|').length > 3) errs.push('dict bad value ' + k);
}
let total = 0;
for (const a of A) {
  if (!lessonIds.has(a.lesson)) errs.push(a.id + ' unknown lesson ' + a.lesson);
  for (const [k, v] of Object.entries(a.gloss)) {
    if (k !== k.toLowerCase()) errs.push(a.id + ' gloss key not lowercase: ' + k);
    if (v.split('|').length > 3) errs.push(a.id + ' gloss bad value ' + k);
  }
  const words = a.text.match(/\p{L}+(?:-\p{L}+)*/gu) || [];
  total += words.length;
  console.log(a.id, a.level, words.length + ' words', a.questions.length + ' questions');
  if (words.length < (MIN_WORDS[a.level] || 0)) errs.push(a.id + ' too short: ' + words.length + ' words (min ' + MIN_WORDS[a.level] + ')');
  const missing = [...new Set(words.map((w) => w.toLowerCase()).filter((w) => !(w in a.gloss) && !(w in D) && !(w in G)))];
  if (missing.length) errs.push(a.id + ' uncovered: ' + missing.join(', '));
  const unused = Object.keys(a.gloss).filter((k) => !words.some((w) => w.toLowerCase() === k) && !a.title.toLowerCase().includes(k));
  if (unused.length) console.log(a.id + ' (info) gloss not in text: ' + unused.join(', '));
  a.questions.forEach((q, i) => {
    if (!(q.a >= 0 && q.a < q.o.length)) errs.push(a.id + ':' + i + ' bad answer');
    if (!q.ex || !RULES[q.r]) errs.push(a.id + ':' + i + ' missing ex/rule');
  });
}
console.log('articles:', A.length, 'words total:', total, 'dict:', Object.keys(D).length);
console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'OK — every word in every article has an offline translation');
if (errs.length) process.exitCode = 1;
