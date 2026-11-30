const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
// Экзаменационный день, слова по темам, живая речь, лист для печати.
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const day = (n) => { const d = new Date(); d.setDate(d.getDate() + (n || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

const dom = new JSDOM(html, { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true });
const w = dom.window;
const errors = [];
w.addEventListener('error', (e) => errors.push(e.message));
w.confirm = () => true;
w.scrollTo = () => {};
w.Element.prototype.scrollIntoView = function () {};
let printed = 0;
w.print = () => { printed++; };
w.sessionStorage.setItem('polskiB1.files', '{}');
w.localStorage.setItem('polskiB1.v1', JSON.stringify({
  v: 1, profile: { name: 'T', track: 'b1', days: [1, 3, 5], examDate: day(5), startDate: day(), createdAt: day() }, answers: {},
  examday: { 'm3.center': true, 'bad key': true, 'w1.doc': 'yes' }, listen: [{ date: 'x' }, 'junk'],
}));
['resources', 'rules', 'dictionary', 'articles', 'wordlists', 'lessons', 'a1', 'a2', 'practice', 'topics'].forEach((f) => w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8')));
w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
const $ = (s) => w.document.querySelector(s);
const $$ = (s) => Array.from(w.document.querySelectorAll(s));
const click = (el) => { if (!el) throw new Error('element not found'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
const st = () => JSON.parse(w.localStorage.getItem('polskiB1.v1'));

// экзаменационный день
go('#/');
check(!!$('a.countdown[href="#/examday"]'), 'home countdown opens the exam-day checklist');
go('#/resources');
check(!!$('a[href="#/examday"]'), 'exam page links to the checklist');
go('#/examday');
check(/\b5\b/.test($('.big-cd').textContent) && $('.ed-stage.now h2').textContent.includes('За неделю'), '5 days left → stage «За неделю» highlighted');
check($$('input[data-ed]:checked').length === 1 && $('input[data-ed="m3.center"]').checked, 'saved checks restored, corrupted ones dropped');
const box = $('input[data-ed="w1.doc"]');
box.checked = true;
box.dispatchEvent(new w.Event('change', { bubbles: true }));
check(st().examday['w1.doc'] === true, 'checking an item is saved');
check(/certyfikatpolski\.pl/.test($('#app').textContent) && /регламентом/.test($('#app').textContent), 'checklist tells to verify details with the centre');

// слова по темам
go('#/topics');
check($$('.topic-card').length === w.PL_TOPICS.length && w.PL_TOPICS.length === 12, '12 exam topics listed');
go('#/topics/zdrowie');
const tp = w.PL_TOPICS.find((x) => x.id === 'zdrowie');
check($$('table.vocab')[0].querySelectorAll('tr').length === tp.words.length && $$('table.vocab')[1].querySelectorAll('tr').length === tp.phrases.length, 'topic page: all words with examples and phrase templates');
click($('[data-act="topic-cards"]'));
check(tp.words.every(([pl]) => st().cards[pl]), 'all topic words added to cards');

// живая речь
go('#/practice/listen');
check($$('.res-list .res').length >= 4, 'listening sources listed');
$('#ls-src').value = 'Real Polish, odcinek 10';
$('#ls-min').value = '20';
$('#ls-sum').value = 'Rozmowa o pracy w Polsce.';
$('#ls-words').value = 'przystanek — остановка\nbez separatora\nwypłata - зарплата';
click($('[data-act="ls-save"]'));
const lg = st().listen;
check(lg.length === 1 && lg[0].minutes === 20 && /przystanek, wypłata/.test(lg[0].words), 'listening entry saved with parsed words');
check(st().cards.przystanek && st().cards.wypłata && !st().cards['bez separatora'], 'new words «słowo — перевод» added to cards');
check(/20 <small>мин на этой неделе/.test($('#app').innerHTML), 'weekly listening minutes shown');

// лист для печати
go('#/practice/notebook');
check(!!$('a[href="#/practice/notebook/print"]'), 'notebook links to the printable sheet');
go('#/practice/notebook/print');
check($$('.print-sheet h3').length === 9 && /Klucz/.test($('.print-sheet').textContent) && !!$('.print-break'), 'sheet: 5 tasks and the key on a separate page');
click($('[data-act="print"]'));
check(printed === 1, 'print button opens the print dialog');

check(errors.length === 0, 'no JS errors' + (errors.length ? ': ' + errors.join('; ') : ''));
