const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
// Практика: слабые места, диктант, задания на чтение в формате экзамена, режим аудирования статьи.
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

const data = ['js/data/resources.js', 'js/data/rules.js', 'js/data/dictionary.js', 'js/data/articles.js', 'js/data/wordlists.js', 'js/data/lessons.js', 'js/data/a1.js', 'js/data/a2.js', 'js/data/practice.js'];
data.forEach((f) => w.eval(fs.readFileSync(path.join(root, f), 'utf8')));
// ошибка в упражнении-выборе урока 1 → правило должно появиться в «слабых местах»
const L1 = w.PL_LESSONS[0];
const wi = L1.exercises.findIndex((e) => e.type === 'choice' && e.part === 'G' && e.r);
const wrongKey = 'l01:' + wi, wrongRule = L1.exercises[wi].r;
// местная дата, как в приложении (toISOString дал бы UTC — тест падал бы после полуночи)
const day = (() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })();
w.localStorage.setItem('polskiB1.v1', JSON.stringify({
  v: 1, profile: { name: 'T', track: 'b1', days: [1, 3, 5], examDate: '', startDate: day, createdAt: day },
  answers: { [wrongKey]: { ok: false, at: day } },
  // испорченные данные практики не должны ломать страницу
  practice: { dict: [{ date: '<img src=x onerror=alert(1)>', ok: 'x' }, 'junk'], gaps: { a01: { date: 'bad' } }, titles: null, speak: { 'sp-topic-1': '<b>x</b>' }, write: { 'w-short-1': { text: 42 } }, gram: { cases: { ok: '<i>', total: 'x' } } },
}));
w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));

