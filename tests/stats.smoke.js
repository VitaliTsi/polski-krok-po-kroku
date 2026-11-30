const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
// Статистика: прогноз балла по частям, активность по неделям, цель недели, достижения.
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const day = (n) => { const d = new Date(); d.setDate(d.getDate() + (n || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

function boot(seed) {
  const dom = new JSDOM(html, { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window;
  w.errors = [];
  w.addEventListener('error', (e) => w.errors.push(e.message));
  w.confirm = () => true;
  w.scrollTo = () => {};
  w.Element.prototype.scrollIntoView = function () {};
  w.sessionStorage.setItem('polskiB1.files', '{}');
  ['resources', 'rules', 'dictionary', 'articles', 'wordlists', 'lessons', 'a1', 'a2', 'practice'].forEach((f) => w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8')));
  if (typeof seed === 'function') seed = seed(w);
  w.localStorage.setItem('polskiB1.v1', JSON.stringify(seed));
  w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
  const $ = (s) => w.document.querySelector(s);
  const $$ = (s) => Array.from(w.document.querySelectorAll(s));
  const click = (el) => { if (!el) throw new Error('element not found'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
  const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
  const st = () => JSON.parse(w.localStorage.getItem('polskiB1.v1'));
  return { w, $, $$, click, go, st };
}

const t = boot((w) => {
  // 10 верных ответов в грамматике и 2 из 10 в аудировании — за последние дни
  const keys = { G: [], S: [] };
  w.PL_LESSONS.forEach((l) => (l.exercises || []).forEach((e, i) => { if (keys[e.part] && keys[e.part].length < 10) keys[e.part].push(l.id + ':' + i); }));
  const answers = {};
  keys.G.forEach((k) => { answers[k] = { ok: true, at: day(-1) }; });
  keys.S.forEach((k, i) => { answers[k] = { ok: i < 2, at: day(-2) }; });
  return {
    v: 1, profile: { name: 'T', track: 'b1', days: [1, 3, 5], examDate: '', startDate: day(-30), createdAt: day(-30) },
    answers, sessions: { l01: { doneDate: day(), score: { correct: 5, total: 9 } } },
    notebook: { log: Array.from({ length: 10 }, () => ({ date: day(), type: 'copy', mistakes: 1 })) },
    mistakes: { [keys.G[0]]: { box: 2, due: day() } },
  };
});
const { w, $, $$, click, go, st } = t;
go('#/');
check(!!$('a[href="#/stats"]'), 'home links to statistics');
go('#/stats');
const rows = $$('.fc-row');
check(rows.length === 5, 'forecast has the 5 B1 exam parts');
const rowOf = (name) => rows.find((r) => r.textContent.includes(name));
check(/✓ 30 \/ 30 — выше порога/.test(rowOf('Грамматика').textContent), 'grammar: 10/10 correct → 30/30, above threshold');
check(/✗ 6 \/ 30 — ниже порога 15/.test(rowOf('Аудирование').textContent), 'listening: 2/10 → 6/30, below threshold 15 (label, not only color)');
check(/нет данных/.test(rowOf('Чтение').textContent), 'reading without data says so');
check(/мало данных/.test($('#app').textContent), 'no total forecast while some parts have no data');
check(/Подтяните: .*Аудирование/.test($('#app').textContent), 'weak part named');
// активность
const cols = $$('.wk-col');
check(cols.length === 8 && /11 действий/.test(cols[7].getAttribute('title')), 'activity chart: 8 weeks, this week = 11 actions');
check(!!$('.wk-chart[aria-label]') && $$('details table.t tr').length === 9, 'chart has a text description and a table view');
// цель недели
click($('[data-act="set-goal"][data-n="3"]'));
check(st().settings.weekGoal === 3 && /Цель недели выполнена/.test($('#app').textContent), 'weekly goal 3 → done (10 notebook tasks)');
// достижения
check(st().achv['first-lesson'] === day() && st().achv['notebook-10'] === day(), 'achievements earned: first lesson, notebook 10');
check(!st().achv['words-50'] && /0\/50/.test($('#app').textContent), 'locked achievement shows progress');
// исправленная ошибка засчитывается
go('#/practice/mistakes');
const ex = $('.ex');
const e = w.PL_LESSONS.flatMap((l) => (l.exercises || []).map((x, i) => [l.id + ':' + i, x])).find(([k]) => k === ex.dataset.key)[1];
if (e.type === 'choice') click(ex.querySelector('.opt[data-i="' + e.a + '"]'));
else { ex.querySelector('input').value = e.a[0]; click(ex.querySelector('[data-act="gap"]')); }
check(st().stats.fixed === 1 && !st().mistakes[ex.dataset.key], 'third correct answer counts as a fixed mistake');

// курс A1 — без прогноза
const a1 = boot({ v: 1, profile: { name: 'T', track: 'a1', days: [1], examDate: '', startDate: day(), createdAt: day() }, answers: {}, achv: { 'x<y': 'bad' } });
a1.go('#/stats');
check(/В курсе A1 экзамена нет/.test(a1.$('#app').textContent), 'A1 course: no forecast, explained');
check(!('x<y' in (a1.st().achv || {})), 'corrupted achievements dropped');

check(w.errors.length + a1.w.errors.length === 0, 'no JS errors' + (w.errors.length ? ': ' + w.errors.join('; ') : ''));
