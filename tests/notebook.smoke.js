const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
// Тетрадь: задания от руки — переписывание, диктант, письмо, грамматика, слова; учёт результатов.
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const day = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

function boot(track) {
  const dom = new JSDOM(html, { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window;
  w.errors = [];
  w.addEventListener('error', (e) => w.errors.push(e.message));
  w.confirm = () => true;
  w.scrollTo = () => {};
  w.Element.prototype.scrollIntoView = function () {};
  w.sessionStorage.setItem('polskiB1.files', '{}');
  w.localStorage.setItem('polskiB1.v1', JSON.stringify({
    v: 1, profile: { name: 'T', track, days: [1, 3, 5], examDate: '', startDate: day(), createdAt: day() }, answers: {},
    notebook: { log: [{ date: '<b>x</b>', type: 'copy' }, { date: day(), type: 'hack', mistakes: 1 }] },
  }));
  ['resources', 'rules', 'dictionary', 'articles', 'wordlists', 'lessons', 'a1', 'a2', 'practice'].forEach((f) => w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8')));
  w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
  const $ = (s) => w.document.querySelector(s);
  const $$ = (s) => Array.from(w.document.querySelectorAll(s));
  const click = (el) => { if (!el) throw new Error('element not found'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
  const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
  const st = () => JSON.parse(w.localStorage.getItem('polskiB1.v1'));
  return { w, $, $$, click, go, st };
}

const { w, $, $$, click, go, st } = boot('a2');
go('#/');
const homeNb = $('#home-notebook a');
check(!!homeNb && /^#\/practice\/notebook\/(copy|dictation|writing|grammar|words)$/.test(homeNb.getAttribute('href')), 'home shows the notebook card with today\'s task');
go('#/practice');
check(/Тетрадь/.test($('.grid .card .kicker').textContent), 'notebook is the first card in practice');
check(!!$('a[href="#/practice/notebook"]'), 'practice hub links to the notebook');
go('#/practice/notebook');
check($$('a[href^="#/practice/notebook/"]').filter((x) => !/print$/.test(x.getAttribute('href'))).length === 5, 'notebook offers 5 task types');
check(/0 <small>заданий за 7 дней/.test($('#app').innerHTML) && !$('#app').innerHTML.includes('<b>x</b>'), 'corrupted notebook log entries are dropped');

// переписывание: абзац статьи уровня курса (A2)
go('#/practice/notebook/copy');
const src = $('section[data-aid]');
const art = w.PL_ARTICLES.find((a) => a.id === src.dataset.aid);
check(['A2', 'A2+'].includes(art.level) && art.text.includes($('section[data-aid] .passage').textContent), 'copy: paragraph from an A2-level article');
click($('[data-act="nb-timer"]'));
check($('#nb-time').textContent === '10:00', 'copy: 10-minute timer started');
$('#nb-mistakes').value = '3';
click($('[data-act="nb-done"]'));
const log = st().notebook.log;
check(log.length === 1 && log[0].type === 'copy' && log[0].mistakes === 3 && log[0].date === day(), 'result saved: copy, 3 mistakes, today');
check(/1 <small>задание за 7 дней/.test($('#app').innerHTML) && /Серия: 1 день/.test($('#app').textContent), 'hub shows weekly count and streak');

// диктант в тетрадь: текст скрыт до конца
go('#/practice/notebook/dictation');
check(/Предложение 1 из \d+/.test($('#app').textContent) && !$('.passage'), 'dictation: text hidden, sentence 1');
click($('[data-act="nbd-play"]'));
const total = Number(($('#app').textContent.match(/Предложение 1 из (\d+)/) || [])[1]);
if (total > 1) { click($('[data-act="nbd-next"]')); check(/Предложение 2 из/.test($('#app').textContent), 'dictation: next sentence'); }
click($('[data-act="nbd-show"]'));
check(!!$('.passage') && !!$('#nb-mistakes'), 'dictation: text revealed with the check form');

// письмо от руки: задание уровня курса, таймер, чек-лист, образец, ссылка на автопроверку
go('#/practice/notebook/writing');
const wl = $('a[href^="#/practice/writing/"]');
const task = w.PL_PRACTICE.writing.find((t) => '#/practice/writing/' + t.id === wl.getAttribute('href'));
check(task && task.level === 'A2', 'writing: an A2 task for the A2 course');
check($$('.self-check input[type=checkbox]').length >= task.points.length + 2 && !!$('details.model'), 'writing: checklist and model text');

// грамматика: 8 предложений и склонение, ответы после кнопки
go('#/practice/notebook/grammar');
check($$('.nb-list li').length === 8 && /Просклоняйте/.test($('#app').textContent), 'grammar: 8 sentences and a declension task');
click($('[data-act="nbg-show"]'));
check($$('.nb-list')[1].querySelectorAll('li b').length === 8 && $$('table.t tr').length === 4, 'grammar: answers filled in and declension table shown');

// слова: переводы скрыты, потом открываются; можно отправить в карточки
go('#/practice/notebook/words');
check($$('.nb-list li').length === 8 && !/—/.test($('.nb-list').textContent), 'words: 8 words without translations');
click($('[data-act="nbw-show"]'));
check(/—/.test($('.nb-list').textContent), 'words: translations revealed');
click($('[data-act="nbw-cards"]'));
check(Object.keys(st().cards || {}).length >= 8, 'words: added to cards');
$('#nb-mistakes').value = '';
click($('[data-act="nb-done"]'));
check(st().notebook.log.slice(-1)[0].type === 'words' && st().notebook.log.slice(-1)[0].mistakes === null, 'result without a mistake count is saved too');

// курс B1: тексты и задания уровня B1
const b = boot('b1');
b.go('#/practice/notebook/copy');
check(['B1', 'B1+', 'A2+'].includes(b.w.PL_ARTICLES.find((a) => a.id === b.$('section[data-aid]').dataset.aid).level), 'B1 course: B1-level paragraph');
b.go('#/practice/notebook/writing');
const bt = b.w.PL_PRACTICE.writing.find((t) => '#/practice/writing/' + t.id === b.$('a[href^="#/practice/writing/"]').getAttribute('href'));
check(bt && (bt.level || 'B1') === 'B1', 'B1 course: B1 writing task');

check(w.errors.length + b.w.errors.length === 0, 'no JS errors' + (w.errors.length ? ': ' + w.errors.join('; ') : ''));