const $ = (s) => w.document.querySelector(s);
const $$ = (s) => Array.from(w.document.querySelectorAll(s));
const click = (el) => { if (!el) throw new Error('element not found'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const ruleTitle = w.PL_RULES[wrongRule].title;

// главная и меню
go('#/');
check(!!$('#nav a[href="#/practice"]'), 'nav has «Практика»');
check(/правило с ошибками/.test($('#home-practice').textContent) && $('#home-practice').textContent.includes(ruleTitle), 'home card shows the weak rule');

// слабые места
go('#/practice');
check(/Мои слабые места/.test($('#app').textContent) && $('#weak').textContent.includes(ruleTitle), 'practice page lists the weak rule');
check(!$('#app').innerHTML.includes('<img'), 'corrupted practice history is dropped');
check(!!$('a[href="#/practice/rule/' + encodeURIComponent(wrongRule) + '"]'), 'rule has a «Тренировать» link');
go('#/practice/rule/' + encodeURIComponent(wrongRule));
const first = $$('.ex')[0];
check(first && first.dataset.key === wrongKey, 'training starts with the exercise answered wrongly');
click(first.querySelector('.opt[data-i="' + L1.exercises[wi].a + '"]'));
check(first.classList.contains('ok'), 'correct answer accepted in training');
go('#/practice');
check(!$('#weak').textContent.includes(ruleTitle), 'after a correct answer the rule leaves the weak list');

// диктант: фразы статьи a01 по порядку
go('#/practice/dictation/a01');
check(!!$('#d-in') && /фраза 1 из 8/.test($('#app').textContent), 'dictation shows phrase 1 of 8');
const typeAndCheck = (text) => { $('#d-in').value = text; click($('[data-act="d-check"]')); };
typeAndCheck('rodzina nowakow mieszka w duzym domu pod lublinem');
check($$('.d-pl').length === 2 && /Верно 6 из 8/.test($('#d-res').textContent), 'missing Polish letters are marked separately (2), 6/8 correct');
check(/Польские буквы/.test($('#d-res').textContent), 'diacritics hint shown');
click($('[data-act="d-next"]'));
typeAndCheck('Pod jednym dachem żyją trzy pokolenia dziadkowie rodzice i dwoje dzieci');
check(/100%/.test($('#d-res').textContent), 'exact answer → 100% (punctuation ignored)');
click($('[data-act="d-next"]'));
typeAndCheck('Pan Adam pracuje jako kierowca a jego rzona Ewa nauczycielką w szkole podstawowej');
check($$('.d-ortho').length === 1 && $$('.d-miss').length === 1, 'rz/ż error marked as spelling, missing word marked');
check(/Орфография/.test($('#d-res').textContent), 'spelling hint shown');
for (let k = 3; k < 8; k++) { click($('[data-act="d-next"]')); click($('[data-act="d-giveup"]')); }
click($('[data-act="d-next"]'));
check(/Диктант: итоги/.test($('#app').textContent), 'dictation summary shown');
click($('[data-act="d-cards"]'));
check(Object.keys(JSON.parse(w.localStorage.getItem('polskiB1.v1')).cards).length > 0, 'words with mistakes added to cards');
go('#/practice');
check(/Последний: сегодня/.test($('#app').textContent), 'dictation result saved in history');

// Zadanie III: фрагменты
go('#/practice/gaps/a05');
const sels = $$('.gap-sel'), frags = $$('.frags li');
check(sels.length >= 3 && frags.length === sels.length + 1, 'gap task: ' + sels.length + ' gaps, one extra fragment');
const a05 = w.PL_ARTICLES.find((a) => a.id === 'a05');
const own = frags.filter((li) => a05.text.includes(li.querySelector('span').textContent)).sort((x, y) => a05.text.indexOf(x.querySelector('span').textContent) - a05.text.indexOf(y.querySelector('span').textContent));
check(own.length === sels.length, 'removed sentences come from the article, the extra one does not');
const passage = $('.gap-text').textContent;
check(own.every((li) => !passage.includes(li.querySelector('span').textContent)), 'removed sentences are not visible in the text');
sels.forEach((s, k) => { s.value = own[k].dataset.letter; });
click($('[data-act="gap-check"]'));
check($$('.gap-sel.right').length === sels.length && /из/.test($('#gap-result').textContent), 'all gaps correct → full score');
check($$('.frags li.extra').length === 1, 'extra fragment highlighted');

// Zadanie IV: заголовки
go('#/practice/titles');
const tsel = $$('.title-sel'), cards = $$('.frag-card');
check(tsel.length === 6 && cards.length === 7, 'titles task: 6 headlines, 7 fragments');
tsel.forEach((s) => { s.value = cards.find((c) => c.dataset.aid === s.dataset.t).dataset.letter; });
tsel[0].value = cards.find((c) => c.dataset.aid !== tsel[0].dataset.t).dataset.letter; // одна ошибка
click($('[data-act="title-check"]'));
check($$('.title-sel.right').length === 5 && $$('.title-sel.wrong').length === 1, 'titles graded: 5 right, 1 wrong');
check($$('.frag-card.extra').length === 1, 'extra fragment marked');
const headline = w.PL_ARTICLES.find((a) => a.id === tsel[1].dataset.t).headline;
check($('.title-row').parentElement.textContent.includes(headline), 'paraphrased headlines are shown');
// перевод слова во фрагменте берётся из словаря его статьи
click(cards[0].querySelector('.w'));
check(!$('#wpop').hidden, 'word in a fragment is translatable');

// режим аудирования статьи
go('#/reading/a01');
click($('[data-act="listen-mode"]'));
check($('#article-text').classList.contains('listen-only') && /Показать текст/.test($('[data-act="listen-mode"]').textContent), 'article listening mode hides the text');

// ---------------- данные практики
const PR = w.PL_PRACTICE, RULES = w.PL_RULES;
const st = () => JSON.parse(w.localStorage.getItem('polskiB1.v1'));
const g = PR.grammar;
const rulesUsed = g.caseFrames.map((f) => f.r).filter(Boolean).concat(['acc-fem', 'acc-masc-anim', 'acc-inanim', 'num-234', 'num-5', 'num-dwie', 'past-form', 'past-mo', 'past-irr', 'asp-ndk', 'asp-dk', 'comp-form', 'comp-irr']);
check(rulesUsed.every((r) => RULES[r]), 'every grammar rule referenced by the generator exists');
check(g.caseFrames.every((f) => g.nouns.filter((n) => f.tags.some((t) => n.tags.includes(t))).length >= 2), 'every case frame has at least 2 matching nouns');
check(g.nouns.every((n) => ['gen', 'dat', 'acc', 'ins', 'loc'].every((c) => n[c])), 'every noun has all 5 oblique forms');
check(new Set(PR.speaking.map((x) => x.id)).size === PR.speaking.length && new Set(PR.writing.map((x) => x.id)).size === PR.writing.length, 'speaking/writing ids are unique');

// ---------------- главная практики после испорченных данных
go('#/practice');
check(/Говорение/.test($('#app').textContent) && /Письмо/.test($('#app').textContent) && /Тренажёр грамматики/.test($('#app').textContent), 'practice hub shows speaking, writing and grammar');
check(!$('#app').innerHTML.includes('<i>') && !/NaN/.test($('#app').textContent), 'corrupted speak/write/gram data are dropped');

// ---------------- тренажёр грамматики
go('#/practice/grammar/cases');
const gx = $$('.ex');
check(gx.length === 10, 'grammar trainer gives 10 exercises');
// правильный ответ восстанавливаем по таблице форм: шаблон + существительное
const expectCase = (text) => {
  for (const f of g.caseFrames) for (const n of g.nouns) {
    if (f.tags.some((t) => n.tags.includes(t)) && f.t.replace('___', '___ (' + n.nom + ')').replace('___', '') === text) return n[f.c];
  }
  return null;
};
const firstGap = gx[0];
const expected = expectCase(firstGap.querySelector('.gap-line').textContent);
check(!!expected, 'generated sentence matches a frame and a noun from the table');
firstGap.querySelector('input').value = expected;
click(firstGap.querySelector('[data-act="gap"]'));
check(firstGap.classList.contains('ok'), 'correct form accepted (' + expected + ')');
gx[1].querySelector('input').value = 'xxx';
click(gx[1].querySelector('[data-act="gap"]'));
check(gx[1].classList.contains('bad') && /правильно/.test(gx[1].textContent) && !!gx[1].querySelector('.rule'), 'wrong form → correct answer and rule card shown');
const gs = st().practice.gram.cases;
check(gs && gs.total === 2 && gs.ok === 1, 'grammar stats counted per topic (1/2)');
check(!Object.keys(st().answers).some((k) => k.startsWith('gx')), 'generated exercises are not stored as individual answers');
for (const topic of ['numbers', 'past', 'aspect', 'comp', 'mix']) {
  go('#/practice/grammar/' + topic);
  check($$('.ex').length === 10, 'grammar topic «' + topic + '» renders 10 exercises');
}

// ---------------- письмо
go('#/practice/writing');
check($$('.plan-row').length === PR.writing.length, 'writing list shows all tasks');
// образец каждого задания проходит собственную автопроверку
for (const t of PR.writing) {
  go('#/practice/writing/' + t.id);
  $('#w-text').value = t.model;
  click($('[data-act="w-check"]'));
  const lis = $$('.w-checks li');
  check(lis.length > 0 && lis.every((li) => li.classList.contains('ok')), 'model text passes all checks: ' + t.id + (lis.every((li) => li.classList.contains('ok')) ? '' : ' → ' + lis.filter((li) => !li.classList.contains('ok')).map((li) => li.textContent.trim()).join(' | ')));
}
go('#/practice/writing/w-long-1');
$('#w-text').value = 'Kupilem ekspres do kawy w waszym sklepie. Niestety on nie dziala. Prosze o zwrot pieniedzy jak najszybciej.';
$('#w-text').dispatchEvent(new w.Event('input', { bubbles: true }));
click($('[data-act="w-check"]'));
const res = $('#w-res').textContent;
check(/❌ Объём/.test(res) && /❌ Обращение/.test(res) && /❌ Польские буквы/.test(res), 'short informal text: volume, greeting and Polish letters flagged');
// LanguageTool — с подставным ответом, без настоящего запроса
let sent = null;
w.fetch = async (url, opt) => { sent = { url, body: String(opt.body) }; return { ok: true, json: async () => ({ matches: [{ message: 'Возможная опечатка', context: { text: 'Kupilem ekspres', offset: 0, length: 7 }, replacements: [{ value: 'Kupiłem' }] }] }) }; };

// ---------------- говорение
go('#/practice/speaking');
check($$('.plan-row').length === PR.speaking.length, 'speaking list shows all tasks');
go('#/practice/speaking/sp-photo-1');
check(!!$('.scene') && $$('.sp-q li').length === 3 && !!$('[data-act="sp-talk"]') && !!$('.rec'), 'photo task: scene, 3 questions, timer and recorder');
click($('[data-act="sp-prep"]'));
check($('#sp-time').textContent === '1:00' && /Подготовка/.test($('#sp-phase').textContent), 'preparation timer started');
click($('[data-act="sp-done"]'));
check(st().practice.speak['sp-photo-1'] === day, 'speaking task marked done');
go('#/practice/speaking/sp-sit-1');
check(/Reklamacja/.test($('h1').textContent) && !!$('.sp-task') && $('details.model').textContent.includes('paragon'), 'situation task with model answer');

(async () => {
  await new Promise((r) => setTimeout(r, 450));
  check(st().practice.write['w-long-1'].text.startsWith('Kupilem'), 'writing draft saved on input');
  go('#/practice/writing/w-long-1');
  check($('#w-text').value.startsWith('Kupilem'), 'draft restored when the task is reopened');
  await new Promise((r) => setTimeout(r, 0)); // jsdom сам присылает ещё одно hashchange — ждём, пока страница отрисуется окончательно
  click($('[data-act="w-lt"]'));
  await new Promise((r) => setTimeout(r, 50));
  check(sent && /languagetool\.org/.test(sent.url) && /language=pl-PL/.test(sent.body), 'LanguageTool called only on click, with pl-PL');
  check($('#w-lt mark') && $('#w-lt mark').textContent === 'Kupilem' && /Kupiłem/.test($('#w-lt').textContent), 'LanguageTool remarks shown with the suggestion');
  check(errors.length === 0, 'no JS errors' + (errors.length ? ': ' + errors.join('; ') : ''));
})();
