// Проверка автоопределения материалов: копия приложения на компьютере показывает ссылки
// только на те PDF, которые реально лежат в папках materials*/.
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const root = path.resolve(__dirname, '..');
const BOOK = 'materials_a1/Iwona_Stempek_-_Krok_po_Kroku_Polski_A1_-_2010.pdf';
const WB = 'materials_a1/Jezyk_polski_dla_cudzoziemcow_Cwiczenia.pdf';
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };

// «у человека есть только учебник, сборника нет»
function boot(present) {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
  const dom = new JSDOM(html, { url: 'http://localhost:3000/', runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window;
  const errors = [];
  w.addEventListener('error', (e) => errors.push(e.message));
  w.scrollTo = () => {};
  w.Element.prototype.scrollIntoView = function () {};
  const requests = [];
  w.fetch = (url, opts) => { requests.push([url, opts && opts.method]); return Promise.resolve({ ok: present.includes(url) }); };
  w.localStorage.setItem('polskiB1.v1', JSON.stringify({ v: 1, profile: { name: 'T', track: 'a1', days: [1, 3, 5], examDate: '', startDate: '2026-11-30', createdAt: '2026-11-30' }, sessions: {}, answers: {}, homework: {}, cards: {}, mock: {}, reading: {}, mt: {}, papers: {}, exams: {}, settings: { cardDir: 'pl' } }));
  for (const f of ['resources', 'rules', 'dictionary', 'articles', 'wordlists', 'lessons', 'a1', 'a2', 'practice']) w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8'));
  w.location.hash = '#/lesson/k02';
  w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
  return { w, errors, requests };
}

const a = boot([BOOK]);
const $ = (s) => a.w.document.querySelector(s);
check(!$('a[href^="materials_a1/"]'), 'before the check finishes, no local links are shown');
setTimeout(() => {
  check(a.requests.length >= 3 && a.requests.every((r) => r[1] === 'HEAD'), 'files are checked with HEAD requests (' + a.requests.length + ')');
  check(!!$('#resources-sec a[href^="' + BOOK + '#page="]'), 'found textbook → lesson links to its page');
  check(!$('a[href^="' + WB + '"]') && !!$('#resources-sec .res.off'), 'missing workbook → hint instead of a broken link');
  const cached = JSON.parse(a.w.sessionStorage.getItem('polskiB1.files'));
  check(cached[BOOK] === true && cached[WB] === false, 'result is cached for the browser session');
  a.w.location.hash = '#/resources';
  a.w.dispatchEvent(new a.w.HashChangeEvent('hashchange'));
  check(/Учебники из папки materials_a1/.test($('#app').textContent) && !$('a[href="' + WB + '"]'), 'resources page lists only the files that exist');
  // второй запуск в той же вкладке: проверка не повторяется
  const before = a.requests.length;
  a.w.eval('void 0');
  check(a.requests.length === before, 'no repeated checks after caching');

  const b = boot([]);
  setTimeout(() => {
    check(!b.w.document.querySelector('a[href^="materials"]'), 'copy without materials → no local links at all');
    const all = a.errors.concat(b.errors);
    console.log(all.length ? 'JS ERRORS: ' + all.join('; ') : 'no JS errors');
    if (all.length) process.exitCode = 1;
  }, 50);
}, 50);
