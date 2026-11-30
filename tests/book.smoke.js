const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
// Тренировочные экзамены из учебника «Polski na B1» — только в локальной копии (exams.js и materials_b1/ не публикуются).
const root = path.resolve(__dirname, '..');
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const examsFile = path.join(root, 'js/data/exams.js');
if (!fs.existsSync(examsFile) || !fs.readFileSync(examsFile, 'utf8').includes("source: 'book'")) {
  console.log('PASS book exams not present in this copy — skipped');
  process.exit(0);
}
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const day = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dom = new JSDOM(html, { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true });
const w = dom.window;
const errors = [];
w.addEventListener('error', (e) => errors.push(e.message));
w.confirm = () => true;
w.scrollTo = () => {};
w.Element.prototype.scrollIntoView = function () {};
w.sessionStorage.setItem('polskiB1.files', '{}');
w.localStorage.setItem('polskiB1.v1', JSON.stringify({ v: 1, profile: { name: 'T', track: 'b1', days: [1, 3, 5], examDate: '', startDate: day(), createdAt: day() }, answers: {} }));
['resources', 'rules', 'dictionary', 'articles', 'exams', 'wordlists', 'lessons', 'a1', 'a2', 'practice', 'topics'].forEach((f) => w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8')));
w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
const $ = (s) => w.document.querySelector(s);
const $$ = (s) => Array.from(w.document.querySelectorAll(s));
const click = (el) => { if (!el) throw new Error('element not found'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
const set = (el, v) => { el.value = v; el.dispatchEvent(new w.Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })); };

const books = w.PL_EXAMS.filter((e) => e.source === 'book');
check(books.length === 7 && books.every((e) => e.level === 'B1'), '7 B1 book exams loaded');
const files = [];
books.forEach((e) => {
  files.push(e.audio);
  e.parts.forEach((p) => (p.tasks || []).forEach((t) => { (t.items || []).forEach((it) => it.img && files.push(it.img)); if (t.photo && t.photo.img) files.push(t.photo.img); }));
});
(w.PL_BOOK_SPEAKING || []).forEach((x) => files.push(x.img));
const missing = files.filter((u) => !fs.existsSync(path.join(root, u)));
check(files.length === 7 + 7 * 10 + 7 + 15 && !missing.length, 'all audio and images of the book exist locally' + (missing.length ? ': ' + missing.slice(0, 3).join(', ') : ''));

// список: отдельная группа «учебник», официальные образцы не смешиваются
go('#/resources');
check(/Уровень B1 · учебник «Polski na B1»/.test($('#app').textContent) && $$('a[href^="#/exam/book-b1-"]').length === 7, 'resources: separate group with 7 book exams');

// обзор: подпись источника — учебник, а не Komisja
go('#/exam/book-b1-1');
check(/Wilczyńskiej/.test($('#app').textContent) && !/© Państwowa Komisja/.test($('#app').textContent), 'overview credits the textbook');

// аудирование: запись из materials_b1, картинки к заданию 5, проверка по ключу
const ex = books[0];
go('#/exam/book-b1-1/S');
check($('audio.xaudio').getAttribute('src') === 'materials_b1/Egzamin_1_Polski_na_B1.mp3', 'listening uses the book MP3');
const S5 = ex.parts[0].tasks[4];
check($$('#task-' + S5.id + ' .xpics .xpic img.ximg').length === S5.items.length && !$('#task-' + S5.id + ' .xopts'), 'Zadanie 5: illustrations shown, no empty options table');
ex.parts[0].tasks.forEach((t) => {
  if (t.type === 'mc' || t.type === 'tf') t.items.forEach((it, i) => { const v = t.type === 'mc' ? String(it.a) : (it.a ? 'T' : 'N'); const r = $('input[data-ef="' + t.id + '.' + i + '"][value="' + v + '"]'); r.checked = true; r.dispatchEvent(new w.Event('change', { bubbles: true })); });
  else if (t.type === 'letters') t.items.forEach((it, i) => set($('select[data-ef="' + t.id + '.' + i + '"]'), it.a));
  else if (t.type === 'who') t.items.forEach((it, i) => it.a.forEach((v, s) => set($('select[data-ef="' + t.id + '.' + i + '.' + s + '"]'), v)));
});
click($('[data-act="x-check"]'));
check(w.JSON.parse(w.localStorage.getItem('polskiB1.v1')).exams['book-b1-1'].checked.S.points === 30, 'listening answered by the key → 30/30');

// грамматика: банк слов без повторов в списке
go('#/exam/book-b1-1/G');
const bankTask = ex.parts[2].tasks.find((t) => t.type === 'gapbank');
const opts = Array.from($('select[data-ef="' + bankTask.id + '.0"]').options).map((o) => o.value).filter(Boolean);
check(opts.length === new Set(opts).size, 'word bank select has no duplicates');

// говорение: фото из книги и реплики собеседника
go('#/exam/book-b1-1/M');
check(!!$('img.ximg[src="materials_b1/img/e1-m1.jpg"]') && !!$('[data-act="x-dialog"]') && !/кондитерской/.test($('#app').textContent), 'speaking: book photo inline, generic dialog partner');

// тренажёр говорения: 15 наборов из книги
go('#/practice/speaking');
check($$('a[href^="#/practice/speaking/bk-set-"]').length === 15, 'speaking trainer lists 15 book sets');
go('#/practice/speaking/bk-set-01');
check(!!$('img.ximg[src="materials_b1/img/x01.jpg"]') && $$('.sp-q li').length >= 3 && $$('.passage.article p').length >= 2, 'book set: photo, three tasks, model in paragraphs');

check(errors.length === 0, 'no JS errors' + (errors.length ? ': ' + errors.join('; ') : ''));
