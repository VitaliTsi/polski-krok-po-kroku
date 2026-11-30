const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
// Комплект «Polski krok po kroku A2» (materials_a2/): ссылки на страницы, записи, таблицы, книги для чтения.
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const day = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

function boot(track, files) {
  const dom = new JSDOM(html, { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window;
  w.errors = [];
  w.addEventListener('error', (e) => w.errors.push(e.message));
  w.scrollTo = () => {};
  w.Element.prototype.scrollIntoView = function () {};
  w.sessionStorage.setItem('polskiB1.files', JSON.stringify(files));
  w.localStorage.setItem('polskiB1.v1', JSON.stringify({ v: 1, profile: { name: 'T', track, days: [1, 3, 5], examDate: '', startDate: day(), createdAt: day() }, answers: {} }));
  ['resources', 'rules', 'dictionary', 'articles', 'wordlists', 'lessons', 'a1', 'a2', 'practice', 'topics'].forEach((f) => w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8')));
  w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
  const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
  return { w, go, $: (q) => w.document.querySelector(q), $$: (q) => Array.from(w.document.querySelectorAll(q)) };
}

// данные
const ctx = { window: {} };
['resources', 'rules', 'lessons', 'a1', 'a2'].forEach((f) => new Function('window', fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8'))(Object.assign(ctx.window, { PL_YT: ctx.window.PL_YT })));
const K = ctx.window.PL_A2.kpk;
check(K && K.lessons.length === 23 && K.tableNames.length === 34 && K.readers.length === 3 && K.readers.every((b) => b.stories.length === 10), 'kpk data: 23 lessons, 34 tables, 3 readers × 10 stories');
check(ctx.window.PL_A2.lessons.every((l) => K.map[l.id] && K.map[l.id][0].every((n) => n >= 1 && n <= 23) && K.map[l.id][1].every((n) => n >= 1 && n <= 34)), 'every A2 course lesson maps to existing textbook lessons and tables');
check(K.lessons.every((l, i) => l.sb[0] <= l.sb[1] && l.wb[0] <= l.wb[1] && (i === 0 || l.sb[0] === K.lessons[i - 1].sb[1] + 1)), 'page ranges are consecutive');
const audioDir = path.join(root, K.audioDir);
if (fs.existsSync(audioDir)) {
  const all = K.lessons.flatMap((l) => l.audio.map((a) => a[0] + '.mp3'));
  const missing = all.filter((f) => !fs.existsSync(path.join(audioDir, f)));
  check(all.length === fs.readdirSync(audioDir).filter((f) => /\.mp3$/i.test(f)).length && !missing.length && K.lessons.every((l) => l.audio.every((a) => a[2] >= l.sb[0] && a[2] <= l.sb[1])), 'all ' + all.length + ' recordings listed, exist, and point to a page inside their lesson');
  [K.sb, K.wb, K.tables].concat(K.readers.map((b) => b.file)).forEach((p) => check(fs.existsSync(path.join(root, p)), 'file exists: ' + p));
} else console.log('PASS materials_a2 not present — file checks skipped');

// с файлами: ссылки в уроке A2, записи, таблицы
const enc = (p) => encodeURI(p);
const files = Object.fromEntries([K.sb, K.wb, K.tables].concat(K.readers.map((b) => b.file)).map((p) => [enc(p), true]));
const a = boot('a2', files);
a.go('#/lesson/m01');
const sec = a.$('#kpk-sec');
check(!!sec && !!sec.querySelector('a[href="' + enc(K.sb) + '#page=1"]') && !!sec.querySelector('a[href="' + enc(K.wb) + '#page=1"]'), 'A2 lesson m01: textbook and workbook Lekcja 1 links');
check(!!sec.querySelector('a[href="' + enc(K.tables) + '#page=42"]'), 'A2 lesson m01: grammar table 20 (czas teraźniejszy) → page 42');
const tracks = sec.querySelectorAll('.kpk-tracks audio');
check(tracks.length === K.lessons[0].audio.length && tracks[0].getAttribute('src') === 'materials_a2/KPK%20A2%20Audio/' + K.lessons[0].audio[0][0] + '.mp3' && tracks[0].getAttribute('preload') === 'none', 'A2 lesson m01: recordings of Lekcja 1 with encoded paths, not preloaded');
a.go('#/lesson/m07');
check(a.$$('#kpk-sec a[href^="' + enc(K.sb) + '"]').filter((x) => /Lekcja/.test(x.textContent)).length === 2, 'A2 lesson m07: two textbook lessons (12 and 9)');
a.go('#/reading');
check(a.$$('#readers-sec a[href^="materials_a2/"]').length === 30, 'reading: 30 stories from Czytaj 1–3');
a.go('#/grammar');
check(a.$$('a[href^="' + enc(K.tables) + '#page="]').length === 34, 'grammar reference: 34 tables');
a.go('#/resources');
check(/Учебники из папки materials_a2/.test(a.$('#app').textContent) && a.$$('a[href^="materials_a2/"]').length >= 6, 'resources: materials_a2 books listed');

// урок A1: два рассказа из книги для чтения
const b = boot('a1', files);
b.go('#/lesson/k07');
const st = K.readers[1].stories; // урок 7 → Czytaj 2, рассказы 3–4
check(!!b.$('a[href="' + enc(K.readers[1].file) + '#page=' + (st[2][1] + K.readers[1].off) + '"]') && !!b.$('a[href="' + enc(K.readers[1].file) + '#page=' + (st[3][1] + K.readers[1].off) + '"]'), 'A1 lesson k07: stories «' + st[2][0] + '» and «' + st[3][0] + '»');
b.go('#/lesson/k20');
check(!b.$('a[href*="Czytaj"]'), 'A1 lesson k20: no reader links (books cover lessons 1–15)');

// без файлов (как на сайте): ничего из materials_a2
const c = boot('a2', {});
c.go('#/lesson/m01');
const noLinks = !c.$('#kpk-sec') && !c.$('a[href^="materials_a2"]');
c.go('#/reading');
check(noLinks && !c.$('#readers-sec'), 'without the files: no textbook section, links or readers');

check(a.w.errors.length + b.w.errors.length + c.w.errors.length === 0, 'no JS errors' + (a.w.errors.length ? ': ' + a.w.errors.join('; ') : ''));
