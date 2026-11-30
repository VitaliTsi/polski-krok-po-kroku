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

const data = ['js/data/resources.js', 'js/data/rules.js', 'js/data/dictionary.js', 'js/data/articles.js', 'js/data/wordlists.js', 'js/data/lessons.js', 'js/data/a1.js'];
data.forEach((f) => w.eval(fs.readFileSync(path.join(root, f), 'utf8')));
// ошибка в упражнении-выборе урока 1 → правило должно появиться в «слабых местах»
const L1 = w.PL_LESSONS[0];
const wi = L1.exercises.findIndex((e) => e.type === 'choice' && e.part === 'G' && e.r);
const wrongKey = 'l01:' + wi, wrongRule = L1.exercises[wi].r;
const day = new Date().toISOString().slice(0, 10);
w.localStorage.setItem('polskiB1.v1', JSON.stringify({
  v: 1, profile: { name: 'T', track: 'b1', days: [1, 3, 5], examDate: '', startDate: day, createdAt: day },
  answers: { [wrongKey]: { ok: false, at: day } },
  // испорченные данные практики не должны ломать страницу
  practice: { dict: [{ date: '<img src=x onerror=alert(1)>', ok: 'x' }, 'junk'], gaps: { a01: { date: 'bad' } }, titles: null },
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

check(errors.length === 0, 'no JS errors' + (errors.length ? ': ' + errors.join('; ') : ''));
