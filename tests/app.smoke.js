const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
// Сквозной тест в эмуляции браузера (jsdom): онбординг → урок → ДЗ → карточки → чтение → настройки.
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const dom = new JSDOM(html, { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true });
const w = dom.window;
const errors = [];
w.addEventListener('error', (e) => errors.push(e.message));
w.confirm = () => true;
w.scrollTo = () => {};
w.Element.prototype.scrollIntoView = function () {};
// exams.js не входит в публичный репозиторий — без него сценарии экзамена пропускаются
const HAS_EXAM = fs.existsSync(path.join(root, 'js/data/exams.js'));
// материалы на диске: подставляем результат проверки заранее (сама проверка асинхронная, её проверяет probe.smoke.js)
const HAS_A1_BOOK = fs.existsSync(path.join(root, 'materials_a1/Iwona_Stempek_-_Krok_po_Kroku_Polski_A1_-_2010.pdf'));
const probed = {};
['materials_a1/Iwona_Stempek_-_Krok_po_Kroku_Polski_A1_-_2010.pdf', 'materials_a1/Jezyk_polski_dla_cudzoziemcow_Cwiczenia.pdf', 'materials_a1/stelmach_anna_czytaj_krok_po_kroku_1.pdf', 'materials/B1_test.pdf', 'materials/5_B1_test.pdf']
  .forEach((f) => { probed[f] = fs.existsSync(path.join(root, f)); });
