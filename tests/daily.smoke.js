// «Слова дня» и «Новые слова» в ДЗ курса A1.
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const root = path.resolve(__dirname, '..');
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const KEY = 'polskiB1.v1';
const pad = (n) => String(n).padStart(2, '0');
const ds = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const TODAY = ds(new Date());
const YESTERDAY = ds(new Date(Date.now() - 86400000));

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const dom = new JSDOM(html, { url: 'https://example.github.io/polski/', runScripts: 'outside-only', pretendToBeVisual: true });
const w = dom.window;
const errors = [];
w.addEventListener('error', (e) => errors.push(e.message));
w.scrollTo = () => {};
w.Element.prototype.scrollIntoView = function () {};
w.confirm = () => true;
w.localStorage.setItem(KEY, JSON.stringify({ v: 1, profile: { name: 'T', track: 'a1', days: [1, 3, 5], examDate: '', startDate: TODAY, createdAt: TODAY }, sessions: {}, answers: {}, homework: {}, cards: {}, mock: {}, reading: {}, mt: {}, papers: {}, exams: {}, settings: { cardDir: 'pl' } }));
for (const f of ['resources', 'rules', 'dictionary', 'articles', 'wordlists', 'lessons', 'a1', 'a2', 'practice']) w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8'));
w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
const $ = (s) => w.document.querySelector(s);
const $$ = (s) => Array.from(w.document.querySelectorAll(s));
const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
const click = (el) => { if (!el) throw new Error('element not found'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const st = () => JSON.parse(w.localStorage.getItem(KEY));

// главная: карточка «Слова дня» (по умолчанию 5 слов, курс A1 — начиная с урока 1)
go('#/');
check(/Слова дня/.test($('#app').textContent) && /dzień dobry/.test($('#app').textContent), 'home shows «Слова дня» with A1 lesson-1 words');
go('#/words');
const rows = $$('.vocab tr');
check(rows.length === 5, 'daily page lists 5 words by default (' + rows.length + ')');
const today1 = st().daily.words.slice();

// самопроверка: всё верно → все 5 слов в карточках, верные — на повтор завтра
const WL = w.eval('window');
const list = today1.map((pl) => pl);
$$('[data-wq-box="daily"] .wq-in').forEach((inp) => { inp.value = list[Number(inp.dataset.wq)]; });
click($('[data-act="wq-check"][data-ctx="daily"]'));
const s1 = st();
check(today1.every((pl) => s1.cards[pl]) && s1.daily.done === true, 'quiz ≥75% → words added to cards, day marked done');
check(today1.every((pl) => s1.cards[pl].due > TODAY), 'correctly answered words are scheduled for tomorrow');

// «ещё 5 слов»
go('#/words');
click($('[data-act="daily-more"]'));
check(st().daily.words.length === 10 && new Set(st().daily.words).size === 10, '«Ещё 5 слов» extends today\'s list without repeats');

// следующий день: новые слова, уже изученные не повторяются
const s2 = st();
s2.daily.date = YESTERDAY;
w.localStorage.setItem(KEY, JSON.stringify(s2));
w.eval('void 0');
const dom2 = new JSDOM(html, { url: 'https://example.github.io/polski/', runScripts: 'outside-only', pretendToBeVisual: true });
const w2 = dom2.window;
w2.scrollTo = () => {}; w2.Element.prototype.scrollIntoView = function () {};
w2.localStorage.setItem(KEY, JSON.stringify(s2));
for (const f of ['resources', 'rules', 'dictionary', 'articles', 'wordlists', 'lessons', 'a1', 'a2', 'practice']) w2.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8'));
w2.location.hash = '#/words';
w2.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
const s3 = JSON.parse(w2.localStorage.getItem(KEY));
check(s3.daily.date === TODAY && s3.daily.words.length === 5 && s3.daily.words.every((pl) => !today1.includes(pl)), 'next day → 5 new words, learned ones are not repeated');

// норма в настройках
go('#/settings');
click($('[data-act="set-daily"][data-n="0"]'));
go('#/');
check(st().settings.dailyWords === 0 && !/Слова дня/.test($('.grid').textContent), 'daily words can be turned off in settings');
go('#/settings');
click($('[data-act="set-daily"][data-n="10"]'));
check(st().settings.dailyWords === 10, 'daily goal set to 10');

// «Новые слова» в ДЗ урока A1
go('#/lesson/k01');
click($('[data-act="complete"]'));
go('#/homework');
check(/Новые слова/.test($('#app').textContent) && /przeliterować/.test($('#app').textContent), 'A1 lesson homework includes «Новые слова» from the A1 word list');

console.log(errors.length ? 'JS ERRORS: ' + errors.join('; ') : 'no JS errors');
if (errors.length) process.exitCode = 1;
