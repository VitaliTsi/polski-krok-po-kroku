const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
// Замечания к заданиям и отчёт для преподавателя.
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const day = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

const dom = new JSDOM(html, { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true });
const w = dom.window;
const errors = [];
w.addEventListener('error', (e) => errors.push(e.message));
w.confirm = () => true;
w.scrollTo = () => {};
w.Element.prototype.scrollIntoView = function () {};
const blobs = [];
let lastDownload = null;
w.URL.createObjectURL = (b) => { blobs.push(b); return 'blob:x'; };
w.URL.revokeObjectURL = () => {};
w.HTMLAnchorElement.prototype.click = function () { lastDownload = this.download; };
w.sessionStorage.setItem('polskiB1.files', '{}');
w.localStorage.setItem('polskiB1.v1', JSON.stringify({
  v: 1, profile: { name: 'Ola', track: 'b1', days: [1, 3, 5], examDate: '', startDate: day(), createdAt: day() }, answers: {},
  reports: [{ date: 'bad' }, 'junk'],
  practice: { write: { 'w-short-1': { text: 'Cześć Kasiu! Zapraszam cię na urodziny w sobotę o osiemnastej.', date: day(), ok: 5, total: 8 } } },
}));
['resources', 'rules', 'dictionary', 'articles', 'wordlists', 'lessons', 'a1', 'a2', 'practice', 'topics'].forEach((f) => w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8')));
w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
const $ = (s) => w.document.querySelector(s);
const $$ = (s) => Array.from(w.document.querySelectorAll(s));
const click = (el) => { if (!el) throw new Error('element not found'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
const st = () => JSON.parse(w.localStorage.getItem('polskiB1.v1'));
const readBlob = (b) => new Promise((r) => { const fr = new w.FileReader(); fr.onload = () => r(fr.result); fr.readAsText(b); });

(async () => {
  // замечание к упражнению урока
  go('#/lesson/l01');
  const ex = $$('.ex').find((x) => x.querySelector('.opt'));
  const e = w.PL_LESSONS[0].exercises[Number(ex.dataset.key.split(':')[1])];
  check(!ex.querySelector('[data-act="rep-open"]'), 'no report link before answering');
  click(ex.querySelector('.opt[data-i="' + e.a + '"]'));
  click(ex.querySelector('[data-act="rep-open"]'));
  check(!!ex.querySelector('.rep-form textarea'), 'report form opens after answering');
  ex.querySelector('.rep-form textarea').value = 'Опечатка <img src=x onerror=alert(1)> в варианте';
  click(ex.querySelector('[data-act="rep-save"]'));
  const r = st().reports;
  check(r.length === 1 && r[0].key === ex.dataset.key && /Mianownik i biernik/.test(r[0].place) && /задание \d+/.test(r[0].place), 'report saved with lesson, task number and question');
  check(/Замечание сохранено/.test(ex.textContent), 'confirmation shown');

  // замечание к статье
  go('#/reading/a01');
  click($('[data-act="rep-open"]'));
  $('.rep-form textarea').value = 'Неточный перевод слова';
  click($('[data-act="rep-save"]'));
  check(st().reports[1].place === 'Статья «Trzy pokolenia pod jednym dachem»', 'article report names the article');

  // настройки: список, выгрузка, удаление, экранирование
  go('#/settings');
  check($$('.rep-list li').length === 2 && !$('#app').innerHTML.includes('<img src=x'), 'settings list reports, text is escaped');
  click($('[data-act="rep-dl"]'));
  const txt = await readBlob(blobs.slice(-1)[0]);
  check(/^polski-zamechaniya-.*\.txt$/.test(lastDownload) && /1\. .*Mianownik/.test(txt) && /Неточный перевод/.test(txt), 'reports downloaded as a text list');

  // отчёт для преподавателя
  click($('[data-act="teacher-dl"]'));
  const rep = await readBlob(blobs.slice(-1)[0]);
  check(/^polski-otchet-.*\.html$/.test(lastDownload) && /<!doctype html>/.test(rep) && /Отчёт об учёбе: Ola/.test(rep), 'teacher report downloaded as an HTML file');
  check(/Письменные работы/.test(rep) && /Zapraszam cię na urodziny/.test(rep) && /автопроверка 5\/8/.test(rep), 'report includes written work with its check result');
  check(/Правила с ошибками|Пройдено уроков|Замечания ученика/.test(rep) && /Опечатка &lt;img/.test(rep) && !/<img src=x/.test(rep), 'report includes reports, escaped');

  click($('[data-act="rep-del"][data-i="0"]'));
  check(st().reports.length === 1 && $$('.rep-list li').length === 1, 'report deleted');

  check(errors.length === 0, 'no JS errors' + (errors.length ? ': ' + errors.join('; ') : ''));
})();