w.sessionStorage.setItem('polskiB1.files', JSON.stringify(probed));
for (const f of ['js/data/resources.js', 'js/data/rules.js', 'js/data/dictionary.js', 'js/data/articles.js', 'js/data/exams.js', 'js/data/wordlists.js', 'js/data/lessons.js', 'js/data/a1.js', 'js/data/a2.js', 'js/data/practice.js', 'js/app.js']) {
  if (f.endsWith('exams.js') && !HAS_EXAM) continue;
  w.eval(fs.readFileSync(path.join(root, f), 'utf8'));
}
const $ = (s) => w.document.querySelector(s);
const $$ = (s) => Array.from(w.document.querySelectorAll(s));
const click = (el) => { if (!el) throw new Error('element not found'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };

// onboarding
check(/Nauka polskiego krok po kroku/.test($('#app').textContent) && $$('[data-act="ob-track"]').length === 3, 'onboarding shown with course choice (B1 / A2 / A1)');
$('#ob-name').value = 'Test';
click($('[data-act="ob-next"]'));
click($('[data-act="ob-per"][data-n="4"]'));
check($$('.day.on').length === 4, '4 days selected after choosing 4/week');
click($('[data-act="ob-next"]'));
$('#ob-exam').value = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
check(!!$('#ob-exam'), 'exam step shown');
// re-render with exam date to see warning
click($('[data-act="ob-back"]'));
click($('[data-act="ob-next"]'));
check(/позже экзамена|Успеваете/.test($('#app').textContent), 'exam feasibility message shown');
click($('[data-act="ob-finish"]'));
check(/Cześć, Test!/.test($('#app').textContent), 'home rendered with name');
check(!$('#nav').hidden, 'nav visible');

// plan
go('#/plan');
const rows = $$('.plan-row');
check(rows.length === 31, 'plan has 31 sessions (got ' + rows.length + ')');

// lesson 1
go('#/lesson/l01');
check(/Mianownik i biernik/.test($('h1').textContent), 'lesson 1 rendered');
const exs = $$('.ex');
check(exs.length === 9, 'lesson 1 has 9 exercises');
// answer choice correctly
const firstKey = exs[0].dataset.key;
const L1 = w.PL_LESSONS[0];
click($(`.opt[data-key="${firstKey}"][data-i="${L1.exercises[0].a}"]`));
check(exs[0].classList.contains('ok'), 'choice correct marked ok');
// gap with missing diacritics
const gapEx = $$('.ex').find((e) => e.querySelector('.gap-in'));
gapEx.querySelector('input').value = 'moja mame';
click(gapEx.querySelector('[data-act="gap"]'));
check(gapEx.classList.contains('bad') && /Почти/.test(gapEx.textContent), 'gap without diacritics -> almost hint');
check(/Почему:/.test(gapEx.textContent) && !!gapEx.querySelector('.rule') && /Правило: Biernik/.test(gapEx.textContent), 'wrong gap shows why + rule card');
check(/Ваш ответ: moja mame/.test(gapEx.textContent), 'wrong gap shows user answer');
// wrong choice in lesson 1 (exercise 2 — acc-masc-anim)
const ex2 = $$('.ex')[1];
const wrongI = L1.exercises[1].a === 0 ? 1 : 0;
click(ex2.querySelector(`.opt[data-i="${wrongI}"]`));
check(ex2.classList.contains('bad') && /одушевлённые/.test(ex2.textContent), 'wrong choice shows rule text');
const toRule = ex2.querySelector('[data-act="to-rule"]');
check(!!toRule, 'same-lesson rule link is in-page button');
click(toRule);
check(!!$('#theory #rule-focus'), 'rule focus box inserted into theory');
// match all correct
const m = $$('.ex').find((e) => e.querySelector('select'));
m.querySelectorAll('select').forEach((s) => { s.value = s.dataset.row; });
click(m.querySelector('[data-act="match"]'));
check(m.classList.contains('ok'), 'match all correct');
check(/Отвечено 4/.test($('#score').textContent), 'score updated');
// complete
click($('[data-act="complete"]'));
check(w.location.hash === '#/homework', 'redirect to homework after completion');
go('#/homework');
check($$('.task').length === 6, 'lesson 1 homework has 6 tasks (incl. article and new words)');
// word quiz: answer all correctly -> words task auto-completed
const WL = w.PL_WORDLISTS.l01;
$$('[data-wq-box^="hw:l01"] .wq-in').forEach((inp) => { inp.value = WL[Number(inp.dataset.wq)][0]; });
click($('[data-wq-box^="hw:l01"] [data-act="wq-check"]'));
const wordsIdx = $('[data-wq-box^="hw:l01"]').dataset.wqBox.split(':')[2];
check(JSON.parse(w.localStorage.getItem('polskiB1.v1')).homework.l01.tasks[wordsIdx].done === true, 'word quiz ≥75% auto-completes the words task');
check(/8 из 8/.test($('[data-wq-box^="hw:l01"] .wq-score').textContent), 'word quiz score shown');
const ta = $('textarea[data-hwtext]');
ta.value = 'Moja rodzina jest duża. Mam brata i siostrę.';
ta.dispatchEvent(new w.Event('input', { bubbles: true }));
check(/^8 слов/.test($('.wc').textContent), 'word counter works: ' + $('.wc').textContent);
// mark all tasks done
$$('input[data-hwdone]').forEach((cb) => { const c = w.document.querySelector(`input[data-hwdone="${cb.dataset.hwdone}"][data-i="${cb.dataset.i}"]`); c.checked = true; c.dispatchEvent(new w.Event('change', { bubbles: true })); });
check(/Выполненные \(1\)/.test($('#app').textContent), 'homework moved to completed');

// cards
go('#/cards');
check(/К повторению: 12/.test($('#app').textContent), '12 cards due');
$('#own-pl').value = 'zakupy spożywcze'; $('#own-ru').value = 'продукты (покупки)';
click($('[data-act="card-add-own"]'));
check(/К повторению: 13/.test($('#app').textContent), 'own word added to cards');
click($('[data-act="cards-start"]'));
click($('[data-act="card-show"]'));
click($('[data-act="grade"][data-g="2"]'));
check(/Осталось: 12/.test($('#app').textContent), 'card graded, 12 left');
go('#/lesson/l02');
check(/Разминка: слова из прошлого ДЗ/.test($('#app').textContent), 'next lesson starts with warm-up on previous homework words');

// review session + listening lesson + mock
go('#/lesson/r1');
check($$('.ex').length > 0, 'review renders exercises (' + $$('.ex').length + ')');
const rv = $$('.ex')[0];
const rvKey = rv.dataset.key;
if (rv.querySelector('.opt')) {
  const e = w.PL_LESSONS.find((l) => l.id === rvKey.split(':')[0]).exercises[Number(rvKey.split(':')[1])];
  click(rv.querySelector(`.opt[data-i="${e.a === 0 ? 1 : 0}"]`));
} else if (rv.querySelector('.gap-in')) { rv.querySelector('.gap-in').value = 'zzz'; click(rv.querySelector('[data-act="gap"]')); }
else { rv.querySelectorAll('select').forEach((s) => { s.value = String((Number(s.dataset.row) + 1) % s.options.length === 0 ? 0 : (Number(s.dataset.row) + 1) % (s.options.length - 1)); }); click(rv.querySelector('[data-act="match"]')); }
const rvLink = rv.querySelector('.rule-links a[href^="#/lesson/l0"]');
check(!!rvLink && rvLink.target === '_blank', 'review: rule link opens lesson theory in new tab (' + (rvLink && rvLink.getAttribute('href')) + ')');
go(rvLink.getAttribute('href'));
check(!!$('#rule-focus'), 'opening rule link highlights rule in lesson theory');
go('#/lesson/l23');
check(!!$('[data-act="listen"]'), 'listening controls present');
const sEx = $$('.ex')[0];
const sE = w.PL_LESSONS.find((l) => l.id === 'l23').exercises[0];
click(sEx.querySelector(`.opt[data-i="${sE.a === 0 ? 1 : 0}"]`));
check(!!sEx.querySelector('[data-act="show-script"]') && /kwietnia/.test(sEx.textContent), 'listening mistake quotes recording + script button');
go('#/lesson/mock');
check(!!$('#timer') && $$('input[data-mock]').length === 10, 'mock tools present');
const inp = $$('input[data-mock]');
inp.forEach((el, i) => { el.value = el.dataset.f === 'got' ? '70' : '100'; el.dispatchEvent(new w.Event('input', { bubbles: true })); });
check(/готовы к экзамену/.test($('#calc-total').textContent), 'calculator pass');

// reading
go('#/reading');
check($$('.plan-row').length === w.PL_ARTICLES.length && w.PL_ARTICLES.length >= 32, 'reading list shows all ' + w.PL_ARTICLES.length + ' articles');
check(/Рекомендуем сейчас/.test($('#app').textContent), 'recommended article shown');
go('#/reading/a01');
check($$('#article-text .w').length > 100, 'article words are clickable (' + $$('#article-text .w').length + ')');
const wLub = $$('#article-text .w').find((s) => s.textContent === 'Lublinem');
click(wLub);
const pop = $('#wpop');
check(!pop.hidden && /Люблин/.test(pop.textContent) && /narzędnik/.test(pop.textContent) && /словарная форма/.test(pop.textContent), 'click word -> translation, lemma, grammar note');
check(wLub.classList.contains('looked') && /Lublinem|lublinem/.test($('#looked-list').textContent), 'looked word highlighted and listed');
click(pop.querySelector('[data-act="wp-add"]'));
check(!!JSON.parse(w.localStorage.getItem('polskiB1.v1')).cards['Lublin'], 'popover adds lemma to cards');
click($('h1'));
check(pop.hidden, 'click outside closes popover');
const wTemu = $$('#article-text .w').find((s) => s.textContent === 'temu');
click(wTemu);
check(/благодаря этому/.test(pop.textContent), 'article-specific gloss wins (temu = этому)');
// answer questions wrong once, then complete
const q0 = $$('.ex')[0];
click(q0.querySelector('.opt[data-i="1"]')); // answer "Fałsz" to a true statement
check(/К тексту/.test(q0.textContent) && /żyją = mieszkają/.test(q0.textContent), 'article question mistake explains with quote + jump to text');
click($('[data-act="article-done"]'));
check(/Прочитано/.test($('.done-bar').textContent), 'article marked as read');
go('#/reading/a08');
const wTemu8 = $$('#article-text .w').find((s) => s.textContent === 'temu');
click(wTemu8);
check(/назад/.test(pop.textContent), 'same word, other article -> other meaning (temu = назад)');
// lesson passage words clickable too
go('#/lesson/l22');
const pw = $$('#passage-sec .w').find((s) => s.textContent === 'Gdańsku');
check(!!pw, 'lesson passage words are clickable');
// homework contains article task for lesson 1 (completed above) and it was auto-closed
go('#/homework');
check(/Trzy pokolenia pod jednym dachem/.test($('#app').textContent), 'lesson 1 homework includes article task');

// interactive exam
if (HAS_EXAM) {
let EX = w.PL_EXAMS[0];
const fire = (el, type) => el.dispatchEvent(new w.Event(type, { bubbles: true }));
const setField = (f, v) => {
  const radio = $(`input[type="radio"][data-ef="${f}"][value="${v}"]`);
  if (radio) { radio.checked = true; fire(radio, 'change'); return; }
  const el = $(`[data-ef="${f}"]`);
  if (!el) throw new Error('field not found ' + f);
  el.value = v; fire(el, el.tagName === 'SELECT' ? 'change' : 'input');
};
function answerPart(key, wrongField) {
  go('#/exam/' + EX.id + '/' + key);
  const part = EX.parts.find((p) => p.key === key);
  part.tasks.forEach((t) => {
    (t.items || []).forEach((it, i) => {
      const f = t.id + '.' + i;
      if (t.type === 'mc') setField(f, String(it.a));
      else if (t.type === 'tf') setField(f, it.a ? 'T' : 'N');
      else if (t.type === 'letters') setField(f, it.a);
      else if (t.type === 'who') it.a.forEach((p, s) => setField(f + '.' + s, p));
      else if (t.type === 'open') setField(f, it.a[0]);
    });
    (t.gaps || []).forEach((g, i) => setField(t.id + '.' + i, Array.isArray(g.a) ? g.a[0] : g.a));
  });
  if (wrongField) setField(wrongField[0], wrongField[1]);
  click($('[data-act="x-check"]'));
}
go('#/exam/' + EX.id);
check($$('.plan-row').length === 5, 'exam overview lists 5 parts');
answerPart('S'); check(/30 \/ 30/.test($('.alert').textContent), 'listening all correct = 30/30');
check(!!$('audio.xaudio') && $('audio.xaudio').getAttribute('src') === 'materials/B1_2020_03.mp3', 'listening uses official MP3');
answerPart('C'); check(/30 \/ 30/.test($('.alert').textContent), 'reading all correct = 30/30');
answerPart('G', ['G1.0', 'książki']);
check(/29,5 \/ 30/.test($('.alert').textContent), 'grammar with one wrong gap = 29,5/30');
check(/książek/.test($('#task-G1').textContent) && !!$('#task-G1 a.xr[href*="gen-qty"]'), 'wrong exam gap shows correct form + rule link');
// self-override in open task
click($('[data-act="x-reset"]'));
answerPart('G', ['G6.0', 'Joanna obserwowała tego małego kota.']);
click($('#task-G6 [data-act="x-override"]'));
check(/30 \/ 30/.test($('.alert').textContent), 'open answer accepted via «мой ответ тоже верный»');
go('#/exam/' + EX.id + '/P');
setField('P.set', 'I');
setField('P.a', 'Dzień dobry, jestem zainteresowana zamianą mieszkania. Ile kosztuje i na którym piętrze? Czy możemy spotkać się w sobotę o 10?');
check(/2\d слов/.test($('[data-wc-ex="P.a"]').textContent), 'writing word counter in exam');
setField('P.c.task', '8'); setField('P.c.means', '7'); setField('P.c.correct', '6');
click($('[data-act="x-check"]'));
check(/21 \/ 30/.test($('.alert').textContent), 'writing self-assessment = 21/30');
go('#/exam/' + EX.id + '/M');
check((probed['materials/B1_test.pdf'] ? !!$('a[href="materials/B1_test.pdf#page=26"]') : !$('a[href^="materials/"]')) && !!$('[data-act="x-dialog"]'), 'speaking: photo link (if the PDF exists) + dialog simulation');
['t1', 't2', 't3', 'gram', 'lex', 'phon'].forEach((k, i) => setField('M.c.' + k, String([5, 5, 4, 6, 6, 3][i])));
click($('[data-act="x-check"]'));
check(/29 \/ 40/.test($('.alert').textContent), 'speaking self-assessment = 29/40');
go('#/exam/' + EX.id);
check(/Экзамен сдан/.test($('#app').textContent) && /140 \/ 160/.test($('#app').textContent), 'exam verdict: passed, 140/160');
check(!!JSON.parse(w.localStorage.getItem('polskiB1.v1')).papers['sample-2020'], 'full exam marks the paper as solved in archive');

// второй вариант экзамена (5_B1_test): все части правильно
EX = w.PL_EXAMS[1];
check(w.PL_EXAMS.filter((e) => (e.level || 'B1') === 'B1' && !e.source).length === 2 && EX.id === 'sample-early', 'second B1 exam variant is available');
go('#/resources');
check($$('.xcard a[href^="#/exam/sample-"]').filter((a) => !/a2/.test(a.getAttribute('href'))).length === 2, 'exam card offers both B1 variants');
['S', 'C', 'G'].forEach((k) => { answerPart(k); check(/30 \/ 30/.test($('.alert').textContent), 'variant 2: part ' + k + ' all correct = 30/30'); });
go('#/exam/' + EX.id + '/P');
setField('P.set', 'II');
check(probed['materials/5_B1_test.pdf'] ? !!$('a[href="materials/5_B1_test.pdf#page=22"]') : /не найдено/.test($('#app').textContent), 'variant 2 writing: story task shows the photo (or a hint if the PDF is missing)');
setField('P.c.task', '9'); setField('P.c.means', '8'); setField('P.c.correct', '7');
click($('[data-act="x-check"]'));
go('#/exam/' + EX.id + '/M');
['t1', 't2', 't3', 'gram', 'lex', 'phon'].forEach((k, i) => setField('M.c.' + k, String([6, 6, 5, 7, 7, 3][i])));
click($('[data-act="x-check"]'));
go('#/exam/' + EX.id);
check(/Экзамен сдан/.test($('#app').textContent) && /148 \/ 160/.test($('#app').textContent), 'variant 2 verdict: passed, 148/160');
check(!!JSON.parse(w.localStorage.getItem('polskiB1.v1')).papers['sample-early'], 'variant 2 marks its paper as solved in archive');
} else {
  go('#/resources');
  check(/только в локальной копии/.test($('#app').textContent), 'without exams.js the exam card explains where the interactive exam is');
}

// home stats + settings
go('#/');
check(/Готовность по частям экзамена/.test($('#app').textContent), 'part stats on home');
go('#/settings');
click($('[data-act="set-per"][data-n="2"]'));
click($('[data-act="set-save"]'));
const st = JSON.parse(w.localStorage.getItem('polskiB1.v1'));
check(st.profile.days.length === 2, 'frequency changed to 2/week');
go('#/resources');
check(/certyfikatpolski\.pl/.test($('#app').innerHTML), 'resources page');
check(/50%/.test($('#app').textContent) && !/60%/.test($('#app').textContent), 'exam info uses 50% threshold');
const paperCb = $('input[data-paper="2024-06"]');
check($$('input[data-paper]').length === 17 && $$('table.papers a[href$="transkrypcja.pdf"]').length === 3, 'past papers archive: 17 papers, 3 with keys');
paperCb.checked = true; paperCb.dispatchEvent(new w.Event('change', { bubbles: true }));
check(new RegExp('решено ' + (HAS_EXAM ? 3 : 1) + '/17').test($('#papers').textContent), 'marking a past paper as solved');

// ---- курс A1: переключение, план, урок со ссылкой на учебник, ДЗ, возврат на B1
go('#/settings');
click($('[data-act="set-track"][data-t="a1"]'));
check(/Pierwszy dzień w szkole/.test($('#app').textContent) && $('.brand b').textContent === 'A1', 'switch to A1: home shows A1 lesson 1, brand says A1');
go('#/plan');
check($$('.plan-row').length === 33, 'A1 plan: 26 lessons + 7 reviews (' + $$('.plan-row').length + ')');
go('#/lesson/k01');
check(HAS_A1_BOOK ? !!$('#resources-sec a[href="materials_a1/Iwona_Stempek_-_Krok_po_Kroku_Polski_A1_-_2010.pdf#page=1"]') : !!$('#resources-sec .res.off'),
  HAS_A1_BOOK ? 'A1 lesson links to textbook PDF page' : 'A1 lesson without textbook shows page numbers instead of a link');
const kEx = $$('.ex').find((e) => e.dataset.key === 'k01:2');
click(kEx.querySelector('.opt[data-i="0"]')); // «Cześć!» вместо «Dzień dobry!»
check(/Вежливо и по-дружески/.test(kEx.textContent) && !!kEx.querySelector('[data-act="to-rule"]'), 'A1 mistake shows A1 rule with in-page theory link');
click($('[data-act="complete"]'));
go('#/homework');
check(/Учебник, урок 1 \(стр\. 6–11\)/.test($('#app').textContent), 'A1 homework assigned with textbook pages');
check(/📗 Учебник/.test($('#app').textContent), 'A1 homework has textbook task');
go('#/settings');
click($('[data-act="set-track"][data-t="b1"]'));
check($('.brand b').textContent === 'B1' && !/Pierwszy dzień/.test($('#app').textContent), 'switch back to B1 keeps B1 progress');
go('#/homework');
check(/В других курсах открыто ещё 1 ДЗ \(«A1 с нуля»\)/.test($('#app').textContent), 'B1 homework page mentions open A1 homework');
// регрессия: урок другого курса по прямой ссылке не должен ломать страницу
const errBefore = errors.length;
go('#/lesson/k02');
check(errors.length === errBefore && /Cześć, skąd jesteś\?/.test($('#app').textContent) && /Это занятие из курса «A1 с нуля»/.test($('#app').textContent), 'opening an A1 lesson while on B1 works and offers to switch');
click($('.alert [data-act="set-track"][data-t="a1"]'));
check(w.location.hash === '#/lesson/k02' && $('.brand b').textContent === 'A1' && !/Это занятие из курса/.test($('#app').textContent), 'switching from a foreign lesson stays on that lesson');

// ---- регрессии аудита: курсы не смешиваются, ДЗ обновляется на месте, импорт очищается
go('#/');
const accA1 = ($('.parts').textContent.match(/верно \((\d+)\)/g) || []).join(' ');
// 1 ответ в уроке k01 (грамматика) + 1 ответ на вопрос к статье (чтение, общее для курсов); десятки ответов B1 не учитываются
check(accA1 === 'верно (1) верно (1)', 'A1 stats count only A1 answers (' + accA1 + ')');
go('#/homework');
const cbA1 = $('input[data-hwdone="k01"]');
cbA1.checked = true; cbA1.dispatchEvent(new w.Event('change', { bubbles: true }));
check(w.document.contains(cbA1) && /^1\//.test($('.hw .pill').textContent) && cbA1.closest('.task').classList.contains('task-done'), 'ticking a homework task updates in place (no re-render)');
check(/^\d{4}-\d\d-\d\d$/.test(JSON.parse(w.localStorage.getItem('polskiB1.v1')).homework.k01.due), 'A1 homework has a due date from the A1 plan');
go('#/settings');
click($('[data-act="set-track"][data-t="b1"]'));
go('#/lesson/l01');
click($('[data-act="uncomplete"]'));
go('#/');
check(/^0\s/.test($$('.card .big')[0].textContent.trim()), 'B1 week counter ignores A1 sessions (' + $$('.card .big')[0].textContent.trim() + ')');

// импорт копии с посторонним текстом в числовых полях
const evil = JSON.parse(w.localStorage.getItem('polskiB1.v1'));
evil.sessions.k01.score = { correct: '<img id="xss1">', total: 5 };
evil.homework.k01.tasks[0] = { quiz: '<img id="xss2">' };
go('#/settings');
const fileInput = $('input[data-act="import"]');
Object.defineProperty(fileInput, 'files', { value: [new w.File([JSON.stringify(evil)], 'backup.json', { type: 'application/json' })], configurable: true });
fileInput.dispatchEvent(new w.Event('change', { bubbles: true }));
setTimeout(() => {
  const st2 = JSON.parse(w.localStorage.getItem('polskiB1.v1'));
  check(st2.sessions.k01.score.correct === 0 && st2.homework.k01.tasks[0].quiz === 0, 'imported backup: non-numeric scores are neutralised');
  go('#/settings'); click($('[data-act="set-track"][data-t="a1"]')); go('#/plan'); go('#/homework');
  check(!w.document.getElementById('xss1') && !w.document.getElementById('xss2'), 'imported backup cannot inject markup');
  console.log(errors.length ? 'JS ERRORS: ' + errors.join('; ') : 'no JS errors');
  if (errors.length) process.exitCode = 1;
}, 300);
