const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
// Собственные тренировочные экзамены A2 (js/data/exams_own.js) — публикуются, работают без exams.js и без записей.
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src=.*<\/script>/g, '');
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };
const day = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

check(/<script src="js\/data\/exams_own\.js"><\/script>/.test(fs.readFileSync(path.join(root, 'index.html'), 'utf8')), 'index.html loads exams_own.js');
const dom = new JSDOM(html, { url: 'https://example.github.io/polski/', runScripts: 'outside-only', pretendToBeVisual: true });
const w = dom.window;
const errors = [];
w.addEventListener('error', (e) => errors.push(e.message));
w.confirm = () => true;
w.scrollTo = () => {};
w.Element.prototype.scrollIntoView = function () {};
w.localStorage.setItem('polskiB1.v1', JSON.stringify({ v: 1, profile: { name: 'T', track: 'a2', days: [1, 3, 5], examDate: '', startDate: day(), createdAt: day() }, answers: {} }));
// как на сайте: exams.js нет
['resources', 'rules', 'dictionary', 'articles', 'exams_own', 'wordlists', 'lessons', 'a1', 'a2', 'practice', 'topics'].forEach((f) => w.eval(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8')));
w.eval(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
const $ = (s) => w.document.querySelector(s);
const $$ = (s) => Array.from(w.document.querySelectorAll(s));
const click = (el) => { if (!el) throw new Error('element not found'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const go = (h) => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
const set = (el, v) => { el.value = v; el.dispatchEvent(new w.Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })); };
const radio = (f, v) => { const r = $('input[data-ef="' + f + '"][value="' + v + '"]'); r.checked = true; r.dispatchEvent(new w.Event('change', { bubbles: true })); };
const st = () => JSON.parse(w.localStorage.getItem('polskiB1.v1'));

const own = w.PL_EXAMS.filter((e) => e.source === 'own');
check(own.length === 3 && own.every((e) => e.level === 'A2' && !e.audio) && w.PL_EXAMS.length === 3, '3 own A2 exams, no official ones on the published site');
check(!/materials|\.mp3|\.pdf|\.jpg/.test(fs.readFileSync(path.join(root, 'js/data/exams_own.js'), 'utf8')), 'own exams reference no local files');

go('#/resources');
check(/Уровень A2 · тренировочные/.test($('#app').textContent) && $$('a[href^="#/exam/own-a2-"]').length === 3, 'resources: group with 3 training exams');
check(/только в локальной копии/.test($('#app').textContent) && !$('a[href^="materials"]'), 'official exams noted as local-only, no local links');

own.forEach((ex) => {
  go('#/exam/' + ex.id);
  check(/Тренировочный экзамен A2/.test($('#app').textContent) && /не материалы Komisji/.test($('#app').textContent), ex.id + ': overview credits the app, not Komisja');
  ['S', 'C'].forEach((k) => {
    const part = ex.parts.find((p) => p.key === k);
    go('#/exam/' + ex.id + '/' + k);
    if (k === 'S') check(!$('audio.xaudio') && $$('[data-act="x-play"]').length === 5, ex.id + ': listening without a recording, 5 «Озвучить» buttons');
    part.tasks.forEach((t) => {
      if (t.type === 'mc') t.items.forEach((it, i) => radio(t.id + '.' + i, String(it.a)));
      else if (t.type === 'tf') t.items.forEach((it, i) => radio(t.id + '.' + i, it.a ? 'T' : 'N'));
      else if (t.type === 'letters') t.items.forEach((it, i) => set($('select[data-ef="' + t.id + '.' + i + '"]'), it.a));
      else if (t.type === 'gapsel' || t.type === 'gapbank') t.gaps.forEach((g, i) => set($('select[data-ef="' + t.id + '.' + i + '"]'), g.a));
      else if (t.type === 'open') t.items.forEach((it, i) => set($('input[data-ef="' + t.id + '.' + i + '"]'), it.a[0]));
    });
    const openT = part.tasks.find((t) => t.type === 'open' && t.items.some((x) => x.pre));
    if (openT) check($('#task-' + openT.id).textContent.includes(openT.items.find((x) => x.pre).pre), ex.id + ' ' + k + ': text before the answer field (pre) is shown');
    click($('[data-act="x-check"]'));
    check(st().exams[ex.id].checked[k].points === 30, ex.id + ' ' + k + ': answers by the key → 30/30');
  });
  go('#/exam/' + ex.id + '/M');
  const m2 = ex.parts[3].tasks[1];
  check(!!$('.scene') && $('.scene').textContent.includes(m2.scene.slice(0, 30)) && !!$('[data-act="x-dialog"]'), ex.id + ': speaking shows the photo scene in words and the dialog');
});

check(errors.length === 0, 'no JS errors' + (errors.length ? ': ' + errors.join('; ') : ''));
