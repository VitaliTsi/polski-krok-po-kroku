// Проверка «опубликованной» версии (как на GitHub Pages): без exams.js и без папок materials*/
// на страницах не должно быть ссылок на локальные файлы.
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const dom = new JSDOM(html, { url: 'https://example.github.io/polski/', runScripts: 'outside-only', pretendToBeVisual: true });
const w = dom.window;
const errors = [];
w.addEventListener('error', (e) => errors.push(e.message));
w.scrollTo = () => {};
w.Element.prototype.scrollIntoView = function () {};
w.localStorage.setItem('polskiB1.v1', JSON.stringify({ v: 1, profile: { name: 'T', track: 'a1', days: [1, 3, 5], examDate: '', startDate: '2026-11-30', createdAt: '2026-11-30' }, sessions: {}, answers: {}, homework: {}, cards: {}, mock: {}, reading: {}, mt: {}, papers: {}, exams: {}, settings: { cardDir: 'pl' } }));
for (const f of ['resources', 'rules', 'dictionary', 'articles', 'exams_own', 'wordlists', 'lessons', 'a1', 'a2', 'practice']) w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8'));
w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
const $ = (s) => w.document.querySelector(s);
const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const localLinks = () => w.document.querySelectorAll('a[href^="materials"]').length;

for (const route of ['#/', '#/lesson/k01', '#/lesson/l01', '#/resources', '#/lesson/mock']) {
  go(route);
  check(localLinks() === 0, 'published: no links to materials*/ on ' + route);
}
go('#/lesson/k01');
check(!!$('.res.off') && /только в локальной версии/.test($('#app').textContent), 'published: textbook link replaced with a hint');
go('#/resources');
check(/только в локальной копии/.test($('#app').textContent), 'published: exam card explains the interactive exam is local-only');
console.log(errors.length ? 'JS ERRORS: ' + errors.join('; ') : 'no JS errors');
if (errors.length) process.exitCode = 1;
