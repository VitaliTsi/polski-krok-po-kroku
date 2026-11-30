const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
// Своя дата экзамена у курсов, напоминания в календарь (.ics), перенос прогресса ссылкой, офлайн-файл.
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const day = (n) => { const d = new Date(); d.setDate(d.getDate() + (n || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

function boot(seed, url) {
  const dom = new JSDOM(html, { url: url || 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window;
  w.errors = [];
  w.addEventListener('error', (e) => w.errors.push(e.message));
  w.confirm = () => true;
  w.scrollTo = () => {};
  w.Element.prototype.scrollIntoView = function () {};
  w.blobs = [];
  w.URL.createObjectURL = (b) => { w.blobs.push(b); return 'blob:x'; };
  w.URL.revokeObjectURL = () => {};
  w.HTMLAnchorElement.prototype.click = function () { w.lastDownload = this.download; };
  w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder; // есть во всех браузерах, но не в jsdom
  w.sessionStorage.setItem('polskiB1.files', '{}');
  if (seed) w.localStorage.setItem('polskiB1.v1', JSON.stringify(seed));
  ['resources', 'rules', 'dictionary', 'articles', 'wordlists', 'lessons', 'a1', 'a2', 'practice'].forEach((f) => w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8')));
  w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
  const $ = (s) => w.document.querySelector(s);
  const click = (el) => { if (!el) throw new Error('element not found'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
  const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
  const st = () => JSON.parse(w.localStorage.getItem('polskiB1.v1'));
  return { w, $, click, go, st };
}

(async () => {
  // старый профиль с одной датой — переносится в даты курсов
  const b1date = day(100), a2date = day(40);
  const { w, $, click, go, st } = boot({ v: 1, profile: { name: 'T', track: 'b1', days: [1, 3, 5], examDate: b1date, startDate: day(), createdAt: day() }, answers: {}, cards: { kot: { ru: 'кот', box: 0, due: day() } } });
  go('#/settings');
  check($('#set-exam').value === b1date, 'B1 exam date shown in settings');
  click($('[data-act="set-track"][data-t="a2"]'));
  go('#/settings');
  check($('#set-exam').value === '' && /Дата экзамена A2/.test($('#app').textContent), 'A2 starts without an exam date');
  $('#set-exam').value = a2date;
  click($('[data-act="set-save"]'));
  check(st().profile.examDates.a2 === a2date && st().profile.examDates.b1 === b1date, 'each course keeps its own exam date');
  go('#/');
  check(new RegExp('\\b' + 40 + '\\b').test($('.countdown').textContent), 'home countdown uses the A2 date (40 days)');
  click($('[data-act="set-track"][data-t="b1"]'));
  go('#/settings');
  check($('#set-exam').value === b1date, 'switching back restores the B1 date');

  // календарь
  $('#set-time').value = '18:30';
  click($('[data-act="ics"]'));
  const ics = await new Promise((r) => { const fr = new w.FileReader(); fr.onload = () => r(fr.result); fr.readAsText(w.blobs.slice(-1)[0]); });
  check(w.lastDownload === 'polski-zanyatiya.ics' && /BEGIN:VCALENDAR/.test(ics) && /RRULE:FREQ=WEEKLY;BYDAY=MO,WE,FR;UNTIL=/.test(ics), 'calendar file: weekly event on Mon/Wed/Fri until the exam');
  check(/T183000/.test(ics) && /TRIGGER:-PT10M/.test(ics) && /\r\n/.test(ics), 'calendar file: chosen time, 10-minute alarm, CRLF lines');
  check(st().settings.remindAt === '18:30', 'reminder time remembered');

  // файл для переноса (без Web Share — скачивание)
  click($('[data-act="share-file"]'));
  check(/^polski-.*\.json$/.test(w.lastDownload || ''), 'share file falls back to download');

  // ссылка для переноса и загрузка на «другом устройстве»
  click($('[data-act="share-link"]'));
  await new Promise((r) => setTimeout(r, 30));
  const link = $('#share-out textarea').value;
  check(/#\/import\/[zp][A-Za-z0-9_-]+$/.test(link), 'transfer link generated');
  const other = boot(null, 'http://localhost/');
  other.go(link.slice(link.indexOf('#')));
  await new Promise((r) => setTimeout(r, 50));
  check(other.st() && other.st().profile && other.st().profile.name === 'T' && other.st().cards.kot, 'opening the link on another device restores the progress');
  check(other.w.location.hash === '#/' && /Cześć, T!/.test(other.$('#app').textContent), 'after import the home page opens');
  const broken = boot(null);
  broken.go('#/import/pAAAA');
  await new Promise((r) => setTimeout(r, 30));
  check(!broken.st() || !broken.st().profile, 'a broken link does not create a profile');

  // офлайн-файл: кэширует все файлы приложения и не трогает материалы
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const scripts = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
  check(scripts.every((src) => sw.includes("'" + src + "'")), 'service worker caches every script of index.html');
  check(/materials\(_a1\|_b1\)\?/.test(sw) && /url\.origin !== self\.location\.origin/.test(sw), 'service worker skips materials and external requests');

  check(w.errors.length + other.w.errors.length + broken.w.errors.length === 0, 'no JS errors' + (w.errors.length ? ': ' + w.errors.join('; ') : ''));
})();
