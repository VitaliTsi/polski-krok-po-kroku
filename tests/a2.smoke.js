const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
// Курс A2: выбор при старте, план, урок, ДЗ, переключение между тремя курсами, дата экзамена.
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const dom = new JSDOM(html, { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true });
const w = dom.window;
const errors = [];
w.addEventListener('error', (e) => errors.push(e.message));
w.confirm = () => true;
w.scrollTo = () => {};
w.Element.prototype.scrollIntoView = function () {};
w.sessionStorage.setItem('polskiB1.files', '{}');
if (fs.existsSync(path.join(root, 'js/data/exams.js'))) w.eval(fs.readFileSync(path.join(root, 'js/data/exams.js'), 'utf8'));
for (const f of ['resources', 'rules', 'dictionary', 'articles', 'wordlists', 'lessons', 'a1', 'a2', 'practice']) w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8'));
w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));

const $ = (s) => w.document.querySelector(s);
const $$ = (s) => Array.from(w.document.querySelectorAll(s));
const click = (el) => { if (!el) throw new Error('element not found'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const st = () => JSON.parse(w.localStorage.getItem('polskiB1.v1'));
const A2 = w.PL_A2.lessons;

// онбординг: три курса, у A2 есть шаг с датой экзамена
check($$('[data-act="ob-track"]').length === 3 && !!$('[data-act="ob-track"][data-t="a2"]'), 'onboarding offers three courses including A2');
click($('[data-act="ob-track"][data-t="a2"]'));
check($('[data-act="ob-track"][data-t="a2"]').classList.contains('on'), 'A2 card selected');
click($('[data-act="ob-next"]'));
click($('[data-act="ob-per"][data-n="3"]'));
click($('[data-act="ob-next"]'));
check(!!$('#ob-exam') && /Когда экзамен/.test($('#app').textContent), 'A2 has an exam-date step');
$('#ob-exam').value = new Date(Date.now() + 200 * 86400000).toISOString().slice(0, 10);
click($('[data-act="ob-finish"]'));
check(st().profile.track === 'a2' && !!st().profile.examDate, 'profile saved with track A2 and exam date');

// главная
check(/Курс: Экзамен A2/.test($('#app').textContent) && $('.brand b').textContent === 'A2', 'home and header show course A2');
check(/до экзамена/.test($('#app').textContent) && /Готовность по частям экзамена A2/.test($('#app').textContent) && /письмо — 10 из 20/.test($('#app').textContent), 'countdown and A2 pass rule shown');
check($$('[data-act="set-track"]').length >= 2, 'links to switch to the other two courses');

// план: 20 уроков + 5 повторений
go('#/plan');
check($$('.plan-row').length === 25, 'A2 plan has 25 sessions (got ' + $$('.plan-row').length + ')');
check($$('.plan-row')[0].textContent.includes(A2[0].title), 'first session is lesson m01');

// урок 1
go('#/lesson/m01');
check(/A2 · Урок 1/.test($('#app').textContent) && $$('.ex').length === A2[0].exercises.length, 'lesson m01 renders with all exercises');
const choice = $$('.ex').find((x) => x.querySelector('.opt'));
const e = A2[0].exercises[Number(choice.dataset.key.split(':')[1])];
click(choice.querySelector('.opt[data-i="' + e.a + '"]'));
check(choice.classList.contains('ok'), 'correct answer in an A2 lesson accepted');
const wrongEx = $$('.ex').filter((x) => x.querySelector('.opt'))[1];
if (wrongEx) {
  const we = A2[0].exercises[Number(wrongEx.dataset.key.split(':')[1])];
  click(wrongEx.querySelector('.opt:not([data-i="' + we.a + '"])'));
  check(!!wrongEx.querySelector('.rule'), 'wrong answer shows an A2 rule card');
}
click($('[data-act="complete"]'));
check(!!st().sessions.m01 && !!st().homework.m01, 'lesson completed, homework assigned');
go('#/homework');
check(/Новые слова|Выучите 8 новых слов/.test($('#app').textContent), 'A2 homework includes the 8-word list');

// статьи A2: рекомендация по курсу и статья в ДЗ своего урока
go('#/reading');
const rec = w.PL_ARTICLES.find((a) => a.title && $('#app').textContent.includes('Рекомендуем сейчас: ' + a.title));
check(rec && rec.level === 'A2', 'reading recommends an A2 article in course A2');
check(/Уровень A2/.test($('#app').textContent), 'reading list has an A2 section');
go('#/lesson/m02');
click($('[data-act="complete"]'));
const a2art = w.PL_ARTICLES.find((a) => a.lesson === 'm02');
go('#/homework');
check(a2art && $('#app').textContent.includes(a2art.title), 'lesson m02 homework includes its A2 article');

// повторение после 4 уроков
go('#/lesson/mr1');
check(/Повторение 1/.test($('#app').textContent) && $$('.ex').length > 0, 'review session mr1 renders exercises');

// практика: тренажёр слабых мест видит правила A2, задания A2 — первыми
go('#/practice');
check(/Мои слабые места/.test($('#app').textContent), 'practice works in course A2');
check(!!$('a.btn.primary[href="#/practice/dictation/a2"]'), 'dictation suggests the A2 set');
go('#/practice/speaking');
check(/Уровень A2 — ваш курс/.test($('#app h2').textContent) && /Рассказ о себе/.test($('#app').textContent), 'speaking: A2 tasks first, with A2 task types');
go('#/practice/writing');
check(/Уровень A2 — ваш курс/.test($('#app h2').textContent) && /Życzenia urodzinowe/.test($('#app').textContent), 'writing: A2 tasks first');
go('#/practice/dictation/a2');
check(/Диктант · A2/.test($('#app').textContent) && !!$('#d-in'), 'A2 dictation starts');

// переключение курсов
go('#/settings');
check($$('[data-act="set-track"]').length === 3 && /Дата экзамена A2/.test($('#app').textContent), 'settings list three courses; exam date field labelled A2');
click($('[data-act="set-track"][data-t="a1"]'));
check(st().profile.track === 'a1' && $('.brand b').textContent === 'A1', 'switched to A1');
go('#/settings');
check($('#set-exam').closest('label').hidden, 'A1 has no exam date field');
click($('[data-act="set-track"][data-t="a2"]'));
go('#/plan');
check($$('.plan-row.done').length === 2, 'A2 progress kept after switching courses');

// интерактивный экзамен A2 — только в локальной копии (exams.js не публикуется)
if (w.PL_EXAMS && w.PL_EXAMS.some((e) => e.level === 'A2')) {
  go('#/resources');
  const kickers = $$('.xcard .kicker').map((k) => k.textContent);
  check(/Уровень A2 — ваш курс/.test(kickers[0] || ''), 'exam page lists A2 exams first for the A2 course');
  check(/poziom A2/.test($('#app').textContent) && /120 баллов|письмо — 10 из 20/.test($('#app').textContent), 'exam page describes the A2 exam');
  go('#/exam/sample-a2');
  check($$('.plan-row').length === 4 && /Интерактивный экзамен A2/.test($('#app').textContent), 'A2 exam overview: 4 parts');
  check(/Чтение и грамматика/.test($('#app').textContent), 'A2 part names come from the A2 exam description');
  go('#/exam/sample-a2/S');
  check($$('.xtf th').some((th) => th.textContent === 'P') && $$('.xtf th').some((th) => th.textContent === 'F'), 'true/false task uses P / F labels');
  click($('[data-act="x-check"]'));
  check(/0 \/ 30/.test($('#app').textContent), 'empty listening part graded 0 / 30');
  go('#/exam/sample-a2/C');
  check(/Jerzy Sosnowski/.test($('#app').textContent), 'questionnaire task shows its text');
  go('#/exam/sample-a2');
  check(/\/ 120/.test($('#app').textContent), 'A2 total counted out of 120');
} else console.log('(skip) A2 exam data not present');

check(errors.length === 0, 'no JS errors' + (errors.length ? ': ' + errors.join('; ') : ''));
