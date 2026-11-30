const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
// Тест уровня, повторение ошибок, справочник грамматики, произношение, экзамен целиком.
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const HAS_EXAM = fs.existsSync(path.join(root, 'js/data/exams.js'));
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const day = (n) => { const d = new Date(); d.setDate(d.getDate() + (n || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

// новое окно приложения; seed — сохранённое состояние, before — подготовка окна до загрузки
function boot(seed, before) {
  const dom = new JSDOM(html, { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window;
  w.errors = [];
  w.addEventListener('error', (e) => w.errors.push(e.message));
  w.confirm = () => true;
  w.scrollTo = () => {};
  w.Element.prototype.scrollIntoView = function () {};
  w.sessionStorage.setItem('polskiB1.files', '{}');
  if (seed) w.localStorage.setItem('polskiB1.v1', JSON.stringify(seed));
  if (before) before(w);
  const files = ['resources', 'rules', 'dictionary', 'articles'].concat(HAS_EXAM ? ['exams'] : [], ['wordlists', 'lessons', 'a1', 'a2', 'practice']);
  files.forEach((f) => w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8')));
  w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
  const $ = (s) => w.document.querySelector(s);
  const $$ = (s) => Array.from(w.document.querySelectorAll(s));
  const click = (el) => { if (!el) throw new Error('element not found'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
  const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
  const st = () => JSON.parse(w.localStorage.getItem('polskiB1.v1') || '{}');
  return { w, $, $$, click, go, st };
}
const profile = (track) => ({ name: 'T', track, days: [1, 3, 5], examDate: '', startDate: day(), createdAt: day() });

// ---------------- 1. тест уровня до выбора курса
{
  const { w, $, $$, click, go, st } = boot();
  check(!!$('a[href="#/placement"]'), 'onboarding links to the placement test');
  go('#/placement');
  const qs = $$('.pl-q');
  check(qs.length === w.PL_PRACTICE.placement.length && qs.length === 24, 'placement test shows 24 questions before a course is chosen');
  // A1 — всё верно (правильный вариант имеет индекс 0), A2 и B1 — неверно
  qs.forEach((q) => { const lv = w.PL_PRACTICE.placement[Number(q.dataset.q)].level; click(q.querySelector('[data-j="' + (lv === 'A1' ? 0 : 1) + '"]')); });
  check($$('.opt.picked').length === 24, 'chosen answers are highlighted');
  click($('[data-act="pl-done"]'));
  check(/Рекомендуем курс «Экзамен A2»/.test($('#app').textContent), 'strong A1 + weak A2 → course A2 recommended');
  check(st().placement && st().placement.rec === 'a2' && st().placement.A1 === 1, 'placement result saved');
  check($$('.pl-row.bad').length === 16, 'answers review lists 16 mistakes');
  click($('[data-act="pl-choose"]'));
  check($('[data-act="ob-track"][data-t="a2"]').classList.contains('on'), 'choosing the recommendation preselects A2 in onboarding');
  check(w.errors.length === 0, 'no JS errors (placement)' + (w.errors.length ? ': ' + w.errors.join('; ') : ''));
}

// ---------------- 2. повторение ошибок
{
  // старые ошибки (без очереди) переносятся в очередь при загрузке
  const { w, $, $$, click, go, st } = boot({ v: 1, profile: profile('b1'), answers: {} });
  const l01 = w.PL_LESSONS[0];
  const gIdx = l01.exercises.map((e, i) => [e, i]).filter(([e]) => e.type === 'choice' && e.part === 'G').map(([, i]) => i);
  check(gIdx.length >= 2, 'lesson l01 has two grammar choice exercises');
  const w2 = boot({ v: 1, profile: profile('b1'), answers: { ['l01:' + gIdx[0]]: { ok: false, at: day(-3) }, ['l01:' + gIdx[1]]: { ok: false, at: day(-3) } } });
  w2.go('#/');
  check(!!w2.$('#home-mistakes') && /2/.test(w2.$('#home-mistakes .big').textContent), 'existing mistakes migrate into the queue and show on home');
  w2.go('#/practice/mistakes');
  const ex = w2.$$('.ex');
  check(ex.length === 2, 'mistakes page shows both due exercises');
  const exOk = ex.find((x) => x.dataset.key === 'l01:' + gIdx[0]), exBad = ex.find((x) => x.dataset.key === 'l01:' + gIdx[1]);
  w2.click(exOk.querySelector('.opt[data-i="' + l01.exercises[gIdx[0]].a + '"]'));
  w2.click(exBad.querySelector('.opt:not([data-i="' + l01.exercises[gIdx[1]].a + '"])'));
  const m = w2.st().mistakes;
  check(m['l01:' + gIdx[0]].box === 1 && m['l01:' + gIdx[0]].due === day(3), 'correct answer → next repeat in 3 days');
  check(m['l01:' + gIdx[1]].box === 0 && m['l01:' + gIdx[1]].due === day(1), 'wrong answer → repeat tomorrow');
  w2.go('#/practice/mistakes');
  check(/На сегодня повторять нечего/.test(w2.$('#app').textContent), 'nothing left for today after the session');
  // новая ошибка в уроке попадает в очередь на завтра
  go('#/lesson/l01');
  const lex = $$('.ex').find((x) => x.dataset.key === 'l01:' + gIdx[0]);
  click(lex.querySelector('.opt:not([data-i="' + l01.exercises[gIdx[0]].a + '"])'));
  check(st().mistakes['l01:' + gIdx[0]] && st().mistakes['l01:' + gIdx[0]].due === day(1), 'a new mistake in a lesson is queued for tomorrow');
  // три верных ответа подряд убирают упражнение из очереди
  const w3 = boot({ v: 1, profile: profile('b1'), answers: {}, mistakes: { ['l01:' + gIdx[0]]: { box: 2, due: day() } } });
  w3.go('#/practice/mistakes');
  w3.click(w3.$('.ex .opt[data-i="' + l01.exercises[gIdx[0]].a + '"]'));
  check(!w3.st().mistakes['l01:' + gIdx[0]], 'third correct answer removes the exercise from the queue');
  check(w.errors.length + w2.w.errors.length + w3.w.errors.length === 0, 'no JS errors (mistakes)');
}

// ---------------- 3. справочник грамматики
{
  const { w, $, $$, go } = boot({ v: 1, profile: profile('a2'), answers: {} });
  go('#/grammar');
  const all = $$('.g-rule');
  check(all.length === Object.keys(w.PL_RULES).length, 'reference lists every rule (' + all.length + ')');
  check(/Курс «Экзамен A2»/.test($('.g-group h2').textContent), 'current course group comes first');
  check(!!$('.g-tables') && /Mianownik/.test($('.g-tables').textContent), 'form tables included');
  const inp = $('#g-search');
  inp.value = 'przez';
  inp.dispatchEvent(new w.Event('input', { bubbles: true }));
  const vis = $$('.g-rule').filter((r) => !r.hidden);
  check(vis.length > 0 && vis.length < all.length && vis.every((r) => r.dataset.s.includes('przez')), 'search filters rules (' + vis.length + ' for «przez»)');
  inp.value = 'qqqzzz';
  inp.dispatchEvent(new w.Event('input', { bubbles: true }));
  check(!$('#g-empty').hidden, 'empty search result message');
  check(w.errors.length === 0, 'no JS errors (reference)');
}

// ---------------- 4. произношение
{
  const { w, $, click, go } = boot({ v: 1, profile: profile('b1'), answers: {} });
  go('#/practice/pron');
  check(/Пара 1 из 10/.test($('#app').textContent) && $('.pron-opts').querySelectorAll('.opt').length === 2, 'minimal pairs: round 1 with two words');
  check(/Распознавание речи работает в Chrome/.test($('#app').textContent), 'without speech recognition a hint is shown');
  click($('[data-act="pr-play"]'));
  click($('[data-act="pr-pick"][data-k="a"]'));
  check(!!$('.note') && (/Верно/.test($('.note').textContent) || /Прозвучало/.test($('.note').textContent)), 'answer feedback with the sound tip');
  click($('[data-act="pr-next"]'));
  check(/Пара 2 из 10/.test($('#app').textContent), 'next pair');
  check(w.errors.length === 0, 'no JS errors (pronunciation)');
  // распознавание речи (подставное): браузер «услышал» фразу без последнего слова
  const v = boot({ v: 1, profile: profile('b1'), answers: {} }, (win) => {
    win.webkitSpeechRecognition = class { start() { const phrase = win.PL_PRACTICE.pronPhrases[0]; const heard = phrase.split(' ').slice(0, -1).join(' '); setTimeout(() => this.onresult({ results: [[{ transcript: heard }]] }), 0); } };
  });
  v.go('#/practice/pron');
  v.click(v.$('[data-act="ph-mic"]'));
  setTimeout(() => {
    check(/Браузер услышал/.test(v.$('#ph-res').textContent) && !!v.$('#ph-res .d-miss') && /% слов узнано/.test(v.$('#ph-res').textContent), 'speech result: recognized text, missed word marked, percent');
    check(v.st().settings.srOk === true, 'consent for speech recognition remembered');
    check(v.w.errors.length === 0, 'no JS errors (speech)');
    fullExam();
  }, 20);
}

// ---------------- 5. экзамен целиком (только с локальным exams.js)
function fullExam() {
  if (!HAS_EXAM) { console.log('(skip) full exam: exams.js not present'); return; }
  const { w, $, $$, click, go, st } = boot({ v: 1, profile: profile('a2'), answers: {} });
  go('#/exam/sample-a2');
  click($('[data-act="x-full"]'));
  check(st().exams['sample-a2'].full && st().exams['sample-a2'].full.started > 0, 'full attempt started');
  go('#/exam/sample-a2/S');
  check(/Экзамен целиком: часть 1 из 4/.test($('#app').textContent) && $('#xt-btn').textContent === 'Пауза', 'part 1: banner and timer started automatically');
  const parts = ['S', 'C', 'P', 'M'];
  parts.forEach((k, i) => {
    go('#/exam/sample-a2/' + k);
    click($('[data-act="x-check"]'));
    const nextBtn = $$('.done-bar a.btn.primary')[0];
    if (i < parts.length - 1) check(nextBtn && /Дальше/.test(nextBtn.textContent) && nextBtn.getAttribute('href') === '#/exam/sample-a2/' + parts[i + 1], 'after part ' + k + ' → «Дальше» to part ' + parts[i + 1]);
    else check(nextBtn && /Итог экзамена/.test(nextBtn.textContent), 'after the last part → «Итог экзамена»');
  });
  const es = st().exams['sample-a2'];
  check(es.history.length === 1 && es.history[0].max === 120 && es.history[0].passed === false && es.history[0].minutes >= 1, 'attempt recorded in history (0 / 120, not passed, time)');
  go('#/exam/sample-a2');
  check(/Мои попытки/.test($('#app').textContent) && /не сдан/.test($('#app').textContent), 'overview shows attempt history');
  click($('[data-act="x-full"]'));
  const es2 = st().exams['sample-a2'];
  check(es2.history.length === 1 && Object.keys(es2.checked).length === 0, 'new full attempt keeps history and clears answers');
  click($('[data-act="x-reset-all"]'));
  check(st().exams['sample-a2'].history.length === 1, 'reset keeps attempt history');
  check(w.errors.length === 0, 'no JS errors (full exam)' + (w.errors.length ? ': ' + w.errors.join('; ') : ''));
}
