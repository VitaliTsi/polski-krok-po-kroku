/* Polski B1 — подготовка к państwowy egzamin certyfikatowy.
   Без зависимостей и сборки. Прогресс хранится в localStorage браузера. */
(function () {
  'use strict';

  const LESSONS = window.PL_LESSONS;
  const A1 = window.PL_A1 || { lessons: [] };
  // курсы: B1 — подготовка к экзамену, A1 — с нуля по программе «Polski krok po kroku A1»
  const A2 = window.PL_A2 || { lessons: [] };
  // курсы: exam — описание государственного экзамена уровня (у A1 экзамена нет)
  const TRACKS = {
    b1: { label: 'B1', name: 'Экзамен B1', icon: '🎯', desc: 'Подготовка к государственному сертификационному экзамену B1', lessons: LESSONS, reviewPrefix: 'r', exam: window.PL_EXAM },
    a2: { label: 'A2', name: 'Экзамен A2', icon: '📘', desc: 'Подготовка к государственному экзамену A2: 20 уроков по требованиям экзамена', lessons: A2.lessons, reviewPrefix: 'mr', exam: window.PL_EXAM_A2 },
    a1: { label: 'A1', name: 'A1 с нуля', icon: '🌱', desc: 'Базовый курс по программе учебника «Polski krok po kroku A1»', lessons: A1.lessons, reviewPrefix: 'kr', exam: null },
  };
  if (!A2.lessons.length) delete TRACKS.a2;
  const ALL_LESSONS = Object.values(TRACKS).flatMap((t) => t.lessons);
  const trackExam = (t) => (TRACKS[t] && TRACKS[t].exam) || null;
  const RESOURCES = window.PL_RESOURCES;
  const EXAM = window.PL_EXAM;
  const R = window.PL_R;
  const RULES = window.PL_RULES || {};
  // Локальные материалы (materials/, materials_a1/, materials_b1/) не публикуются: они есть только при запуске с этого компьютера или из домашней сети
  // На опубликованном сайте их нет вовсе; в скачанной копии они есть, только если человек положил их сам.
  // Поэтому наличие каждого файла проверяется (probeLocalFiles), а ссылки показываются только на найденные.
  const LOCAL_HOST = location.protocol === 'file:' || /^(localhost$|127\.|192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);
  const isLocalOnly = (url) => /^materials(_a1|_b1)?\//.test(String(url || ''));
  const fileKey = (url) => String(url || '').split('#')[0];
  const FILES_KEY = 'polskiB1.files';
  const fileAvail = (() => { try { return JSON.parse(sessionStorage.getItem(FILES_KEY)) || {}; } catch (e) { return {}; } })();
  const hasFile = (url) => fileAvail[fileKey(url)] === true;
  // в именах файлов комплекта A2 есть пробелы — кодируем для href/src
  const fileUrl = (path, page) => encodeURI(path) + (page ? '#page=' + page : '');
  const KPK2 = (window.PL_A2 && window.PL_A2.kpk) || null;
  const kHas = (path) => hasFile(fileUrl(path));
  const kpkTable = (n) => ({ title: 'Таблица ' + n + ': ' + KPK2.tableNames[n - 1], url: fileUrl(KPK2.tables, 2 * n + 2), note: 'Tablice gramatyczne (папка materials_a2)' });
  const kpkReaderRes = (bi, si) => { const b = KPK2.readers[bi], st = b.stories[si]; return { title: 'Czytaj krok po kroku ' + (bi + 1) + ': «' + st[0] + '»', url: fileUrl(b.file, st[1] + b.off), note: 'Рассказ ' + (si + 1) + ', стр. ' + st[1] + ' книги; упражнения — сразу после текста, ключ — на стр. ' + b.key }; };
  const PASS = (EXAM.passPct || 50) / 100; // порог сдачи каждой части экзамена B1
  const DICT = window.PL_DICT || {};
  const WORDLISTS = window.PL_WORDLISTS || {};
  const ARTICLES = (window.PL_ARTICLES || []).slice().sort((a, b) => a.after - b.after);
  const ARTICLE_BY_ID = Object.fromEntries(ARTICLES.map((a) => [a.id, a]));
  const LEVELS = [['A2', 'Уровень A2'], ['A2+', 'Разминка — A2+'], ['B1', 'Уровень экзамена — B1'], ['B1+', 'С запасом — B1+']];
  // словарь для клика по слову: глоссарии всех статей + слова из уроков
  const GLOBAL_GLOSS = {};
  ARTICLES.forEach((a) => Object.keys(a.gloss).forEach((k) => { if (!(k in GLOBAL_GLOSS)) GLOBAL_GLOSS[k] = a.gloss[k]; }));
  ALL_LESSONS.forEach((l) => (l.vocab || []).concat(WORDLISTS[l.id] || []).forEach(([pl, ru]) => {
    const k = pl.toLowerCase();
    if (/^\p{L}+$/u.test(k) && !(k in GLOBAL_GLOSS)) GLOBAL_GLOSS[k] = pl + '|' + ru;
  }));

  const STORE_KEY = 'polskiB1.v1';
  const PART_NAMES = { S: 'Rozumienie ze słuchu', C: 'Rozumienie tekstów', G: 'Poprawność gramatyczna', P: 'Pisanie', M: 'Mówienie' };
  const PART_RU = { S: 'Аудирование', C: 'Чтение', G: 'Грамматика', P: 'Письмо', M: 'Говорение' };
  const PART_ORDER = ['S', 'C', 'G', 'P', 'M'];
  const DOW = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];
  const SUGGEST_DAYS = { 1: [6], 2: [2, 5], 3: [1, 3, 5], 4: [1, 2, 4, 5], 5: [1, 2, 3, 4, 5], 6: [1, 2, 3, 4, 5, 6], 7: [0, 1, 2, 3, 4, 5, 6] };
  const REVIEW_EVERY = 4;
  const SRS_DAYS = [0, 1, 2, 4, 8, 16, 32];
  const HW_ICON = { write: '✍️', speak: '🎙️', listen: '🎧', read: '📖', vocab: '🗂️', article: '📰', words: '📚', book: '📗' };
  const HW_LABEL = { write: 'Письмо', speak: 'Говорение', listen: 'Аудирование', read: 'Чтение', vocab: 'Слова', article: 'Статья', words: 'Новые слова', book: 'Учебник' };

  // ---------------------------------------------------------------- даты
  const pad = (n) => String(n).padStart(2, '0');
  const ds = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const pd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = () => ds(new Date());
  const addDays = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ds(d); };
  const dow = (s) => pd(s).getDay();
  const diffDays = (a, b) => Math.round((pd(b) - pd(a)) / 86400000);
  const weekStart = (s) => { const d = pd(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return ds(d); };
  const fmtDate = (s, opts) => pd(s).toLocaleDateString('ru-RU', opts || { weekday: 'short', day: 'numeric', month: 'short' });
  const relDate = (s) => {
    const n = diffDays(today(), s);
    if (n === 0) return 'сегодня';
    if (n === 1) return 'завтра';
    if (n === -1) return 'вчера';
    return fmtDate(s);
  };
  const plural = (n, one, few, many) => {
    const a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return many;
    if (b === 1) return one;
    if (b >= 2 && b <= 4) return few;
    return many;
  };

  // ---------------------------------------------------------------- утилиты
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const stripPl = (s) => s.replace(/[ąćęłńóśźż]/g, (c) => ({ ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z' }[c]));
  const norm = (s) => String(s).toLowerCase().replace(/[.,!?;:«»"]/g, ' ').replace(/\s+/g, ' ').trim();
  const words = (s) => (String(s).trim().match(/[\p{L}\p{N}'-]+/gu) || []).length;
  const fmtSec = (sec) => { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + pad(sec % 60); };

  function toast(msg, ms) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => { el.hidden = true; }, ms || 3500);
  }

  // ---------------------------------------------------------------- состояние
  function defaults() {
    return { v: 1, profile: null, sessions: {}, answers: {}, homework: {}, cards: {}, mock: {}, reading: {}, mt: {}, papers: {}, exams: {}, daily: null, practice: { dict: [], gaps: {}, titles: [] }, settings: { cardDir: 'pl', dailyWords: 5 } };
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const s = Object.assign(defaults(), JSON.parse(raw));
        s.settings = Object.assign(defaults().settings, s.settings);
        return sanitize(s);
      }
    } catch (e) { /* повреждённые данные — начинаем заново */ }
    return defaults();
  }
  // данные из localStorage и резервных копий: числа приводим к числам, чтобы в разметку не попал посторонний текст
  function sanitize(s) {
    const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
    const fixScore = (o) => { if (o && o.score) o.score = { correct: num(o.score.correct), total: num(o.score.total) }; };
    Object.values(s.sessions || {}).forEach(fixScore);
    Object.values(s.reading || {}).forEach(fixScore);
    Object.values(s.homework || {}).forEach((h) => Object.values((h && h.tasks) || {}).forEach((t) => { if (t && t.quiz != null) t.quiz = num(t.quiz); }));
    Object.values(s.exams || {}).forEach((e) => Object.values((e && e.checked) || {}).forEach((c) => { c.points = num(c.points); c.max = num(c.max); }));
    Object.values(s.exams || {}).forEach((e) => {
      if (!e || typeof e !== 'object') return;
      e.history = Array.isArray(e.history) ? e.history.filter((h) => h && /^\d{4}-\d{2}-\d{2}$/.test(h.date)).map((h) => ({ date: h.date, total: num(h.total), max: num(h.max), passed: !!h.passed, minutes: num(h.minutes) })) : [];
      e.full = e.full && typeof e.full === 'object' ? { started: num(e.full.started), done: !!e.full.done } : null;
      e.recorded = !!e.recorded;
    });
    Object.values(s.cards || {}).forEach((c) => { c.box = num(c.box); });
    if (s.daily && (typeof s.daily !== 'object' || !Array.isArray(s.daily.words))) s.daily = null;
    if (s.daily) { s.daily.words = s.daily.words.filter((x) => typeof x === 'string'); if (s.daily.quiz != null) s.daily.quiz = num(s.daily.quiz); }
    // результаты практики: только даты и числа
    const p = s.practice && typeof s.practice === 'object' ? s.practice : {};
    const fixRes = (x) => (x && typeof x.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x.date) ? { date: x.date, mode: typeof x.mode === 'string' ? x.mode.slice(0, 20) : '', ok: num(x.ok), total: num(x.total) } : null);
    const list = (v) => (Array.isArray(v) ? v.map(fixRes).filter(Boolean) : []);
    const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
    const okDate = (d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d);
    // дата экзамена у каждого курса своя; profile.examDate — дата текущего курса
    if (s.profile && typeof s.profile === 'object') {
      const ed = s.profile.examDates && typeof s.profile.examDates === 'object' ? s.profile.examDates : {};
      s.profile.examDates = Object.fromEntries(Object.entries(ed).filter(([k, d]) => ['a1', 'a2', 'b1'].includes(k) && (d === '' || okDate(d))));
      if (!(s.profile.track in s.profile.examDates)) s.profile.examDates[s.profile.track || 'b1'] = okDate(s.profile.examDate) ? s.profile.examDate : '';
    }
    // очередь ошибок; при первом запуске новой версии в неё попадают уже сделанные ошибки
    if (!s.mistakes || typeof s.mistakes !== 'object' || Array.isArray(s.mistakes)) {
      s.mistakes = {};
      Object.entries(s.answers || {}).forEach(([k, a]) => { if (a && a.ok === false) s.mistakes[k] = { box: 0, due: today() }; });
    } else s.mistakes = Object.fromEntries(Object.entries(s.mistakes).filter(([, m]) => m && okDate(m.due)).map(([k, m]) => [k, { box: num(m.box), due: m.due }]));
    s.notebook = { log: (s.notebook && Array.isArray(s.notebook.log) ? s.notebook.log : []).filter((x) => x && okDate(x.date) && ['copy', 'dictation', 'writing', 'grammar', 'words'].includes(x.type)).map((x) => ({ date: x.date, type: x.type, mistakes: x.mistakes == null ? null : num(x.mistakes) })).slice(-200) };
    s.examday = Object.fromEntries(Object.entries(s.examday && typeof s.examday === 'object' ? s.examday : {}).filter(([k, v]) => /^[a-z0-9]+\.[a-z0-9]+$/.test(k) && v === true));
    s.listen = (Array.isArray(s.listen) ? s.listen : []).filter((x) => x && okDate(x.date)).map((x) => ({ date: x.date, src: String(x.src || '').slice(0, 200), minutes: Math.min(600, num(x.minutes)), summary: String(x.summary || '').slice(0, 600), words: String(x.words || '').slice(0, 600) })).slice(-300);
    s.reports = (Array.isArray(s.reports) ? s.reports : []).filter((r) => r && okDate(r.date) && typeof r.text === 'string').map((r) => ({ date: r.date, key: String(r.key || '').slice(0, 80), place: String(r.place || '').slice(0, 300), text: r.text.slice(0, 1000) })).slice(-200);
    s.achv = Object.fromEntries(Object.entries(s.achv && typeof s.achv === 'object' ? s.achv : {}).filter(([k, d]) => /^[a-z0-9-]+$/.test(k) && okDate(d)));
    s.stats = { fixed: num(s.stats && s.stats.fixed) };
    if (s.placement) s.placement = okDate(s.placement.date) ? { date: s.placement.date, A1: num(s.placement.A1), A2: num(s.placement.A2), B1: num(s.placement.B1), rec: ['a1', 'a2', 'b1'].includes(s.placement.rec) ? s.placement.rec : 'b1' } : null;
    s.practice = {
      dict: list(p.dict), titles: list(p.titles),
      gaps: Object.fromEntries(Object.entries(obj(p.gaps)).map(([k, v]) => [k, fixRes(v)]).filter(([, v]) => v)),
      speak: Object.fromEntries(Object.entries(obj(p.speak)).filter(([, d]) => okDate(d))),
      write: Object.fromEntries(Object.entries(obj(p.write)).filter(([, v]) => v && typeof v.text === 'string').map(([k, v]) => [k, { text: v.text.slice(0, 6000), date: okDate(v.date) ? v.date : '', ok: num(v.ok), total: num(v.total) }])),
      gram: Object.fromEntries(Object.entries(obj(p.gram)).map(([k, v]) => [k, { ok: num(v && v.ok), total: num(v && v.total) }])),
    };
    return s;
  }
  let state = load();
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { toast('Не удалось сохранить прогресс (localStorage недоступен)'); }
  }

  // ---------------------------------------------------------------- курс и расписание
  function buildSessions(trackKey) {
    const tr = TRACKS[trackKey];
    const out = [];
    let n = 0, r = 0, batch = [];
    for (const l of tr.lessons) {
      if (l.special === 'mock') { out.push({ id: l.id, kind: 'mock', lesson: l, title: l.title, track: trackKey }); continue; }
      n++;
      out.push({ id: l.id, kind: 'lesson', lesson: l, num: n, title: 'Урок ' + n + '. ' + l.title, track: trackKey });
      batch.push({ l, num: n });
      if (n % REVIEW_EVERY === 0 || n === tr.lessons.filter((x) => !x.special).length) {
        r++;
        out.push({ id: tr.reviewPrefix + r, kind: 'review', num: r, from: batch.map((b) => b.l), track: trackKey, title: 'Повторение ' + r + ' (уроки ' + batch[0].num + '–' + batch[batch.length - 1].num + ')' });
        batch = [];
      }
    }
    return out;
  }
  const SESSIONS_BY_TRACK = Object.fromEntries(Object.keys(TRACKS).map((k) => [k, buildSessions(k)]));
  const SESSION_BY_ID = Object.fromEntries(Object.values(SESSIONS_BY_TRACK).flat().map((s) => [s.id, s]));
  const sidTrack = (sid) => (SESSION_BY_ID[sid] || {}).track;
  const track = () => (state.profile && TRACKS[state.profile.track] ? state.profile.track : 'b1');
  // даты занятий, пройденных в активном курсе
  const doneDates = () => Object.keys(state.sessions).filter((sid) => sidTrack(sid) === track()).map((sid) => state.sessions[sid].doneDate);
  const sessions = () => SESSIONS_BY_TRACK[track()];

  // индекс всех упражнений: ключ → упражнение
  const EX_INDEX = {};
  ALL_LESSONS.forEach((l) => (l.exercises || []).forEach((e, i) => { EX_INDEX[l.id + ':' + i] = e; }));
  ARTICLES.forEach((a) => (a.questions || []).forEach((e, i) => { EX_INDEX[a.id + ':' + i] = e; }));

  function project(profile, doneMap) {
    const t = today();
    let cur = profile.startDate > t ? profile.startDate : t;
    const tr = TRACKS[profile.track] ? profile.track : 'b1';
    // «сегодня уже занимались» считается только по занятиям этого курса
    if (cur === t && Object.keys(doneMap).some((sid) => doneMap[sid].doneDate === t && sidTrack(sid) === tr)) cur = addDays(t, 1);
    return SESSIONS_BY_TRACK[tr].map((s) => {
      const done = doneMap[s.id];
      if (done) return { s, date: done.doneDate, done };
      let guard = 0;
      while (!profile.days.includes(dow(cur)) && guard++ < 8) cur = addDays(cur, 1);
      const date = cur;
      cur = addDays(cur, 1);
      return { s, date, done: null };
    });
  }
  const schedule = () => project(state.profile, state.sessions);

  function examAdvice(profile, sched) {
    if (!profile.examDate || !trackExam(profile.track || 'b1')) return null;
    const t = today();
    if (profile.examDate < t) return { past: true };
    const last = sched[sched.length - 1].date;
    if (last <= profile.examDate) return { ok: true, slack: diffDays(last, profile.examDate) };
    for (let n = profile.days.length + 1; n <= 7; n++) {
      const alt = project(Object.assign({}, profile, { days: SUGGEST_DAYS[n] }), state.sessions);
      if (alt[alt.length - 1].date <= profile.examDate) return { ok: false, need: n };
    }
    return { ok: false, need: null };
  }

  function sessionVocab(s) {
    if (s.kind === 'review') return s.from.flatMap((l) => l.vocab || []);
    return s.lesson.vocab || [];
  }

  function homeworkFor(s) {
    if (!s) return [];
    if (s.kind !== 'review') {
      const articles = ARTICLES.filter((a) => a.lesson === s.lesson.id).map((a) => ({
        type: 'article', part: 'C', id: a.id,
        text: 'Прочитайте статью «' + a.title + '» (' + a.level + '). Кликайте по незнакомым словам, затем ответьте на вопросы и отметьте статью прочитанной.',
      }));
      // новые слова добавляются в конец, чтобы не сбить индексы уже выданных заданий
      const list = WORDLISTS[s.lesson.id];
      const words = list ? [{ type: 'words', part: 'G', lesson: s.lesson.id, text: 'Выучите ' + list.length + ' новых слов по теме урока: прочитайте примеры вслух, добавьте слова в карточки и пройдите самопроверку (≥ 75% — задание засчитается само). На следующем занятии будет разминка на эти слова.' }] : [];
      return (s.lesson.homework || []).concat(articles, words);
    }
    const titles = s.from.map((l) => l.title).join(', ');
    const themes = s.from.map((l) => l.theme).join(' / ');
    return [
      { type: 'vocab', part: 'G', text: 'Повторите все карточки, которые сегодня к повторению.' },
      { type: 'write', part: 'P', prompt: 'Напишите связный текст (80–100 слов) на одну из тем: ' + themes + '. Используйте грамматику уроков: ' + titles + '.', minWords: 80, checklist: ['Есть конструкции из каждого урока блока', 'Проверено в LanguageTool', 'Ошибки выписаны и разобраны'] },
      { type: 'speak', part: 'M', prompt: 'Говорите 2 минуты без остановки на любую тему блока (' + themes + '). Прослушайте запись и отметьте 3 ошибки.', seconds: 120 },
    ];
  }

  function hwDone(sid) {
    const h = state.homework[sid];
    if (!h) return false;
    const tasks = homeworkFor(SESSION_BY_ID[sid]);
    return tasks.every((_, i) => h.tasks[i] && h.tasks[i].done);
  }
  const inTrack = (sid) => SESSION_BY_ID[sid] && SESSION_BY_ID[sid].track === track();
  const openHomework = () => Object.keys(state.homework).filter((sid) => inTrack(sid) && !hwDone(sid));

  function doneInWeek(ws) {
    const we = addDays(ws, 6);
    return doneDates().filter((d) => d >= ws && d <= we).length;
  }
  function weekStreak() {
    const per = state.profile.days.length;
    const first = weekStart(state.profile.createdAt);
    let ws = weekStart(today()), n = 0;
    if (doneInWeek(ws) >= per) n++;
    ws = addDays(ws, -7);
    while (ws >= first && doneInWeek(ws) >= per) { n++; ws = addDays(ws, -7); }
    return n;
  }

  // ---------------------------------------------------------------- карточки (SRS)
  function addCards(vocab, lessonId) {
    let added = 0;
    for (const [pl, ru] of vocab) {
      if (!state.cards[pl]) { state.cards[pl] = { ru, lesson: lessonId, box: 0, due: today() }; added++; }
    }
    return added;
  }
  const dueCards = () => { const t = today(); return Object.keys(state.cards).filter((k) => state.cards[k].due <= t); };

  // ---------------------------------------------------------------- статистика по частям экзамена
  function partStats() {
    const st = {};
    PART_ORDER.forEach((p) => { st[p] = { answered: 0, correct: 0, hwDone: 0, hwTotal: 0 }; });
    // только активный курс; вопросы к статьям (общим для курсов) учитываются в обоих
    const cur = track();
    for (const [key, a] of Object.entries(state.answers)) {
      const e = EX_INDEX[key];
      const owner = sidTrack(key.split(':')[0]);
      if (!e || !st[e.part] || (owner && owner !== cur)) continue;
      st[e.part].answered++;
      if (a.ok) st[e.part].correct++;
    }
    for (const [sid, h] of Object.entries(state.homework)) {
      if (sidTrack(sid) !== cur) continue;
      homeworkFor(SESSION_BY_ID[sid]).forEach((t, i) => {
        if (!st[t.part]) return;
        st[t.part].hwTotal++;
        if (h.tasks[i] && h.tasks[i].done) st[t.part].hwDone++;
      });
    }
    return st;
  }

  // ---------------------------------------------------------------- озвучка (Web Speech API)
  let plVoice = null, voiceWarned = false;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    plVoice = speechSynthesis.getVoices().find((v) => /^pl([-_]|$)/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  function speak(text, rate) {
    if (!('speechSynthesis' in window)) { toast('Браузер не поддерживает озвучку текста'); return; }
    speechSynthesis.cancel();
    if (!plVoice && !voiceWarned) {
      voiceWarned = true;
      toast('Польский голос не найден. Установите: Windows → Параметры → Время и язык → Речь → Добавить голоса → Polski. В Chrome/Edge также есть онлайн-голоса.', 9000);
    }
    // длинный текст режем на фразы — некоторые движки обрывают длинные реплики
    const parts = String(text).split(/\n+/).flatMap((line) => line.replace(/^—\s*/, '').match(/[^.!?]+[.!?]*/g) || []).map((x) => x.trim()).filter(Boolean);
    parts.forEach((p) => {
      const u = new SpeechSynthesisUtterance(p);
      u.lang = 'pl-PL';
      if (plVoice) u.voice = plVoice;
      u.rate = rate || 0.95;
      speechSynthesis.speak(u);
    });
  }

  // ---------------------------------------------------------------- запись голоса
  let rec = null;
  async function toggleRecord(btn) {
    const box = btn.closest('.rec');
    if (rec && rec.box === box) { rec.mr.stop(); return; }
    if (rec) rec.mr.stop();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { toast('Браузер не поддерживает запись. Запишите себя на телефон.'); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      const chunks = [];
      const t0 = Date.now();
      const timeEl = box.querySelector('.rec-time');
      mr.ondataavailable = (e) => chunks.push(e.data);
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        clearInterval(rec && rec.timer);
        const audio = box.querySelector('audio');
        audio.src = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' }));
        audio.hidden = false;
        btn.textContent = '● Записать заново';
        btn.classList.remove('recording');
        rec = null;
      };
      mr.start();
      rec = { mr, box, timer: setInterval(() => { timeEl.textContent = fmtSec((Date.now() - t0) / 1000); }, 300) };
      btn.textContent = '■ Остановить';
      btn.classList.add('recording');
    } catch (e) {
      toast('Нет доступа к микрофону. Разрешите доступ в браузере или запишите себя на телефон.');
    }
  }

  // ---------------------------------------------------------------- рендер: общие куски
  const app = () => document.getElementById('app');
  let view = { ex: {}, attempt: {} };

  function partChips(parts) {
    return (parts || []).map((p) => '<span class="chip part-' + p + '" title="' + esc(PART_NAMES[p]) + '">' + PART_RU[p] + '</span>').join('');
  }
  function speakBtn(text, label) {
    return '<button class="icon-btn" data-act="speak" data-text="' + esc(text) + '" title="Произнести" aria-label="Произнести">🔊' + (label ? ' ' + esc(label) : '') + '</button>';
  }
  function resLink(r) {
    // файлы из materials*/ есть только в локальной копии; на опубликованном сайте показываем подсказку вместо битой ссылки
    if (isLocalOnly(r.url) && !hasFile(r.url)) {
      const page = (String(r.url).match(/#page=(\d+)/) || [])[1];
      return '<div class="res off"><b>' + esc(r.title) + '</b><span>Файл доступен только в локальной версии приложения' + (page ? ' — откройте свой экземпляр' : '') + '</span></div>';
    }
    return '<a class="res" href="' + esc(r.url) + '" target="_blank" rel="noopener"><b>' + esc(r.title) + '</b>' + (r.note ? '<span>' + esc(r.note) + '</span>' : '') + '</a>';
  }
  function bar(value, max, cls) {
    const pct = max ? Math.min(100, Math.round((value / max) * 100)) : 0;
    return '<div class="bar ' + (cls || '') + '"><div style="width:' + pct + '%"></div></div>';
  }

  function updateNav() {
    const raw = location.hash || '#/';
    // вложенные страницы подсвечивают свой раздел: урок → План, экзамен → Экзамен
    const hash = raw.startsWith('#/lesson') ? '#/plan' : raw.startsWith('#/exam') ? '#/resources' : raw.startsWith('#/words') ? '#/cards' : /^#\/(grammar|placement|topics)/.test(raw) ? '#/practice' : raw;
    document.querySelectorAll('#nav a').forEach((a) => {
      const page = a.getAttribute('href');
      a.classList.toggle('active', page === '#/' ? (hash === '#/' || hash === '#') : hash.startsWith(page));
    });
    const brandLevel = document.querySelector('.brand b');
    if (brandLevel) brandLevel.textContent = state.profile ? TRACKS[track()].label : 'B1';
    const gear = document.getElementById('top-gear');
    if (gear) { gear.hidden = !state.profile; gear.classList.toggle('active', raw.startsWith('#/settings')); }
    const hw = document.getElementById('badge-hw');
    const cards = document.getElementById('badge-cards');
    const nHw = state.profile ? openHomework().length : 0;
    const nCards = state.profile ? dueCards().length : 0;
    hw.textContent = nHw; hw.hidden = !nHw;
    cards.textContent = nCards; cards.hidden = !nCards;
    document.getElementById('nav').hidden = !state.profile;
  }

  // ---------------------------------------------------------------- онбординг
  let ob = null;
  function renderOnboarding() {
    if (!ob) ob = { step: 0, name: '', track: 'b1', days: SUGGEST_DAYS[3].slice(), examDate: '', startDate: today() };
    if (!TRACKS[ob.track]) ob.track = 'b1';
    const isExam = !!trackExam(ob.track);
    const steps = ['Курс', 'Частота занятий', isExam ? 'Экзамен и старт' : 'Старт'];
    const trackInfo = {
      b1: 'Подготовка к государственному сертификационному экзамену (нужен, например, для гражданства). 24 урока, повторения, ' + (EXAMS.some((e) => (e.level || 'B1') === 'B1') ? 'интерактивный пробный экзамен по официальному тесту' : 'архив официальных экзаменов прошлых лет') + '.',
      a2: 'Подготовка к государственному экзамену A2 — первому официальному сертификату и хорошему шагу перед B1. 20 уроков по требованиям экзамена: прошедшее и будущее время, падежи, вежливые просьбы, письма и диалоги, как на экзамене.',
      a1: 'Базовый курс по программе учебника «Polski krok po kroku A1»: 26 уроков от приветствий до первых просьб и жалоб. ' + (hasFile(A1.book) ? 'Ссылки на страницы вашего учебника и сборника упражнений.' : 'В заданиях указаны страницы учебника — пригодится свой экземпляр.'),
    };
    let body = '';
    if (ob.step === 0) {
      body = `
        <h1>Nauka polskiego krok po kroku</h1>
        <p class="lead">Выберите, к чему готовиться. Курс можно сменить в любой момент в настройках — прогресс каждого курса сохраняется.</p>
        <div class="tracks">${Object.keys(TRACKS).map((k) => `
          <button class="track-card ${ob.track === k ? 'on' : ''}" data-act="ob-track" data-t="${k}">
            <b>${TRACKS[k].icon} ${TRACKS[k].name}</b>
            <span>${esc(trackInfo[k] || TRACKS[k].desc)}</span>
          </button>`).join('')}
        </div>
        <ul class="checks">
          <li>Теория на русском, упражнения с объяснением ошибок и ссылкой на правило</li>
          <li>Домашние задания со сроком до следующего занятия</li>
          <li>Карточки со словами по системе интервальных повторений (общие для всех курсов)</li>
        </ul>
        <p class="muted small">Не знаете, какой курс выбрать? <a href="#/placement">Пройдите тест уровня</a> — 24 вопроса, около 10 минут.</p>
        <label class="field">Как к вам обращаться?
          <input id="ob-name" type="text" maxlength="40" placeholder="Имя (необязательно)" value="${esc(ob.name)}">
        </label>`;
    } else if (ob.step === 1) {
      const n = ob.days.length;
      body = `
        <h1>Сколько раз в неделю вы хотите заниматься?</h1>
        <p class="lead">Одно занятие — урок (≈45–60 минут) + домашнее задание до следующего занятия.</p>
        <div class="freq">${[1, 2, 3, 4, 5, 6, 7].map((k) => `<button class="freq-btn ${k === n ? 'on' : ''}" data-act="ob-per" data-n="${k}"><b>${k}</b><span>${k === 1 ? 'раз' : plural(k, 'раз', 'раза', 'раз')}</span></button>`).join('')}</div>
        <h3>В какие дни?</h3>
        <div class="days">${WEEK_ORDER.map((d) => `<button class="day ${ob.days.includes(d) ? 'on' : ''}" data-act="ob-day" data-d="${d}">${DOW[d]}</button>`).join('')}</div>
        <p class="muted">Выбрано: <b>${n}</b> ${plural(n, 'день', 'дня', 'дней')} → ${n} ${plural(n, 'занятие', 'занятия', 'занятий')} в неделю. ${n <= 1 ? 'Этого мало — рекомендуем минимум 3 раза.' : n === 2 ? (isExam ? 'Подойдёт, если до экзамена больше 4 месяцев.' : 'Спокойный темп.') : n >= 6 ? 'Интенсивный режим — не забывайте про отдых.' : 'Оптимальный режим.'}</p>`;
    } else {
      const profile = { days: ob.days, startDate: ob.startDate, examDate: ob.examDate, track: ob.track };
      const sch = project(profile, {});
      const last = sch[sch.length - 1].date;
      const total = SESSIONS_BY_TRACK[ob.track].length;
      const weeks = Math.ceil(total / ob.days.length);
      let warn = '';
      if (isExam && ob.examDate) {
        if (ob.examDate < today()) warn = '<div class="alert bad">Дата экзамена уже прошла.</div>';
        else if (last > ob.examDate) {
          let need = null;
          for (let k = ob.days.length + 1; k <= 7; k++) {
            const alt = project({ days: SUGGEST_DAYS[k], startDate: ob.startDate, track: ob.track }, {});
            if (alt[alt.length - 1].date <= ob.examDate) { need = k; break; }
          }
          warn = '<div class="alert bad">При таком темпе курс закончится <b>' + fmtDate(last, { day: 'numeric', month: 'long' }) + '</b> — позже экзамена. ' +
            (need ? 'Нужно заниматься минимум <b>' + need + ' ' + plural(need, 'раз', 'раза', 'раз') + ' в неделю</b> — вернитесь на шаг назад.' : 'Даже ежедневных занятий не хватит — сосредоточьтесь на последних уроках курса и пробном экзамене.') + '</div>';
        } else {
          warn = '<div class="alert ok">Успеваете! Курс закончится за <b>' + diffDays(last, ob.examDate) + ' ' + plural(diffDays(last, ob.examDate), 'день', 'дня', 'дней') + '</b> до экзамена — это время на повторение и примерные тесты.</div>';
        }
      }
      body = isExam ? `
        <h1>Когда экзамен?</h1>
        <p class="lead">Даты сессий и регистрация — на <a href="${R.cert.url}" target="_blank" rel="noopener">certyfikatpolski.pl</a>. Если дата пока неизвестна, оставьте поле пустым — её можно указать позже в настройках.</p>
        <div class="row2">
          <label class="field">Дата экзамена<input id="ob-exam" type="date" value="${esc(ob.examDate)}" min="${today()}"></label>
          <label class="field">Начать занятия с<input id="ob-start" type="date" value="${esc(ob.startDate)}" min="${today()}"></label>
        </div>` : `
        <h1>Когда начинаем?</h1>
        <p class="lead">${hasFile(A1.book)
          ? 'Учебник «Polski krok po kroku A1» найден в папке <code>materials_a1/</code> — приложение будет открывать его на нужных страницах.'
          : 'Курс идёт по программе учебника «Polski krok po kroku A1». В заданиях указаны номера страниц — держите свой экземпляр учебника под рукой.'}</p>
        <label class="field">Начать занятия с<input id="ob-start" type="date" value="${esc(ob.startDate)}" min="${today()}"></label>`;
      body += `
        <div class="summary">
          <div><span>Занятий в курсе</span><b>${total}</b></div>
          <div><span>В неделю</span><b>${ob.days.length}</b></div>
          <div><span>Примерно недель</span><b>${weeks}</b></div>
          <div><span>Финиш</span><b>${fmtDate(last, { day: 'numeric', month: 'short', year: 'numeric' })}</b></div>
        </div>
        ${warn}`;
    }
    app().innerHTML = `
      <div class="onboarding card">
        <ol class="stepper">${steps.map((s, i) => `<li class="${i === ob.step ? 'on' : i < ob.step ? 'done' : ''}">${s}</li>`).join('')}</ol>
        ${body}
        <div class="actions">
          ${ob.step > 0 ? '<button class="btn ghost" data-act="ob-back">Назад</button>' : '<span></span>'}
          ${ob.step < 2 ? '<button class="btn primary" data-act="ob-next">Далее</button>' : '<button class="btn primary" data-act="ob-finish">Составить план</button>'}
        </div>
        <p class="muted small">Также можно <label class="link">загрузить сохранённый прогресс<input type="file" accept="application/json" data-act="import" hidden></label>.</p>
      </div>`;
  }

  function obCollect() {
    const n = document.getElementById('ob-name'); if (n) ob.name = n.value.trim();
    const e = document.getElementById('ob-exam'); if (e) ob.examDate = e.value;
    const s = document.getElementById('ob-start'); if (s) ob.startDate = s.value || today();
  }

  // ---------------------------------------------------------------- главная
  // переключение курса: дата экзамена запоминается у каждого курса отдельно
  function setTrack(t) {
    const p = state.profile;
    p.examDates = p.examDates || {};
    p.examDates[track()] = p.examDate || '';
    p.track = t;
    p.examDate = p.examDates[t] || '';
  }
  function courseDoneHtml(t) {
    if (t === 'a1') return '<h2>Курс A1 пройден! 🎉</h2><p>Следующий шаг — курс «Экзамен A2»: прошедшее и будущее время, падежи и задания в формате экзамена.</p>' + (TRACKS.a2 ? '<button class="btn primary" data-act="set-track" data-t="a2">Перейти на курс A2</button>' : '<button class="btn primary" data-act="set-track" data-t="b1">Перейти на курс B1</button>');
    if (t === 'a2') return '<h2>Курс A2 пройден! 🎉</h2><p>Решите интерактивный экзамен A2 в разделе «Экзамен» и повторяйте карточки. Дальше — курс «Экзамен B1».</p><button class="btn primary" data-act="set-track" data-t="b1">Перейти на курс B1</button>';
    return '<h2>Курс пройден! 🎉</h2><p>Решайте экзамены прошлых лет и повторяйте карточки до экзамена.</p>';
  }
  function renderHome() {
    const p = state.profile;
    const sch = schedule();
    const next = sch.find((x) => !x.done);
    const doneCount = sch.filter((x) => x.done).length;
    const ws = weekStart(today());
    const weekDone = doneInWeek(ws);
    const per = p.days.length;
    const streak = weekStreak();
    const hwOpen = openHomework();
    const overdue = hwOpen.filter((sid) => state.homework[sid].due < today()).length;
    const nearestDue = hwOpen.map((sid) => state.homework[sid].due).sort()[0];
    const nCards = dueCards().length;
    const advice = examAdvice(p, sch);
    const exam = trackExam(track());
    const daysToExam = exam && p.examDate ? diffDays(today(), p.examDate) : null;
    const stats = partStats();
    const recArticle = recommendedArticle();
    const total = sessions().length;

    // слабое место
    let weakest = null;
    PART_ORDER.forEach((k) => {
      const st = stats[k];
      const acc = st.answered ? st.correct / st.answered : null;
      const hw = st.hwTotal ? st.hwDone / st.hwTotal : null;
      const score = acc != null && hw != null ? Math.min(acc, hw) : acc != null ? acc : hw;
      if (score != null && (weakest == null || score < weakest.score)) weakest = { k, score };
    });

    const strip = [];
    const plannedByDate = {};
    sch.filter((x) => !x.done).forEach((x) => { if (!plannedByDate[x.date]) plannedByDate[x.date] = x; });
    for (let i = 0; i < 7; i++) {
      const d = addDays(today(), i);
      const it = plannedByDate[d];
      const doneHere = doneDates().includes(d);
      strip.push(`<div class="strip-day ${it ? 'has' : ''} ${doneHere ? 'done' : ''} ${i === 0 ? 'today' : ''}"><span>${DOW[dow(d)]}</span><b>${pd(d).getDate()}</b>${it ? '<i title="' + esc(it.s.title) + '"></i>' : ''}</div>`);
    }

    let examBlock = '';
    if (advice && advice.past) examBlock = '<div class="alert">Дата экзамена прошла. Укажите новую в <a href="#/settings">настройках</a>.</div>';
    else if (advice && !advice.ok) examBlock = '<div class="alert bad">При текущем темпе курс закончится после экзамена (' + fmtDate(sch[sch.length - 1].date) + '). ' + (advice.need ? 'Рекомендуем перейти на <b>' + advice.need + ' ' + plural(advice.need, 'занятие', 'занятия', 'занятий') + ' в неделю</b> — <a href="#/settings">изменить</a>.' : 'Сосредоточьтесь на уроках 15–24 и пробном экзамене.') + '</div>';

    app().innerHTML = `
      <section class="hero">
        <div>
          <h1>Cześć${p.name ? ', ' + esc(p.name) : ''}!</h1>
          <p class="muted">${fmtDate(today(), { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <p class="track-line"><span class="chip track-chip">${TRACKS[track()].icon} Курс: ${TRACKS[track()].name}</span>
            ${Object.keys(TRACKS).filter((k) => k !== track()).map((k) => '<button class="link-btn" data-act="set-track" data-t="' + k + '">перейти на «' + TRACKS[k].name + '»</button>').join(' ')}</p>
        </div>
        ${daysToExam != null && daysToExam >= 0 ? `<a class="countdown" href="#/examday" title="Чек-лист экзаменационного дня"><b>${daysToExam}</b><span>${plural(daysToExam, 'день', 'дня', 'дней')} до экзамена</span></a>` : ''}
      </section>
      ${examBlock}
      <div class="grid">
        <div class="card next">
          <div class="kicker">Следующее занятие · ${next ? relDate(next.date) : '—'}</div>
          ${next ? `<h2>${esc(next.s.title)}</h2>
            <p class="muted">${next.s.kind === 'review' ? 'Упражнения на ошибки и слова из прошедших уроков' : esc(next.s.lesson.ru) + ' · ' + esc(next.s.lesson.theme)}</p>
            <div class="chips">${partChips(next.s.kind === 'review' ? ['G', 'P', 'M'] : next.s.lesson.parts)}</div>
            <a class="btn primary" href="#/lesson/${next.s.id}">${next.date <= today() ? 'Начать занятие' : 'Начать заранее'}</a>`
            : courseDoneHtml(track())}
        </div>
        <div class="card">
          <div class="kicker">Эта неделя</div>
          <div class="big">${weekDone} <small>из ${per}</small></div>
          ${bar(weekDone, per)}
          <div class="strip">${strip.join('')}</div>
          <p class="small"><a href="#/stats">📈 Статистика, цели и достижения</a></p>
          <p class="muted small">${streak ? 'Серия: ' + streak + ' ' + plural(streak, 'неделя', 'недели', 'недель') + ' подряд с выполненным планом 🔥' : 'Выполните план недели, чтобы начать серию.'}</p>
        </div>
        <div class="card">
          <div class="kicker">Домашние задания</div>
          <div class="big">${hwOpen.length} <small>${plural(hwOpen.length, 'открыто', 'открыто', 'открыто')}</small></div>
          ${overdue ? `<p class="bad-text">Просрочено: ${overdue}</p>` : nearestDue ? `<p class="muted">Ближайший срок: ${relDate(nearestDue)}</p>` : '<p class="muted">Всё сдано 👍</p>'}
          <a class="btn" href="#/homework">Открыть ДЗ</a>
        </div>
        <div class="card">
          <div class="kicker">Карточки</div>
          <div class="big">${nCards} <small>к повторению</small></div>
          <p class="muted">Всего слов: ${Object.keys(state.cards).length}</p>
          <a class="btn" href="#/cards">Повторить</a>
        </div>
        ${dailyGoal() ? (() => {
          const dw = dailyWords();
          return `<div class="card">
          <div class="kicker">📚 Слова дня</div>
          <div class="big">${dw.length} <small>${state.daily && state.daily.done ? '✓ выучены' : plural(dw.length, 'новое слово', 'новых слова', 'новых слов')}</small></div>
          <p class="muted">${dw.length ? esc(dw.slice(0, 3).map((w) => w.pl).join(', ')) + (dw.length > 3 ? '…' : '') : 'Все слова курса уже в карточках'}</p>
          <a class="btn ${state.daily && state.daily.done ? '' : 'primary'}" href="#/words">${state.daily && state.daily.done ? 'Открыть' : 'Учить'}</a>
        </div>`;
        })() : ''}
        <div class="card">
          <div class="kicker">Чтение</div>
          <div class="big">${ARTICLES.filter((a) => articleDone(a.id)).length} <small>из ${ARTICLES.length} статей</small></div>
          ${recArticle ? `<p class="muted">Рекомендуем: ${esc(recArticle.title)} (${recArticle.level})</p><a class="btn" href="#/reading/${recArticle.id}">Читать</a>` : '<a class="btn" href="#/reading">Все статьи</a>'}
        </div>
        ${(() => {
          const k = nbToday(), t = NB_TYPES[k], log = nbState().log;
          const doneToday = log.some((x) => x.date === today());
          const week = log.filter((x) => x.date >= addDays(today(), -6)).length;
          return `<div class="card" id="home-notebook">
          <div class="kicker">📓 Тетрадь</div>
          <div class="big">${week} <small>${plural(week, 'задание', 'задания', 'заданий')} за неделю</small></div>
          <p class="muted">${doneToday ? 'Сегодня уже писали от руки ✓' : 'Задание на сегодня: ' + t.icon + ' ' + t.title.toLowerCase() + '. Возьмите ручку и тетрадь.'}</p>
          <a class="btn ${doneToday ? '' : 'primary'}" href="#/practice/notebook${doneToday ? '' : '/' + k}">${doneToday ? 'Открыть тетрадь' : 'Писать'}</a>
        </div>`;
        })()}
        ${dueMistakes().length ? '<div class="card" id="home-mistakes"><div class="kicker">🔁 Ошибки к повторению</div><div class="big">' + dueMistakes().length + ' <small>на сегодня</small></div><p class="muted">Упражнения, в которых вы ошиблись, — повторите, пока не забылось.</p><a class="btn primary" href="#/practice/mistakes">Повторить</a></div>' : ''}
        ${(() => {
          const weak = weakRules(), top = weak[0];
          return `<div class="card" id="home-practice">
          <div class="kicker">💪 Практика</div>
          ${top ? `<div class="big">${weak.length} <small>${plural(weak.length, 'правило', 'правила', 'правил')} с ошибками</small></div>
            <p class="muted">Чаще всего: ${esc(RULES[top.r].title)}</p>
            <a class="btn" href="${trainable(top.r).length ? '#/practice/rule/' + encodeURIComponent(top.r) : '#/practice'}">Тренировать</a>`
          : '<p class="muted">Диктанты, задания на чтение в формате экзамена и работа над ошибками.</p><a class="btn" href="#/practice">Открыть</a>'}
        </div>`;
        })()}
      </div>

      <div class="card">
        <div class="kicker">Прогресс курса</div>
        <div class="progress-line"><span>${doneCount} из ${total} занятий</span><span>Финиш по плану: ${fmtDate(sch[sch.length - 1].date, { day: 'numeric', month: 'long' })}</span></div>
        ${bar(doneCount, total)}
      </div>

      <div class="card">
        <div class="kicker">${exam ? 'Готовность по частям экзамена ' + TRACKS[track()].label : 'Навыки'}</div>
        <p class="muted small">${exam ? exam.passRule : 'Слушание, чтение, грамматика, письмо и речь — те же пять навыков, что проверяются на экзаменах.'}</p>
        <div class="parts">
          ${PART_ORDER.map((k) => {
            const st = stats[k];
            const acc = st.answered ? Math.round((st.correct / st.answered) * 100) : null;
            return `<div class="part-row">
              <div class="part-name"><span class="dot part-${k}"></span>${PART_RU[k]}<small>${PART_NAMES[k]}</small></div>
              <div class="part-bars">
                ${st.answered ? `<div class="mini"><span>Упражнения: ${acc}% верно (${st.answered})</span>${bar(st.correct, st.answered, acc >= PASS * 100 ? 'good' : 'warn')}</div>` : ''}
                ${st.hwTotal ? `<div class="mini"><span>ДЗ: ${st.hwDone} из ${st.hwTotal}</span>${bar(st.hwDone, st.hwTotal)}</div>` : ''}
                ${!st.answered && !st.hwTotal ? '<span class="muted small">Ещё нет данных</span>' : ''}
              </div></div>`;
          }).join('')}
        </div>
        <p class="small"><a href="#/stats">Прогноз балла по частям →</a></p>
        ${weakest && weakest.score < 0.7 ? `<div class="alert">Слабое место сейчас — <b>${PART_RU[weakest.k]}</b>. Уделите ему больше внимания в ДЗ, потренируйтесь в <a href="#/practice">Практике</a> и посмотрите <a href="#/resources">материалы</a>.</div>` : ''}
      </div>`;
  }

  // ---------------------------------------------------------------- план
  function renderPlan() {
    const sch = schedule();
    const nextId = (sch.find((x) => !x.done) || {}).s;
    const groups = [];
    let cur = null;
    sch.forEach((x) => {
      const w = weekStart(x.date);
      if (!cur || cur.w !== w) { cur = { w, items: [] }; groups.push(cur); }
      cur.items.push(x);
    });
    app().innerHTML = `
      <h1>План занятий</h1>
      <p class="track-line"><span class="chip track-chip">${TRACKS[track()].icon} ${TRACKS[track()].name}</span> <a href="#/settings">сменить курс</a></p>
      <p class="muted">${state.profile.days.length} ${plural(state.profile.days.length, 'занятие', 'занятия', 'занятий')} в неделю (${WEEK_ORDER.filter((d) => state.profile.days.includes(d)).map((d) => DOW[d]).join(', ')}). Даты будущих занятий пересчитываются автоматически, если вы пропустили день или занимаетесь с опережением. <a href="#/settings">Изменить частоту</a></p>
      ${groups.map((g) => `
        <div class="week">
          <div class="week-h">Неделя ${fmtDate(g.w, { day: 'numeric', month: 'short' })} – ${fmtDate(addDays(g.w, 6), { day: 'numeric', month: 'short' })}</div>
          ${g.items.map((x) => {
            const isNext = nextId && x.s.id === nextId.id;
            const sc = x.done && x.done.score && x.done.score.total ? Math.round((x.done.score.correct / x.done.score.total) * 100) + '%' : '';
            const parts = x.s.kind === 'review' ? ['G', 'P', 'M'] : x.s.lesson.parts;
            return `<a class="plan-row ${x.done ? 'done' : ''} ${isNext ? 'next' : ''} kind-${x.s.kind}" href="#/lesson/${x.s.id}">
              <span class="pr-date">${fmtDate(x.date)}</span>
              <span class="pr-title">${esc(x.s.title)}<small>${x.s.kind === 'review' ? 'Повторение и работа над ошибками' : esc(x.s.lesson.ru)}</small></span>
              <span class="pr-parts">${partChips(parts)}</span>
              <span class="pr-status">${x.done ? '✓ ' + sc : isNext ? 'Следующее' : ''}</span>
            </a>`;
          }).join('')}
        </div>`).join('')}`;
  }

  // ---------------------------------------------------------------- упражнения
  function renderExercise(e, key, n) {
    view.ex[key] = e;
    const head = `<div class="ex-q"><span class="ex-n">${n}</span><span>${e.type === 'gap' ? '' : esc(e.q)}</span><span class="chip part-${e.part}">${PART_RU[e.part]}</span></div>`;
    if (e.type === 'choice') {
      const order = shuffle(e.o.map((_, i) => i));
      return `<div class="ex" data-key="${key}">${head}
        <div class="opts">${order.map((i) => `<button class="opt" data-act="choose" data-key="${key}" data-i="${i}">${esc(e.o[i])}</button>`).join('')}</div>
        <div class="fb"></div></div>`;
    }
    if (e.type === 'gap') {
      const parts = e.q.split('___');
      const input = `<input class="gap-in pl" type="text" autocomplete="off" spellcheck="false" data-key="${key}" aria-label="Ответ">`;
      const q = parts.length > 1 ? esc(parts[0]) + input + esc(parts.slice(1).join('___')) : esc(e.q) + ' ' + input;
      return `<div class="ex" data-key="${key}">
        <div class="ex-q"><span class="ex-n">${n}</span><span class="gap-line">${q}</span><span class="chip part-${e.part}">${PART_RU[e.part]}</span></div>
        <button class="btn small" data-act="gap" data-key="${key}">Проверить</button>
        <div class="fb"></div></div>`;
    }
    if (e.type === 'match') {
      const rights = shuffle(e.pairs.map((_, i) => i));
      return `<div class="ex" data-key="${key}">${head}
        <div class="match">${e.pairs.map((pair, i) => `
          <div class="m-row"><span class="m-left">${esc(pair[0])}</span>
          <select data-row="${i}"><option value="">— выберите —</option>${rights.map((j) => `<option value="${j}">${esc(e.pairs[j][1])}</option>`).join('')}</select>
          <span class="m-fb"></span></div>`).join('')}</div>
        <button class="btn small" data-act="match" data-key="${key}">Проверить</button>
        <div class="fb"></div></div>`;
    }
    return '';
  }

  function recordAnswer(key, ok) {
    if (key in view.attempt) return;
    view.attempt[key] = ok;
    // упражнения тренажёра грамматики генерируются заново: копим только счётчики по темам
    if (view.generated) {
      const e = view.ex[key], g = practiceState().gram;
      const s = (g[e.topic] = g[e.topic] || { ok: 0, total: 0 });
      s.total++;
      if (ok) s.ok++;
      save();
      updateScore();
      return;
    }
    state.answers[key] = { ok, at: today() };
    scheduleMistake(key, ok);
    save();
    updateScore();
  }
  function updateScore() {
    const el = document.getElementById('score');
    if (!el) return;
    const keys = Object.keys(view.ex);
    const answered = keys.filter((k) => k in view.attempt).length;
    const correct = keys.filter((k) => view.attempt[k] === true).length;
    el.innerHTML = 'Отвечено <b>' + answered + '</b> из ' + keys.length + ' · верно <b>' + correct + '</b>' +
      (answered === keys.length && keys.length ? ' · <b>' + Math.round((correct / keys.length) * 100) + '%</b>' + (correct / keys.length >= PASS ? ' — порог экзамена (' + PASS * 100 + '%) пройден ✓' : ' — на экзамене нужно ≥ ' + PASS * 100 + '%') : '');
  }
  // ---- объяснение ошибки + карточка правила
  function ruleTarget(ruleId, key) {
    const r = RULES[ruleId];
    return { r, lessonId: (r && r.lesson) || key.split(':')[0], anchor: (r && r.anchor) || 'theory' };
  }
  function ruleBox(e, key) {
    const { r, lessonId, anchor } = ruleTarget(e.r, key);
    if (!r) return '';
    const s = SESSION_BY_ID[lessonId];
    const links = [];
    if (s) {
      links.push(view.sid === lessonId
        ? '<button class="link-btn" data-act="to-rule" data-rule="' + esc(e.r) + '" data-anchor="' + anchor + '">' + (anchor === 'vocab-sec' ? 'К словарю урока ↑' : 'Открыть теорию выше ↑') + '</button>'
        : '<a href="#/lesson/' + lessonId + '/' + encodeURIComponent(e.r) + '" target="_blank" rel="noopener">Теория: ' + esc(s.title) + ' ↗</a>');
    }
    const lesson = view.sid && SESSION_BY_ID[view.sid] && SESSION_BY_ID[view.sid].lesson;
    if (e.part === 'S' && lesson && lesson.listening) links.push('<button class="link-btn" data-act="show-script">Показать текст записи</button>');
    if (e.part === 'C' && lesson && lesson.passage) links.push('<button class="link-btn" data-act="to-anchor" data-anchor="passage-sec">К тексту ↑</button>');
    if (e.part === 'C' && view.article) links.push('<button class="link-btn" data-act="to-anchor" data-anchor="article-text">К тексту ↑</button>');
    if (r.q) links.push('<a href="https://www.youtube.com/results?search_query=' + encodeURIComponent(r.q) + '" target="_blank" rel="noopener">Видео по правилу ↗</a>');
    return '<div class="rule"><div class="rule-h">📘 Правило: <b>' + esc(r.title) + '</b></div><p>' + esc(r.text) + '</p>' +
      (links.length ? '<div class="rule-links">' + links.join('') + '</div>' : '') + '</div>';
  }
  function explain(box, key, ok, given, correct, note) {
    const e = view.ex[key];
    const fb = box.querySelector('.fb');
    box.classList.add(ok ? 'ok' : 'bad');
    if (ok) {
      fb.innerHTML = '<div class="fb-head">✅ Верно!</div>' + (e.ex ? '<div class="why muted">' + esc(e.ex) + '</div>' : '') + (key.startsWith('gx') ? '' : reportLink(key));
      return;
    }
    fb.innerHTML = '<div class="fb-head">❌ Неверно</div>' +
      (given != null ? '<div class="answer-line">Ваш ответ: <s>' + esc(given) + '</s> → правильно: <b>' + esc(correct) + '</b></div>' : '') +
      (note ? '<div class="note">' + note + '</div>' : '') +
      (e.ex ? '<div class="why"><b>Почему:</b> ' + esc(e.ex) + '</div>' : '') +
      ruleBox(e, key) + (key.startsWith('gx') ? '' : reportLink(key));
  }
  function focusRule(ruleId, anchor) {
    const target = document.getElementById(anchor || 'theory');
    if (!target) return;
    const r = RULES[ruleId];
    const old = document.getElementById('rule-focus');
    if (old) old.remove();
    if (r && (anchor || 'theory') === 'theory') {
      const div = document.createElement('div');
      div.id = 'rule-focus';
      div.className = 'rule-focus';
      div.innerHTML = '📌 Вы перешли к правилу: <b>' + esc(r.title) + '</b><p>' + esc(r.text) + '</p><span class="muted small">Полное объяснение — ниже.</span>';
      target.querySelector('h2').insertAdjacentElement('afterend', div);
    }
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function onChoose(btn) {
    const key = btn.dataset.key, e = view.ex[key], box = btn.closest('.ex');
    if (key in view.attempt) return;
    const i = Number(btn.dataset.i), ok = i === e.a;
    box.querySelectorAll('.opt').forEach((b) => {
      b.disabled = true;
      if (Number(b.dataset.i) === e.a) b.classList.add('right');
    });
    if (!ok) btn.classList.add('wrong');
    explain(box, key, ok, e.o[i], e.o[e.a]);
    recordAnswer(key, ok);
  }
  function onGap(key) {
    const e = view.ex[key], box = document.querySelector('.ex[data-key="' + key + '"]');
    if (key in view.attempt) return;
    const input = box.querySelector('input');
    const val = norm(input.value);
    if (!val) { input.focus(); toast('Введите ответ'); return; }
    const answers = e.a.map(norm);
    const ok = answers.includes(val);
    const almost = !ok && answers.map(stripPl).includes(stripPl(val));
    input.disabled = true;
    input.classList.add(ok ? 'right' : 'wrong');
    box.querySelector('button[data-act="gap"]').disabled = true;
    const note = almost ? 'Почти! Слово верное, но без польских букв. ' + esc(RULES.diacritics ? RULES.diacritics.text : '') : '';
    explain(box, key, ok, input.value.trim(), e.a.join(' / '), note);
    recordAnswer(key, ok);
  }
  function onMatch(key) {
    const e = view.ex[key], box = document.querySelector('.ex[data-key="' + key + '"]');
    if (key in view.attempt) return;
    const sels = Array.from(box.querySelectorAll('select'));
    if (sels.some((s) => s.value === '')) { toast('Сопоставьте все пары'); return; }
    let right = 0;
    sels.forEach((s) => {
      const row = Number(s.dataset.row), ok = Number(s.value) === row;
      s.disabled = true;
      s.classList.add(ok ? 'right' : 'wrong');
      s.parentElement.querySelector('.m-fb').innerHTML = ok ? '✓' : '→ ' + esc(e.pairs[row][1]);
      if (ok) right++;
    });
    box.querySelector('button[data-act="match"]').disabled = true;
    const ok = right === sels.length;
    explain(box, key, ok, null, null, ok ? '' : 'Верно ' + right + ' из ' + sels.length + ' — правильные пары показаны справа от ошибок.');
    recordAnswer(key, ok);
  }

  // ---------------------------------------------------------------- урок / повторение / пробный экзамен
  function pickReviewExercises(s) {
    const pool = [];
    s.from.forEach((l) => {
      if (l.noReview) return;
      (l.exercises || []).forEach((e, i) => {
        if (e.part === 'S' || e.part === 'C') return; // эти вопросы привязаны к тексту/записи
        pool.push({ key: l.id + ':' + i, e });
      });
    });
    const wrong = pool.filter((x) => state.answers[x.key] && !state.answers[x.key].ok);
    const unseen = pool.filter((x) => !state.answers[x.key]);
    const rest = pool.filter((x) => state.answers[x.key] && state.answers[x.key].ok);
    return shuffle(wrong).concat(shuffle(unseen), shuffle(rest)).slice(0, 12);
  }

  function renderSession(sid, ruleId) {
    const s = SESSION_BY_ID[sid];
    if (!s) { app().innerHTML = '<div class="card"><h2>Занятие не найдено</h2><a href="#/plan">К плану</a></div>'; return; }
    view = { ex: {}, attempt: {}, sid };
    // урок может быть из другого курса (прямая ссылка, ссылка на правило) — берём расписание его курса
    const foreign = s.track && s.track !== track();
    const sch = foreign ? project(Object.assign({}, state.profile, { track: s.track }), state.sessions) : schedule();
    const item = sch.find((x) => x.s.id === sid) || { date: today() };
    const done = state.sessions[sid];
    const l = s.lesson;
    const vocab = sessionVocab(s);
    const tasks = homeworkFor(s);

    let exercisesHtml = '', n = 0;
    if (s.kind === 'review') {
      pickReviewExercises(s).forEach((x) => { exercisesHtml += renderExercise(x.e, x.key, ++n); });
    } else {
      (l.exercises || []).forEach((e, i) => { exercisesHtml += renderExercise(e, l.id + ':' + i, ++n); });
    }

    const header = s.kind === 'review'
      ? `<div class="kicker">Повторение ${s.num} · ${relDate(item.date)}</div><h1>${esc(s.title)}</h1>
         <p class="lead">Сначала — упражнения, в которых вы ошибались, затем новые и случайные из уроков: ${s.from.map((x) => esc(x.title)).join(', ')}.</p>`
      : `<div class="kicker">${s.track && s.track !== 'b1' ? TRACKS[s.track].label + ' · ' : ''}${s.kind === 'mock' ? 'Пробный экзамен' : 'Урок ' + s.num} · ${esc(l.theme)} · ≈ ${l.minutes} мин · ${done ? 'пройдено ' + relDate(done.doneDate) : 'по плану ' + relDate(item.date)}</div>
         <h1>${esc(l.title)}</h1><p class="lead">${esc(l.ru)}</p>
         <div class="chips">${partChips(l.parts)}</div>`;

    const theory = s.kind === 'review'
      ? `<details class="card"><summary><h2>Краткие правила блока</h2></summary>${s.from.map((x) => '<h3>' + esc(x.title) + '</h3>' + x.theory).join('')}</details>`
      : `<section class="card theory" id="theory"><h2>${s.kind === 'mock' ? 'Как проводить' : 'Теория'}</h2>${l.theory}</section>`;

    const passage = l && l.passage ? `
      <section class="card" id="passage-sec">
        <h2>📖 Чтение: ${esc(l.passage.title)}</h2>
        <p class="muted small">Сначала прочитайте вопросы ниже (отмечены «Чтение»), затем текст. Незнакомое слово — кликните по нему для перевода.</p>
        <div class="passage">${clickableParas(l.passage.text)}</div>
      </section>` : '';

    const listening = l && l.listening ? `
      <section class="card" id="listening-sec">
        <h2>🎧 Аудирование: ${esc(l.listening.title)}</h2>
        <p class="muted small">Как на экзамене: сначала прочитайте вопросы (отмечены «Аудирование»), слушайте не больше двух раз, текст открывайте только после ответов.</p>
        <div class="btn-row">
          <button class="btn primary" data-act="listen" data-rate="0.9">▶ Слушать</button>
          <button class="btn" data-act="listen" data-rate="0.75">▶ Медленно</button>
          <button class="btn ghost" data-act="stop-speech">■ Стоп</button>
          <span class="muted small" id="listen-count">Прослушано: 0</span>
        </div>
        <details id="script-details"><summary>Показать текст записи</summary><pre class="script">${clickable(l.listening.script)}</pre></details>
      </section>` : '';

    const trLessons = TRACKS[s.track || 'b1'].lessons;
    const prevLesson = s.kind === 'lesson' ? trLessons[trLessons.indexOf(l) - 1] : null;
    const warmup = prevLesson && WORDLISTS[prevLesson.id] && state.homework[prevLesson.id]
      ? `<section class="card"><h2>🔁 Разминка: слова из прошлого ДЗ</h2><p class="muted small">Слова к уроку «${esc(prevLesson.title)}». Слова с ошибками попадут в карточки на сегодня.</p>${wordQuizHtml(prevLesson.id, 'warm:' + sid)}</section>` : '';

    const vocabHtml = vocab.length ? `
      <section class="card" id="vocab-sec">
        <div class="h-row"><h2>Słownictwo</h2><button class="btn small" data-act="addcards" data-sid="${sid}">+ В карточки</button></div>
        <table class="vocab">${vocab.map(([pl, ru]) => `<tr><td>${speakBtn(pl)}</td><td class="pl-word">${esc(pl)}</td><td>${esc(ru)}</td></tr>`).join('')}</table>
      </section>` : '';

    const exercises = n ? `
      <section class="card">
        <h2>Ćwiczenia</h2>
        <p class="muted small">При ошибке вы увидите, почему ответ неверный, и ссылку на правило. Польские буквы можно вводить с панели внизу экрана; ответ без них засчитывается как ошибка — на экзамене тоже.</p>
        ${exercisesHtml}
        <div class="score" id="score"></div>
      </section>` : '';

    const mock = s.kind === 'mock' ? renderMockTools() : '';

    // уроки B1: ссылка на подходящий раздел сборника упражнений из materials_a1
    const B1_WB = { l01: 'bier', l02: 'dop', l03: 'narz', l04: 'miej', l05: 'cel', l06: 'przesz', l07: 'przesz', l08: 'przysz', l10: 'rozk', l11: 'warun', l12: 'stop', l13: 'licz', l14: 'zaim', l24: 'trans' };
    // считается при каждом показе, а не дописывается в урок: сборник могут положить в папку позже
    let lessonRes = (l && l.resources) || [];
    if (hasFile(A1.workbook) && l && s.track === 'b1' && B1_WB[l.id] && A1.wbSections) {
      const [name, page] = A1.wbSections[B1_WB[l.id]];
      lessonRes = lessonRes.concat([{ title: 'Сборник упражнений: ' + name, url: A1.workbook + '#page=' + page, note: 'Дополнительные упражнения с ключом (папка materials_a1)' }]);
    }
    let kpkHtml = '';
    if (KPK2 && l && s.track === 'a2' && KPK2.map[l.id] && kHas(KPK2.sb)) {
      const [ks, ts] = KPK2.map[l.id];
      const kl = ks.map((n) => KPK2.lessons[n - 1]);
      const res = [];
      kl.forEach((k) => {
        res.push({ title: 'Учебник, Lekcja ' + k.n + ': «' + k.title + '»', url: fileUrl(KPK2.sb, k.sb[0]), note: 'Стр. ' + (k.sb[0] + KPK2.sbOffset) + '–' + (k.sb[1] + KPK2.sbOffset) + ' книги · ' + k.topics });
        if (kHas(KPK2.wb)) res.push({ title: 'Рабочая тетрадь, Lekcja ' + k.n, url: fileUrl(KPK2.wb, k.wb[0]), note: 'Упражнения к уроку, ключ — с ' + KPK2.wbKey + '-й страницы файла' });
      });
      if (kHas(KPK2.tables)) ts.forEach((n) => res.push(kpkTable(n)));
      const audio = kl.flatMap((k) => k.audio.map((a) => [k, a]));
      kpkHtml = `<section class="card" id="kpk-sec"><h2>📗 «Polski krok po kroku A2»</h2>
        <p class="muted small">Уроки учебника по той же теме — для тех, кто хочет больше текстов и упражнений. Ссылки открывают ваши файлы из папки <code>materials_a2/</code> на нужной странице. Учебник сложнее нашего курса: многие его уроки уже ближе к B1.</p>
        <div class="res-list">${res.map(resLink).join('')}</div>
        ${audio.length ? '<details class="kpk-audio"><summary>🎧 Записи к учебнику (' + audio.length + ')</summary><p class="muted small">Номер — упражнение в уроке учебника (A4 — раздел A, ćwiczenie 4). Откройте страницу и слушайте с текстом задания.</p><ul class="kpk-tracks">' + audio.map(([k, a]) => '<li><span><b>L' + k.n + ' · ' + esc(a[1]) + '</b>' + (a[2] ? ' <a href="' + fileUrl(KPK2.sb, a[2]) + '" target="_blank" rel="noopener">стр. ' + (a[2] + KPK2.sbOffset) + '</a>' : '') + '</span><audio controls preload="none" src="' + fileUrl(KPK2.audioDir + a[0] + '.mp3') + '"></audio></li>').join('') + '</ul></details>' : ''}
      </section>`;
    }
    // уроки A1 1–15: два рассказа из «Czytaj krok po kroku» (книга i — уроки 5i+1…5i+5)
    const kNum = l && s.track === 'a1' ? Number(String(l.id).replace(/\D/g, '')) : 0;
    if (KPK2 && kNum >= 1 && kNum <= 15) {
      const bi = Math.floor((kNum - 1) / 5), si = ((kNum - 1) % 5) * 2;
      if (kHas(KPK2.readers[bi].file)) lessonRes = lessonRes.concat([kpkReaderRes(bi, si), kpkReaderRes(bi, si + 1)]);
    }
    const resources = lessonRes.length ? `
      <section class="card" id="resources-sec"><h2>${s.track === 'a1' ? '📗 Учебник и материалы' : 'Бесплатные материалы по теме'}</h2>${s.track === 'a1' ? '<p class="muted small">' + (hasFile(A1.book) ? 'Ссылки открывают ваш PDF из папки <code>materials_a1/</code> сразу на нужной странице.' : 'Номера страниц указаны по учебнику «Polski krok po kroku A1» — откройте свой экземпляр. Если положить PDF учебника в папку <code>materials_a1/</code> скачанной копии, здесь появятся ссылки на страницы.') + '</p>' : ''}<div class="res-list">${lessonRes.map(resLink).join('')}</div></section>` : '';
    const resourcesAll = resources + kpkHtml;

    const hwPreview = tasks.length ? `
      <section class="card">
        <h2>Домашнее задание</h2>
        <p class="muted small">${state.homework[sid] ? 'Выдано. Срок: <b>' + relDate(state.homework[sid].due) + '</b>. <a href="#/homework">Выполнять →</a>' : 'Будет выдано после завершения занятия — со сроком до следующего занятия.'}</p>
        <ul class="hw-preview">${tasks.map((t) => `<li><span>${HW_ICON[t.type]}</span> <b>${HW_LABEL[t.type]}.</b> ${esc(t.prompt || t.text)}</li>`).join('')}</ul>
      </section>` : '';

    const footer = done
      ? `<div class="done-bar">✓ Занятие пройдено ${relDate(done.doneDate)}${done.score && done.score.total ? ' · результат ' + done.score.correct + '/' + done.score.total : ''}
          <button class="btn ghost small" data-act="uncomplete" data-sid="${sid}">Отменить отметку</button></div>`
      : `<div class="done-bar"><button class="btn primary big-btn" data-act="complete" data-sid="${sid}">Завершить занятие и получить ДЗ</button></div>`;

    const foreignNote = foreign ? `<div class="alert">Это занятие из курса «${TRACKS[s.track].name}», а сейчас активен «${TRACKS[track()].name}». <button class="link-btn" data-act="set-track" data-t="${s.track}">Переключиться на «${TRACKS[s.track].name}»</button></div>` : '';
    app().innerHTML = `<a class="back" href="#/plan">← План</a>${foreignNote}${header}${warmup}${theory}${passage}${listening}${exercises}${mock}${vocabHtml}${resourcesAll}${hwPreview}${footer}`;
    updateScore();
    window.scrollTo(0, 0);
    if (ruleId && RULES[ruleId]) focusRule(ruleId, RULES[ruleId].anchor || 'theory');
  }

  // ---- архив официальных экзаменационных работ
  function papersHtml() {
    const papers = EXAM.papers || [];
    const done = papers.filter((p) => state.papers[p.id]).length;
    return `
      <section class="card" id="papers">
        <div class="h-row"><h2>Экзамены прошлых лет</h2><span class="pill">решено ${done}/${papers.length}</span></div>
        <p class="muted small">Настоящие экзаменационные работы B1 с официального сайта: ${resLink(R.samples)}
        Решайте их на время (таймер — в пробном экзамене). Для сессий 2024 года опубликованы транскрипции записей и ключи ответов. Если ссылка не открывается, найдите сессию на официальной странице.</p>
        <table class="t papers">
          <tr><th>Сессия</th><th>Задания</th><th>Транскрипция и ключ</th><th>Решено</th></tr>
          ${papers.map((p) => `<tr>
            <td><b>${esc(p.label)}</b></td>
            <td><a href="${esc(p.sheet)}" target="_blank" rel="noopener">PDF ↗</a></td>
            <td>${p.key ? `<a href="${esc(p.key)}" target="_blank" rel="noopener">PDF ↗</a>` : '<span class="muted">—</span>'}</td>
            <td><label class="done-toggle"><input type="checkbox" data-paper="${p.id}" ${state.papers[p.id] ? 'checked' : ''}> ${state.papers[p.id] ? relDate(state.papers[p.id]) : ''}</label></td>
          </tr>`).join('')}
        </table>
      </section>`;
  }

  // ---- инструменты пробного экзамена: таймер + калькулятор
  let timer = { left: 0, total: 0, id: null };
  const partPoints = (k) => ((EXAM.parts.find((p) => p.key === k) || {}).points) || 30;
  function renderMockTools() {
    const m = state.mock || {};
    return `
      ${examCardsHtml()}
      <section class="card">
        <h2>Структура экзамена B1</h2>
        <p class="muted small">${esc(EXAM.note)}</p>
        <table class="t stack"><tr><th>Часть</th><th>Время</th><th>Баллы</th><th>Что внутри</th></tr>${EXAM.parts.map((p) => `<tr><td><b>${esc(p.name)}</b><br><small>${esc(p.ru)}</small></td><td>${esc(p.time)}</td><td>${p.points} <small>(порог ${Math.ceil(p.points * PASS)})</small></td><td>${esc(p.what)}</td></tr>`).join('')}</table>
        <p><b>${esc(EXAM.passRule)}</b></p>
      </section>
      ${papersHtml()}
      <section class="card">
        <h2>⏱ Таймер</h2>
        <div class="btn-row">${[30, 45, 60, 75].map((mn) => `<button class="btn small" data-act="timer-set" data-min="${mn}">${mn} мин</button>`).join('')}</div>
        <div class="timer" id="timer">${fmtSec(timer.left)}</div>
        <div class="btn-row"><button class="btn primary" data-act="timer-toggle" id="timer-btn">${timer.id ? 'Пауза' : 'Старт'}</button><button class="btn ghost" data-act="timer-reset">Сброс</button></div>
      </section>
      <section class="card">
        <h2>Калькулятор результата</h2>
        <p class="muted small">Внесите баллы после проверки по ключу. Максимум уже подставлен по формату экзамена. Письмо и говорение оцените сами по критериям или попросите преподавателя.</p>
        <table class="t calc">
          <tr><th>Часть</th><th>Баллы</th><th>Максимум</th><th>%</th></tr>
          ${PART_ORDER.map((k) => {
            const v = m[k] || {};
            return `<tr><td>${PART_RU[k]}<br><small>${PART_NAMES[k]}</small></td>
              <td><input type="number" min="0" step="0.5" data-mock="${k}" data-f="got" value="${esc(v.got || '')}"></td>
              <td><input type="number" min="1" step="0.5" data-mock="${k}" data-f="max" value="${esc(v.max || partPoints(k))}"></td>
              <td class="calc-res" id="calc-${k}"></td></tr>`;
          }).join('')}
        </table>
        <div id="calc-total" class="alert"></div>
      </section>`;
  }
  function updateCalc() {
    const m = state.mock || {};
    let filled = 0, passed = 0;
    PART_ORDER.forEach((k) => {
      const el = document.getElementById('calc-' + k);
      if (!el) return;
      const v = m[k] || {};
      const got = parseFloat(v.got), max = parseFloat(v.max) || partPoints(k);
      if (isFinite(got) && isFinite(max) && max > 0) {
        const pct = Math.round((got / max) * 100);
        filled++;
        const need = Math.ceil(max * PASS);
        if (got >= need) passed++;
        el.innerHTML = '<b class="' + (got >= need ? 'good-text' : 'bad-text') + '">' + pct + '%</b>' + (got < need ? '<br><small>не хватает ' + (need - got) + '</small>' : '');
      } else el.textContent = '—';
    });
    const tot = document.getElementById('calc-total');
    if (!tot) return;
    if (!filled) { tot.textContent = 'Заполните баллы, чтобы увидеть результат.'; tot.className = 'alert'; return; }
    const p = PASS * 100;
    if (filled < 5) { tot.textContent = 'Заполнено частей: ' + filled + ' из 5. Порог ' + p + '% пройден в ' + passed + '.'; tot.className = 'alert'; return; }
    tot.className = 'alert ' + (passed === 5 ? 'ok' : 'bad');
    tot.innerHTML = passed === 5 ? '🎉 Все части ≥ ' + p + '% — вы готовы к экзамену!' : 'Порог ' + p + '% не пройден в ' + (5 - passed) + ' ' + plural(5 - passed, 'части', 'частях', 'частях') + '. Повторите соответствующие уроки и ДЗ.';
  }
  function tickTimer() {
    timer.left--;
    const el = document.getElementById('timer');
    if (el) el.textContent = fmtSec(timer.left);
    if (timer.left <= 0) {
      clearInterval(timer.id); timer.id = null;
      beep();
      toast('Время вышло!', 6000);
      const b = document.getElementById('timer-btn'); if (b) b.textContent = 'Старт';
    }
  }
  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      o.frequency.value = 880; o.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.6);
    } catch (e) { /* без звука */ }
  }

  function completeSession(sid) {
    const s = SESSION_BY_ID[sid];
    const keys = Object.keys(view.ex);
    const answered = keys.filter((k) => k in view.attempt).length;
    const correct = keys.filter((k) => view.attempt[k] === true).length;
    if (keys.length && answered < keys.length && !confirm('Вы ответили на ' + answered + ' из ' + keys.length + ' упражнений. Всё равно завершить занятие?')) return;
    state.sessions[sid] = { doneDate: today(), score: { correct, total: keys.length } };
    const added = addCards(sessionVocab(s), s.lesson ? s.lesson.id : sid);
    // срок ДЗ — следующее занятие того курса, к которому относится урок
    const next = project(Object.assign({}, state.profile, { track: s.track || track() }), state.sessions).find((x) => !x.done);
    const tasks = homeworkFor(s);
    if (tasks.length && !state.homework[sid]) state.homework[sid] = { assigned: today(), due: next ? next.date : addDays(today(), 3), tasks: {} };
    save();
    toast('Занятие завершено!' + (added ? ' +' + added + ' ' + plural(added, 'слово', 'слова', 'слов') + ' в карточках.' : '') + (state.homework[sid] ? ' ДЗ до: ' + relDate(state.homework[sid].due) + '.' : ''), 5000);
    location.hash = state.homework[sid] ? '#/homework' : '#/';
  }

  // ---------------------------------------------------------------- домашние задания
  function renderHomework() {
    const ids = Object.keys(state.homework).filter(inTrack);
    const otherOpen = Object.keys(state.homework).filter((sid) => SESSION_BY_ID[sid] && !inTrack(sid) && !hwDone(sid));
    const open = ids.filter((sid) => !hwDone(sid)).sort((a, b) => state.homework[a].due.localeCompare(state.homework[b].due));
    const closed = ids.filter((sid) => hwDone(sid)).sort((a, b) => (state.homework[b].completed || '').localeCompare(state.homework[a].completed || ''));

    const block = (sid) => {
      const s = SESSION_BY_ID[sid], h = state.homework[sid], tasks = homeworkFor(s);
      const doneN = tasks.filter((_, i) => h.tasks[i] && h.tasks[i].done).length;
      const overdue = !hwDone(sid) && h.due < today();
      return `<section class="card hw ${overdue ? 'overdue' : ''}">
        <div class="h-row"><div><div class="kicker">Выдано ${relDate(h.assigned)} · срок ${relDate(h.due)}${overdue ? ' · <span class="bad-text">просрочено</span>' : ''}</div>
        <h2><a href="#/lesson/${sid}">${esc(s.title)}</a></h2></div><span class="pill">${doneN}/${tasks.length}</span></div>
        ${tasks.map((t, i) => renderTask(sid, i, t, h.tasks[i] || {})).join('')}
      </section>`;
    };

    app().innerHTML = `
      <h1>Домашние задания</h1>
      <p class="muted">ДЗ выдаётся после каждого занятия и должно быть готово к следующему. Письменные работы проверяйте в <a href="${R.lt.url}" target="_blank" rel="noopener">LanguageTool</a>, устные — записывайте и переслушивайте.</p>
      ${otherOpen.length ? `<div class="alert small">В других курсах открыто ещё ${otherOpen.length} ДЗ (${[...new Set(otherOpen.map(sidTrack))].map((k) => '«' + TRACKS[k].name + '»').join(', ')}) — они появятся, когда вы переключитесь на тот курс.</div>` : ''}
      ${open.length ? open.map(block).join('') : '<div class="card empty">Открытых заданий нет. Пройдите следующее занятие, чтобы получить новое ДЗ.</div>'}
      ${closed.length ? `<details class="card"><summary><h2>Выполненные (${closed.length})</h2></summary>${closed.map(block).join('')}</details>` : ''}`;
  }

  function renderTask(sid, i, t, st) {
    const id = sid + '-' + i;
    let body = '';
    if (t.type === 'write') {
      const wc = words(st.text || '');
      body = `<p>${esc(t.prompt)}</p>
        <textarea class="pl" rows="7" data-hwtext="${sid}" data-i="${i}" placeholder="Pisz tutaj…">${esc(st.text || '')}</textarea>
        <div class="hw-tools"><span class="wc ${t.minWords && wc >= t.minWords ? 'good-text' : ''}" data-wc="${id}">${wc} ${plural(wc, 'слово', 'слова', 'слов')}${t.minWords ? ' / мин. ' + t.minWords : ''}</span>
          <button class="btn small ghost" data-act="copy" data-sid="${sid}" data-i="${i}">Копировать</button>
          <a class="btn small ghost" href="${R.lt.url}" target="_blank" rel="noopener">Проверить в LanguageTool ↗</a></div>
        ${t.checklist && t.checklist.length ? `<div class="checklist">${t.checklist.map((c, ci) => `<label><input type="checkbox" data-hwcheck="${sid}" data-i="${i}" data-ci="${ci}" ${st.checks && st.checks[ci] ? 'checked' : ''}> ${esc(c)}</label>`).join('')}</div>` : ''}`;
    } else if (t.type === 'speak') {
      body = `<p>${esc(t.prompt)}</p>
        <div class="rec"><button class="btn" data-act="rec">● Записать</button><span class="rec-time">0:00</span>
        <span class="muted small">цель ≈ ${fmtSec(t.seconds || 90)}</span><audio controls hidden></audio></div>
        <p class="muted small">Запись не сохраняется — прослушайте её сразу и отметьте свои ошибки.</p>`;
    } else if (t.type === 'listen' || t.type === 'read' || t.type === 'book') {
      body = `<p>${esc(t.text)}</p>${t.res ? resLink(t.res) : ''}`;
    } else if (t.type === 'words') {
      const list = WORDLISTS[t.lesson] || [];
      body = `<p>${esc(t.text)}</p>
        <table class="vocab">${list.map(([pl, ru, ex]) => `<tr><td>${speakBtn(pl)}</td><td class="pl-word">${esc(pl)}</td><td>${esc(ru)}<br><span class="muted small">${clickable(ex)}</span></td><td>${speakBtn(ex)}</td></tr>`).join('')}</table>
        <div class="btn-row"><button class="btn small" data-act="words-add" data-lesson="${t.lesson}">+ Все в карточки</button></div>
        ${wordQuizHtml(t.lesson, 'hw:' + sid + ':' + i, st.quiz)}`;
    } else if (t.type === 'article') {
      const a = ARTICLE_BY_ID[t.id];
      body = `<p>${esc(t.text)}</p><a class="btn small" href="#/reading/${t.id}">${articleDone(t.id) ? '✓ Прочитано — открыть снова' : 'Открыть статью'}</a>${a ? ' <span class="muted small">' + a.level + ' · ' + words(a.text) + ' слов</span>' : ''}`;
    } else if (t.type === 'vocab') {
      const n = dueCards().length;
      body = `<p>${esc(t.text)}</p><a class="btn small" href="#/cards">Карточки${n ? ' (' + n + ' к повторению)' : ''}</a>`;
    }
    return `<div class="task ${st.done ? 'task-done' : ''}">
      <div class="task-h"><span class="task-type">${HW_ICON[t.type]} ${HW_LABEL[t.type]}</span><span class="chip part-${t.part}">${PART_RU[t.part]}</span>
        <label class="done-toggle"><input type="checkbox" data-hwdone="${sid}" data-i="${i}" ${st.done ? 'checked' : ''}> Выполнено</label></div>
      ${body}</div>`;
  }

  // ---- самопроверка слов: перевод → польское слово
  // источник: список слов урока (WORDLISTS) или «Слова дня» (ключ 'daily')
  const quizList = (key) => (key === 'daily' ? dailyWords().map((w) => [w.pl, w.ru, w.ex]) : WORDLISTS[key] || []);
  function wordQuizHtml(lessonId, ctx, last) {
    const list = quizList(lessonId);
    if (!list.length) return '';
    return `<details class="wquiz" ${ctx.startsWith('warm') ? 'open' : ''}><summary>✏️ Самопроверка: переведите на польский${last != null ? ' · последний результат ' + last + '%' : ''}</summary>
      <div data-wq-box="${ctx}">${shuffle(list.map((w, i) => i)).map((i) => `<div class="xrow"><span>${esc(list[i][1])}</span>
        <input class="pl wq-in" type="text" autocomplete="off" spellcheck="false" data-wq="${i}"><span class="wq-mark"></span></div>`).join('')}
      <div class="btn-row"><button class="btn small primary" data-act="wq-check" data-ctx="${ctx}" data-lesson="${lessonId}">Проверить</button><span class="wq-score muted small"></span></div></div></details>`;
  }
  function checkWordQuiz(btn) {
    const ctx = btn.dataset.ctx, list = quizList(btn.dataset.lesson);
    const box = document.querySelector('[data-wq-box="' + ctx + '"]');
    let ok = 0;
    box.querySelectorAll('.wq-in').forEach((inp) => {
      const w = list[Number(inp.dataset.wq)];
      // пробелы вокруг «/» в парах вроде «tak / nie» не важны
      const slash = (s) => norm(s).replace(/\s*\/\s*/g, '/');
      const val = slash(inp.value), right = slash(w[0]);
      const good = val === right;
      const almost = !good && val && stripPl(val) === stripPl(right);
      if (good) ok++;
      inp.classList.toggle('right', good);
      inp.classList.toggle('wrong', !good);
      inp.nextElementSibling.innerHTML = good ? '<span class="xm ok">✓</span>' : '<span class="xm bad">' + (almost ? 'польские буквы: ' : '→ ') + esc(w[0]) + '</span>';
    });
    const pct = Math.round((ok / list.length) * 100);
    box.querySelector('.wq-score').textContent = ok + ' из ' + list.length + ' (' + pct + '%)' + (pct >= 75 ? ' — отлично!' : ' — повторите слова и попробуйте ещё раз');
    // слова с ошибками — сразу в карточки на сегодня
    const missed = [];
    box.querySelectorAll('.wq-in.wrong').forEach((inp) => missed.push(list[Number(inp.dataset.wq)]));
    missed.forEach(([pl, ru]) => { addCards([[pl, ru]], btn.dataset.lesson); state.cards[pl].due = today(); state.cards[pl].box = 0; });
    const m = ctx.match(/^hw:(.+):(\d+)$/);
    if (ctx === 'daily') {
      // «Слова дня»: все слова уходят в карточки; верные — на повтор завтра, ошибки — уже сегодня
      list.forEach(([pl, ru]) => {
        if (addCards([[pl, ru]], 'daily') && !missed.some((x) => x[0] === pl)) { state.cards[pl].box = 1; state.cards[pl].due = addDays(today(), 1); }
      });
      state.daily.quiz = pct;
      if (pct >= 75) state.daily.done = true;
      toast(pct >= 75 ? 'Слова дня выучены! Они в карточках — повторение по расписанию.' : 'Слова в карточках. Ошибки повторим сегодня — попробуйте ещё раз.', 5000);
    } else if (m) {
      const st = taskState(m[1], m[2]);
      st.quiz = pct;
      if (pct >= 75 && !st.done) {
        st.done = true;
        if (hwDone(m[1])) state.homework[m[1]].completed = today();
        toast('Слова выучены — задание засчитано! ' + (missed.length ? missed.length + ' ' + plural(missed.length, 'слово', 'слова', 'слов') + ' с ошибками добавлены в карточки на сегодня.' : ''), 5000);
      }
    } else if (missed.length) toast(missed.length + ' ' + plural(missed.length, 'слово', 'слова', 'слов') + ' с ошибками добавлены в карточки на сегодня');
    save();
    updateNav();
  }

  // ---- «Слова дня»: ежедневная порция новых слов текущего курса по порядку уроков
  const poolCache = {};
  function wordPool(tr) {
    if (poolCache[tr]) return poolCache[tr];
    const seen = new Set(), out = [];
    TRACKS[tr].lessons.forEach((l) => (l.vocab || []).map((v) => [v[0], v[1], '']).concat(WORDLISTS[l.id] || []).forEach((w) => {
      if (seen.has(w[0])) return;
      seen.add(w[0]);
      out.push({ pl: w[0], ru: w[1], ex: w[2] || '', lesson: l.id, lessonTitle: l.title });
    }));
    return (poolCache[tr] = out);
  }
  const dailyGoal = () => { const n = Number(state.settings.dailyWords); return Number.isFinite(n) && n >= 0 ? n : 5; };
  // новые слова = ещё не в карточках; уже выбранные на сегодня сохраняются до конца дня
  const freshWords = (tr, n, skip) => wordPool(tr).filter((w) => !state.cards[w.pl] && !skip.has(w.pl)).slice(0, n).map((w) => w.pl);
  function dailyWords() {
    const n = dailyGoal();
    if (!n || !state.profile) return [];
    const t = today(), tr = track();
    if (!state.daily || state.daily.date !== t || state.daily.track !== tr) {
      state.daily = { date: t, track: tr, words: freshWords(tr, n, new Set()), done: false };
      save();
    }
    const byPl = Object.fromEntries(wordPool(tr).map((w) => [w.pl, w]));
    return state.daily.words.map((pl) => byPl[pl]).filter(Boolean);
  }

  function renderDailyWords() {
    const list = dailyWords();
    const n = dailyGoal();
    const left = wordPool(track()).filter((w) => !state.cards[w.pl]).length;
    let body;
    if (!n) body = '<div class="card empty">«Слова дня» выключены. Включить можно в <a href="#/settings">настройках</a>.</div>';
    else if (!list.length) body = '<div class="card empty">Все слова курса уже в ваших карточках 🎉 Повторяйте их в разделе <a href="#/cards">«Карточки»</a> или добавляйте свои.</div>';
    else body = `
      <section class="card">
        <div class="h-row"><h2>Сегодня: ${list.length} ${plural(list.length, 'слово', 'слова', 'слов')}</h2>${state.daily.done ? '<span class="pill good">✓ выучены</span>' : ''}</div>
        <p class="muted small">Прочитайте слова и примеры вслух, затем пройдите самопроверку. Все слова попадут в карточки: верные — на повтор завтра, ошибки — уже сегодня.</p>
        <table class="vocab">${list.map((w) => `<tr><td>${speakBtn(w.pl)}</td><td class="pl-word">${esc(w.pl)}</td><td>${esc(w.ru)}${w.ex ? '<br><span class="muted small">' + clickable(w.ex) + '</span>' : ''}<br><span class="muted small">из урока «${esc(w.lessonTitle)}»</span></td><td>${w.ex ? speakBtn(w.ex) : ''}</td></tr>`).join('')}</table>
        ${wordQuizHtml('daily', 'daily', state.daily.quiz)}
        <div class="btn-row"><button class="btn small" data-act="daily-add">Добавить в карточки без проверки</button>
          ${left > list.length ? `<button class="btn small ghost" data-act="daily-more">Ещё ${n} ${plural(n, 'слово', 'слова', 'слов')}</button>` : ''}</div>
      </section>`;
    app().innerHTML = `
      <a class="back" href="#/cards">← Карточки</a>
      <h1>📚 Слова дня</h1>
      <p class="muted">Курс «${TRACKS[track()].name}» · норма: ${n ? n + ' ' + plural(n, 'слово', 'слова', 'слов') + ' в день' : 'выключено'} (<a href="#/settings">изменить</a>) · ещё не изучено в курсе: ${left}</p>
      ${body}`;
  }

  function taskState(sid, i) {
    const h = state.homework[sid];
    if (!h.tasks[i]) h.tasks[i] = {};
    return h.tasks[i];
  }

  // ---------------------------------------------------------------- карточки
  let cardRun = null;
  function renderCards() {
    const all = Object.keys(state.cards);
    const due = dueCards();
    const dir = state.settings.cardDir;
    const boxes = [0, 0, 0, 0, 0, 0, 0];
    all.forEach((k) => { boxes[Math.min(6, state.cards[k].box)]++; });

    let main;
    if (cardRun && cardRun.queue.length) {
      const k = cardRun.queue[0], c = state.cards[k];
      const front = dir === 'pl' ? k : c.ru;
      const back = dir === 'pl' ? c.ru : k;
      main = `<div class="flash">
        <div class="flash-meta">Осталось: ${cardRun.queue.length} · уровень ${c.box}</div>
        <div class="flash-front">${esc(front)} ${dir === 'pl' ? speakBtn(k) : ''}</div>
        ${cardRun.shown ? `<div class="flash-back">${esc(back)} ${dir === 'ru' ? speakBtn(k) : ''}</div>
          <div class="btn-row center"><button class="btn bad" data-act="grade" data-g="0">Не помню</button><button class="btn" data-act="grade" data-g="1">Трудно</button><button class="btn good" data-act="grade" data-g="2">Помню</button></div>`
          : '<div class="btn-row center"><button class="btn primary" data-act="card-show">Показать ответ</button></div>'}
      </div>`;
    } else {
      cardRun = null;
      main = `<div class="flash empty">${!all.length ? 'Слова появятся после первого завершённого урока.' : due.length ? `<p>К повторению: <b>${due.length}</b></p><button class="btn primary" data-act="cards-start">Начать</button>` : '<p>На сегодня всё повторено 🎉</p><p class="muted small">Следующие карточки появятся завтра.</p>'}</div>`;
    }

    app().innerHTML = `
      <h1>Карточки</h1>
      <p class="muted">Интервальное повторение: «Помню» — карточка вернётся через 1, 2, 4, 8, 16, 32 дня; «Не помню» — сегодня ещё раз.</p>
      <div class="btn-row"><span class="muted small">Направление:</span>
        <button class="btn small ${dir === 'pl' ? 'primary' : ''}" data-act="card-dir" data-d="pl">PL → RU</button>
        <button class="btn small ${dir === 'ru' ? 'primary' : ''}" data-act="card-dir" data-d="ru">RU → PL</button></div>
      <section class="card">${main}</section>
      ${dailyGoal() ? `<section class="card"><div class="h-row"><div><h2>📚 Слова дня</h2><p class="muted small">${dailyWords().length} новых слов из курса «${TRACKS[track()].name}»${state.daily && state.daily.done ? ' — сегодня выучены ✓' : ''}</p></div><a class="btn small primary" href="#/words">${state.daily && state.daily.done ? 'Открыть' : 'Учить'}</a></div></section>` : ''}
      <section class="card">
        <h2>Добавить своё слово</h2>
        <p class="muted small">Встретили новое слово в жизни, в сериале или на работе — добавьте его сюда. Слова из статей можно добавлять прямо из окна перевода.</p>
        <div class="row2"><input id="own-pl" class="pl" type="text" placeholder="po polsku, напр. zakupy spożywcze"><input id="own-ru" type="text" placeholder="перевод"></div>
        <button class="btn small primary" data-act="card-add-own">+ Добавить</button>
      </section>
      <section class="card">
        <h2>Все слова (${all.length})</h2>
        <div class="boxes">${boxes.map((b, i) => `<div><b>${b}</b><span>ур. ${i}</span></div>`).join('')}</div>
        <input type="search" class="pl" id="card-search" placeholder="Поиск…">
        <table class="vocab" id="card-table">${all.sort((a, b) => a.localeCompare(b, 'pl')).map((k) => `<tr data-s="${esc((k + ' ' + state.cards[k].ru).toLowerCase())}"><td>${speakBtn(k)}</td><td class="pl-word">${esc(k)}</td><td>${esc(state.cards[k].ru)}</td><td class="muted small">ур. ${state.cards[k].box} · ${relDate(state.cards[k].due)}</td></tr>`).join('')}</table>
      </section>`;
  }
  function gradeCard(g) {
    const k = cardRun.queue.shift(), c = state.cards[k];
    if (g === 0) { c.box = 0; c.due = today(); cardRun.queue.push(k); }
    else if (g === 1) { c.box = Math.max(1, c.box); c.due = addDays(today(), 1); }
    else { c.box = Math.min(6, c.box + 1); c.due = addDays(today(), SRS_DAYS[c.box]); }
    cardRun.shown = false;
    save();
    renderCards();
    updateNav();
  }

  // ---------------------------------------------------------------- чтение: статьи + перевод по клику
  // текст → HTML, где каждое слово — кликабельный <span class="w">
  function clickable(text) {
    return String(text).split(/(\p{L}+(?:-\p{L}+)*)/u).map((part, i) => (i % 2 ? '<span class="w">' + esc(part) + '</span>' : esc(part))).join('');
  }
  const clickableParas = (text) => text.split(/\n\n+/).map((p) => '<p>' + clickable(p).replace(/\n/g, '<br>') + '</p>').join('');

  function lookup(form, articleId) {
    const k = form.toLowerCase();
    const art = articleId && ARTICLE_BY_ID[articleId];
    const raw = (art && art.gloss[k]) || DICT[k] || GLOBAL_GLOSS[k];
    if (raw) {
      const p = raw.split('|');
      return p.length === 1 ? { lemma: k, ru: p[0], note: '', src: 'dict' } : { lemma: p[0], ru: p[1], note: p[2] || '', src: 'dict' };
    }
    if (state.mt[k]) return { lemma: k, ru: state.mt[k], note: '', src: 'mt' };
    return null;
  }

  // запасной вариант для слов вне словаря — бесплатный сервис MyMemory (отправляется только само слово)
  async function machineTranslate(form) {
    const k = form.toLowerCase();
    if (state.mt[k]) return state.mt[k];
    if (navigator.onLine === false || !window.fetch) return null;
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 7000);
      const r = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(k) + '&langpair=pl%7Cru', { signal: ctrl.signal });
      clearTimeout(t);
      if (!r.ok) return null;
      const j = await r.json();
      const tr = j && j.responseData && String(j.responseData.translatedText || '').trim();
      if (!tr || /MYMEMORY|INVALID|QUERY LENGTH|LIMIT/i.test(tr) || tr.toLowerCase() === k) return null;
      state.mt[k] = tr;
      save();
      return tr;
    } catch (e) { return null; }
  }

  let popWord = null;
  function renderPop(form, res, status) {
    const pop = document.getElementById('wpop');
    popWord = form;
    const lemma = res ? res.lemma : form.toLowerCase();
    const enc = encodeURIComponent(lemma.toLowerCase());
    pop.innerHTML =
      '<div class="wp-h"><b>' + esc(form) + '</b>' + speakBtn(form) + '<button class="wp-x" data-act="wp-close" aria-label="Закрыть">×</button></div>' +
      (status === 'loading' ? '<div class="muted small">Ищу перевод…</div>' : '') +
      (status === 'notfound' ? '<div class="muted small">Перевод не найден (нет интернета или слова нет в словаре). Посмотрите в словарях:</div>' : '') +
      (res ? (res.lemma.toLowerCase() !== form.toLowerCase() ? '<div class="wp-lemma">словарная форма: <i>' + esc(res.lemma) + '</i></div>' : '') +
        '<div class="wp-ru">' + esc(res.ru) + '</div>' +
        (res.note ? '<div class="wp-note">' + esc(res.note) + '</div>' : '') +
        (res.src === 'mt' ? '<div class="wp-src">машинный перевод (MyMemory) — может быть неточным</div>' : '') : '') +
      '<div class="wp-actions">' +
        (res ? '<button class="btn small" data-act="wp-add" data-pl="' + esc(res.lemma) + '" data-ru="' + esc(res.ru) + '">+ В карточки</button>' : '') +
        '<a href="https://pl.wiktionary.org/wiki/' + enc + '" target="_blank" rel="noopener">Wiktionary ↗</a>' +
        '<a href="https://glosbe.com/pl/ru/' + enc + '" target="_blank" rel="noopener">Glosbe ↗</a></div>';
  }
  function placePop(span) {
    const pop = document.getElementById('wpop');
    pop.hidden = false;
    if (window.innerWidth <= 560) { pop.classList.add('sheet'); pop.style.left = ''; pop.style.top = ''; return; }
    pop.classList.remove('sheet');
    const r = span.getBoundingClientRect();
    const w = pop.offsetWidth || 300;
    const maxLeft = window.scrollX + document.documentElement.clientWidth - w - 12;
    pop.style.left = Math.max(window.scrollX + 12, Math.min(r.left + window.scrollX, maxLeft)) + 'px';
    pop.style.top = (r.bottom + window.scrollY + 6) + 'px';
  }
  function hidePop() { const p = document.getElementById('wpop'); if (p) p.hidden = true; popWord = null; }

  function showWord(span) {
    const form = span.textContent;
    span.classList.add('looked');
    // фрагменты разных статей (задание «заголовки») несут id своей статьи
    const host = span.closest('[data-aid]');
    const aid = host ? host.dataset.aid : view.article;
    if (view.article && !host) rememberLooked(form);
    const res = lookup(form, aid);
    renderPop(form, res, res ? null : 'loading');
    placePop(span);
    if (!res) {
      machineTranslate(form).then((ru) => {
        if (popWord !== form) return;
        renderPop(form, ru ? { lemma: form.toLowerCase(), ru, note: '', src: 'mt' } : null, ru ? null : 'notfound');
        placePop(span);
        if (view.article) updateLooked();
      });
    }
  }

  function rememberLooked(form) {
    const id = view.article;
    const st = state.reading[id] = state.reading[id] || {};
    st.looked = st.looked || [];
    const k = form.toLowerCase();
    if (!st.looked.includes(k)) { st.looked.push(k); save(); updateLooked(); }
  }
  function lookedHtml(id) {
    const list = (state.reading[id] && state.reading[id].looked) || [];
    if (!list.length) return '<p class="muted small">Пока пусто — кликните по незнакомому слову в тексте.</p>';
    return '<table class="vocab">' + list.map((w) => {
      const r = lookup(w, id);
      return '<tr><td>' + speakBtn(w) + '</td><td class="pl-word">' + esc(w) + (r && r.lemma.toLowerCase() !== w ? ' <span class="muted small">(' + esc(r.lemma) + ')</span>' : '') + '</td><td>' + (r ? esc(r.ru) : '<span class="muted">—</span>') + '</td></tr>';
    }).join('') + '</table><button class="btn small" data-act="looked-add" data-id="' + id + '">+ Все эти слова в карточки</button>';
  }
  function updateLooked() { const el = document.getElementById('looked-list'); if (el && view.article) el.innerHTML = lookedHtml(view.article); }

  const lessonsDone = (t) => (SESSIONS_BY_TRACK[t || 'b1'] || []).filter((s) => s.kind === 'lesson' && state.sessions[s.id]).length;
  const articleDone = (id) => !!(state.reading[id] && state.reading[id].done);
  function recommendedArticle() {
    // статьи начинаются с A2+: в курсе A1 рекомендуем их после 18-го урока
    if (state.profile && track() === 'a1') {
      return lessonsDone('a1') >= 18 ? ARTICLES.find((a) => /^A2/.test(a.level) && !articleDone(a.id)) || null : null;
    }
    // курс A2: статьи A2 по урокам курса (поле a2after), затем разминка A2+
    if (state.profile && track() === 'a2') {
      const n2 = lessonsDone('a2');
      return ARTICLES.find((a) => a.level === 'A2' && !articleDone(a.id) && (a.a2after || 0) <= n2) || ARTICLES.find((a) => a.level === 'A2+' && !articleDone(a.id) && n2 >= 10) || null;
    }
    const n = lessonsDone();
    return ARTICLES.find((a) => a.level !== 'A2' && !articleDone(a.id) && a.after <= n) || null;
  }

  function renderReadingList() {
    const n = lessonsDone();
    const rec = recommendedArticle();
    const doneN = ARTICLES.filter((a) => articleDone(a.id)).length;
    const row = (a) => {
      const st = state.reading[a.id] || {};
      const sc = st.done && st.score && st.score.total ? st.score.correct + '/' + st.score.total : '';
      const early = !st.done && a.after > n;
      return `<a class="plan-row ${st.done ? 'done' : ''} ${rec && rec.id === a.id ? 'next' : ''}" href="#/reading/${a.id}">
        <span class="pr-date">${a.level}</span>
        <span class="pr-title">${esc(a.title)}<small>${esc(a.topic)} · ${words(a.text)} слов${early ? ' · лучше после урока ' + (a.after + 1) : ''}</small></span>
        <span class="pr-parts"><span class="chip part-C">Чтение</span></span>
        <span class="pr-status">${st.done ? '✓ ' + sc : rec && rec.id === a.id ? 'Рекомендуем' : ''}</span></a>`;
    };
    app().innerHTML = `
      <h1>Чтение</h1>
      <p class="muted">Статьи на темы экзамена: от разминки A2+ до уровня с запасом B1+. <b>Кликните по любому слову</b> — появится перевод на русский, словарная форма и грамматическая подсказка. После текста — вопросы в формате части «Rozumienie tekstów pisanych».</p>
      <div class="card">
        <div class="kicker">Прочитано ${doneN} из ${ARTICLES.length}</div>
        ${bar(doneN, ARTICLES.length)}
        ${rec ? `<p>Рекомендуем сейчас: <b>${esc(rec.title)}</b> (${rec.level})</p><a class="btn primary" href="#/reading/${rec.id}">Читать</a>`
          : doneN === ARTICLES.length ? '<p>Все статьи прочитаны 🎉 Продолжайте читать новости на Polskie Radio и книги на Wolne Lektury.</p>'
          : '<p class="muted">Следующие статьи откроются по мере прохождения уроков — но читать их можно и раньше.</p>'}
      </div>
      ${KPK2 && KPK2.readers.some((b) => kHas(b.file)) ? `<section class="card" id="readers-sec"><h2>📚 Книги для чтения «Czytaj krok po kroku»</h2>
        <p class="muted small">Простые истории о героях учебника «Polski krok po kroku» — уровень A1, хорошая разминка для A2. После каждого рассказа есть упражнения, в конце книги — ключ и словарик. Файлы из папки <code>materials_a2/</code>.</p>
        ${KPK2.readers.map((b, bi) => kHas(b.file) ? '<details><summary>📖 Czytaj krok po kroku ' + (bi + 1) + ' — к урокам ' + (bi * 5 + 1) + '–' + (bi * 5 + 5) + ' учебника A1</summary><div class="res-list">' + b.stories.map((_, si) => resLink(kpkReaderRes(bi, si))).join('') + '</div></details>' : '').join('')}
      </section>` : ''}
      ${KPK2 && LOCAL_HOST && !KPK2.readers.some((b) => kHas(b.file)) && KPK2.readers.every((b) => fileUrl(b.file) in fileAvail) ? '<p class="muted small">📚 Книги для чтения «Czytaj krok po kroku» появятся здесь, если положить их PDF в папку <code>materials_a2/</code> (имена файлов — в README).</p>' : ''}
      ${LEVELS.map(([lv, label]) => {
        const items = ARTICLES.filter((a) => a.level === lv);
        return items.length ? `<div class="week"><div class="week-h">${label}</div>${items.map(row).join('')}</div>` : '';
      }).join('')}
      <section class="card"><h2>Где читать ещё</h2><div class="res-list">${[R.radio, R.wolne, { title: 'Wikipedia po polsku', url: 'https://pl.wikipedia.org/', note: 'Статьи на темы экзамена' }].map(resLink).join('')}</div></section>`;
  }

  function renderArticle(id) {
    const a = ARTICLE_BY_ID[id];
    if (!a) { app().innerHTML = '<div class="card"><h2>Статья не найдена</h2><a href="#/reading">Ко всем статьям</a></div>'; return; }
    view = { ex: {}, attempt: {}, sid: null, article: id };
    const st = state.reading[id] || {};
    const nWords = words(a.text);
    const qs = (a.questions || []).map((e, i) => renderExercise(e, id + ':' + i, i + 1)).join('');
    const footer = st.done
      ? `<div class="done-bar">✓ Прочитано ${relDate(st.done)}${st.score && st.score.total ? ' · ответы ' + st.score.correct + '/' + st.score.total : ''} <a class="btn small" href="#/reading">Ко всем статьям</a></div>`
      : `<div class="done-bar"><button class="btn primary big-btn" data-act="article-done" data-id="${id}">Отметить как прочитанное</button></div>`;
    app().innerHTML = `
      <a class="back" href="#/reading">← Все статьи</a>
      <div class="kicker">${a.level} · ${esc(a.topic)} · ${nWords} слов · ≈ ${Math.max(3, Math.round(nWords / 60))} мин</div>
      <h1>${esc(a.title)}</h1>
      <div class="tip">Кликните по слову, чтобы увидеть перевод, словарную форму и грамматику. Просмотренные слова подсвечиваются и собираются в список под текстом.</div>
      <section class="card" id="article-text">
        <div class="btn-row"><button class="btn small" data-act="read-aloud" data-rate="0.9">🔊 Прочитать вслух</button><button class="btn small ghost" data-act="stop-speech">■ Стоп</button><button class="btn small ghost" data-act="listen-mode">🎧 Режим аудирования</button></div>
        <div class="passage article">${clickableParas(a.text)}</div>
      </section>
      ${qs ? `<section class="card"><h2>Проверьте понимание</h2><p class="muted small">Как на экзамене: ответ ищите в тексте, а не в своих знаниях.</p>${qs}<div class="score" id="score"></div></section>` : ''}
      <section class="card"><h2>Слова, которые вы смотрели</h2><div id="looked-list">${lookedHtml(id)}</div></section>
      <p class="small">${reportLink('article:' + id).replace('Ошибка в задании?', 'Ошибка в тексте или переводе?')}</p>
      ${footer}`;
    const seen = new Set(st.looked || []);
    document.querySelectorAll('#article-text .w').forEach((s) => { if (seen.has(s.textContent.toLowerCase())) s.classList.add('looked'); });
    updateScore();
    window.scrollTo(0, 0);
  }

  function completeArticle(id) {
    const keys = Object.keys(view.ex);
    const answered = keys.filter((k) => k in view.attempt).length;
    const correct = keys.filter((k) => view.attempt[k] === true).length;
    if (keys.length && answered < keys.length && !confirm('Вы ответили на ' + answered + ' из ' + keys.length + ' вопросов. Всё равно отметить статью прочитанной?')) return;
    state.reading[id] = Object.assign(state.reading[id] || {}, { done: today(), score: { correct, total: keys.length } });
    // закрываем соответствующие задания в ДЗ
    Object.keys(state.homework).forEach((sid) => {
      homeworkFor(SESSION_BY_ID[sid]).forEach((t, i) => { if (t.type === 'article' && t.id === id) taskState(sid, i).done = true; });
      if (hwDone(sid) && !state.homework[sid].completed) state.homework[sid].completed = today();
    });
    save();
    toast('Статья прочитана!' + (keys.length ? ' Ответы: ' + correct + '/' + keys.length + '.' : ''));
    renderArticle(id);
    updateNav();
  }

  // ---------------------------------------------------------------- практика: диктант, чтение в формате экзамена, слабые места
  const practiceState = () => {
    const p = (state.practice = state.practice && typeof state.practice === 'object' ? state.practice : {});
    ['dict', 'titles'].forEach((k) => { if (!Array.isArray(p[k])) p[k] = []; });
    ['gaps', 'speak', 'write', 'gram'].forEach((k) => { if (!p[k] || typeof p[k] !== 'object' || Array.isArray(p[k])) p[k] = {}; });
    return p;
  };
  const pushHistory = (list, item) => { list.push(item); if (list.length > 50) list.splice(0, list.length - 50); };
  const pct = (ok, total) => (total ? Math.round((ok / total) * 100) : 0);

  // предложения статьи: абзацы → строки → предложения.
  // Граница — [.!?…] + пробел + заглавная буква, тире или кавычка, поэтому «18.00» и «9,40 zł» не режутся.
  const SENT_RE = /(?<=[.!?…])\s+(?=[–—«„"(\p{Lu}])/u;
  const articleParas = (a) => a.text.split(/\n\n+/).map((p) => p.split('\n').map((line) => line.split(SENT_RE)));
  const spoken = (s) => s.replace(/^[–—-]\s*/, '').trim();

  // --- диктант: фразы из статей, озвучка браузером, сравнение по словам
  const DICT_MODES = { a2: { label: 'A2', level: ['A2', 'A2+'] }, b1: { label: 'B1', level: 'B1' }, b1p: { label: 'B1+', level: 'B1+' }, hard: { label: 'Трудная орфография' } };
  const hardness = (s) => (s.toLowerCase().match(/rz|ż|ó|ch|h|ą|ę|ś|ć|ź|ń|ł/g) || []).length / Math.max(1, words(s));
  const DICT_POOL = [];
  ARTICLES.forEach((a) => articleParas(a).forEach((p) => p.forEach((line) => line.forEach((s) => {
    const t = spoken(s), n = words(t);
    // без цифр, кавычек и аббревиатур: их нельзя однозначно записать на слух
    if (n < 5 || n > 16 || /\d/.test(t) || /[«»„”"]/.test(t) || /(^|[^\p{L}])\p{Lu}{2,}(?!\p{L})/u.test(t)) return;
    DICT_POOL.push({ text: t, a: a.id, level: a.level });
  }))));
  const PRACTICE_PER = 8;
  let dictRun = null;
  function buildDictation(mode) {
    let pool;
    if (ARTICLE_BY_ID[mode]) pool = DICT_POOL.filter((x) => x.a === mode).slice(0, PRACTICE_PER);
    else if (mode === 'hard') pool = shuffle(DICT_POOL.slice().sort((x, y) => hardness(y.text) - hardness(x.text)).slice(0, 80)).slice(0, PRACTICE_PER);
    else pool = shuffle(DICT_POOL.filter((x) => [].concat((DICT_MODES[mode] || DICT_MODES.b1).level).includes(x.level))).slice(0, PRACTICE_PER);
    return { mode, items: pool, i: 0, results: [], plays: 0, checked: false };
  }
  const dTokens = (s) => normAns(s).split(' ').filter(Boolean);
  const orthoKey = (s) => stripPl(s.replace(/ó/g, 'u').replace(/rz/g, 'ż').replace(/ch/g, 'h'));
  // выравнивание введённого текста с образцом (наибольшая общая подпоследовательность слов)
  function compareDictation(target, typed) {
    const T = dTokens(target), U = dTokens(typed);
    const L = Array.from({ length: T.length + 1 }, () => new Array(U.length + 1).fill(0));
    for (let i = T.length - 1; i >= 0; i--) for (let j = U.length - 1; j >= 0; j--) L[i][j] = T[i] === U[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const res = [], extra = [];
    let i = 0, j = 0, missT = [], extraU = [];
    const flush = () => {
      // между совпадениями: пропущенные слова образца и лишние введённые — пары считаем заменой
      missT.forEach((ti, k) => {
        const v = extraU[k];
        if (v == null) { res[ti] = { w: T[ti], cls: 'miss' }; return; }
        const cls = stripPl(v) === stripPl(T[ti]) ? 'pl' : orthoKey(v) === orthoKey(T[ti]) ? 'ortho' : 'wrong';
        res[ti] = { w: T[ti], cls, typed: v };
      });
      extraU.slice(missT.length).forEach((v) => extra.push(v));
      missT = []; extraU = [];
    };
    while (i < T.length || j < U.length) {
      if (i < T.length && j < U.length && T[i] === U[j]) { flush(); res[i] = { w: T[i], cls: 'ok' }; i++; j++; }
      else if (j < U.length && (i >= T.length || L[i][j + 1] >= L[i + 1][j])) extraU.push(U[j++]);
      else missT.push(i++);
    }
    flush();
    return { words: res, extra, ok: res.filter((x) => x.cls === 'ok').length, total: T.length };
  }
  function dictResultHtml(r) {
    const marks = r.words.map((x) => x.cls === 'ok' ? '<span class="d-w d-ok">' + esc(x.w) + '</span>'
      : x.cls === 'miss' ? '<span class="d-w d-miss" title="пропущено">' + esc(x.w) + '</span>'
      : '<span class="d-w d-' + x.cls + '"><s>' + esc(x.typed) + '</s> ' + esc(x.w) + '</span>').join(' ');
    const kinds = new Set(r.words.map((x) => x.cls));
    const hints = [];
    if (kinds.has('pl')) hints.push('<b>Польские буквы.</b> ' + esc(RULES.diacritics ? RULES.diacritics.text : ''));
    if (kinds.has('ortho')) hints.push('<b>Орфография.</b> ó/u, rz/ż и ch/h звучат одинаково, написание нужно запоминать. Помогают чередования: <i>morze — morski</i> (rz ↔ r), <i>stół — stoły</i> (ó ↔ o), <i>może — mogę</i> (ż ↔ g).');
    if (kinds.has('miss')) hints.push('<b>Пропущенные слова</b> подчёркнуты. Слушайте ещё раз медленно и следите за короткими словами: się, nie, w, z, że.');
    return '<div class="d-res"><div class="d-line">' + marks + '</div>' +
      (r.extra.length ? '<div class="muted small">Лишние слова: ' + r.extra.map(esc).join(', ') + '</div>' : '') +
      '<div class="d-score">Верно ' + r.ok + ' из ' + r.total + ' слов · <b>' + pct(r.ok, r.total) + '%</b></div>' +
      (hints.length ? '<div class="note">' + hints.join('<br>') + '</div>' : '') + '</div>';
  }
  function renderDictation(mode) {
    if (!dictRun || dictRun.mode !== mode) dictRun = buildDictation(mode);
    const run = dictRun;
    const src = ARTICLE_BY_ID[mode] ? '«' + ARTICLE_BY_ID[mode].title + '»' : (DICT_MODES[mode] || DICT_MODES.b1).label;
    if (!run.items.length) { app().innerHTML = '<a class="back" href="#/practice">← Практика</a><div class="card"><h2>Нет подходящих фраз</h2><p>Выберите другой набор.</p></div>'; return; }
    if (run.i >= run.items.length) {
      const ok = run.results.reduce((n, r) => n + r.ok, 0), total = run.results.reduce((n, r) => n + r.total, 0);
      const wrong = [];
      run.results.forEach((r, k) => r.words.forEach((x) => { if (x.cls !== 'ok') wrong.push({ w: x.w, a: run.items[k].a }); }));
      if (!run.saved) { pushHistory(practiceState().dict, { date: today(), mode, ok, total }); run.saved = true; save(); }
      app().innerHTML = `
        <a class="back" href="#/practice">← Практика</a>
        <h1>Диктант: итоги</h1>
        <div class="card"><div class="kicker">${esc(src)} · ${run.items.length} ${plural(run.items.length, 'фраза', 'фразы', 'фраз')}</div>
          <div class="big">${pct(ok, total)}% <small>${ok} из ${total} слов без ошибок</small></div>${bar(ok, total, pct(ok, total) >= PASS * 100 ? 'good' : 'warn')}
          <div class="btn-row">${wrong.length ? '<button class="btn" data-act="d-cards">+ Слова с ошибками в карточки (' + wrong.length + ')</button>' : ''}
            <button class="btn primary" data-act="d-again">Ещё диктант</button><a class="btn ghost" href="#/practice">Готово</a></div></div>
        ${run.results.map((r, k) => '<div class="card"><div class="kicker">Фраза ' + (k + 1) + ' · ' + speakBtn(run.items[k].text) + '</div>' + dictResultHtml(r) + '</div>').join('')}`;
      run.wrong = wrong;
      return;
    }
    const it = run.items[run.i];
    app().innerHTML = `
      <a class="back" href="#/practice">← Практика</a>
      <div class="kicker">Диктант · ${esc(src)} · фраза ${run.i + 1} из ${run.items.length}</div>
      <h1>Напишите, что услышали</h1>
      <p class="muted small">Заглавные буквы и знаки препинания не проверяются, польские буквы — проверяются. На экзамене запись звучит максимум дважды: попробуйте справиться с двух прослушиваний.</p>
      <section class="card">
        <div class="btn-row"><button class="btn primary" data-act="d-play" data-rate="0.85">▶ Слушать</button><button class="btn" data-act="d-play" data-rate="0.6">🐢 Медленно</button><span class="muted small" id="d-plays">прослушано: ${run.plays}</span></div>
        <textarea id="d-in" class="pl d-in" rows="3" autocomplete="off" spellcheck="false" placeholder="Pisz tutaj…" ${run.checked ? 'disabled' : ''}>${run.checked ? esc(run.typed || '') : ''}</textarea>
        <div class="btn-row">${run.checked
          ? '<button class="btn primary" data-act="d-next">' + (run.i + 1 < run.items.length ? 'Дальше →' : 'Итоги') + '</button>'
          : '<button class="btn primary" data-act="d-check">Проверить</button><button class="btn ghost" data-act="d-giveup">Не разобрал — показать</button>'}</div>
        <div id="d-res">${run.checked ? dictResultHtml(run.results[run.i]) : ''}</div>
      </section>`;
    if (!run.checked) { const ta = document.getElementById('d-in'); if (ta && window.innerWidth > 720) ta.focus(); }
  }
  function checkDictation(giveUp) {
    const run = dictRun;
    const ta = document.getElementById('d-in');
    const typed = giveUp ? '' : ta.value;
    if (!giveUp && !typed.trim()) { toast('Напишите хотя бы часть фразы'); ta.focus(); return; }
    run.typed = typed;
    run.results[run.i] = compareDictation(run.items[run.i].text, typed);
    run.checked = true;
    renderDictation(run.mode);
  }

  // --- Zadanie III: вставьте удалённые фрагменты (из статьи убираются предложения, один фрагмент лишний)
  function gapTask(a) {
    const paras = articleParas(a);
    const picks = [];
    paras.forEach((p, pi) => {
      const cand = [];
      p.forEach((line, li) => line.forEach((s, si) => {
        if ((pi === 0 && li === 0 && si === 0) || (si === 0 && /^[–—]/.test(s))) return; // не первое предложение текста и не начало реплики
        const n = words(s);
        if (n >= 6 && n <= 26) cand.push({ pi, li, si, text: s });
      }));
      if (cand.length) picks.push(cand[Math.floor(cand.length / 2)]);
    });
    if (picks.length < 3) return null;
    const chosen = picks.length <= 5 ? picks : [0, 1, 2, 3, 4].map((k) => picks[Math.round((k * (picks.length - 1)) / 4)]);
    return { a, paras, gaps: chosen };
  }
  const GAP_ARTICLES = ARTICLES.filter((a) => gapTask(a));
  let gapRun = null;
  function buildGapRun(id, exclude) {
    const a = ARTICLE_BY_ID[id] && GAP_ARTICLES.includes(ARTICLE_BY_ID[id]) ? ARTICLE_BY_ID[id] : shuffle(GAP_ARTICLES.filter((x) => x.id !== exclude))[0];
    const t = gapTask(a);
    // лишний фрагмент должен быть правдоподобным: берём его из самой близкой по словарю статьи
    // (тема близкая), но предложение берём из малопохожих, чтобы оно не подошло ни к одному пропуску
    const vocab = (s) => new Set((s.toLowerCase().match(/\p{L}{5,}/gu) || []));
    const av = vocab(a.text);
    const overlap = (s) => { let n = 0; vocab(s).forEach((x) => { if (av.has(x)) n++; }); return n; };
    const other = GAP_ARTICLES.filter((x) => x !== a).map((x) => ({ x, n: overlap(x.text) })).sort((p, q) => q.n - p.n)[0].x;
    const pool = gapTask(other).paras.flat(2).filter((s) => !/^[–—]/.test(s) && words(s) >= 6 && words(s) <= 26)
      .map((s) => ({ s, n: overlap(s) / words(s) })).sort((p, q) => p.n - q.n);
    const extra = pool[Math.floor(pool.length / 4)].s; // из нижней четверти по сходству: тема близкая, но в пропуски не подходит
    const letters = 'ABCDEFGH';
    const frags = shuffle(t.gaps.map((g, k) => ({ text: g.text, gap: k })).concat([{ text: extra, gap: null }])).map((f, k) => Object.assign(f, { letter: letters[k] }));
    return { id: a.id, t, frags, checked: false };
  }
  function renderGaps(id) {
    if (!gapRun || (id && gapRun.id !== id)) gapRun = buildGapRun(id);
    const run = gapRun, a = ARTICLE_BY_ID[run.id], t = run.t;
    view.article = a.id;
    const gapAt = {};
    t.gaps.forEach((g, k) => { gapAt[g.pi + ':' + g.li + ':' + g.si] = k; });
    const textHtml = t.paras.map((p, pi) => '<p>' + p.map((line, li) => line.map((s, si) => {
      const k = gapAt[pi + ':' + li + ':' + si];
      if (k == null) return clickable(s);
      return '<span class="gap-slot"><b>(' + (k + 1) + ')</b> <select class="xsel gap-sel" data-g="' + k + '"><option value="">…</option>' +
        run.frags.map((f) => '<option value="' + f.letter + '">' + f.letter + '</option>').join('') + '</select><span class="gap-fb"></span></span>';
    }).join(' ')).join('<br>') + '</p>').join('');
    const last = practiceState().gaps[a.id];
    app().innerHTML = `
      <a class="back" href="#/practice">← Практика</a>
      <div class="kicker">Чтение · как Zadanie III на экзамене · ${a.level}</div>
      <h1>Вставьте пропущенные фрагменты</h1>
      <p class="muted">Из текста «${esc(a.title)}» убрали ${t.gaps.length} ${plural(t.gaps.length, 'предложение', 'предложения', 'предложений')}. Выберите для каждого пропуска подходящий фрагмент. <b>Один фрагмент лишний.</b>${last ? ' Прошлый результат: ' + Number(last.ok) + '/' + Number(last.total) + '.' : ''}</p>
      <section class="card"><h2>Фрагменты</h2><ol class="frags">${run.frags.map((f) => '<li data-letter="' + f.letter + '"><b>' + f.letter + '</b> <span>' + clickable(f.text) + '</span></li>').join('')}</ol></section>
      <section class="card"><div class="passage article gap-text">${textHtml}</div></section>
      <div class="tip">Как решать: читайте предложения <b>до и после</b> пропуска. Ищите связки: местоимения (ten, ona, to, tam), союзы и слова-связки (ale, dlatego, jednak, też), повтор слов и логику времени. Сначала вставьте уверенные ответы, затем методом исключения — остальные.</div>
      <div id="gap-result"></div>
      <div class="done-bar">${run.checked ? '' : '<button class="btn primary" data-act="gap-check">Проверить</button>'}<button class="btn" data-act="gap-new">Другой текст</button></div>`;
    window.scrollTo(0, 0);
  }
  function checkGaps() {
    const run = gapRun;
    const sels = Array.from(document.querySelectorAll('.gap-sel'));
    if (sels.some((s) => !s.value) && !confirm('Заполнены не все пропуски. Проверить так?')) return;
    let ok = 0;
    sels.forEach((s) => {
      const k = Number(s.dataset.g), right = run.frags.find((f) => f.gap === k);
      const good = s.value === right.letter;
      if (good) ok++;
      s.disabled = true;
      s.classList.add(good ? 'right' : 'wrong');
      s.nextElementSibling.innerHTML = good ? ' ✓' : ' → <b>' + right.letter + '</b>: <i>' + esc(right.text) + '</i>';
    });
    const extra = run.frags.find((f) => f.gap == null);
    document.querySelector('.frags li[data-letter="' + extra.letter + '"]').classList.add('extra');
    run.checked = true;
    practiceState().gaps[run.id] = { date: today(), ok, total: sels.length };
    save();
    document.getElementById('gap-result').innerHTML = '<div class="card"><div class="big">' + ok + ' <small>из ' + sels.length + '</small></div>' + bar(ok, sels.length, ok / sels.length >= PASS ? 'good' : 'warn') +
      '<p class="muted small">Лишний фрагмент — <b>' + extra.letter + '</b>, он из другого текста. ' + (ok === sels.length ? 'Отлично!' : 'Разберите ошибки: правильные ответы показаны прямо в тексте.') + '</p></div>';
    const btn = document.querySelector('[data-act="gap-check"]');
    if (btn) btn.remove();
  }

  // --- Zadanie IV: подберите заголовки к текстам (заголовки — перефраз, один текст лишний)
  const TITLE_ARTICLES = ARTICLES.filter((a) => a.headline);
  const fragmentOf = (a) => {
    const p = a.text.split(/\n\n+/).find((x) => words(x) >= 25) || a.text.split(/\n\n+/)[0];
    return p.replace(/\n/g, ' ');
  };
  let titleRun = null;
  function buildTitleRun() {
    const pick = shuffle(TITLE_ARTICLES).slice(0, 7);
    const letters = 'ABCDEFG';
    const frags = shuffle(pick).map((a, k) => ({ a: a.id, letter: letters[k] }));
    return { titles: pick.slice(0, 6).map((a) => a.id), frags, checked: false };
  }
  function renderTitles() {
    if (!titleRun) titleRun = buildTitleRun();
    const run = titleRun;
    const hist = practiceState().titles;
    const last = hist[hist.length - 1];
    app().innerHTML = `
      <a class="back" href="#/practice">← Практика</a>
      <div class="kicker">Чтение · как Zadanie IV на экзамене</div>
      <h1>Подберите заголовки к текстам</h1>
      <p class="muted">Прочитайте фрагменты A–G и подберите к каждому заголовку (1–6) свой фрагмент. <b>Один фрагмент лишний.</b> Заголовки сформулированы другими словами — ищите смысл, а не одинаковые слова.${last ? ' Прошлый результат: ' + Number(last.ok) + '/' + Number(last.total) + '.' : ''}</p>
      <section class="card"><h2>Заголовки</h2>
        ${run.titles.map((id, k) => `<div class="m-row title-row"><span class="m-left"><b>${k + 1}.</b> ${esc(ARTICLE_BY_ID[id].headline)}</span>
          <select class="xsel title-sel" data-t="${id}"><option value="">— фрагмент —</option>${run.frags.map((f) => '<option value="' + f.letter + '">' + f.letter + '</option>').join('')}</select><span class="m-fb"></span></div>`).join('')}
      </section>
      ${run.frags.map((f) => `<section class="card frag-card" data-letter="${f.letter}" data-aid="${f.a}"><div class="kicker">Фрагмент ${f.letter}</div><div class="passage article">${'<p>' + clickable(fragmentOf(ARTICLE_BY_ID[f.a])) + '</p>'}</div></section>`).join('')}
      <div id="title-result"></div>
      <div class="done-bar">${run.checked ? '' : '<button class="btn primary" data-act="title-check">Проверить</button>'}<button class="btn" data-act="title-new">Новый набор</button></div>`;
    window.scrollTo(0, 0);
  }
  function checkTitles() {
    const run = titleRun;
    const sels = Array.from(document.querySelectorAll('.title-sel'));
    if (sels.some((s) => !s.value) && !confirm('Подобраны не все заголовки. Проверить так?')) return;
    let ok = 0;
    sels.forEach((s) => {
      const right = run.frags.find((f) => f.a === s.dataset.t);
      const good = s.value === right.letter;
      if (good) ok++;
      s.disabled = true;
      s.classList.add(good ? 'right' : 'wrong');
      s.nextElementSibling.innerHTML = good ? '✓' : '→ ' + right.letter;
    });
    const extra = run.frags.find((f) => !run.titles.includes(f.a));
    const ec = document.querySelector('.frag-card[data-letter="' + extra.letter + '"]');
    if (ec) ec.classList.add('extra');
    run.checked = true;
    pushHistory(practiceState().titles, { date: today(), ok, total: sels.length });
    save();
    document.getElementById('title-result').innerHTML = '<div class="card"><div class="big">' + ok + ' <small>из ' + sels.length + '</small></div>' + bar(ok, sels.length, ok / sels.length >= PASS ? 'good' : 'warn') +
      '<p class="muted small">Лишний фрагмент — <b>' + extra.letter + '</b> (из статьи «' + esc(ARTICLE_BY_ID[extra.a].title) + '»). Полные статьи — в разделе <a href="#/reading">Чтение</a>.</p></div>';
    const btn = document.querySelector('[data-act="title-check"]');
    if (btn) btn.remove();
  }

  // --- слабые места: статистика ошибок по правилам и тренировка по ним
  const TRAINABLE = {}; // правило → упражнения, которые можно решать вне урока (без текста и записи)
  ALL_LESSONS.forEach((l) => {
    if (l.noReview) return;
    (l.exercises || []).forEach((e, i) => {
      if (!e.r || e.part === 'S' || e.part === 'C') return;
      (TRAINABLE[e.r] = TRAINABLE[e.r] || []).push({ key: l.id + ':' + i, e });
    });
  });
  const trainable = (r) => (TRAINABLE[r] || []).filter((x) => sidTrack(x.key.split(':')[0]) === track());
  function weakRules() {
    const cur = track(), st = {};
    for (const [key, a] of Object.entries(state.answers)) {
      const e = EX_INDEX[key];
      if (!e || !e.r || !RULES[e.r]) continue;
      const owner = sidTrack(key.split(':')[0]);
      if (owner && owner !== cur) continue;
      const s = (st[e.r] = st[e.r] || { r: e.r, total: 0, wrong: 0 });
      s.total++;
      if (!a.ok) s.wrong++;
    }
    return Object.values(st).filter((s) => s.wrong > 0).sort((x, y) => y.wrong - x.wrong || y.wrong / y.total - x.wrong / x.total);
  }
  // сначала упражнения с ошибкой, затем нерешённые, затем решённые верно
  const orderForTraining = (list) => {
    const wrong = list.filter((x) => state.answers[x.key] && !state.answers[x.key].ok);
    const unseen = list.filter((x) => !state.answers[x.key]);
    const right = list.filter((x) => state.answers[x.key] && state.answers[x.key].ok);
    return shuffle(wrong).concat(shuffle(unseen), shuffle(right));
  };
  function trainingSet(ruleId) {
    if (ruleId) return orderForTraining(trainable(ruleId)).slice(0, 8);
    // смешанная: по очереди из самых слабых правил
    const queues = weakRules().map((s) => orderForTraining(trainable(s.r))).filter((q) => q.length).slice(0, 5);
    const out = [];
    while (out.length < 10 && queues.some((q) => q.length)) queues.forEach((q) => { if (q.length && out.length < 10) out.push(q.shift()); });
    return out;
  }
  function theoryLink(ruleId) {
    const r = RULES[ruleId];
    const lid = r && r.lesson;
    return lid && SESSION_BY_ID[lid] ? '<a href="#/lesson/' + lid + '/' + encodeURIComponent(ruleId) + '">Теория: ' + esc(SESSION_BY_ID[lid].title) + '</a>' : '';
  }
  function renderTraining(ruleId) {
    const set = trainingSet(ruleId);
    const r = ruleId && RULES[ruleId];
    view = { ex: {}, attempt: {}, sid: null, training: ruleId || 'weak' };
    app().innerHTML = `
      <a class="back" href="#/practice">← Практика</a>
      <div class="kicker">Тренировка слабых мест</div>
      <h1>${r ? esc(r.title) : 'Смешанная тренировка'}</h1>
      ${r ? '<div class="rule"><div class="rule-h">📘 Правило</div><p>' + esc(r.text) + '</p><div class="rule-links">' + theoryLink(ruleId) + '</div></div>'
        : '<p class="muted">Упражнения по правилам, в которых у вас больше всего ошибок. Сначала — те, где вы ошиблись, потом новые.</p>'}
      ${set.length ? '<section class="card">' + set.map((x, k) => renderExercise(x.e, x.key, k + 1)).join('') + '<div class="score" id="score"></div></section>'
        : '<div class="card"><p>Для этого правила нет упражнений вне урока. ' + (r && r.lesson === 'l22' ? 'Тренируйте его на заданиях чтения в формате экзамена.' : 'Повторите теорию урока.') + '</p></div>'}
      <div class="done-bar"><a class="btn primary" href="#/practice">Готово</a><button class="btn" data-act="train-again">Ещё набор</button></div>`;
    updateScore();
    window.scrollTo(0, 0);
  }

  const PRACTICE_DATA = window.PL_PRACTICE || { speaking: [], writing: [], grammar: null, speakPhrases: {}, speakTime: {}, writePhrases: {}, letterStyle: {} };

  // --- говорение: задания устной части с таймером, записью и образцом ответа
  const SPEAK_KINDS = { intro: 'Рассказ о себе', person: 'Человек с фотографии', photo: 'Описание фото', topic: 'Высказывание на тему', situation: 'Ситуация', set: 'Полный набор устной части (учебник «Polski na B1»)' };
  if (Array.isArray(window.PL_BOOK_SPEAKING) && window.PL_BOOK_SPEAKING.length) {
    PRACTICE_DATA.speaking = PRACTICE_DATA.speaking.concat(window.PL_BOOK_SPEAKING);
    PRACTICE_DATA.speakTime = Object.assign({ set: { prep: 300, talk: 420 } }, PRACTICE_DATA.speakTime);
    const ph = PRACTICE_DATA.speakPhrases || {};
    PRACTICE_DATA.speakPhrases = Object.assign({ set: [].concat((ph.photo || []).slice(0, 3), (ph.topic || []).slice(0, 3), (ph.situation || []).slice(0, 3)) }, ph);
  }
  const taskLevel = (x) => x.level || 'B1';
  const myLevel = () => (track() === 'b1' ? 'B1' : 'A2');
  const levelOrder = (list) => [...new Set(list.map(taskLevel))].sort((a, b) => (a === myLevel() ? -1 : b === myLevel() ? 1 : a.localeCompare(b)));
  const SPEAK_BY_ID = Object.fromEntries(PRACTICE_DATA.speaking.map((x) => [x.id, x]));
  let spTimer = { id: null, left: 0, phase: null };
  const stopSpTimer = () => { clearInterval(spTimer.id); spTimer = { id: null, left: 0, phase: null }; };
  function spTick() {
    spTimer.left--;
    const el = document.getElementById('sp-time');
    if (el) el.textContent = fmtSec(spTimer.left);
    if (spTimer.left > 0) return;
    const phase = spTimer.phase;
    stopSpTimer();
    beep();
    const ph = document.getElementById('sp-phase');
    if (phase === 'prep') { if (ph) ph.textContent = 'Подготовка закончилась. Нажмите «Отвечать» и говорите.'; }
    else { if (rec) rec.mr.stop(); if (ph) ph.textContent = 'Время ответа вышло. Прослушайте запись и сравните с образцом.'; }
  }
  function startSpTimer(phase, sec) {
    stopSpTimer();
    spTimer = { id: setInterval(spTick, 1000), left: sec, phase };
    document.getElementById('sp-time').textContent = fmtSec(sec);
    document.getElementById('sp-phase').textContent = phase === 'prep' ? 'Подготовка: продумайте ответ по каждому вопросу, можно делать заметки.' : 'Говорите! Отвечайте на все вопросы по порядку.';
  }
  function renderSpeakingList() {
    const done = practiceState().speak;
    app().innerHTML = `
      <a class="back" href="#/practice">← Практика</a>
      <h1>Говорение</h1>
      <p class="muted">Задания устной части экзаменов A2 и B1. В каждом — время на подготовку и ответ, запись голоса, опорные фразы и образец ответа.</p>
      ${levelOrder(PRACTICE_DATA.speaking).map((lv) => `<h2>Уровень ${lv}${lv === myLevel() ? ' — ваш курс' : ''}</h2>` + Object.entries(SPEAK_KINDS).filter(([k]) => PRACTICE_DATA.speaking.some((x) => x.kind === k && taskLevel(x) === lv)).map(([k, label]) => `<div class="week"><div class="week-h">${label}</div>${PRACTICE_DATA.speaking.filter((x) => x.kind === k && taskLevel(x) === lv).map((x) => `
        <a class="plan-row ${done[x.id] ? 'done' : ''}" href="#/practice/speaking/${x.id}">
          <span class="pr-date">${fmtSec(PRACTICE_DATA.speakTime[k].talk)}</span>
          <span class="pr-title">${esc(x.title)}<small>${esc(x.task || x.questions[0])}</small></span>
          <span class="pr-parts"><span class="chip part-M">Говорение</span></span>
          <span class="pr-status">${done[x.id] ? '✓ ' + relDate(done[x.id]) : ''}</span></a>`).join('')}</div>`).join('')).join('')}`;
  }
  function renderSpeaking(id) {
    const x = SPEAK_BY_ID[id];
    if (!x) { renderSpeakingList(); return; }
    const tm = PRACTICE_DATA.speakTime[x.kind];
    const done = practiceState().speak[id];
    app().innerHTML = `
      <a class="back" href="#/practice/speaking">← Все задания</a>
      <div class="kicker">Говорение ${taskLevel(x)} · ${SPEAK_KINDS[x.kind]} · подготовка ${fmtSec(tm.prep)}, ответ ${fmtSec(tm.talk)}</div>
      <h1>${esc(x.title)}</h1>
      <section class="card">
        ${x.img ? '<p>' + localImg(x.img, 'Fotografia do opisu') + '</p><p class="muted small">Набор из учебника «Polski na B1» (B. Wilczyńska): как на экзамене — 5 минут на подготовку, затем все три задания подряд. Образец ответа и реплики собеседника написаны для тренировки, в книге их нет.</p>' : ''}
        ${x.scene ? '<div class="scene"><div class="kicker">📷 На фотографии</div><p>' + esc(x.scene) + '</p><p class="muted small">Своих фотографий в приложении нет, поэтому сцена описана словами: представьте её и опишите по-польски. Настоящие фото для тренировки есть на Unsplash (раздел «Экзамен» → материалы).</p></div>' : ''}
        ${x.task ? '<p class="sp-task">' + esc(x.task) + '</p>' : ''}
        ${x.questions ? '<ol class="sp-q">' + x.questions.map((q) => '<li>' + esc(q) + '</li>').join('') + '</ol>' : ''}
        ${x.dialog ? '<details><summary>Реплики собеседника для задания 3</summary><ol class="sp-q">' + x.dialog.map((l) => '<li>' + speakBtn(l) + ' ' + esc(l) + '</li>').join('') + '</ol><p class="muted small">Нажимайте 🔊 по очереди и отвечайте вслух.</p></details>' : ''}
      </section>
      <section class="card">
        <div class="sp-clock"><span id="sp-time">${fmtSec(tm.prep)}</span><span id="sp-phase" class="muted">Нажмите «Подготовка», когда будете готовы.</span></div>
        <div class="btn-row"><button class="btn" data-act="sp-prep" data-sec="${tm.prep}">⏱ Подготовка ${fmtSec(tm.prep)}</button><button class="btn primary" data-act="sp-talk" data-sec="${tm.talk}">🎙 Отвечать ${fmtSec(tm.talk)}</button></div>
        <div class="rec"><button class="btn" data-act="rec">● Записать</button><span class="rec-time">0:00</span><audio controls hidden></audio></div>
        <p class="muted small">«Отвечать» запускает таймер и запись. Запись остаётся в браузере и никуда не отправляется.</p>
      </section>
      <section class="card"><h2>Опорные фразы</h2><ul class="phrases">${(PRACTICE_DATA.speakPhrases[x.kind] || []).map((p) => '<li>' + esc(p) + '</li>').join('')}</ul></section>
      <section class="card self-check"><h2>Проверьте себя</h2>
        ${['Ответил(а) на все вопросы задания', 'Говорил(а) всё отведённое время, без долгих пауз', 'Использовал(а) фразы из списка и связки (bo, dlatego, ale, poza tym)', 'Прослушал(а) запись и нашёл(ла) 2–3 своих ошибки'].map((c) => '<label><input type="checkbox"> ' + c + '</label>').join('')}
        <details class="model"><summary>Показать образец ответа</summary>
          <div class="btn-row"><button class="btn small" data-act="sp-model" data-id="${x.id}">🔊 Прослушать образец</button><button class="btn small ghost" data-act="stop-speech">■ Стоп</button></div>
          <div class="passage article">${String(x.model).split(/\n\n+/).map((p) => '<p>' + clickable(p) + '</p>').join('')}</div>
          <p class="muted small">Образец написан от лица мужчины или женщины — меняйте окончания под себя (byłem / byłam).</p></details>
      </section>
      <div class="done-bar"><span id="sp-done-note">${done ? '✓ Выполнено ' + relDate(done) : ''}</span><button class="btn primary" data-act="sp-done" data-id="${x.id}">Отметить выполненным</button><a class="btn" href="#/practice/speaking">Другое задание</a></div>`;
    window.scrollTo(0, 0);
  }

  // --- письмо: задания с автопроверкой формы и образцом
  const WRITE_BY_ID = Object.fromEntries(PRACTICE_DATA.writing.map((x) => [x.id, x]));
  const STOPWORDS = new Set('jest są się nie ale że to na w z do i a o od po za dla jak co czy bo już też tak jego jej ich mnie mi ci cię go mu nam was pan pani państwo bardzo jestem mam będzie był była było były byli może tylko jeszcze który która które które tego tym jestem kiedy więc'.split(' '));
  function analyzeWriting(t, text) {
    const n = words(text);
    const lines = text.split('\n').map((s) => s.trim()).filter(Boolean);
    const res = [];
    const add = (st, label, hint) => res.push({ st, label, hint: hint || '' });
    add(n >= t.min && n <= t.max ? 'ok' : n >= t.min * 0.85 && n <= t.max * 1.15 ? 'warn' : 'bad', 'Объём: ' + n + ' ' + plural(n, 'слово', 'слова', 'слов') + ' (нужно ' + t.min + '–' + t.max + ')',
      n < t.min ? 'Слишком коротко: за неполное выполнение задания снимают баллы.' : n > t.max ? 'Длиннее нормы — уберите повторы и лишние подробности.' : '');
    t.points.forEach((p) => { const ok = p.re.test(text); add(ok ? 'ok' : 'warn', 'Пункт задания: ' + p.l, ok ? '' : 'Не нашёл признаков этого пункта — проверьте, раскрыт ли он.'); });
    const st = PRACTICE_DATA.letterStyle[t.style];
    if (st) {
      const first = lines[0] || '', last = lines[lines.length - 1] || '';
      add(st.greet.test(first) ? 'ok' : 'bad', 'Обращение в первой строке (' + (t.style === 'formal' ? 'официальное: Szanowni Państwo, / Szanowna Pani,' : 'дружеское: Cześć…, Droga…, Drogi…') + ')',
        t.style === 'formal' && /^\s*(cześć|hej)/i.test(first) ? '«Cześć» и «Hej» в официальном письме не подходят.' : '');
      add(st.close.test(text) ? 'ok' : 'bad', 'Завершающая формула (' + (t.style === 'formal' ? 'Z poważaniem / Z wyrazami szacunku' : 'Pozdrawiam / Ściskam / Do zobaczenia') + ')');
      add(lines.length > 2 && words(last) <= 5 && !/[.!?:]$/.test(last) ? 'ok' : 'warn', 'Подпись последней строкой', 'Закончите письмо своим именем.');
      if (t.style === 'formal' && /(^|[^\p{L}])(pan|pani|panu|panią|państwo|państwa|państwu)(?!\p{L})/u.test(text)) add('warn', 'Pan / Pani / Państwo — с большой буквы', 'В письме вежливые обращения пишут с заглавной: «Proszę Państwa o…», «dziękuję Pani».');
    }
    if (n > 15 && !/[ąćęłńóśźż]/i.test(text)) add('bad', 'Польские буквы', RULES.diacritics ? RULES.diacritics.text : '');
    const counts = {};
    (text.toLowerCase().match(/\p{L}{4,}/gu) || []).forEach((w) => { if (!STOPWORDS.has(w)) counts[w] = (counts[w] || 0) + 1; });
    const reps = Object.entries(counts).filter(([, c]) => c >= (t.kind === 'short' ? 3 : 4)).map(([w, c]) => w + ' (' + c + '×)');
    add(reps.length ? 'warn' : 'ok', reps.length ? 'Повторы: ' + reps.join(', ') : 'Без навязчивых повторов', reps.length ? 'Замените часть повторов синонимами или местоимениями.' : '');
    return res;
  }
  function renderWritingList() {
    const w = practiceState().write;
    app().innerHTML = `
      <a class="back" href="#/practice">← Практика</a>
      <h1>Письмо</h1>
      <p class="muted">Задания как в письменной части экзаменов: на A2 — короткий текст (10–50 слов) и длинный (70–110 слов), на B1 — 40–70 и 100–160 слов. Приложение проверяет объём, пункты задания, обращение и подпись, польские буквы и повторы. По кнопке можно отправить текст на проверку грамматики в LanguageTool.</p>
      ${levelOrder(PRACTICE_DATA.writing).map((lv) => `<h2>Уровень ${lv}${lv === myLevel() ? ' — ваш курс' : ''}</h2>` + [['short', 'Короткие тексты'], ['long', 'Длинные тексты']].map(([k, label]) => `<div class="week"><div class="week-h">${label}</div>${PRACTICE_DATA.writing.filter((t) => t.kind === k && taskLevel(t) === lv).map((t) => {
        const d = w[t.id];
        return `<a class="plan-row ${d && d.total ? 'done' : ''}" href="#/practice/writing/${t.id}">
          <span class="pr-date">${t.min}–${t.max}</span>
          <span class="pr-title">${esc(t.title)}<small>${esc(t.prompt)}</small></span>
          <span class="pr-parts"><span class="chip part-P">Письмо</span></span>
          <span class="pr-status">${d && d.total ? '✓ ' + Number(d.ok) + '/' + Number(d.total) : d && d.text ? 'черновик' : ''}</span></a>`;
      }).join('')}</div>`).join('')).join('')}`;
  }
  function renderWriting(id) {
    const t = WRITE_BY_ID[id];
    if (!t) { renderWritingList(); return; }
    const draft = (practiceState().write[id] || {}).text || '';
    const ph = PRACTICE_DATA.writePhrases[t.style || 'none'] || [];
    app().innerHTML = `
      <a class="back" href="#/practice/writing">← Все задания</a>
      <div class="kicker">Письмо ${taskLevel(t)} · ${t.kind === 'short' ? 'короткий текст' : 'длинный текст'} · ${t.min}–${t.max} слов${t.style ? ' · ' + (t.style === 'formal' ? 'официальный стиль' : 'неофициальный стиль') : ''}</div>
      <h1>${esc(t.title)}</h1>
      <section class="card"><p class="sp-task">${esc(t.prompt)} (${t.min}–${t.max} słów)</p><p>Proszę napisać:</p><ul>${t.points.map((p) => '<li>' + esc(p.l) + '</li>').join('')}</ul></section>
      <section class="card">
        <textarea id="w-text" class="pl w-text" rows="12" data-wid="${t.id}" spellcheck="false" placeholder="Pisz tutaj…">${esc(draft)}</textarea>
        <div class="wc" id="w-wc">${words(draft)} / ${t.min}–${t.max} слов</div>
        <div class="btn-row"><button class="btn primary" data-act="w-check">Проверить</button><button class="btn" data-act="w-lt">Грамматика: LanguageTool</button></div>
        <div id="w-res"></div><div id="w-lt"></div>
        <p class="muted small">Черновик сохраняется автоматически. Пункты задания проверяются по ключевым словам — это подсказка, а не оценка экзаменатора.</p>
      </section>
      <details class="card"><summary>Полезные фразы</summary><ul class="phrases">${ph.map((p) => '<li>' + esc(p) + '</li>').join('')}</ul></details>
      <details class="card model"><summary>Образец текста</summary><p class="muted small">Сначала напишите свой текст, потом сравните.</p><div class="passage article">${clickableParas(t.model)}</div></details>`;
    window.scrollTo(0, 0);
  }
  function checkWriting() {
    const ta = document.getElementById('w-text');
    const t = WRITE_BY_ID[ta.dataset.wid];
    if (words(ta.value) < 5) { toast('Сначала напишите текст'); ta.focus(); return; }
    const res = analyzeWriting(t, ta.value);
    const icon = { ok: '✅', warn: '⚠️', bad: '❌' };
    const ok = res.filter((r) => r.st === 'ok').length;
    document.getElementById('w-res').innerHTML = '<div class="kicker">Автопроверка: ' + ok + ' из ' + res.length + '</div><ul class="w-checks">' +
      res.map((r) => '<li class="' + r.st + '">' + icon[r.st] + ' ' + esc(r.label) + (r.hint ? '<div class="muted small">' + esc(r.hint) + '</div>' : '') + '</li>').join('') + '</ul>';
    practiceState().write[t.id] = { text: ta.value, date: today(), ok, total: res.length };
    save();
  }
  // проверка грамматики — только по кнопке и с подтверждением: текст уходит во внешний сервис
  async function languageTool() {
    const ta = document.getElementById('w-text'), out = document.getElementById('w-lt');
    const text = ta.value.trim();
    if (words(text) < 5) { toast('Сначала напишите текст'); return; }
    if (!confirm('Текст будет отправлен в бесплатный сервис LanguageTool (languagetool.org) для проверки грамматики. Отправить?')) return;
    out.innerHTML = '<p class="muted">Проверяю…</p>';
    try {
      const ctrl = new AbortController();
      const tmr = setTimeout(() => ctrl.abort(), 15000);
      const r = await fetch('https://api.languagetool.org/v2/check', { method: 'POST', body: new URLSearchParams({ text, language: 'pl-PL' }), signal: ctrl.signal });
      clearTimeout(tmr);
      if (!r.ok) throw new Error('http ' + r.status);
      const ms = ((await r.json()).matches || []).slice(0, 30);
      out.innerHTML = ms.length
        ? '<div class="kicker">LanguageTool: замечаний — ' + ms.length + '</div><ul class="lt">' + ms.map((m) => {
          const c = m.context || {}, s = String(c.text || ''), o = Number(c.offset) || 0, l = Number(c.length) || 0;
          const repl = (m.replacements || []).slice(0, 3).map((x) => esc(x.value)).join(', ');
          return '<li><div>' + esc(s.slice(0, o)) + '<mark>' + esc(s.slice(o, o + l)) + '</mark>' + esc(s.slice(o + l)) + '</div><div class="small">' + esc(m.message) + (repl ? ' → <b>' + repl + '</b>' : '') + '</div></li>';
        }).join('') + '</ul><p class="muted small">Сервис тоже ошибается, особенно в падежах: проверяйте каждую подсказку.</p>'
        : '<p>✅ LanguageTool не нашёл ошибок. Часть ошибок в падежах и выборе слов сервис пропускает — сравните текст с образцом.</p>';
    } catch (e) {
      out.innerHTML = '<p class="bad-text">Не удалось связаться с LanguageTool (нет интернета или сервис недоступен). Скопируйте текст и проверьте его на <a href="https://languagetool.org/pl" target="_blank" rel="noopener">languagetool.org</a>.</p>';
    }
  }

  // --- тренажёр грамматики: упражнения собираются из таблиц форм, каждый раз новые
  const GRAM = PRACTICE_DATA.grammar;
  const GRAM_TOPICS = { cases: 'Падежи', numbers: 'Числительные', past: 'Прошедшее время', aspect: 'Вид глагола', comp: 'Сравнительная степень', mix: 'Всё вперемешку' };
  const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const GEN = {
    cases() {
      const fr = pickOne(GRAM.caseFrames);
      const n = pickOne(GRAM.nouns.filter((x) => fr.tags.some((t) => x.tags.includes(t))));
      const form = n[fr.c];
      const r = fr.r || (n.g === 'f' ? 'acc-fem' : n.anim ? 'acc-masc-anim' : 'acc-inanim');
      return { type: 'gap', q: fr.t.replace('___', '___ (' + n.nom + ')'), a: [form], part: 'G', r, topic: 'cases',
        ex: fr.why + ': ' + n.nom + ' → ' + form + '.' + (n.nom === form ? ' Это слово в единственном числе не склоняется.' : '') };
    },
    numbers() {
      const x = pickOne(GRAM.numNouns);
      if (Math.random() < 0.25) {
        const fem = x.g === 'f';
        return { type: 'choice', q: GRAM.numFrames[x.tag].replace('{n} ___', '___ ' + x.pl), o: ['dwa', 'dwie'], a: fem ? 1 : 0, part: 'G', r: 'num-dwie', topic: 'numbers',
          ex: x.sg + ' — ' + (fem ? 'женский род → dwie' : (x.g === 'm' ? 'мужской' : 'средний') + ' род → dwa') + '.' };
      }
      const num = pickOne(GRAM.numbers);
      const word = x.g === 'f' && num.f ? num.f : num.m;
      const small = [2, 3, 4].includes(num.n % 10) && (num.n < 10 || num.n > 20);
      const form = small ? x.pl : x.gpl;
      return { type: 'gap', q: GRAM.numFrames[x.tag].replace('{n}', word).replace('___', '___ (' + x.sg + ')'), a: [form], part: 'G', r: small ? 'num-234' : 'num-5', topic: 'numbers',
        ex: (small ? 'после 2, 3, 4 (и 22, 23, 24) — мн.ч. mianownik' : 'после 5 и больше — dopełniacz мн.ч.') + ': ' + word + ' ' + form + '.' };
    },
    past() {
      const v = pickOne(GRAM.verbs), s = pickOne(GRAM.subjects);
      const form = v[s.k];
      return { type: 'gap', q: 'Wczoraj ' + s.s + ' ' + v.pre + '___ (' + v.inf + ') ' + v.post + '.', a: [form], part: 'G', topic: 'past',
        r: v.irr ? 'past-irr' : s.k === 'mo' || s.k === 'nmo' ? 'past-mo' : 'past-form', ex: s.s + ' — ' + s.label + ': ' + v.inf + ' → ' + form + '.' };
    },
    aspect() {
      const fr = pickOne(GRAM.aspectFrames);
      const p = pickOne(GRAM.aspect.filter((x) => !(fr.long && x.long === false)));
      return { type: 'choice', q: fr.t.replace('{obj}', p.obj), o: [p.ndk, p.dk], a: fr.a === 'ndk' ? 0 : 1, part: 'G', r: fr.a === 'ndk' ? 'asp-ndk' : 'asp-dk', topic: 'aspect', ex: fr.why + '.' };
    },
    comp() {
      const x = pickOne(GRAM.compNouns);
      const adj = pickOne(x.adj.split(' ')), ad = GRAM.adj[adj];
      const form = x.g === 'f' ? ad.c.replace(/y$/, 'a') : x.g === 'n' ? ad.c.replace(/y$/, 'e') : ad.c;
      const dem = { m: ['Ten', 'tamten'], f: ['Ta', 'tamta'], n: ['To', 'tamto'] }[x.g];
      return { type: 'gap', q: dem[0] + ' ' + x.n + ' jest ___ (' + adj + ') niż ' + dem[1] + '.', a: [form], part: 'G', r: ad.irr ? 'comp-irr' : 'comp-form', topic: 'comp',
        ex: adj + ' → ' + ad.c + (x.g !== 'm' ? '; ' + x.n + ' — ' + (x.g === 'f' ? 'ж.р.' : 'ср.р.') + ' → ' + form : '') + (ad.irr ? '. Нерегулярная форма — её нужно запомнить.' : '.') };
    },
  };
  function gramSet(topic) {
    const keys = Object.keys(GEN), out = [], seen = new Set();
    for (let guard = 0; out.length < 10 && guard < 200; guard++) {
      const e = GEN[GEN[topic] ? topic : pickOne(keys)]();
      if (seen.has(e.q)) continue;
      seen.add(e.q);
      out.push(e);
    }
    return out;
  }
  function renderGrammar(topic) {
    if (!GRAM) { app().innerHTML = '<a class="back" href="#/practice">← Практика</a><div class="card"><p>Данные тренажёра не загружены.</p></div>'; return; }
    if (!GRAM_TOPICS[topic]) topic = 'mix';
    const set = gramSet(topic);
    view = { ex: {}, attempt: {}, sid: null, generated: topic };
    app().innerHTML = `
      <a class="back" href="#/practice">← Практика</a>
      <div class="kicker">Тренажёр грамматики · упражнения каждый раз новые</div>
      <h1>${GRAM_TOPICS[topic]}</h1>
      <div class="btn-row topic-chips">${Object.entries(GRAM_TOPICS).map(([k, l]) => '<a class="btn small ' + (k === topic ? 'primary' : '') + '" href="#/practice/grammar/' + k + '">' + l + '</a>').join('')}</div>
      <section class="card">${set.map((e, k) => renderExercise(e, 'gx:' + k, k + 1)).join('')}<div class="score" id="score"></div></section>
      <div class="done-bar"><button class="btn primary" data-act="gram-more">Ещё 10 упражнений</button><a class="btn" href="#/practice">Готово</a></div>`;
    updateScore();
    window.scrollTo(0, 0);
  }

  // --- повторение ошибок: упражнение с ошибкой возвращается через 1, затем 3 и 7 дней
  const MISTAKE_STEPS = [1, 3, 7];
  const canRepeat = (key) => { const e = EX_INDEX[key]; return !!e && e.part !== 'S' && e.part !== 'C'; };
  function scheduleMistake(key, ok) {
    if (!canRepeat(key)) return;
    state.mistakes = state.mistakes || {};
    const m = state.mistakes[key];
    if (!ok) { state.mistakes[key] = { box: 0, due: addDays(today(), 1) }; return; }
    if (!m) return;
    m.box++;
    if (m.box >= MISTAKE_STEPS.length) { delete state.mistakes[key]; state.stats = state.stats || {}; state.stats.fixed = (state.stats.fixed || 0) + 1; }
    else m.due = addDays(today(), MISTAKE_STEPS[m.box]);
  }
  const mistakeKeys = () => { const cur = track(); return Object.keys(state.mistakes || {}).filter((k) => canRepeat(k) && (sidTrack(k.split(':')[0]) || cur) === cur); };
  const dueMistakes = () => { const t = today(); return mistakeKeys().filter((k) => state.mistakes[k].due <= t); };
  function renderMistakes() {
    const keys = shuffle(dueMistakes()).slice(0, 12);
    const waiting = mistakeKeys().length - dueMistakes().length;
    view = { ex: {}, attempt: {}, sid: null, training: 'mistakes' };
    app().innerHTML = `
      <a class="back" href="#/practice">← Практика</a>
      <div class="kicker">Повторение ошибок · интервалы 1 → 3 → 7 дней</div>
      <h1>Ошибки к повторению</h1>
      <p class="muted">Упражнение с ошибкой возвращается на следующий день. Верный ответ отодвигает повтор на 3, затем на 7 дней; после трёх верных ответов подряд упражнение уходит из очереди. Новая ошибка — и интервалы начинаются заново.</p>
      ${keys.length ? '<section class="card">' + keys.map((k, i) => renderExercise(EX_INDEX[k], k, i + 1)).join('') + '<div class="score" id="score"></div></section>'
        : '<div class="card"><p>На сегодня повторять нечего ✓' + (waiting ? ' В очереди ещё ' + waiting + ' ' + plural(waiting, 'упражнение', 'упражнения', 'упражнений') + ' — они вернутся в свой день.' : '') + '</p></div>'}
      ${waiting && keys.length ? '<p class="muted small">Ещё ' + waiting + ' ' + plural(waiting, 'упражнение ждёт', 'упражнения ждут', 'упражнений ждут') + ' своего дня.</p>' : ''}
      <div class="done-bar"><a class="btn primary" href="#/practice">Готово</a></div>`;
    updateScore();
    window.scrollTo(0, 0);
  }

  // --- тест уровня: 24 вопроса A1 → A2 → B1, рекомендация курса
  const PLACEMENT = PRACTICE_DATA.placement || [];
  let plRun = null;
  function placementResult() {
    const score = {};
    ['A1', 'A2', 'B1'].forEach((lv) => {
      const qs = PLACEMENT.map((q, i) => [q, i]).filter(([q]) => q.level === lv);
      score[lv] = qs.length ? qs.filter(([, i]) => plRun.ans[i] === 0).length / qs.length : 0;
    });
    const rec = score.A1 < 0.75 ? 'a1' : score.A2 < 0.6 && TRACKS.a2 ? 'a2' : 'b1';
    return { score, rec };
  }
  function renderPlacement() {
    if (!plRun) plRun = { order: PLACEMENT.map((q, i) => ({ i, opts: shuffle(q.o.map((_, j) => j)) })), ans: {}, done: false };
    const back = state.profile ? '<a class="back" href="#/practice">← Практика</a>' : '<a class="back" href="#/">← К выбору курса</a>';
    if (plRun.done) {
      const { score, rec } = placementResult();
      const advice = rec === 'a1' ? (score.A1 >= 0.5 ? 'Основы вы уже знаете: первые уроки A1 проходите быстрее, но не пропускайте — в них падежи и спряжение.' : 'Начните с первого урока: курс идёт от приветствий и алфавита.')
        : rec === 'a2' ? (score.A2 >= 0.4 ? 'Часть материала A2 вам знакома: первые уроки пройдут легко, а основная работа — прошедшее и будущее время, вид глагола и падежи.' : 'Уровень A1 у вас есть — начинайте курс A2 с первого урока.')
          : (score.B1 >= 0.75 ? 'Вы уже близки к B1: проходите уроки в своём темпе и как можно раньше решите пробный экзамен, чтобы увидеть слабые части.' : 'Основа A2 у вас есть — начинайте курс B1 с первого урока: повторение падежей и времён.');
      app().innerHTML = back + `
        <div class="kicker">Тест уровня · результат</div><h1>Рекомендуем курс «${esc(TRACKS[rec].name)}»</h1>
        <section class="card">
          ${['A1', 'A2', 'B1'].map((lv) => '<div class="mini"><span>Вопросы уровня ' + lv + ': ' + Math.round(score[lv] * 100) + '%</span>' + bar(score[lv], 1, score[lv] >= 0.6 ? 'good' : 'warn') + '</div>').join('')}
          <p>${esc(advice)}</p>
          <div class="btn-row"><button class="btn primary" data-act="pl-choose" data-t="${rec}">${state.profile && track() === rec ? 'Остаться на курсе «' + esc(TRACKS[rec].name) + '»' : 'Выбрать курс «' + esc(TRACKS[rec].name) + '»'}</button><button class="btn ghost" data-act="pl-again">Пройти заново</button></div>
          <p class="muted small">Тест короткий и даёт ориентир, а не точную оценку. Курс можно сменить в любой момент — прогресс каждого курса сохраняется.</p>
        </section>
        <section class="card"><h2>Ответы</h2>${plRun.order.map(({ i }, n) => {
          const q = PLACEMENT[i], a = plRun.ans[i];
          return '<div class="pl-row ' + (a === 0 ? 'ok' : 'bad') + '"><b>' + (n + 1) + '. ' + q.level + '</b> ' + esc(q.q) + '<br><span class="small">' + (a === 0 ? '✅ ' + esc(q.o[0]) : (a == null ? '— пропущено' : '❌ ' + esc(q.o[a])) + ' → <b>' + esc(q.o[0]) + '</b>') + '</span></div>';
        }).join('')}</section>`;
      window.scrollTo(0, 0);
      return;
    }
    app().innerHTML = back + `
      <div class="kicker">Тест уровня · ${PLACEMENT.length} вопросов · ≈ 10 минут</div>
      <h1>С какого курса начать?</h1>
      <p class="muted">Вопросы идут от простых к сложным (A1 → A2 → B1). Если не знаете ответ, пропустите его — не угадывайте, так рекомендация будет точнее. В вопросах на слух нажмите «🔊 Слушать» (не больше двух раз).</p>
      <section class="card">${plRun.order.map(({ i, opts }, n) => {
        const q = PLACEMENT[i];
        return `<div class="ex pl-q" data-q="${i}"><div class="ex-q"><span class="ex-n">${n + 1}</span><span>${q.text ? '<span class="pl-text">' + esc(q.text) + '</span>' : ''}${q.say ? '<button class="btn small" data-act="pl-say" data-q="' + i + '">🔊 Слушать</button> ' : ''}${esc(q.q)}</span></div>
          <div class="opts">${opts.map((j) => `<button class="opt ${plRun.ans[i] === j ? 'picked' : ''}" data-act="pl-pick" data-q="${i}" data-j="${j}">${esc(q.o[j])}</button>`).join('')}</div></div>`;
      }).join('')}</section>
      <div class="done-bar"><button class="btn primary big-btn" data-act="pl-done">Узнать результат</button></div>`;
  }

  // --- справочник грамматики: все правила курсов с поиском и таблицы форм
  function renderGrammarRef() {
    const ruleTrack = (r) => (r.lesson && sidTrack(r.lesson)) || 'general';
    const groups = Object.keys(TRACKS).sort((a, b) => (a === track() ? -1 : b === track() ? 1 : 0)).map((k) => [k, 'Курс «' + TRACKS[k].name + '»']).concat([['general', 'Общие']]);
    const all = Object.entries(RULES).map(([id, r]) => ({ id, r, t: ruleTrack(r) }));
    const ruleHtml = ({ id, r }) => {
      const s = SESSION_BY_ID[r.lesson];
      const links = (s ? '<a href="#/lesson/' + r.lesson + '/' + encodeURIComponent(id) + '">' + esc(s.title) + '</a>' : '') + (r.q ? '<a href="https://www.youtube.com/results?search_query=' + encodeURIComponent(r.q) + '" target="_blank" rel="noopener">Видео ↗</a>' : '');
      return '<div class="g-rule" data-s="' + esc((r.title + ' ' + r.text).toLowerCase()) + '"><b>' + esc(r.title) + '</b><p>' + esc(r.text) + '</p>' + (links ? '<div class="rule-links">' + links + '</div>' : '') + '</div>';
    };
    let tables = '';
    if (GRAM) {
      const pickN = ['brat', 'siostra', 'kot', 'dom', 'kino', 'książka', 'muzeum', 'dworzec', 'kawa', 'księgowa'].map((n) => GRAM.nouns.find((x) => x.nom === n)).filter(Boolean);
      tables = `<details class="card g-tables"><summary>Таблицы форм: падежи, прошедшее время, степени сравнения</summary>
        <h3>Падежи (единственное число)</h3>
        <table class="t stack"><tr><th>Mianownik (кто? что?)</th><th>Dopełniacz (кого? чего?)</th><th>Celownik (кому?)</th><th>Biernik (кого? что?)</th><th>Narzędnik (кем? чем?)</th><th>Miejscownik (о ком? где?)</th></tr>
        ${pickN.map((n) => '<tr>' + [n.nom, n.gen, n.dat, n.acc, n.ins, n.loc].map((x) => '<td>' + esc(x) + '</td>').join('') + '</tr>').join('')}</table>
        <h3>Прошедшее время</h3>
        <table class="t stack"><tr><th>Инфинитив</th><th>on</th><th>ona</th><th>oni (м.-личн.)</th><th>one</th></tr>
        ${GRAM.verbs.map((v) => '<tr><td><b>' + esc(v.inf) + '</b>' + (v.irr ? ' *' : '') + '</td><td>' + esc(v.m) + '</td><td>' + esc(v.f) + '</td><td>' + esc(v.mo) + '</td><td>' + esc(v.nmo) + '</td></tr>').join('')}</table>
        <p class="muted small">* — нерегулярные формы или чередования. Окончания лица: -łem/-łam (я), -łeś/-łaś (ты), -liśmy/-łyśmy (мы).</p>
        <h3>Сравнительная степень</h3>
        <table class="t"><tr><th>Прилагательное</th><th>Сравнительная</th></tr>${Object.entries(GRAM.adj).map(([a, x]) => '<tr><td>' + esc(a) + '</td><td>' + esc(x.c) + (x.irr ? ' *' : '') + '</td></tr>').join('')}</table>
      </details>`;
    }
    app().innerHTML = `
      <a class="back" href="#/practice">← Практика</a>
      <h1>Справочник грамматики</h1>
      <p class="muted">Все правила из уроков трёх курсов. Ищите по слову: «przez», «narzędnik», «czas przeszły», «gdyby».</p>
      <input id="g-search" class="g-search" type="search" autocomplete="off" placeholder="Поиск по правилам…">
      ${tables}
      ${KPK2 && kHas(KPK2.tables) ? '<details class="card"><summary>📗 Tablice gramatyczne «Polski krok po kroku» — 34 таблицы</summary><div class="res-list">' + KPK2.tableNames.map((_, i) => resLink(kpkTable(i + 1))).join('') + '</div></details>' : ''}
      <div id="g-list">${groups.map(([k, label]) => {
        const items = all.filter((x) => x.t === k);
        return items.length ? '<section class="card g-group"><h2>' + esc(label) + '</h2>' + items.map(ruleHtml).join('') + '</section>' : '';
      }).join('')}</div>
      <p class="muted small" id="g-empty" hidden>Ничего не найдено — попробуйте другое слово.</p>`;
  }

  // --- произношение: различение похожих звуков на слух и проверка фраз распознаванием речи
  let pronRun = null;
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  function renderPron() {
    const pairs = PRACTICE_DATA.pronPairs || [], phrases = PRACTICE_DATA.pronPhrases || [];
    if (!pronRun) pronRun = { i: 0, ok: 0, items: shuffle(pairs).slice(0, 10).map((p) => ({ p, target: Math.random() < 0.5 ? 'a' : 'b', ans: null })), ph: 0, heard: null };
    const run = pronRun, it = run.items[run.i];
    let ear;
    if (!it) {
      ear = `<p>Результат: <b>${run.ok} из ${run.items.length}</b>. ${run.ok >= run.items.length * 0.8 ? 'Отлично различаете звуки!' : 'Послушайте пары ещё раз — особенно те, где ошиблись.'}</p><button class="btn primary" data-act="pr-again">Ещё 10 пар</button>`;
    } else {
      const word = (k) => it.p[k][0];
      const answered = it.ans != null;
      ear = `<div class="kicker">Пара ${run.i + 1} из ${run.items.length} · звуки ${esc(it.p.sound)}</div>
        <p>Нажмите «Слушать» и выберите слово, которое прозвучало.</p>
        <div class="btn-row"><button class="btn primary" data-act="pr-play">🔊 Слушать</button></div>
        <div class="opts pron-opts">${['a', 'b'].map((k) => `<button class="opt ${answered && k === it.target ? 'right' : ''} ${answered && k === it.ans && k !== it.target ? 'wrong' : ''}" data-act="pr-pick" data-k="${k}" ${answered ? 'disabled' : ''}><b>${esc(word(k))}</b> <span class="muted small">${esc(it.p[k][1])}</span></button>`).join('')}</div>
        ${answered ? `<div class="note">${it.ans === it.target ? '✅ Верно!' : '❌ Прозвучало «' + esc(word(it.target)) + '».'} ${esc(it.p.tip)}</div>
          <div class="btn-row"><button class="btn small" data-act="pr-both">🔊 Оба слова по очереди</button><button class="btn primary" data-act="pr-next">${run.i + 1 < run.items.length ? 'Дальше →' : 'Итог'}</button></div>` : ''}`;
    }
    const phrase = phrases[run.ph % Math.max(1, phrases.length)] || '';
    const say = SpeechRec
      ? `<p class="pron-phrase">${esc(phrase)}</p>
        <div class="btn-row"><button class="btn" data-act="ph-say">🔊 Образец</button><button class="btn primary" data-act="ph-mic">🎙 Сказать</button><button class="btn ghost" data-act="ph-next">Другая фраза</button></div>
        <div id="ph-res">${run.heard || ''}</div>
        <p class="muted small">Распознавание выполняет браузер: в Chrome запись уходит на серверы Google. Слова, которые браузер не узнал, подчёркнуты — проговорите их чётче.</p>`
      : '<p class="muted">Распознавание речи работает в Chrome и Edge (на компьютере и Android). В этом браузере его нет — повторяйте фразы за образцом и записывайте себя в разделе «Говорение».</p>' +
        `<p class="pron-phrase">${esc(phrase)}</p><div class="btn-row"><button class="btn" data-act="ph-say">🔊 Образец</button><button class="btn ghost" data-act="ph-next">Другая фраза</button></div>`;
    app().innerHTML = `
      <a class="back" href="#/practice">← Практика</a>
      <h1>Произношение</h1>
      <section class="card"><h2>Различаете на слух?</h2>${ear}</section>
      <section class="card"><h2>Скажите фразу</h2>${say}</section>`;
  }
  function listenPhrase() {
    const phrase = (PRACTICE_DATA.pronPhrases || [])[pronRun.ph % PRACTICE_DATA.pronPhrases.length];
    if (!state.settings.srOk) {
      if (!confirm('Браузер отправит запись вашего голоса в сервис распознавания речи (в Chrome — Google), чтобы превратить её в текст. Продолжить?')) return;
      state.settings.srOk = true;
      save();
    }
    const out = document.getElementById('ph-res');
    try {
      const r = new SpeechRec();
      r.lang = 'pl-PL'; r.interimResults = false; r.maxAlternatives = 1;
      out.innerHTML = '<p class="muted">🎙 Говорите…</p>';
      r.onresult = (e) => {
        const heard = String((e.results[0] && e.results[0][0] && e.results[0][0].transcript) || '');
        const c = compareDictation(phrase, heard);
        pronRun.heard = '<p>Браузер услышал: «' + esc(heard) + '»</p><div class="d-line">' + c.words.map((x) => '<span class="d-w ' + (x.cls === 'ok' ? 'd-ok' : 'd-miss') + '">' + esc(x.w) + '</span>').join(' ') + '</div><p><b>' + pct(c.ok, c.total) + '%</b> слов узнано' + (c.ok === c.total ? ' — отлично!' : '') + '</p>';
        if (document.getElementById('ph-res')) document.getElementById('ph-res').innerHTML = pronRun.heard;
      };
      r.onerror = (e) => { out.innerHTML = '<p class="bad-text">' + (e.error === 'not-allowed' ? 'Нет доступа к микрофону — разрешите его в браузере.' : e.error === 'no-speech' ? 'Ничего не услышано. Попробуйте ещё раз ближе к микрофону.' : 'Распознавание не удалось (' + esc(e.error || 'ошибка') + '). Нужен интернет.') + '</p>'; };
      r.start();
    } catch (e) { out.innerHTML = '<p class="bad-text">Не удалось запустить распознавание речи.</p>'; }
  }

  // --- тетрадь: задания, которые выполняются от руки (как на экзамене — на бумаге)
  const NB_TYPES = {
    copy: { icon: '✒️', title: 'Переписывание', desc: 'Перепишите абзац статьи от руки — тренирует орфографию и польские буквы.' },
    dictation: { icon: '🎧', title: 'Диктант в тетрадь', desc: 'Браузер читает абзац по предложениям, вы пишете в тетради, потом сверяете с текстом.' },
    writing: { icon: '✍️', title: 'Письмо от руки', desc: 'Экзаменационное задание на время экзамена — без автоисправления, как на настоящем экзамене.' },
    grammar: { icon: '🧩', title: 'Грамматика в тетради', desc: 'Запишите предложения с нужной формой и просклоняйте слова, потом откройте ответы.' },
    words: { icon: '📚', title: 'Слова', desc: 'Переведите слова по памяти, напишите каждое 3 раза и придумайте своё предложение.' },
  };
  const nbToday = () => { const keys = Object.keys(NB_TYPES); return keys[diffDays('2024-01-01', today()) % keys.length]; };
  const nbState = () => (state.notebook = state.notebook && Array.isArray(state.notebook.log) ? state.notebook : { log: [] });
  let nbRun = null, nbTimer = { id: null, left: 0 };
  const stopNbTimer = () => { clearInterval(nbTimer.id); nbTimer = { id: null, left: 0 }; };
  function startNbTimer(sec) {
    stopNbTimer();
    nbTimer = { left: sec, id: setInterval(() => {
      nbTimer.left--;
      const el = document.getElementById('nb-time');
      if (el) el.textContent = fmtSec(Math.max(0, nbTimer.left));
      if (nbTimer.left <= 0) { stopNbTimer(); beep(); toast('Время вышло! Отложите ручку и переходите к проверке.', 6000); }
    }, 1000) };
    const el = document.getElementById('nb-time');
    if (el) el.textContent = fmtSec(sec);
  }
  // уровень заданий: в курсах A1 и A2 — тексты A2, в курсе B1 — B1
  const nbLevels = () => (track() === 'b1' ? ['B1', 'B1+', 'A2+'] : ['A2', 'A2+']);
  function nbParagraph() {
    const pool = [];
    ARTICLES.filter((a) => nbLevels().includes(a.level)).forEach((a) => a.text.split(/\n\n+/).forEach((p) => {
      const n = words(p);
      if (n >= 35 && n <= 110 && !/\n/.test(p)) pool.push({ a: a.id, text: p });
    }));
    return pickOne(pool.length ? pool : [{ a: ARTICLES[0].id, text: ARTICLES[0].text.split(/\n\n+/)[0] }]);
  }
  function buildNbRun(type) {
    if (type === 'copy') return { type, ...nbParagraph() };
    if (type === 'dictation') { const p = nbParagraph(); return { type, ...p, sents: p.text.split(SENT_RE).map(spoken), i: 0, shown: false }; }
    if (type === 'writing') {
      const lv = track() === 'b1' ? 'B1' : 'A2';
      const list = PRACTICE_DATA.writing.filter((t) => taskLevel(t) === lv);
      return { type, task: pickOne(list.length ? list : PRACTICE_DATA.writing) };
    }
    if (type === 'grammar') {
      const items = GRAM ? gramSet('mix').slice(0, 8) : [];
      const nouns = GRAM ? shuffle(GRAM.nouns.filter((n) => n.nom !== n.gen)).slice(0, 3) : [];
      return { type, items, nouns, shown: false };
    }
    if (type === 'words') {
      const list = (dailyGoal() ? dailyWords() : []).slice(0, 8);
      const extra = wordPool(track()).filter((w) => !list.some((x) => x.pl === w.pl));
      return { type, words: list.concat(shuffle(extra)).slice(0, 8), shown: false };
    }
    return null;
  }
  // предложение генератора с подставленным ответом — для проверки в тетради
  const gramAnswer = (e) => (e.type === 'choice' ? e.o[e.a] : e.a[0]);
  const gramFilled = (e) => e.q.replace(/___( \([^)]*\))?/, '<b>' + esc(gramAnswer(e)) + '</b>').replace(/\s+\(([^)]*)\)/, ' <span class="muted small">($1)</span>');
  function nbDoneHtml() {
    return `<section class="card nb-done"><h2>Проверка</h2>
      <p>Сверьте тетрадь с образцом слово за словом: обведите ошибки, особенно ą/ę, ó/u, rz/ż, ch/h и окончания. Сколько ошибок?</p>
      <div class="btn-row"><input id="nb-mistakes" type="number" min="0" max="99" inputmode="numeric" placeholder="0" class="nb-num"><button class="btn primary" data-act="nb-done">Записать результат</button><button class="btn ghost" data-act="nb-new">Другое задание</button></div>
      <p class="muted small">Ошибки перепишите правильно 3 раза на полях — так они запоминаются лучше всего.</p></section>`;
  }
  function renderNotebook(type) {
    if (!NB_TYPES[type]) {
      const log = nbState().log;
      const week = log.filter((x) => x.date >= addDays(today(), -6)).length;
      const days = [...new Set(log.map((x) => x.date))];
      let streak = 0;
      for (let d = days.includes(today()) ? today() : addDays(today(), -1); days.includes(d); d = addDays(d, -1)) streak++;
      app().innerHTML = `
        <a class="back" href="#/practice">← Практика</a>
        <h1>📓 Тетрадь</h1>
        <p class="muted">Задания, которые выполняются от руки. На экзамене письменная часть сдаётся на бумаге: без автоисправления, подсказок и копирования. Рука должна привыкнуть писать польские буквы, а глаз — замечать свои ошибки. Возьмите тетрадь и ручку.</p>
        <div class="card"><div class="kicker">Ваша тетрадь</div><div class="big">${week} <small>${plural(week, 'задание', 'задания', 'заданий')} за 7 дней</small></div>
          <p class="muted small">${streak ? 'Серия: ' + streak + ' ' + plural(streak, 'день', 'дня', 'дней') + ' подряд ✍️' : 'Выполните задание сегодня, чтобы начать серию.'}${log.length ? ' Всего записано: ' + log.length + '.' : ''}</p></div>
        <div class="btn-row"><a class="btn" href="#/practice/notebook/print">🖨 Лист для печати — все задания и ключ</a></div>
        <div class="grid">${Object.entries(NB_TYPES).map(([k, t]) => {
          const last = log.filter((x) => x.type === k).slice(-1)[0];
          return `<div class="card"><div class="kicker">${t.icon} ${t.title}</div><p>${t.desc}</p>${last ? '<p class="muted small">Последнее: ' + relDate(last.date) + (last.mistakes != null ? ', ошибок: ' + Number(last.mistakes) : '') + '</p>' : ''}<a class="btn small primary" href="#/practice/notebook/${k}">Начать</a></div>`;
        }).join('')}</div>`;
      return;
    }
    if (!nbRun || nbRun.type !== type) nbRun = buildNbRun(type);
    const run = nbRun, t = NB_TYPES[type];
    const head = `<a class="back" href="#/practice/notebook">← Тетрадь</a><div class="kicker">📓 Тетрадь · ${t.icon} ${t.title}</div>`;
    const timer = (min) => `<div class="sp-clock"><span id="nb-time">${fmtSec(min * 60)}</span><button class="btn small" data-act="nb-timer" data-min="${min}">⏱ Старт ${min} мин</button></div>`;
    let body = '';
    if (type === 'copy') {
      body = `<h1>Перепишите абзац</h1>
        <p class="muted">Пишите разборчиво, не торопитесь. Каждую польскую букву (ą, ć, ę, ł, ń, ó, ś, ź, ż) выводите отдельно. Не смотрите на текст по слову — прочитайте фразу, запомните и запишите её целиком, так тренируется ещё и память.</p>
        ${timer(10)}
        <section class="card" data-aid="${run.a}"><div class="kicker">Из статьи «${esc(ARTICLE_BY_ID[run.a].title)}» · ${words(run.text)} слов</div><div class="passage article"><p>${clickable(run.text)}</p></div></section>
        ${nbDoneHtml()}`;
    } else if (type === 'dictation') {
      const n = run.sents.length;
      body = `<h1>Диктант в тетрадь</h1>
        <p class="muted">Браузер читает абзац по одному предложению. Слушайте фразу до конца, потом пишите. Каждое предложение можно прослушать дважды — как на экзамене.</p>
        <section class="card">
          <div class="kicker">Предложение ${Math.min(run.i + 1, n)} из ${n}</div>
          <div class="btn-row"><button class="btn primary" data-act="nbd-play">▶ ${run.i === 0 ? 'Начать' : 'Повторить'}</button><button class="btn" data-act="nbd-next" ${run.i >= n - 1 ? 'disabled' : ''}>Следующее →</button><button class="btn ghost" data-act="nbd-show">Показать текст</button></div>
          ${run.shown ? `<div class="passage article" data-aid="${run.a}"><p>${clickable(run.text)}</p></div>` : '<p class="muted small">Текст откроется по кнопке «Показать текст» — сначала допишите диктант.</p>'}
        </section>
        ${run.shown ? nbDoneHtml() : ''}`;
    } else if (type === 'writing') {
      const tk = run.task, exMin = taskLevel(tk) === 'A2' ? (tk.kind === 'short' ? 15 : 30) : (tk.kind === 'short' ? 20 : 50);
      body = `<h1>${esc(tk.title)}</h1>
        <p class="muted">Пишите от руки, без словаря и телефона. На экзамене ${taskLevel(tk) === 'A2' ? 'A2 на всю письменную часть дают 45 минут' : 'B1 на письменную часть дают 75 минут'} — для этого задания возьмите ${exMin} минут.</p>
        ${timer(exMin)}
        <section class="card"><p class="sp-task">${esc(tk.prompt)} (${tk.min}–${tk.max} słów)</p><p>Proszę napisać:</p><ul>${tk.points.map((p) => '<li>' + esc(p.l) + '</li>').join('')}</ul></section>
        <section class="card self-check"><h2>Проверьте себя</h2>
          ${tk.points.map((p) => '<label><input type="checkbox"> Есть пункт: ' + esc(p.l) + '</label>').join('')}
          ${tk.style ? '<label><input type="checkbox"> Обращение и завершающая формула в ' + (tk.style === 'formal' ? 'официальном' : 'дружеском') + ' стиле, внизу подпись</label>' : ''}
          <label><input type="checkbox"> Объём ${tk.min}–${tk.max} слов (посчитайте слова в одной строке и умножьте на число строк)</label>
          <label><input type="checkbox"> Перечитал(а) текст и проверил(а) окончания и польские буквы</label>
          <details class="model"><summary>Показать образец</summary><div class="passage article">${clickableParas(tk.model)}</div></details>
          <p class="muted small">Хотите автоматическую проверку? Перепечатайте свой текст в задании <a href="#/practice/writing/${tk.id}">«${esc(tk.title)}»</a> — приложение проверит объём, пункты и форму письма.</p>
        </section>
        ${nbDoneHtml()}`;
    } else if (type === 'grammar') {
      const cols = [['gen', 'Dopełniacz'], ['dat', 'Celownik'], ['acc', 'Biernik'], ['ins', 'Narzędnik'], ['loc', 'Miejscownik']];
      body = `<h1>Грамматика в тетради</h1>
        <p class="muted">Запишите предложения целиком, вставив нужную форму (в скобках — подсказка). Потом откройте ответы и сверьте.</p>
        <section class="card"><h2>1. Предложения</h2><ol class="nb-list">${run.items.map((e) => '<li>' + esc(e.q) + (e.type === 'choice' ? ' <span class="muted small">(' + e.o.map(esc).join(' / ') + ')</span>' : '') + '</li>').join('')}</ol></section>
        <section class="card"><h2>2. Просклоняйте в единственном числе</h2><p>${run.nouns.map((n) => '<b>' + esc(n.nom) + '</b>').join(', ')} — все падежи: kogo? czego? → komu? czemu? → kogo? co? → z kim? z czym? → o kim? o czym?</p></section>
        <div class="btn-row"><button class="btn primary" data-act="nbg-show">${run.shown ? 'Ответы открыты' : 'Показать ответы'}</button></div>
        ${run.shown ? `<section class="card"><h2>Ответы</h2><ol class="nb-list">${run.items.map((e) => '<li>' + gramFilled(e) + '</li>').join('')}</ol>
          <table class="t stack"><tr><th>Mianownik</th>${cols.map(([, c]) => '<th>' + c + '</th>').join('')}</tr>${run.nouns.map((n) => '<tr><td><b>' + esc(n.nom) + '</b></td>' + cols.map(([k]) => '<td>' + esc(n[k]) + '</td>').join('') + '</tr>').join('')}</table></section>
          ${nbDoneHtml()}` : ''}`;
    } else if (type === 'words') {
      body = `<h1>Слова в тетради</h1>
        <p class="muted">1) Запишите перевод каждого слова по памяти. 2) Откройте ответы и исправьте. 3) Напишите каждое польское слово 3 раза и придумайте с ним своё предложение.</p>
        <section class="card"><ol class="nb-list">${run.words.map((w) => '<li><b>' + esc(w.pl) + '</b>' + (run.shown ? ' — ' + esc(w.ru) + (w.ex ? '<div class="muted small">' + esc(w.ex) + '</div>' : '') : '') + '</li>').join('')}</ol>
          <div class="btn-row"><button class="btn primary" data-act="nbw-show">${run.shown ? 'Переводы открыты' : 'Показать переводы'}</button>${run.shown ? '<button class="btn" data-act="nbw-cards">+ Все слова в карточки</button>' : ''}</div></section>
        ${run.shown ? nbDoneHtml() : ''}`;
    }
    app().innerHTML = head + body;
    window.scrollTo(0, 0);
  }

  // --- экзаменационный день: чек-лист по этапам и обратный отсчёт
  const EXAMDAY = [
    { id: 'm3', when: 'За 2–3 месяца', min: 30, items: [
      ['center', 'Выберите экзаменационный центр и сессию на certyfikatpolski.pl'],
      ['register', 'Зарегистрируйтесь в центре — срок регистрации указан в правилах центра, обычно за несколько недель до экзамена'],
      ['pay', 'Оплатите экзамен по реквизитам центра и сохраните подтверждение оплаты'],
    ] },
    { id: 'm1', when: 'За месяц', min: 8, items: [
      ['full', 'Пройдите пробный экзамен целиком, как в день экзамена'],
      ['rules', 'Прочитайте регламент своего центра: что можно взять с собой, во сколько приходить'],
      ['weak', 'Посмотрите прогноз в «Статистике» и подтяните части ниже порога'],
    ] },
    { id: 'w1', when: 'За неделю', min: 2, items: [
      ['mist', 'Повторите все ошибки из очереди и слабые правила'],
      ['hand', 'Напишите 2–3 письма от руки на время (Практика → Тетрадь)'],
      ['doc', 'Проверьте документ: паспорт или другой документ с фото — тот, что указан при регистрации'],
    ] },
    { id: 'd1', when: 'Накануне', min: 1, items: [
      ['bag', 'Приготовьте документ, две ручки (синюю или чёрную) и воду'],
      ['route', 'Проверьте адрес, время начала и дорогу до центра'],
      ['sleep', 'Ничего нового не учите — повторите фразы и ложитесь спать вовремя'],
    ] },
    { id: 'd0', when: 'В день экзамена', min: 0, items: [
      ['early', 'Приходите заранее — за 20–30 минут или как указал центр'],
      ['phone', 'Выключите телефон: пользоваться им во время экзамена нельзя'],
      ['time', 'Читайте инструкцию каждого задания и следите за временем; оставьте 5 минут на проверку'],
      ['oral', 'Письменные части идут подряд с короткими перерывами, устная часть может быть в другое время — уточните расписание'],
    ] },
  ];
  function renderExamDay() {
    const exam = trackExam(track()), p = state.profile;
    const ed = (state.examday = state.examday && typeof state.examday === 'object' ? state.examday : {});
    const left = exam && p.examDate ? diffDays(today(), p.examDate) : null;
    const curStage = left == null ? null : EXAMDAY.find((st, i) => left >= st.min && (i === 0 || left < EXAMDAY[i - 1].min)) || EXAMDAY[EXAMDAY.length - 1];
    const doneN = EXAMDAY.reduce((n, st) => n + st.items.filter(([k]) => ed[st.id + '.' + k]).length, 0), all = EXAMDAY.reduce((n, st) => n + st.items.length, 0);
    app().innerHTML = `
      <a class="back" href="#/resources">← Экзамен</a>
      <h1>Экзаменационный день</h1>
      ${exam ? (left != null ? `<div class="countdown big-cd"><b>${Math.max(0, left)}</b><span>${plural(Math.max(0, left), 'день', 'дня', 'дней')} до экзамена ${TRACKS[track()].label}</span></div>` : '<div class="alert">Укажите дату экзамена в <a href="#/settings">настройках</a> — появится обратный отсчёт и подсказка, что делать сейчас.</div>') : '<div class="alert">В курсе A1 экзамена нет. Чек-лист пригодится в курсах «Экзамен A2» и «Экзамен B1».</div>'}
      <p class="muted">Отмечайте выполненное: прогресс сохраняется. Детали (сроки регистрации, стоимость, что можно брать с собой) зависят от центра — всегда сверяйтесь с его регламентом и сайтом <a href="${R.cert.url}" target="_blank" rel="noopener">certyfikatpolski.pl</a>.</p>
      <div class="kicker">Выполнено ${doneN} из ${all}</div>${bar(doneN, all)}
      ${EXAMDAY.map((st) => `<section class="card ed-stage ${curStage && curStage.id === st.id ? 'now' : ''}"><h2>${esc(st.when)}${curStage && curStage.id === st.id ? ' <span class="pill">сейчас</span>' : ''}</h2>
        <div class="self-check">${st.items.map(([k, t]) => `<label><input type="checkbox" data-ed="${st.id}.${k}" ${ed[st.id + '.' + k] ? 'checked' : ''}> ${esc(t)}</label>`).join('')}</div></section>`).join('')}`;
  }

  // --- слова по темам экзамена
  const TOPICS = window.PL_TOPICS || [];
  function renderTopics(id) {
    const tp = TOPICS.find((x) => x.id === id);
    if (!tp) {
      app().innerHTML = `
        <a class="back" href="#/practice">← Практика</a>
        <h1>Слова по темам экзамена</h1>
        <p class="muted">На экзамене темы письма и говорения берутся из жизни: семья, работа, здоровье, ведомства, жильё… В каждой теме — слова с примерами и фразы-шаблоны, с которых удобно начинать текст или ответ.</p>
        <div class="grid">${TOPICS.map((x) => {
          const inCards = x.words.filter((wd) => state.cards[wd[0]]).length;
          return `<a class="card topic-card" href="#/topics/${x.id}"><div class="kicker">${x.icon} ${esc(x.ru)}</div><b>${esc(x.title)}</b><span class="muted small">${x.words.length} слов · в карточках ${inCards}</span></a>`;
        }).join('')}</div>`;
      return;
    }
    app().innerHTML = `
      <a class="back" href="#/topics">← Все темы</a>
      <div class="kicker">${tp.icon} ${esc(tp.ru)}</div><h1>${esc(tp.title)}</h1>
      <section class="card"><div class="h-row"><h2>Слова</h2><button class="btn small" data-act="topic-cards" data-id="${tp.id}">+ Все в карточки</button></div>
        <table class="vocab">${tp.words.map(([pl, ru, ex]) => '<tr><td>' + speakBtn(pl) + '</td><td class="pl-word">' + esc(pl) + (state.cards[pl] ? ' <span class="muted small">✓</span>' : '') + '<div class="muted small">' + esc(ex) + '</div></td><td>' + esc(ru) + '</td></tr>').join('')}</table></section>
      <section class="card"><h2>Фразы для письма и говорения</h2>
        <table class="vocab">${tp.phrases.map(([pl, ru]) => '<tr><td>' + speakBtn(pl.replace(/…/g, '')) + '</td><td class="pl-word">' + esc(pl) + '</td><td>' + esc(ru) + '</td></tr>').join('')}</table>
        <p class="muted small">Тренировка: напишите в тетради 5 предложений, начиная с этих фраз, или расскажите вслух 1–2 минуты на тему «${esc(tp.title)}».</p></section>`;
  }

  // --- живая речь: дневник аудирования по настоящим записям
  const LISTEN_SRC = [R.easy, R.realpolish, R.radio, R.tvp, PL_YT_SAFE('polish podcast A2 słuchanie'), PL_YT_SAFE('słuchanie B1 język polski')];
  function PL_YT_SAFE(q) { return window.PL_YT ? window.PL_YT(q) : { title: q, url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) }; }
  const listenLog = () => (state.listen = Array.isArray(state.listen) ? state.listen : []);
  function renderListen() {
    const log = listenLog();
    const mins = log.reduce((n, x) => n + x.minutes, 0), week = log.filter((x) => x.date >= weekStart(today())).reduce((n, x) => n + x.minutes, 0);
    app().innerHTML = `
      <a class="back" href="#/practice">← Практика</a>
      <h1>Живая речь</h1>
      <p class="muted">Синтезированный голос не заменяет живую речь: темп, интонации, разные голоса. Слушайте настоящие записи по 10–15 минут и заполняйте карточку — так слушание становится тренировкой, а не фоном.</p>
      <div class="card"><div class="kicker">Ваше аудирование</div><div class="big">${week} <small>мин на этой неделе</small></div><p class="muted small">Всего: ${mins} мин, записей: ${log.length}. Хорошая цель — 60 минут в неделю.</p></div>
      <section class="card"><h2>Где слушать</h2><div class="res-list">${LISTEN_SRC.map(resLink).join('')}</div></section>
      <section class="card"><h2>Карточка прослушивания</h2>
        ${'<div class="sp-clock"><span id="nb-time">15:00</span><button class="btn small" data-act="nb-timer" data-min="15">⏱ Старт 15 мин</button></div>'}
        <label class="field">Что слушали (название, ссылка)<input id="ls-src" type="text" maxlength="200"></label>
        <label class="field">Сколько минут<input id="ls-min" type="number" min="1" max="300" value="15"></label>
        <label class="field">О чём это было? 1–2 предложения по-польски<textarea id="ls-sum" class="pl w-text" rows="2"></textarea></label>
        <label class="field">Кто говорил и где? Что запомнилось?<textarea id="ls-who" class="pl w-text" rows="2"></textarea></label>
        <label class="field">Новые слова — по одному в строке: «słowo — перевод»<textarea id="ls-words" class="pl w-text" rows="3" placeholder="przystanek — остановка"></textarea></label>
        <button class="btn primary" data-act="ls-save">Сохранить запись</button>
      </section>
      ${log.length ? '<section class="card"><h2>Дневник</h2>' + log.slice().reverse().slice(0, 20).map((x) => '<div class="g-rule"><b>' + fmtDate(x.date) + ' · ' + x.minutes + ' мин</b> ' + esc(x.src) + (x.summary ? '<p>' + esc(x.summary) + '</p>' : '') + (x.words ? '<p class="muted small">Новые слова: ' + x.words + '</p>' : '') + '</div>').join('') + '</section>' : ''}`;
  }

  // --- печать: лист заданий для тетради с ключом на отдельной странице
  function renderPrint() {
    const copy = buildNbRun('copy'), gram = buildNbRun('grammar'), wds = buildNbRun('words'), wr = buildNbRun('writing');
    const cols = [['gen', 'D.'], ['dat', 'C.'], ['acc', 'B.'], ['ins', 'N.'], ['loc', 'Ms.']];
    app().innerHTML = `
      <div class="no-print"><a class="back" href="#/practice/notebook">← Тетрадь</a><h1>Лист для печати</h1>
        <p class="muted">Распечатайте и занимайтесь без экрана. Ключ — на отдельной странице, его можно отрезать. «Новый лист» собирает другие задания.</p>
        <div class="btn-row"><button class="btn primary" data-act="print">🖨 Печать</button><button class="btn" data-act="print-new">Новый лист</button></div></div>
      <div class="print-sheet">
        <h2>Polski · ${esc(TRACKS[track()].name)} · ${fmtDate(today(), { day: 'numeric', month: 'long', year: 'numeric' })}</h2>
        <h3>1. Przepisz tekst</h3><p class="ps-text">${esc(copy.text)}</p><div class="ps-lines l6"></div>
        <h3>2. Uzupełnij zdania</h3><ol>${gram.items.map((e) => '<li>' + esc(e.q) + (e.type === 'choice' ? ' (' + e.o.map(esc).join(' / ') + ')' : '') + '</li>').join('')}</ol>
        <h3>3. Odmień przez przypadki</h3><table class="t"><tr><th>M.</th>${cols.map(([, c]) => '<th>' + c + '</th>').join('')}</tr>${gram.nouns.map((n) => '<tr><td>' + esc(n.nom) + '</td>' + cols.map(() => '<td></td>').join('') + '</tr>').join('')}</table>
        <h3>4. Przetłumacz i ułóż zdanie</h3><ol>${wds.words.map((x) => '<li>' + esc(x.pl) + ' — ______________________</li>').join('')}</ol>
        <h3>5. Napisz tekst (${wr.task.min}–${wr.task.max} słów)</h3><p>${esc(wr.task.prompt)}</p><ul>${wr.task.points.map((p) => '<li>' + esc(p.l) + '</li>').join('')}</ul><div class="ps-lines l12"></div>
        <div class="print-break"></div>
        <h2>Klucz</h2>
        <h3>2.</h3><ol>${gram.items.map((e) => '<li>' + gramFilled(e) + '</li>').join('')}</ol>
        <h3>3.</h3><table class="t"><tr><th>M.</th>${cols.map(([, c]) => '<th>' + c + '</th>').join('')}</tr>${gram.nouns.map((n) => '<tr><td>' + esc(n.nom) + '</td>' + cols.map(([k]) => '<td>' + esc(n[k]) + '</td>').join('') + '</tr>').join('')}</table>
        <h3>4.</h3><ol>${wds.words.map((x) => '<li>' + esc(x.pl) + ' — ' + esc(x.ru) + '</li>').join('')}</ol>
        <h3>5. Wzór</h3><div>${clickableParas(wr.task.model)}</div>
      </div>`;
  }

  // --- замечания к заданиям: сохраняются в браузере, выгружаются списком
  const reports = () => (state.reports = Array.isArray(state.reports) ? state.reports : []);
  function reportPlace(key) {
    if (key.startsWith('article:')) { const a = ARTICLE_BY_ID[key.slice(8)]; return a ? 'Статья «' + a.title + '»' : key; }
    const [sid, i] = key.split(':'), e = EX_INDEX[key], s = SESSION_BY_ID[sid] || ARTICLE_BY_ID[sid];
    return (s ? (s.title || '') : sid) + ', задание ' + (Number(i) + 1) + (e ? ': «' + String(e.q).slice(0, 120) + '»' : '');
  }
  const reportLink = (key) => '<button class="link-btn rep-link" data-act="rep-open" data-key="' + esc(key) + '">⚑ Ошибка в задании?</button>';
  function reportsText() {
    return reports().map((r, i) => (i + 1) + '. ' + r.date + ' — ' + r.place + '\n   ' + r.text.replace(/\n/g, '\n   ')).join('\n\n');
  }

  // --- отчёт для преподавателя: один HTML-файл для печати или отправки
  function teacherReport() {
    const p = state.profile, h = (x) => esc(x == null ? '' : x);
    const sec = (title, body) => body ? '<h2>' + h(title) + '</h2>' + body : '';
    const tracks = Object.keys(TRACKS).map((k) => { const all = TRACKS[k].lessons.filter((x) => !x.special).length, d = lessonsDone(k); return d ? '<tr><td>' + h(TRACKS[k].name) + '</td><td>' + d + ' из ' + all + '</td></tr>' : ''; }).join('');
    const fc = forecast();
    const fcRows = fc ? fc.map((x) => '<tr><td>' + h(x.ru) + '</td><td>' + (x.pct == null ? 'нет данных' : x.pts + ' / ' + x.points + (x.pts >= x.need ? ' (выше порога)' : ' (ниже порога ' + x.need + ')')) + '</td><td>' + h(x.from) + '</td></tr>').join('') : '';
    const weak = weakRules().slice(0, 12).map((x) => '<tr><td>' + h(RULES[x.r].title) + '</td><td>' + x.wrong + ' из ' + x.total + '</td></tr>').join('');
    const exams = Object.entries(state.exams || {}).filter(([id, e]) => EXAM_BY_ID[id] && e && (e.history || []).length).map(([id, e]) => e.history.map((x) => '<tr><td>' + h(EXAM_BY_ID[id].title) + '</td><td>' + h(x.date) + '</td><td>' + fmtPts(x.total) + ' / ' + x.max + '</td><td>' + (x.passed ? 'сдан' : 'не сдан') + '</td><td>' + (x.minutes ? x.minutes + ' мин' : '—') + '</td></tr>').join('')).join('');
    const texts = [];
    Object.entries(state.homework || {}).forEach(([sid, hw]) => {
      const tasks = homeworkFor(SESSION_BY_ID[sid]);
      Object.entries(hw.tasks || {}).forEach(([i, t]) => { if (t && t.text && words(t.text) >= 5) texts.push(['ДЗ: ' + (SESSION_BY_ID[sid] || {}).title, (tasks[i] || {}).prompt || '', t.text]); });
    });
    Object.entries(practiceState().write).forEach(([id, x]) => { if (x.text && words(x.text) >= 5 && WRITE_BY_ID[id]) texts.push(['Практика: ' + WRITE_BY_ID[id].title + (x.total ? ' (автопроверка ' + x.ok + '/' + x.total + ')' : ''), WRITE_BY_ID[id].prompt, x.text]); });
    const nb = nbState().log, byType = {};
    nb.forEach((x) => { const s = (byType[x.type] = byType[x.type] || { n: 0, m: 0, k: 0 }); s.n++; if (x.mistakes != null) { s.m += x.mistakes; s.k++; } });
    const nbRows = Object.entries(byType).map(([k, s]) => '<tr><td>' + h(NB_TYPES[k].title) + '</td><td>' + s.n + '</td><td>' + (s.k ? (s.m / s.k).toFixed(1) : '—') + '</td></tr>').join('');
    const dict = practiceState().dict.slice(-10).map((x) => '<tr><td>' + h(x.date) + '</td><td>' + pct(x.ok, x.total) + '%</td></tr>').join('');
    const lmins = listenLog().reduce((n, x) => n + x.minutes, 0);
    const body = '<h1>Отчёт об учёбе' + (p.name ? ': ' + h(p.name) : '') + '</h1>' +
      '<p>Дата: ' + h(today()) + ' · Текущий курс: ' + h(TRACKS[track()].name) + (trackExam(track()) && p.examDate ? ' · Экзамен: ' + h(p.examDate) : '') + ' · ' + p.days.length + ' занятия в неделю</p>' +
      sec('Пройдено уроков', tracks ? '<table>' + tracks + '</table>' : '') +
      sec('Прогноз по частям экзамена', fcRows ? '<table><tr><th>Часть</th><th>Прогноз</th><th>По данным</th></tr>' + fcRows + '</table>' : '') +
      sec('Правила с ошибками (по последнему ответу)', weak ? '<table><tr><th>Правило</th><th>Ошибок</th></tr>' + weak + '</table>' : '') +
      '<p>Ошибок в очереди повторения: ' + mistakeKeys().length + ' · окончательно исправлено: ' + ((state.stats && state.stats.fixed) || 0) + '</p>' +
      sec('Пробные экзамены', exams ? '<table><tr><th>Экзамен</th><th>Дата</th><th>Баллы</th><th>Итог</th><th>Время</th></tr>' + exams + '</table>' : '') +
      sec('Письменные работы', texts.map(([t, pr, tx]) => '<h3>' + h(t) + '</h3><p class="pr">' + h(pr) + '</p><pre>' + h(tx) + '</pre>').join('')) +
      sec('Тетрадь (от руки)', nbRows ? '<table><tr><th>Задание</th><th>Сколько раз</th><th>Ошибок в среднем</th></tr>' + nbRows + '</table>' : '') +
      sec('Диктанты (последние)', dict ? '<table><tr><th>Дата</th><th>Слов без ошибок</th></tr>' + dict + '</table>' : '') +
      (lmins ? '<p>Аудирование живой речи: ' + lmins + ' мин.</p>' : '') +
      sec('Замечания ученика к заданиям', reports().length ? '<ol>' + reports().map((r) => '<li>' + h(r.place) + ' — ' + h(r.text) + '</li>').join('') + '</ol>' : '');
    return '<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>Отчёт об учёбе — польский</title><style>body{font:15px/1.5 system-ui,sans-serif;max-width:820px;margin:24px auto;padding:0 16px;color:#111}table{border-collapse:collapse;margin:6px 0 14px}td,th{border:1px solid #bbb;padding:4px 8px;text-align:left}pre{white-space:pre-wrap;font:inherit;background:#f6f6f6;padding:8px;border-radius:6px}.pr{color:#555}h2{margin-top:24px}</style></head><body>' + body + '</body></html>';
  }

  // --- статистика, прогноз балла, достижения и цель недели
  const PART_SKILLS = { S: ['S'], C: ['C'], G: ['G'], P: ['P'], M: ['M'] };
  // события с датами: из них строится активность по неделям и цель недели
  function activityEvents() {
    const ev = [];
    const add = (date, kind) => { if (typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)) ev.push({ date, kind }); };
    Object.values(state.sessions || {}).forEach((x) => add(x.doneDate, 'lesson'));
    Object.values(state.homework || {}).forEach((h) => add(h.completed, 'homework'));
    Object.values(state.reading || {}).forEach((r) => add(r.done, 'reading'));
    const ps = practiceState();
    ps.dict.forEach((x) => add(x.date, 'practice'));
    ps.titles.forEach((x) => add(x.date, 'practice'));
    Object.values(ps.gaps).forEach((x) => add(x.date, 'practice'));
    Object.values(ps.speak).forEach((d) => add(d, 'practice'));
    Object.values(ps.write).forEach((x) => { if (x.total) add(x.date, 'practice'); });
    nbState().log.forEach((x) => add(x.date, 'notebook'));
    listenLog().forEach((x) => add(x.date, 'practice'));
    Object.values(state.exams || {}).forEach((e) => Object.values((e && e.checked) || {}).forEach((c) => add(c.at, 'exam')));
    return ev;
  }
  const weekGoal = () => { const n = Number(state.settings.weekGoal); return Number.isFinite(n) && n >= 0 ? n : 5; };
  const practiceThisWeek = () => { const ws = weekStart(today()); return activityEvents().filter((e) => ['practice', 'notebook', 'reading'].includes(e.kind) && e.date >= ws).length; };
  // прогноз по части экзамена: упражнения (последние 60 дней) и результат интерактивного экзамена того же уровня
  function forecast() {
    const exam = trackExam(track());
    if (!exam) return null;
    const lv = TRACKS[track()].label, since = addDays(today(), -60);
    const acc = {};
    for (const [key, a] of Object.entries(state.answers)) {
      const e = EX_INDEX[key];
      if (!e || !a || a.at < since) continue;
      const owner = sidTrack(key.split(':')[0]);
      if (owner && owner !== track()) continue;
      const s = (acc[e.part] = acc[e.part] || { ok: 0, n: 0 });
      s.n++; if (a.ok) s.ok++;
    }
    const examPct = (k) => {
      let best = null;
      EXAMS.filter((x) => (x.level || 'B1') === lv).forEach((x) => {
        const c = ((state.exams || {})[x.id] || {}).checked;
        const p = x.parts.find((pp) => pp.key === k);
        if (c && c[k] && p && (!best || c[k].at > best.at)) best = { at: c[k].at, pct: c[k].points / p.max };
      });
      return best;
    };
    return exam.parts.map((p) => {
      // на A2 чтение и грамматика — одна часть
      const keys = lv === 'A2' && p.key === 'C' ? ['C', 'G'] : PART_SKILLS[p.key] || [p.key];
      const n = keys.reduce((m, k) => m + ((acc[k] && acc[k].n) || 0), 0);
      const ok = keys.reduce((m, k) => m + ((acc[k] && acc[k].ok) || 0), 0);
      const exr = n >= 5 ? ok / n : null;
      const ex = examPct(p.key);
      const pctv = ex && exr != null ? 0.6 * ex.pct + 0.4 * exr : ex ? ex.pct : exr;
      return { key: p.key, ru: p.ru, points: p.points, pct: pctv, pts: pctv == null ? null : Math.round(pctv * p.points), need: Math.ceil(p.points * PASS), from: ex && exr != null ? 'экзамен и упражнения' : ex ? 'пробный экзамен' : exr != null ? 'упражнения (' + n + ')' : '' };
    });
  }
  const ACHIEVEMENTS = [
    ['first-lesson', '🎈', 'Первый урок', 'Пройдите первое занятие', () => [Object.keys(state.sessions).length, 1]],
    ['lessons-10', '📚', '10 занятий', 'Пройдите 10 занятий в любых курсах', () => [Object.keys(state.sessions).length, 10]],
    ['course-half', '⛰️', 'Полпути', 'Пройдите половину текущего курса', () => { const all = sessions().length; return [sessions().filter((x) => state.sessions[x.id]).length, Math.ceil(all / 2)]; }],
    ['streak-1', '🔥', 'Неделя по плану', 'Выполните план недели', () => [weekStreak(), 1]],
    ['streak-4', '🏅', 'Месяц по плану', '4 недели подряд по плану', () => [weekStreak(), 4]],
    ['words-50', '🗂️', '50 слов', '50 слов в карточках', () => [Object.keys(state.cards).length, 50]],
    ['words-200', '🧠', '200 слов', '200 слов в карточках', () => [Object.keys(state.cards).length, 200]],
    ['reading-5', '📖', 'Читатель', 'Прочитайте 5 статей', () => [ARTICLES.filter((a) => articleDone(a.id)).length, 5]],
    ['notebook-10', '📓', 'Исписанная тетрадь', '10 заданий в тетради', () => [nbState().log.length, 10]],
    ['dict-5', '🎧', 'Тонкий слух', '5 диктантов', () => [practiceState().dict.length, 5]],
    ['speak-5', '🗣️', 'Разговорился', '5 заданий говорения', () => [Object.keys(practiceState().speak).length, 5]],
    ['write-5', '✍️', 'Автор', '5 проверенных письменных работ', () => [Object.values(practiceState().write).filter((x) => x.total).length, 5]],
    ['fixed-20', '🔧', 'Работа над ошибками', 'Окончательно исправьте 20 ошибок', () => [(state.stats && state.stats.fixed) || 0, 20]],
    ['exam-first', '📝', 'Первый экзамен', 'Пройдите все части пробного экзамена', () => [Object.values(state.exams || {}).filter((e) => e && (e.history || []).length).length, 1]],
    ['exam-full', '⏱️', 'Марафон', 'Пройдите экзамен целиком, как в день экзамена', () => [Object.values(state.exams || {}).filter((e) => e && (e.history || []).some((h) => h.minutes)).length, 1]],
    ['exam-pass', '🎓', 'Порог взят', 'Сдайте пробный экзамен по всем частям', () => [Object.values(state.exams || {}).filter((e) => e && (e.history || []).some((h) => h.passed)).length, 1]],
  ];
  // проверяет новые достижения; новые — показываются сообщением
  function checkAchievements(silent) {
    state.achv = state.achv && typeof state.achv === 'object' ? state.achv : {};
    const fresh = [];
    ACHIEVEMENTS.forEach(([id, icon, title, , fn]) => {
      if (state.achv[id]) return;
      let v = [0, 1];
      try { v = fn(); } catch (e) { /* данных ещё нет */ }
      if (v[0] >= v[1]) { state.achv[id] = today(); fresh.push(icon + ' ' + title); }
    });
    if (fresh.length) { save(); if (!silent) toast('Новое достижение: ' + fresh.join(', ') + '!', 5000); }
  }
  function renderStats() {
    checkAchievements(true);
    const fc = forecast();
    // активность по неделям (8 недель)
    const ev = activityEvents();
    const weeks = [];
    for (let i = 7; i >= 0; i--) {
      const ws = addDays(weekStart(today()), -7 * i), we = addDays(ws, 6);
      weeks.push({ ws, n: ev.filter((e) => e.date >= ws && e.date <= we).length, cur: i === 0 });
    }
    const maxN = Math.max(1, ...weeks.map((w) => w.n));
    const maxIdx = weeks.reduce((bi, w, i) => (w.n > weeks[bi].n ? i : bi), 0);
    const chart = `<div class="wk-chart" role="img" aria-label="Активность по неделям: ${weeks.map((w) => fmtDate(w.ws, { day: 'numeric', month: 'short' }) + ' — ' + w.n).join(', ')}">
      ${weeks.map((w, i) => `<div class="wk-col" title="Неделя с ${fmtDate(w.ws, { day: 'numeric', month: 'long' })}: ${w.n} ${plural(w.n, 'действие', 'действия', 'действий')}">
        <span class="wk-val">${w.cur || (i === maxIdx && w.n) ? w.n : ''}</span>
        <div class="wk-bar ${w.cur ? 'cur' : ''}" style="height:${Math.round((w.n / maxN) * 100)}%"></div>
        <span class="wk-lbl">${fmtDate(w.ws, { day: 'numeric', month: 'numeric' })}</span></div>`).join('')}</div>`;
    const goal = weekGoal(), done = practiceThisWeek();
    const fcHtml = fc ? (() => {
      const known = fc.filter((x) => x.pct != null);
      const total = known.reduce((n, x) => n + x.pts, 0), max = fc.reduce((n, x) => n + x.points, 0);
      const allKnown = known.length === fc.length, below = known.filter((x) => x.pts < x.need);
      return `<section class="card"><h2>Прогноз балла — экзамен ${TRACKS[track()].label}</h2>
        <p class="muted small">Оценка по вашим ответам за 60 дней и последнему пробному экзамену того же уровня (у него вес больше). Чем больше данных, тем точнее прогноз.</p>
        ${allKnown ? `<div class="big">${total} <small>из ${max} баллов${below.length ? ' — порог не пройден в ' + below.length + ' ' + plural(below.length, 'части', 'частях', 'частях') : ' — все части выше порога'}</small></div>` : '<p>Для полного прогноза пока мало данных: решайте упражнения всех частей и пройдите пробный экзамен.</p>'}
        <div class="fc-list">${fc.map((x) => `<div class="fc-row">
          <div class="fc-h"><span><span class="dot part-${x.key}"></span>${esc(x.ru)}</span><span class="${x.pct == null ? 'muted' : x.pts >= x.need ? 'good-text' : 'bad-text'}">${x.pct == null ? 'нет данных' : (x.pts >= x.need ? '✓ ' : '✗ ') + x.pts + ' / ' + x.points + (x.pts >= x.need ? ' — выше порога' : ' — ниже порога ' + x.need)}</span></div>
          <div class="fc-track" title="${x.pct == null ? 'нет данных' : x.pts + ' из ' + x.points + ', порог ' + x.need}"><div class="fc-fill ${x.pct == null ? '' : x.pts >= x.need ? 'good' : 'warn'}" style="width:${x.pct == null ? 0 : Math.round(x.pct * 100)}%"></div><div class="fc-need" style="left:${Math.round(PASS * 100)}%"></div></div>
          ${x.from ? '<div class="muted small">по данным: ' + x.from + '</div>' : ''}</div>`).join('')}</div>
        ${below.length ? '<div class="alert">Подтяните: ' + below.map((x) => '<b>' + esc(x.ru) + '</b>').join(', ') + '. Тренировки — в <a href="#/practice">Практике</a>.</div>' : ''}
      </section>`;
    })() : '<section class="card"><h2>Прогноз балла</h2><p class="muted">В курсе A1 экзамена нет — прогноз появится в курсах «Экзамен A2» и «Экзамен B1».</p></section>';
    const got = ACHIEVEMENTS.filter(([id]) => state.achv[id]).length;
    app().innerHTML = `
      <h1>Статистика и цели</h1>
      ${fcHtml}
      <section class="card"><h2>Активность по неделям</h2>
        <p class="muted small">Занятия, ДЗ, статьи, практика, тетрадь и части экзаменов — за 8 недель.</p>
        ${chart}
        <details><summary>Таблица</summary><table class="t"><tr><th>Неделя</th><th>Действий</th></tr>${weeks.map((w) => '<tr><td>' + fmtDate(w.ws, { day: 'numeric', month: 'long' }) + '</td><td>' + w.n + '</td></tr>').join('')}</table></details>
      </section>
      <section class="card"><h2>Цель недели</h2>
        <p class="muted small">Сверх уроков: практика, тетрадь и статьи. План уроков — на главной.</p>
        ${goal ? `<div class="big">${done} <small>из ${goal}</small></div>${bar(done, goal, done >= goal ? 'good' : '')}<p class="muted small">${done >= goal ? 'Цель недели выполнена 🎉' : 'Осталось ' + (goal - done) + ' до цели.'}</p>` : '<p class="muted">Цель выключена.</p>'}
        <div class="btn-row">${[[0, 'Выкл'], [3, '3'], [5, '5'], [10, '10']].map(([k, l]) => '<button class="btn small ' + (goal === k ? 'primary' : '') + '" data-act="set-goal" data-n="' + k + '">' + l + '</button>').join('')}</div>
      </section>
      <section class="card"><h2>Достижения <span class="pill">${got} из ${ACHIEVEMENTS.length}</span></h2>
        <div class="achv">${ACHIEVEMENTS.map(([id, icon, title, desc, fn]) => {
          const at = state.achv[id];
          let v = [0, 1];
          try { v = fn(); } catch (e) { /* нет данных */ }
          return '<div class="achv-item ' + (at ? 'on' : '') + '"><span class="achv-i">' + (at ? icon : '🔒') + '</span><b>' + esc(title) + '</b><span class="muted small">' + esc(desc) + (at ? ' · ' + relDate(at) : ' · ' + Math.min(v[0], v[1]) + '/' + v[1]) + '</span></div>';
        }).join('')}</div>
      </section>`;
  }

  // --- главная страница практики
  function renderPractice() {
    const ps = practiceState();
    const lastDict = ps.dict[ps.dict.length - 1];
    const gapsDone = Object.keys(ps.gaps).filter((id) => ARTICLE_BY_ID[id]);
    const gapAvg = gapsDone.length ? pct(gapsDone.reduce((n, id) => n + Number(ps.gaps[id].ok), 0), gapsDone.reduce((n, id) => n + Number(ps.gaps[id].total), 0)) : null;
    const lastTitles = ps.titles[ps.titles.length - 1];
    const weak = weakRules();
    const defMode = track() === 'b1' ? 'b1' : 'a2';
    app().innerHTML = `
      <h1>Практика</h1>
      <p class="muted">Тренировки сверх уроков: аудирование и орфография, задания на чтение в формате экзамена и работа над своими ошибками.</p>
      <div class="grid">
        <div class="card">
          <div class="kicker">📓 Тетрадь</div>
          <p>Задания от руки: переписывание, диктант, письмо на время экзамена, грамматика и слова — с проверкой по образцу.</p>
          <p class="muted small">За 7 дней: ${nbState().log.filter((x) => x.date >= addDays(today(), -6)).length}</p>
          <a class="btn small primary" href="#/practice/notebook">Открыть</a>
        </div>
        <div class="card">
          <div class="kicker">🏷 Слова по темам экзамена</div>
          <p>12 тем — семья, работа, здоровье, ведомства, жильё… — слова с примерами и фразы-шаблоны для письма и говорения.</p>
          <a class="btn small" href="#/topics">Открыть темы</a>
        </div>
        <div class="card">
          <div class="kicker">📻 Живая речь</div>
          <p>Настоящие записи носителей и дневник прослушивания: о чём было, кто говорил, новые слова.</p>
          <p class="muted small">На этой неделе: ${listenLog().filter((x) => x.date >= weekStart(today())).reduce((n, x) => n + x.minutes, 0)} мин</p>
          <a class="btn small" href="#/practice/listen">Слушать</a>
        </div>
        <div class="card">
          <div class="kicker">🔁 Повторение ошибок</div>
          <div class="big">${dueMistakes().length} <small>на сегодня</small></div>
          <p class="muted small">Упражнения с ошибками возвращаются через 1, 3 и 7 дней, пока не будут решены трижды. В очереди всего: ${mistakeKeys().length}.</p>
          <a class="btn small ${dueMistakes().length ? 'primary' : ''}" href="#/practice/mistakes">${dueMistakes().length ? 'Повторить' : 'Открыть'}</a>
        </div>
        <div class="card">
          <div class="kicker">🗣 Произношение</div>
          <p>Похожие звуки на слух (sz/ś, cz/ć, ł/l, y/i, ą/o) и проверка фраз распознаванием речи.</p>
          <a class="btn small primary" href="#/practice/pron">Тренировать</a>
        </div>
        <div class="card">
          <div class="kicker">📘 Справочник грамматики</div>
          <p>Все правила курсов с поиском и таблицы форм: падежи, прошедшее время, степени сравнения.</p>
          <a class="btn small" href="#/grammar">Открыть</a>
        </div>
        <div class="card">
          <div class="kicker">🧭 Тест уровня</div>
          <p>24 вопроса A1 → A2 → B1 и рекомендация, с какого курса начать.</p>
          ${state.placement ? '<p class="muted small">Последний раз: ' + relDate(state.placement.date) + ', рекомендация — «' + esc(TRACKS[state.placement.rec] ? TRACKS[state.placement.rec].name : '') + '»</p>' : ''}
          <a class="btn small" href="#/placement">Пройти тест</a>
        </div>
        <div class="card">
          <div class="kicker">🎧 Диктант</div>
          <p>Браузер читает фразу, вы её записываете, приложение показывает ошибки по словам. Тренирует аудирование и орфографию.</p>
          ${lastDict ? '<p class="muted small">Последний: ' + relDate(lastDict.date) + ', ' + pct(lastDict.ok, lastDict.total) + '% слов без ошибок</p>' : ''}
          <div class="btn-row">${Object.entries(DICT_MODES).map(([k, m]) => '<a class="btn small ' + (k === defMode ? 'primary' : '') + '" href="#/practice/dictation/' + k + '">' + esc(m.label) + '</a>').join('')}</div>
        </div>
        <div class="card">
          <div class="kicker">📰 Чтение как на экзамене</div>
          <p>Два формата из официальных тестов, которых нет среди вопросов к статьям.</p>
          <div class="btn-row"><a class="btn small primary" href="#/practice/gaps">Вставить фрагменты</a><a class="btn small" href="#/practice/titles">Подобрать заголовки</a></div>
          <p class="muted small">${gapAvg != null ? 'Фрагменты: ' + gapsDone.length + ' ' + plural(gapsDone.length, 'текст', 'текста', 'текстов') + ', в среднем ' + gapAvg + '%. ' : ''}${lastTitles ? 'Заголовки: последний результат ' + Number(lastTitles.ok) + '/' + Number(lastTitles.total) + '.' : ''}</p>
        </div>
        ${PRACTICE_DATA.speaking.length ? `<div class="card">
          <div class="kicker">🗣 Говорение</div>
          <p>Описание фото, высказывание на тему и ситуации: таймер как на экзамене, запись голоса, опорные фразы и образец ответа.</p>
          <p class="muted small">Выполнено: ${Object.keys(ps.speak).filter((id) => SPEAK_BY_ID[id]).length} из ${PRACTICE_DATA.speaking.length}</p>
          <a class="btn small primary" href="#/practice/speaking">Открыть задания</a>
        </div>` : ''}
        ${PRACTICE_DATA.writing.length ? `<div class="card">
          <div class="kicker">✍️ Письмо</div>
          <p>Короткие и длинные тексты с автопроверкой: объём, пункты задания, обращение и подпись, повторы. Образец к каждому заданию.</p>
          <p class="muted small">Проверено текстов: ${Object.keys(ps.write).filter((id) => WRITE_BY_ID[id] && ps.write[id].total).length} из ${PRACTICE_DATA.writing.length}</p>
          <a class="btn small primary" href="#/practice/writing">Открыть задания</a>
        </div>` : ''}
        ${GRAM ? `<div class="card">
          <div class="kicker">🧩 Тренажёр грамматики</div>
          <p>Бесконечные упражнения: падежи, числительные, прошедшее время, вид глагола, степени сравнения.</p>
          <p class="muted small">${Object.keys(GEN).filter((k) => ps.gram[k] && ps.gram[k].total).map((k) => GRAM_TOPICS[k] + ': ' + pct(ps.gram[k].ok, ps.gram[k].total) + '%').join(' · ') || 'Ещё не решали'}</p>
          <div class="btn-row"><a class="btn small primary" href="#/practice/grammar/mix">Вперемешку</a>${Object.keys(GEN).map((k) => '<a class="btn small" href="#/practice/grammar/' + k + '">' + GRAM_TOPICS[k] + '</a>').join('')}</div>
        </div>` : ''}
        <div class="card">
          <div class="kicker">🔊 Аудирование по статьям</div>
          <p>В любой статье нажмите <b>«🎧 Режим аудирования»</b>: текст скроется, останутся запись и вопросы — как на экзамене.</p>
          <a class="btn small" href="#/reading">К статьям</a>
        </div>
      </div>
      <section class="card" id="weak">
        <h2>Мои слабые места</h2>
        ${weak.length ? `<p class="muted small">Правила, в которых были ошибки (по последнему ответу на каждое упражнение). Решите упражнение верно — ошибка уйдёт из списка.</p>
          ${trainingSet(null).length ? '<a class="btn primary" href="#/practice/weak">Тренировать по самым слабым правилам</a>' : ''}
          <div class="weak-list">${weak.slice(0, 15).map((s) => {
            const r = RULES[s.r], n = trainable(s.r).length;
            return `<div class="weak-row"><div class="weak-h"><b>${esc(r.title)}</b><span class="muted small">ошибок: ${s.wrong} из ${s.total}</span></div>
              ${bar(s.total - s.wrong, s.total, s.wrong / s.total > 1 - PASS ? 'warn' : 'good')}
              <div class="rule-links">${n ? '<a href="#/practice/rule/' + encodeURIComponent(s.r) + '">Тренировать (' + Math.min(8, n) + ')</a>' : s.r === 'read' ? '<a href="#/practice/gaps">Задания на чтение</a>' : ''}${theoryLink(s.r)}</div></div>`;
          }).join('')}</div>`
          : '<p class="muted">Ошибок пока нет — или вы ещё не решали упражнений. Пройдите урок, и здесь появятся правила, которые стоит повторить.</p>'}
      </section>`;
  }

  // ---------------------------------------------------------------- интерактивный экзамен (официальные тесты)
  const EXAMS = window.PL_EXAMS || [];
  const EXAM_BY_ID = Object.fromEntries(EXAMS.map((e) => [e.id, e]));
  const examState = (id) => {
    state.exams = state.exams || {};
    return (state.exams[id] = state.exams[id] || { answers: {}, checked: {}, overrides: {}, plays: {} });
  };
  const normAns = (s) => String(s || '').toLowerCase().replace(/[.,!?;:«»"„”…–—-]/g, ' ').replace(/\s+/g, ' ').trim();
  // описание экзамена своего уровня: названия частей, время, правило порога
  const examMeta = (ex) => (ex && ex.level === 'A2' && window.PL_EXAM_A2) || EXAM;
  const partInfo = (k, ex) => examMeta(ex).parts.find((p) => p.key === k) || {};
  const examMax = (ex) => ex.parts.reduce((n, p) => n + p.max, 0);
  const examCredit = (ex) => ex.source === 'own'
    ? 'Тренировочный экзамен приложения: тексты и задания написаны для тренировки по образцу официального формата, это не материалы Komisji. Аудирование без записи — браузер читает тексты двумя голосами.'
    : ex.source === 'book'
    ? 'Задания из учебника Bereniki Wilczyńskiej «Polski na B1» (IDIMO, 2021). Это не официальный тест Komisji, а тренировочный — по структуре как на экзамене. Используйте только для личной подготовки.'
    : 'Материалы © Państwowa Komisja; используйте их только для личной подготовки.';
  let examTimer = { left: 0, id: null, key: null };
  let dialogIdx = 0;

  function ruleLink(r) {
    const rule = RULES[r];
    if (!rule || !rule.lesson) return '';
    return ' <a class="xr" href="#/lesson/' + rule.lesson + '/' + encodeURIComponent(r) + '" target="_blank" rel="noopener" title="' + esc(rule.text) + '">📘 ' + esc(rule.title) + '</a>';
  }

  // --- проверка одного задания → { points, max, res: {поле: true/false}, correct: {поле: текст} }
  function gradeTask(t, es) {
    const out = { points: 0, max: 0, res: {}, correct: {} };
    const A = es.answers, O = es.overrides;
    const add = (f, ok, corr) => { out.res[f] = ok; out.correct[f] = corr; out.max += t.per; if (ok) out.points += t.per; };
    if (t.type === 'mc') t.items.forEach((it, i) => { const f = t.id + '.' + i; add(f, A[f] !== undefined && Number(A[f]) === it.a, String.fromCharCode(97 + it.a) + ') ' + it.o[it.a]); });
    else if (t.type === 'tf') t.items.forEach((it, i) => { const f = t.id + '.' + i; add(f, A[f] === (it.a ? 'T' : 'N'), (t.labels || ['TAK', 'NIE'])[it.a ? 0 : 1]); });
    else if (t.type === 'letters') t.items.forEach((it, i) => { const f = t.id + '.' + i; add(f, A[f] === it.a, it.a); });
    else if (t.type === 'who') t.items.forEach((it, i) => {
      const seen = new Set();
      it.a.forEach((_, s) => {
        const f = t.id + '.' + i + '.' + s, v = A[f];
        const ok = !!v && it.a.includes(v) && !seen.has(v);
        if (v) seen.add(v);
        add(f, ok, it.a.join(', '));
      });
    });
    else if (t.type === 'gapsel' || t.type === 'gapbank' || t.type === 'gapletters') t.gaps.forEach((g, i) => { const f = t.id + '.' + i; add(f, A[f] === g.a, g.a); });
    else if (t.type === 'gapopen') t.gaps.forEach((g, i) => { const f = t.id + '.' + i; add(f, !!O[f] || g.a.map(normAns).includes(normAns(A[f])), g.a.join(' / ')); });
    else if (t.type === 'open') t.items.forEach((it, i) => { const f = t.id + '.' + i; add(f, !!O[f] || it.a.map(normAns).includes(normAns(A[f])), it.a.join(' / ')); });
    return out;
  }
  function gradePart(part, es) {
    if (part.kind) {
      const pts = part.criteria.reduce((s, [id, , max]) => s + Math.max(0, Math.min(max, parseFloat(es.answers[part.key + '.c.' + id]) || 0)), 0);
      return { points: pts, max: part.max, tasks: {} };
    }
    const tasks = {};
    let points = 0, max = 0;
    part.tasks.forEach((t) => { const g = gradeTask(t, es); tasks[t.id] = g; points += g.points; max += g.max; });
    return { points, max, tasks };
  }

  // --- озвучка записей двумя голосами (если нет MP3)
  function examVoices() {
    const vs = ('speechSynthesis' in window ? speechSynthesis.getVoices() : []).filter((v) => /^pl([-_]|$)/i.test(v.lang));
    const fem = vs.find((v) => /paulina|zofia|agnieszka|ewa|maja|female/i.test(v.name));
    const mal = vs.find((v) => /marek|adam|jacek|krzysztof|male/i.test(v.name) && !/female/i.test(v.name));
    return { K: fem || vs[0] || null, M: mal || null };
  }
  function speakScript(segs, rate) {
    if (!('speechSynthesis' in window)) { toast('Браузер не поддерживает озвучку'); return; }
    speechSynthesis.cancel();
    const v = examVoices();
    segs.forEach((s) => (s.t.match(/[^.!?…]+[.!?…]*/g) || [s.t]).forEach((p) => {
      const u = new SpeechSynthesisUtterance(p.trim());
      u.lang = 'pl-PL';
      u.rate = rate || 0.95;
      if (s.v === 'M') { if (v.M) u.voice = v.M; else { if (v.K) u.voice = v.K; u.pitch = 0.6; } }
      else if (v.K) u.voice = v.K;
      speechSynthesis.speak(u);
    }));
  }

  // --- рендер элементов
  function fmtPts(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }
  function mark(g, f, rule) {
    if (!g) return '';
    return g.res[f] ? '<span class="xm ok">✓</span>' : '<span class="xm bad">✗ ' + esc(g.correct[f]) + '</span>' + (rule ? ruleLink(rule) : '');
  }
  function richText(text, control) {
    // {n} — поле ответа, [пример] — образец из теста
    return text.split(/\n\n+/).map((para) => '<p>' + para.split(/(\{\d+\}|\[[^\]]+\])/).map((part) => {
      const m = part.match(/^\{(\d+)\}$/);
      if (m) return control(Number(m[1]) - 1);
      const ex = part.match(/^\[([^\]]+)\]$/);
      if (ex) return '<u class="xsample" title="пример">' + esc(ex[1]) + '</u>';
      return esc(part).replace(/\n/g, '<br>');
    }).join('') + '</p>').join('');
  }
  const selectHtml = (f, opts, val, dis, labels) => '<select class="xsel" data-ef="' + f + '"' + (dis ? ' disabled' : '') + '><option value="">' + (labels ? '—' : '…') + '</option>' +
    opts.map((o, i) => '<option value="' + esc(o) + '"' + (val === o ? ' selected' : '') + '>' + esc(labels ? labels[i] : o) + '</option>').join('') + '</select>';

  function renderExamTask(t, es, g) {
    const A = es.answers, dis = !!g;
    let body = '';
    if (t.text && (t.type === 'tf' || t.type === 'mc' || t.type === 'open')) body += '<div class="passage">' + t.text.split(/\n\n+/).map((p) => '<p>' + clickable(p) + '</p>').join('') + '</div>';
    if (t.options && t.options.some((o) => o[1])) body += '<table class="t xopts">' + t.options.map(([k, txt]) => '<tr><td><b>' + k + '</b></td><td>' + esc(txt) + '</td></tr>').join('') + '</table>';
    if (t.example && t.exampleImg) body += '<p>' + localImg(t.exampleImg, 'Przykład') + '</p>';
    if (t.bank) body += '<div class="xbank">' + t.bank.map((w) => '<span>' + esc(w) + '</span>').join('') + '</div>';
    if (t.type === 'mc') {
      body += t.items.map((it, i) => {
        const f = t.id + '.' + i;
        return '<div class="xitem">' + (it.text ? '<div class="passage small-pass">' + clickable(it.text) + '</div>' : '') +
          '<div class="xq"><b>' + (i + 1) + '.</b> ' + esc(it.q) + ' ' + mark(g, f) + '</div><div class="xo">' +
          it.o.map((o, j) => {
            const cls = g ? (j === it.a ? 'right' : (String(j) === A[f] ? 'wrong' : '')) : '';
            return '<label class="xr-opt ' + cls + '"><input type="radio" name="' + f + '" data-ef="' + f + '" value="' + j + '"' + (A[f] === String(j) ? ' checked' : '') + (dis ? ' disabled' : '') + '> ' + String.fromCharCode(97 + j) + ') ' + esc(o) + '</label>';
          }).join('') + '</div></div>';
      }).join('');
    } else if (t.type === 'tf') {
      body += '<table class="t xtf"><tr><th></th><th>' + (t.labels || ['TAK', 'NIE'])[0] + '</th><th>' + (t.labels || ['TAK', 'NIE'])[1] + '</th><th></th></tr>' + t.items.map((it, i) => {
        const f = t.id + '.' + i;
        const r = (v) => '<td><input type="radio" name="' + f + '" data-ef="' + f + '" value="' + v + '"' + (A[f] === v ? ' checked' : '') + (dis ? ' disabled' : '') + '></td>';
        return '<tr><td>' + (i + 1) + '. ' + esc(it.q) + '</td>' + r('T') + r('N') + '<td>' + mark(g, f) + '</td></tr>';
      }).join('') + '</table>';
    } else if (t.type === 'letters') {
      const letters = t.options.map((o) => o[0]);
      const pics = t.items.some((it) => it.img);
      body += (pics ? '<div class="xpics">' : '') + t.items.map((it, i) => { const f = t.id + '.' + i; return '<div class="xrow' + (it.img ? ' xpic' : '') + '">' + (it.img ? localImg(it.img, it.q) : '') + '<span><b>' + (i + 1) + '.</b> ' + esc(it.q) + '</span>' + selectHtml(f, letters, A[f], dis) + mark(g, f) + '</div>'; }).join('') + (pics ? '</div>' : '');
    } else if (t.type === 'who') {
      body += t.items.map((it, i) => '<div class="xrow"><span>' + esc(it.q) + '</span>' + it.a.map((_, s) => { const f = t.id + '.' + i + '.' + s; return selectHtml(f, t.persons, A[f], dis, t.persons.map((p) => 'osoba ' + p)) + mark(g, f); }).join(' ') + '</div>').join('') +
        '<p class="muted small">Если у мнения два поля — выберите двух разных людей (порядок не важен).</p>';
    } else if (t.type === 'gapsel' || t.type === 'gapbank' || t.type === 'gapletters') {
      body += '<div class="passage xtext">' + richText(t.text, (i) => {
        const gp = t.gaps[i], f = t.id + '.' + i;
        const opts = t.type === 'gapsel' ? gp.o : t.type === 'gapbank' ? [...new Set(t.bank)] : t.options.map((o) => o[0]).filter((k) => !/przykład/.test((t.options.find((x) => x[0] === k) || [])[1] || ''));
        return '<span class="xg"><sup>' + (i + 1) + '</sup>' + selectHtml(f, opts, A[f], dis) + mark(g, f, gp.r) + '</span>';
      }) + '</div>';
    } else if (t.type === 'gapopen') {
      body += '<div class="passage xtext">' + richText(t.text, (i) => {
        const gp = t.gaps[i], f = t.id + '.' + i;
        return '<span class="xg"><sup>' + (i + 1) + '</sup><input class="xg-in pl" type="text" autocomplete="off" spellcheck="false" data-ef="' + f + '" value="' + esc(A[f] || '') + '"' + (dis ? ' disabled' : '') + '>' + mark(g, f, gp.r) +
          (g && !g.res[f] && A[f] ? ' <button class="link-btn" data-act="x-override" data-f="' + f + '">мой ответ тоже верный</button>' : '') + '</span>';
      }) + '</div>';
    } else if (t.type === 'open') {
      body += t.items.map((it, i) => {
        const f = t.id + '.' + i;
        const q = esc(it.q || '').replace(/\*\*(.+?)\*\*/g, '<b><u>$1</u></b>');
        // pre — начало фразы перед полем ответа (анкеты, «wpisz liczbę»)
        return '<div class="xitem"><div class="xq"><b>' + (i + 1) + '.</b> ' + q + '</div><div class="xrow">' + (it.pre ? '<span>' + esc(it.pre) + '</span> ' : t.wide ? '' : '– ') +
          '<input class="xg-in pl ' + (t.wide ? 'wide' : '') + '" type="text" autocomplete="off" spellcheck="false" data-ef="' + f + '" value="' + esc(A[f] || '') + '"' + (dis ? ' disabled' : '') + '>' +
          (it.post ? ' <span>' + esc(it.post) + '</span>' : '') + '</div>' +
          (g ? '<div class="xrow">' + mark(g, f, it.r) + (!g.res[f] && A[f] ? ' <button class="link-btn" data-act="x-override" data-f="' + f + '">мой ответ тоже верный</button>' : '') + '</div>' : '') + '</div>';
      }).join('') + (t.selfCheck ? '<p class="muted small">По официальному ключу засчитываются и другие правильные варианты. Если ваш ответ отличается от образца, но верен, отметьте «мой ответ тоже верный».</p>' : '');
    }
    const score = g ? '<span class="pill ' + (g.points >= g.max * PASS ? 'good' : '') + '">' + fmtPts(g.points) + ' / ' + fmtPts(g.max) + '</span>' : '<span class="pill">' + fmtPts(t.points) + ' p.</span>';
    let audio = '';
    if (t.script) {
      const used = es.plays[t.id] || 0;
      const training = !!state.settings.examTraining;
      const blocked = !g && !training && used >= t.plays;
      audio = '<div class="btn-row"><button class="btn small" data-act="x-play" data-t="' + t.id + '"' + (blocked ? ' disabled' : '') + '>🔊 Озвучить задание</button>' +
        '<span class="muted small">' + (training ? 'тренировка: без ограничений' : 'прослушано ' + used + ' из ' + t.plays) + '</span>' +
        '<button class="btn small ghost" data-act="stop-speech">■</button></div>' +
        (g ? '<details><summary>Транскрипция</summary><div class="script">' + t.script.map((s) => '<div><b>' + (s.v === 'M' ? '♂' : '♀') + '</b> ' + clickable(s.t) + '</div>').join('') + '</div></details>' : '');
    }
    return '<section class="card xtask" id="task-' + t.id + '"><div class="h-row"><h2>' + esc(t.title) + '</h2>' + score + '</div>' +
      '<p class="xinstr">' + esc(t.instr) + '</p>' + (t.example ? '<p class="muted small">' + esc(t.example) + '</p>' : '') + audio + body + '</section>';
  }

  function renderWritingPart(part, es, checked) {
    const A = es.answers;
    const setId = A['P.set'] || '';
    const set = part.sets.find((s) => s.id === setId);
    const wc = (f, target) => { const n = words(A[f] || ''); return '<span class="wc ' + (n >= target * 0.9 ? 'good-text' : '') + '" data-wc-ex="' + f + '">' + n + ' ' + plural(n, 'слово', 'слова', 'слов') + ' / ≈ ' + target + '</span>'; };
    return `<section class="card"><p>${esc(part.intro)}</p>
      <div class="btn-row">${part.sets.map((s) => `<label class="xset ${setId === s.id ? 'on' : ''}"><input type="radio" name="P.set" data-ef="P.set" value="${s.id}" ${setId === s.id ? 'checked' : ''}> Zestaw ${s.id}</label>`).join('')}</div>
      ${part.sets.map((s) => `<details ${setId === s.id ? 'open' : ''}><summary>Zestaw ${s.id}: что внутри</summary><p><b>a.</b> ${esc(s.a.prompt)} <i>(≈ ${s.a.words} słów)</i></p><p><b>b.</b> ${esc(s.b.prompt)} <i>(≈ ${s.b.words} słów)</i></p></details>`).join('')}
    </section>
    ${set ? ['a', 'b'].map((k) => `<section class="card"><h2>Zadanie ${k} <span class="muted small">≈ ${set[k].words} słów</span></h2><p class="xinstr">${esc(set[k].prompt)}</p>${set[k].photo ? photoHtml(set[k].photo) : ''}
      <textarea class="pl" rows="${k === 'a' ? 4 : 12}" data-ef="P.${k}" placeholder="Pisz tutaj…">${esc(A['P.' + k] || '')}</textarea>
      <div class="hw-tools">${wc('P.' + k, set[k].words)}<button class="btn small ghost" data-act="x-copy" data-f="P.${k}">Копировать</button><a class="btn small ghost" href="${R.lt.url}" target="_blank" rel="noopener">Проверить в LanguageTool ↗</a></div></section>`).join('') : '<div class="card empty">Выберите комплект заданий выше.</div>'}
    ${criteriaHtml(part, es, checked)}`;
  }

  const localImg = (src, alt) => '<img class="ximg" src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy">';
  document.addEventListener('error', (e) => {
    const el = e.target;
    if (el && el.tagName === 'IMG' && el.classList.contains('ximg')) el.outerHTML = '<span class="muted small ximg-miss">Картинка <code>' + esc(el.getAttribute('src')) + '</code> не найдена — она есть только в локальной копии с папкой материалов.</span>';
  }, true);
  // фото из PDF официального теста (если файл найден) или картинка из папки материалов + запасной вариант для тренировки
  function photoHtml(photo) {
    if (photo.img) return '<p>' + localImg(photo.img, 'Fotografia do opisu') + '</p>';
    return '<p>' + (hasFile(photo.pdf)
      ? '<a class="btn small" href="' + esc(photo.pdf) + '#page=' + photo.page + '" target="_blank" rel="noopener">Открыть фотографию (PDF, стр. ' + photo.page + ') ↗</a>'
      : '<span class="muted small">Фото из официального теста (' + esc(photo.pdf) + ', стр. ' + photo.page + ') не найдено — потренируйтесь на любом другом фото.</span>') +
      ' <a class="btn small ghost" href="' + R.unsplash.url + '" target="_blank" rel="noopener">Другое фото для тренировки ↗</a></p>';
  }

  function renderSpeakingPart(part, es, checked) {
    const recBox = (sec) => '<div class="rec"><button class="btn" data-act="rec">● Записать</button><span class="rec-time">0:00</span><span class="muted small">≈ ' + fmtSec(sec) + '</span><audio controls hidden></audio></div>';
    return `<section class="card"><p>${esc(part.intro)}</p>
        <div class="btn-row"><button class="btn small" data-act="x-prep">⏱ 5 минут на подготовку</button></div>
        <h3>Разговор с комиссией</h3>
        <ul class="xwarm">${part.warmup.map((q) => '<li>' + speakBtn(q) + ' ' + esc(q) + '</li>').join('')}</ul>${recBox(60)}</section>
      ${part.tasks.map((t) => `<section class="card"><h2>${esc(t.title)}</h2><p class="xinstr">${esc(t.prompt)}</p>
        ${t.photo ? photoHtml(t.photo) : ''}
        ${t.scene ? '<div class="scene"><div class="kicker">📷 На фотографии</div><p>' + esc(t.scene) + '</p><p class="muted small">В тренировочном экзамене фото описано словами: представьте его и говорите по-польски.</p></div>' : ''}
        ${t.dialog ? `<div class="xdialog"><p class="muted small">Браузер читает реплики ${esc(t.role || 'собеседника')}, вы отвечаете вслух. Включите запись перед началом. Реплики написаны для тренировки — на экзамене разговор может пойти иначе.</p>
          <ol>${t.dialog.map((l, i) => `<li class="${i < dialogIdx ? 'said' : ''}">${i < dialogIdx ? esc(l) : '…'}</li>`).join('')}</ol>
          <div class="btn-row"><button class="btn small primary" data-act="x-dialog">${dialogIdx === 0 ? '▶ Начать диалог' : dialogIdx < t.dialog.length ? '▶ Следующая реплика' : '↺ Сначала'}</button></div></div>` : ''}
        ${recBox(t.seconds)}</section>`).join('')}
      ${criteriaHtml(part, es, checked)}`;
  }

  function criteriaHtml(part, es, checked) {
    return `<section class="card"><h2>Самооценка по официальным критериям</h2>
      <p class="muted small">Поставьте себе баллы честно. Лучше всего — попросите носителя или преподавателя оценить запись или текст.</p>
      <table class="t calc">${part.criteria.map(([id, name, max, hint]) => `<tr><td><b>${esc(name)}</b><br><small>${esc(hint)}</small></td>
        <td><input type="number" min="0" max="${max}" step="0.5" data-ef="${part.key}.c.${id}" value="${esc(es.answers[part.key + '.c.' + id] || '')}"> / ${max}</td></tr>`).join('')}</table></section>`;
  }

  function renderExamOverview(ex) {
    const es = examState(ex.id);
    let total = 0, passed = 0, done = 0;
    const rows = ex.parts.map((p) => {
      const info = partInfo(p.key, ex), c = es.checked[p.key];
      const need = Math.ceil(p.max * PASS);
      if (c) { done++; total += c.points; if (c.points >= need) passed++; }
      return `<a class="plan-row ${c ? 'done' : ''}" href="#/exam/${ex.id}/${p.key}">
        <span class="pr-date">${p.minutes} мин</span>
        <span class="pr-title">${esc(info.name)}<small>${esc(info.ru)} · ${p.max} баллов, порог ${need}</small></span>
        <span class="pr-parts"><span class="chip part-${p.key}">${PART_RU[p.key]}</span></span>
        <span class="pr-status ${c && c.points < need ? 'bad-text' : ''}">${c ? fmtPts(c.points) + ' / ' + p.max : 'Начать'}</span></a>`;
    }).join('');
    const verdict = done < ex.parts.length ? `<div class="alert">Пройдено частей: ${done} из ${ex.parts.length}. Сумма: ${fmtPts(total)} / ${examMax(ex)}.</div>`
      : `<div class="alert ${passed === ex.parts.length ? 'ok' : 'bad'}">${passed === ex.parts.length ? '🎉 Экзамен сдан: все части выше порога 50%.' : 'Порог не пройден в ' + (ex.parts.length - passed) + ' ' + plural(ex.parts.length - passed, 'части', 'частях', 'частях') + '. На экзамене это означает несдачу — повторите соответствующие уроки.'} Итог: ${fmtPts(total)} / ${examMax(ex)}.</div>`;
    app().innerHTML = `<a class="back" href="#/resources">← Экзамен и материалы</a>
      <div class="kicker">${ex.source ? 'Тренировочный экзамен' : 'Интерактивный экзамен'} ${esc(ex.level || 'B1')}</div><h1>${esc(ex.title)}</h1><p class="lead">${esc(ex.subtitle)}</p>
      <div class="tip">Проходите части в любом порядке. Ответы сохраняются автоматически: можно закрыть вкладку и продолжить позже. Таймер запускайте сами — как на экзамене. ${esc(examCredit(ex))}</div>
      ${es.full && !es.full.done ? (() => { const nx = ex.parts.find((p) => !es.checked[p.key]); return '<div class="alert">Идёт экзамен целиком: пройдено ' + done + ' из ' + ex.parts.length + ' частей, с начала прошло ' + Math.round((Date.now() - es.full.started) / 60000) + ' мин.' + (nx ? ' <a href="#/exam/' + ex.id + '/' + nx.key + '">Продолжить: ' + esc(partInfo(nx.key, ex).ru) + ' →</a>' : '') + '</div>'; })() : ''}
      <div class="btn-row"><button class="btn primary" data-act="x-full" data-id="${ex.id}">▶ Пройти целиком — как в день экзамена</button></div>
      <p class="muted small">Режим «целиком»: части идут подряд, таймер каждой части запускается сам, в конце — итог и сравнение с прошлыми попытками. Так тренируется выносливость: на экзамене письменная часть идёт 2–3 часа почти без перерыва.</p>
      <div class="week">${rows}</div>${verdict}
      ${(es.history || []).length ? '<section class="card"><h2>Мои попытки</h2><table class="t x-history"><tr><th>Дата</th><th>Баллы</th><th>Итог</th><th>Время</th></tr>' + es.history.map((h, i) => { const d = i ? h.total - es.history[i - 1].total : null; return '<tr><td>' + fmtDate(h.date) + '</td><td>' + fmtPts(h.total) + ' / ' + h.max + (d != null ? ' <small class="' + (d >= 0 ? 'good-text' : 'bad-text') + '">' + (d >= 0 ? '+' : '') + fmtPts(d) + '</small>' : '') + '</td><td>' + (h.passed ? '✓ сдан' : '✗ не сдан') + '</td><td>' + (h.minutes ? h.minutes + ' мин' : '—') + '</td></tr>'; }).reverse().join('') + '</table></section>' : ''}
      <div class="btn-row"><label class="done-toggle"><input type="checkbox" data-act="x-training" ${state.settings.examTraining ? 'checked' : ''}> Режим тренировки (записи без ограничения прослушиваний)</label>
      <button class="btn small bad" data-act="x-reset-all" data-id="${ex.id}">Сбросить весь экзамен</button></div>`;
  }

  function renderExam(id, partKey) {
    const ex = EXAM_BY_ID[id];
    if (!ex) { renderExamList(); return; }
    if (!partKey) { renderExamOverview(ex); return; }
    const part = ex.parts.find((p) => p.key === partKey);
    if (!part) { renderExamOverview(ex); return; }
    const es = examState(id);
    const checked = es.checked[partKey];
    view = { ex: {}, attempt: {}, exam: id, part: partKey };
    if (examTimer.key !== id + partKey) { clearInterval(examTimer.id); examTimer = { left: part.minutes * 60, id: null, key: id + partKey }; dialogIdx = 0; }
    const info = partInfo(partKey, ex);
    const inFull = !!(es.full && !es.full.done);
    if (inFull && !checked && !examTimer.id && examTimer.left === part.minutes * 60) examTimer.id = setInterval(examTick, 1000);
    const pIdx = ex.parts.indexOf(part);
    const nextPart = ex.parts.slice(pIdx + 1).find((p) => !es.checked[p.key]) || ex.parts.find((p) => p !== part && !es.checked[p.key]);
    const fullBar = inFull ? '<div class="alert">Экзамен целиком: часть ' + (pIdx + 1) + ' из ' + ex.parts.length + ' · с начала прошло ' + Math.round((Date.now() - es.full.started) / 60000) + ' мин' + (checked ? '' : ' · таймер части запущен') + '.</div>' : '';
    const fullNext = (es.full && checked) ? (nextPart ? '<a class="btn primary" href="#/exam/' + id + '/' + nextPart.key + '">Дальше: ' + esc(partInfo(nextPart.key, ex).ru) + ' →</a>' : '<a class="btn primary" href="#/exam/' + id + '">Итог экзамена →</a>') : '';
    const g = checked && !part.kind ? gradePart(part, es) : null;
    let body;
    if (part.kind === 'writing') body = renderWritingPart(part, es, checked);
    else if (part.kind === 'speaking') body = renderSpeakingPart(part, es, checked);
    else {
      body = '';
      if (part.key === 'S') {
        body += `<section class="card"><h2>🎧 Запись</h2><p class="muted small">${esc(part.intro)}</p>
          ${ex.audio ? `<audio class="xaudio" controls preload="metadata" src="${esc(ex.audio)}" data-act="x-audio"></audio>
          <p class="muted small" id="x-audio-note">Файл: <code>${esc(ex.audio)}</code>. Если плеер не запускается (файла нет), используйте кнопки «Озвучить задание» — браузер прочитает транскрипцию двумя голосами.</p>` : ''}</section>`;
      }
      body += part.tasks.map((t) => renderExamTask(t, es, g && g.tasks[t.id])).join('');
    }
    const need = Math.ceil(part.max * PASS);
    const result = checked ? `<div class="alert ${checked.points >= need ? 'ok' : 'bad'}"><b>${fmtPts(checked.points)} / ${part.max}</b> — ${checked.points >= need ? 'порог ' + need + ' пройден ✓' : 'до порога не хватает ' + fmtPts(need - checked.points)}</div>` : '';
    app().innerHTML = `<a class="back" href="#/exam/${id}">← ${esc(ex.title)}</a>
      <div class="xhead"><div><div class="kicker">${esc(info.ru)} · ${part.max} баллов · порог ${need}</div><h1>${esc(info.name)}</h1></div>
        <div class="xtimer"><span id="xtimer">${fmtSec(examTimer.left)}</span><button class="btn small" data-act="xt-toggle" id="xt-btn">${examTimer.id ? 'Пауза' : 'Старт'}</button></div></div>
      ${fullBar}${result}${body}${result}
      <div class="done-bar">${checked
        ? `${fullNext}<button class="btn" data-act="x-recheck">${part.kind ? 'Пересчитать баллы' : 'Обновить результат'}</button><button class="btn ghost" data-act="x-reset">Пройти часть заново</button><a class="btn" href="#/exam/${id}">К обзору экзамена</a>`
        : `<button class="btn primary big-btn" data-act="x-check">${part.kind ? 'Посчитать баллы' : 'Сдать часть и проверить'}</button>`}</div>`;
    window.scrollTo(0, 0);
    const audio = document.querySelector('.xaudio');
    if (audio) audio.addEventListener('error', () => {
      const note = document.getElementById('x-audio-note');
      if (note) { note.className = 'alert'; note.innerHTML = 'Файл <code>' + esc(ex.audio) + '</code> не найден. Положите MP3 в папку ' + esc(ex.audio.split('/')[0]) + '/ или используйте кнопки «Озвучить задание» в каждом задании.'; }
    });
  }

  function examCardsHtml() {
    if (!EXAMS.length) {
      return '<section class="card xcard"><h2>📝 Интерактивный экзамен</h2><p class="muted small">Интерактивная версия официального теста есть только в локальной копии приложения (материалы Комиссии не публикуются). Здесь решайте тесты по ссылкам: ' + resLink(R.samples) + '</p></section>';
    }
    const mine = (TRACKS[track()] && TRACKS[track()].label) || 'B1';
    const lvOf = (e) => e.level || 'B1';
    const groups = [...new Set(EXAMS.map((e) => lvOf(e) + '|' + (e.source || '')))].sort((a, b) => { const [la, sa] = a.split('|'), [lb, sb] = b.split('|'); return la === lb ? sa.localeCompare(sb) : la === mine ? -1 : lb === mine ? 1 : la.localeCompare(lb); });
    const hasBook = EXAMS.some((e) => e.source === 'book');
    const hasOfficial = EXAMS.some((e) => !e.source);
    const srcLabel = { book: ' · учебник «Polski na B1»', own: ' · тренировочные (задания приложения)' };
    return '<section class="card xcard"><h2>📝 Интерактивный экзамен</h2><p class="muted small">Примерные тесты целиком' + [hasOfficial ? 'официальные образцы Komisji' : '', hasBook ? '7 тренировочных экзаменов из учебника «Polski na B1»' : '', EXAMS.some((e) => e.source === 'own') ? 'тренировочные экзамены приложения' : ''].filter(Boolean).map((x, i, a) => (i === 0 ? ' — ' : i === a.length - 1 ? ' и ' : ', ') + x).join('') + ': аудирование, чтение и грамматика с автопроверкой по ключу, письмо и говорение с самооценкой. Таймер, баллы и порог 50% в каждой части — как на экзамене.</p>' + (hasOfficial ? '' : '<p class="muted small">Официальные тесты Komisji в интерактивном виде есть только в локальной копии приложения; здесь их можно решить по ссылке: ' + resLink(R.samples) + '</p>') +
      groups.map((gk) => { const [lv, src] = gk.split('|'); return '<div class="kicker">Уровень ' + esc(lv) + (srcLabel[src] || '') + (lv === mine ? ' — ваш курс' : '') + '</div><div class="btn-row">' + EXAMS.filter((e) => lvOf(e) === lv && (e.source || '') === src).map((e) => {
        const es = (state.exams || {})[e.id] || { checked: {} };
        const done = e.parts.filter((p) => es.checked && es.checked[p.key]).length;
        return '<a class="btn ' + (lv === mine && src !== 'book' ? 'primary' : '') + '" href="#/exam/' + e.id + '">' + esc(src === 'book' ? e.title.replace(/^Polski na B1 — e/, 'E') : e.title) + (done ? ' — пройдено ' + done + '/' + e.parts.length : '') + '</a>';
      }).join(' ') + '</div>'; }).join('') + '</section>';
  }

  function renderExamList() {
    app().innerHTML = '<h1>Интерактивные экзамены</h1>' + EXAMS.map((e) => `<a class="plan-row" href="#/exam/${e.id}"><span class="pr-date">${esc(e.level || 'B1')}</span><span class="pr-title">${esc(e.title)}<small>${esc(e.subtitle)}</small></span></a>`).join('');
  }

  function recordAttempt(ex, es) {
    if (es.recorded || !ex.parts.every((p) => es.checked[p.key])) return;
    const total = ex.parts.reduce((n, p) => n + es.checked[p.key].points, 0);
    const passed = ex.parts.every((p) => es.checked[p.key].points >= Math.ceil(p.max * PASS));
    es.history = es.history || [];
    es.history.push({ date: today(), total, max: examMax(ex), passed, minutes: es.full && es.full.started ? Math.max(1, Math.round((Date.now() - es.full.started) / 60000)) : 0 });
    es.recorded = true;
    if (es.full) es.full.done = true;
  }
  function checkExamPart() {
    const ex = EXAM_BY_ID[view.exam], part = ex.parts.find((p) => p.key === view.part), es = examState(ex.id);
    const g = gradePart(part, es);
    es.checked[part.key] = { points: g.points, max: part.max, at: today() };
    recordAttempt(ex, es);
    clearInterval(examTimer.id); examTimer.id = null;
    if (ex.parts.every((p) => es.checked[p.key]) && ex.paperId) state.papers[ex.paperId] = state.papers[ex.paperId] || today();
    save();
    renderExam(ex.id, part.key);
  }
  function examTick() {
    examTimer.left--;
    const el = document.getElementById('xtimer');
    if (el) el.textContent = fmtSec(Math.max(0, examTimer.left));
    if (examTimer.left <= 0) {
      clearInterval(examTimer.id); examTimer.id = null;
      beep();
      const ex = view.exam && EXAM_BY_ID[view.exam];
      const part = ex && ex.parts.find((p) => p.key === view.part);
      if (part && !part.kind && !examState(ex.id).checked[part.key]) { toast('Время вышло — работа сдана на проверку', 6000); checkExamPart(); }
      else toast('Время вышло!', 6000);
    }
  }

  // ---------------------------------------------------------------- материалы
  function renderResources() {
    // показываем только найденные файлы
    const books = [
      { title: 'Polski krok po kroku A1 — учебник', url: A1.book, note: 'Основа курса A1: 26 уроков' },
      { title: 'Język polski dla cudzoziemców. Ćwiczenia', url: A1.workbook, note: 'Грамматические упражнения по падежам, временам и виду (A1–B1), с ключом' },
      { title: 'Czytaj krok po kroku 1', url: A1.reader, note: 'Книга для чтения начального уровня' },
    ].filter((b) => b.url && hasFile(b.url));
    const a1Books = books.length ? `<section class="card"><h2>📗 Учебники из папки materials_a1</h2><div class="res-list">${books.map(resLink).join('')}</div></section>` : '';
    const a2BooksList = KPK2 ? [
      { title: 'Polski krok po kroku A2 — учебник', url: fileUrl(KPK2.sb), note: '23 урока; ссылки на них — в уроках курса «Экзамен A2»' },
      { title: 'Polski krok po kroku A2 — рабочая тетрадь', url: fileUrl(KPK2.wb), note: 'Упражнения к каждому уроку, ключ в конце' },
      { title: 'Tablice gramatyczne', url: fileUrl(KPK2.tables), note: '34 таблицы: падежи, времена, вид, глаголы движения, числительные — список в справочнике грамматики' },
    ].concat(KPK2.readers.map((b, i) => ({ title: 'Czytaj krok po kroku ' + (i + 1), url: fileUrl(b.file), note: 'Книга для чтения A1, 10 рассказов — список в разделе «Чтение»' }))).filter((b) => hasFile(b.url)) : [];
    const a2Books = a2BooksList.length ? `<section class="card"><h2>📗 Учебники из папки materials_a2</h2><div class="res-list">${a2BooksList.map(resLink).join('')}</div></section>` : '';
    const meta = trackExam(track()) || window.PL_EXAM_A2 || EXAM;
    app().innerHTML = `
      <h1>Экзамен и материалы</h1>
      ${examCardsHtml()}
      <section class="card"><h2>🗓 Экзаменационный день</h2><p class="muted small">Чек-лист по этапам: регистрация, оплата, что взять с собой, как проходит день — с обратным отсчётом до вашей даты.</p><a class="btn small primary" href="#/examday">Открыть чек-лист</a></section>
      ${a1Books}${a2Books}
      <section class="card">
        <h2>${esc(meta.title)}</h2>
        <p class="muted small">${esc(meta.note)}</p>
        <table class="t stack"><tr><th>Часть</th><th>Время</th><th>Баллы</th><th>Что внутри</th></tr>${meta.parts.map((p) => `<tr><td><span class="dot part-${p.key}"></span><b>${esc(p.name)}</b><br><small>${esc(p.ru)}</small></td><td>${esc(p.time)}</td><td>${p.points} <small>(порог ${Math.ceil(p.points * PASS)})</small></td><td>${esc(p.what)}</td></tr>`).join('')}</table>
        <p><b>${esc(meta.passRule)}</b></p>
      </section>
      ${papersHtml()}
      ${RESOURCES.map((c) => `<section class="card"><h2>${esc(c.name)}</h2><div class="res-list">${c.items.map(resLink).join('')}</div></section>`).join('')}
      <p class="muted small">Все материалы — бесплатные внешние сайты. Приложение не связано с ними и не хранит их содержимое.</p>`;
  }

  // ---------------------------------------------------------------- настройки
  let settingsDays = null;
  function renderSettings() {
    const p = state.profile;
    if (!settingsDays) settingsDays = p.days.slice();
    const n = settingsDays.length;
    const preview = n ? project(Object.assign({}, p, { days: settingsDays }), state.sessions) : null;
    app().innerHTML = `
      <h1>Настройки</h1>
      <section class="card">
        <h2>Курс</h2>
        <p class="muted small">Переключайтесь в любой момент: у каждого курса свой план, прогресс и ДЗ, карточки со словами общие.</p>
        <div class="tracks">${Object.entries(TRACKS).map(([k, t]) => {
          const done = lessonsDone(k), all = TRACKS[k].lessons.filter((x) => !x.special).length;
          return `<button class="track-card ${track() === k ? 'on' : ''}" data-act="set-track" data-t="${k}"><b>${t.icon} ${t.name}${track() === k ? ' — текущий' : ''}</b><span>${esc(t.desc)}. Пройдено уроков: ${done} из ${all}.</span></button>`;
        }).join('')}</div>
        <p class="muted small">Не уверены, какой курс подходит? <a href="#/placement">Тест уровня</a> — 24 вопроса и рекомендация.</p>
      </section>
      <section class="card">
        <h2>Слова дня</h2>
        <p class="muted small">Каждый день — порция новых слов из текущего курса по порядку уроков, даже в дни без занятия. Слова, которые уже есть в карточках, не повторяются.</p>
        <div class="btn-row">${[[0, 'Выкл'], [3, '3'], [5, '5'], [10, '10']].map(([k, label]) => `<button class="btn small ${dailyGoal() === k ? 'primary' : ''}" data-act="set-daily" data-n="${k}">${label}</button>`).join('')}<span class="muted small">слов в день</span></div>
      </section>
      <section class="card">
        <h2>Расписание</h2>
        <div class="freq">${[1, 2, 3, 4, 5, 6, 7].map((k) => `<button class="freq-btn ${k === n ? 'on' : ''}" data-act="set-per" data-n="${k}"><b>${k}</b><span>в нед.</span></button>`).join('')}</div>
        <div class="days">${WEEK_ORDER.map((d) => `<button class="day ${settingsDays.includes(d) ? 'on' : ''}" data-act="set-day" data-d="${d}">${DOW[d]}</button>`).join('')}</div>
        <p class="muted">${preview ? 'С таким расписанием курс закончится <b>' + fmtDate(preview[preview.length - 1].date, { day: 'numeric', month: 'long', year: 'numeric' }) + '</b>.' : 'Выберите хотя бы один день.'}</p>
        <div class="row2">
          <label class="field">Имя<input id="set-name" type="text" maxlength="40" value="${esc(p.name || '')}"></label>
          <label class="field" ${trackExam(track()) ? '' : 'hidden'}>Дата экзамена ${TRACKS[track()].label}<input id="set-exam" type="date" value="${esc(p.examDate || '')}"></label>
        </div>
        <button class="btn primary" data-act="set-save">Сохранить</button>
      </section>
      <section class="card">
        <h2>Напоминания</h2>
        <p class="muted small">Добавьте занятия в свой календарь (Google, Apple, Outlook): повторяющееся событие в ваши дни с напоминанием за 10 минут${trackExam(track()) && p.examDate ? ' — до даты экзамена' : ''}. Календарь напомнит, даже когда приложение закрыто.</p>
        <div class="btn-row"><label class="field inline">Время<input id="set-time" type="time" value="${esc(state.settings.remindAt || '19:00')}"></label><button class="btn" data-act="ics">📅 Добавить в календарь (.ics)</button></div>
      </section>
      <section class="card">
        <h2>Перенос на другое устройство</h2>
        <p class="muted small">Прогресс хранится в этом браузере. Чтобы продолжить на телефоне или другом компьютере, отправьте себе файл или ссылку и откройте там. Ссылка содержит ваш прогресс — не публикуйте её; данные идут после «#» и не отправляются на сайт.</p>
        <div class="btn-row"><button class="btn" data-act="share-file">📤 Поделиться файлом</button><button class="btn" data-act="share-link">🔗 Скопировать ссылку для переноса</button></div>
        <div id="share-out"></div>
      </section>
      <section class="card">
        <h2>Для преподавателя</h2>
        <p class="muted small">Отчёт одним файлом: прогресс по курсам, прогноз по частям экзамена, правила с ошибками, пробные экзамены, ваши письменные работы, тетрадь, диктанты и замечания. Файл создаётся у вас и никуда не отправляется — отправьте его сами.</p>
        <button class="btn" data-act="teacher-dl">📄 Скачать отчёт (HTML)</button>
      </section>
      <section class="card">
        <h2>Замечания к заданиям (${reports().length})</h2>
        <p class="muted small">Нажмите «⚑ Ошибка в задании?» после ответа на упражнение или в конце статьи. Замечания хранятся у вас; выгрузите их и отправьте преподавателю или автору приложения.</p>
        ${reports().length ? '<ol class="rep-list">' + reports().map((r, i) => '<li><b>' + esc(r.place) + '</b><br>' + esc(r.text) + ' <span class="muted small">' + esc(r.date) + '</span> <button class="link-btn" data-act="rep-del" data-i="' + i + '">удалить</button></li>').join('') + '</ol><div class="btn-row"><button class="btn small" data-act="rep-dl">Скачать (.txt)</button><button class="btn small" data-act="rep-copy">Скопировать</button></div>' : '<p class="muted">Замечаний пока нет.</p>'}
      </section>
      <section class="card">
        <h2>Данные</h2>
        <p class="muted small">Прогресс хранится только в этом браузере. Сделайте резервную копию, чтобы перенести его на другое устройство.</p>
        <div class="btn-row">
          <button class="btn" data-act="export">Скачать резервную копию</button>
          <label class="btn">Загрузить копию<input type="file" accept="application/json" data-act="import" hidden></label>
          <button class="btn bad" data-act="reset">Сбросить всё</button>
        </div>
      </section>`;
  }

  // ---------------------------------------------------------------- напоминания и перенос прогресса
  // Занятия по расписанию — повторяющимся событием календаря с напоминанием (файл .ics открывается в любом календаре)
  function calendarIcs(time) {
    const p = state.profile, [hh, mm] = (time || '19:00').split(':').map(Number);
    const BY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
    let first = today();
    for (let i = 0; i < 7 && !p.days.includes(dow(first)); i++) first = addDays(first, 1);
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const until = trackExam(track()) && p.examDate && p.examDate > today() ? ';UNTIL=' + p.examDate.replace(/-/g, '') + 'T235959' : '';
    const url = location.href.split('#')[0];
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//polski-krok-po-kroku//PL', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:polski-' + Date.now() + '@local', 'DTSTAMP:' + stamp,
      'DTSTART:' + first.replace(/-/g, '') + 'T' + pad(hh) + pad(mm) + '00', 'DURATION:PT45M',
      'RRULE:FREQ=WEEKLY;BYDAY=' + p.days.slice().sort().map((d) => BY[d]).join(',') + until,
      'SUMMARY:Польский: занятие (' + TRACKS[track()].name + ')', 'DESCRIPTION:Урок и ДЗ по плану: ' + url, 'URL:' + url,
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Пора заниматься польским', 'TRIGGER:-PT10M', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n';
  }
  function downloadFile(name, text, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  // перенос прогресса ссылкой: данные сжимаются и кладутся после #, поэтому не уходят на сервер сайта
  const b64u = (bytes) => { let bin = ''; bytes.forEach((b) => { bin += String.fromCharCode(b); }); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64u = (str) => { const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(bin, (c) => c.charCodeAt(0)); };
  async function packState() {
    const bytes = new TextEncoder().encode(JSON.stringify(state));
    if (window.CompressionStream && window.Response) {
      const gz = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
      return 'z' + b64u(gz);
    }
    return 'p' + b64u(bytes);
  }
  async function unpackState(data) {
    const bytes = unb64u(data.slice(1));
    if (data[0] === 'z') return JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  function applyImport(data) {
    if (!data || !data.profile || !Array.isArray(data.profile.days)) throw new Error('bad');
    state = sanitize(Object.assign(defaults(), data));
    state.settings = Object.assign(defaults().settings, state.settings);
    save(); ob = null;
  }
  async function importFromLink(data) {
    try {
      const obj = await unpackState(data);
      if (!confirm('Загрузить прогресс с другого устройства? ' + (state.profile ? 'Текущий прогресс в этом браузере будет заменён.' : ''))) { location.hash = '#/'; return; }
      applyImport(obj);
      toast('Прогресс перенесён ✓');
    } catch (e) { toast('Ссылка повреждена или неполная — попробуйте файлом резервной копии'); }
    location.hash = '#/';
    route();
  }

  // ---------------------------------------------------------------- роутер
  function route() {
    if (rec) rec.mr.stop();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    hidePop();
    view = { ex: {}, attempt: {} };
    const [, page, arg, arg2] = (location.hash || '#/').split('/');
    if (page !== 'practice') pronRun = null;
    if (page === 'import' && arg) { app().innerHTML = '<div class="card"><p>Загружаю прогресс…</p></div>'; importFromLink(arg); return; }
    if (!state.profile) { if (page === 'placement') renderPlacement(); else renderOnboarding(); updateNav(); return; }
    if (page !== 'settings') settingsDays = null;
    if (page !== 'cards') cardRun = null;
    if (page !== 'practice' || (dictRun && dictRun.i >= dictRun.items.length)) dictRun = null;
    gapRun = null; titleRun = null; nbRun = null; stopNbTimer(); // каждое открытие — новое задание
    stopSpTimer();
    switch (page) {
      case 'practice':
        if (arg === 'dictation') renderDictation(DICT_MODES[arg2] || ARTICLE_BY_ID[arg2] ? arg2 : 'b1');
        else if (arg === 'gaps') renderGaps(arg2);
        else if (arg === 'titles') renderTitles();
        else if (arg === 'rule' && arg2 && RULES[decodeURIComponent(arg2)]) renderTraining(decodeURIComponent(arg2));
        else if (arg === 'weak') renderTraining(null);
        else if (arg === 'speaking') { if (arg2) renderSpeaking(arg2); else renderSpeakingList(); }
        else if (arg === 'writing') { if (arg2) renderWriting(arg2); else renderWritingList(); }
        else if (arg === 'grammar') renderGrammar(arg2);
        else if (arg === 'mistakes') renderMistakes();
        else if (arg === 'notebook') { if (arg2 === 'print') renderPrint(); else renderNotebook(arg2); }
        else if (arg === 'listen') renderListen();
        else if (arg === 'pron') renderPron();
        else renderPractice();
        break;
      case 'plan': renderPlan(); break;
      case 'placement': renderPlacement(); break;
      case 'stats': renderStats(); break;
      case 'examday': renderExamDay(); break;
      case 'topics': renderTopics(arg); break;
      case 'grammar': renderGrammarRef(); break;
      case 'lesson': listenCount = 0; renderSession(arg, arg2 ? decodeURIComponent(arg2) : null); updateCalc(); break;
      case 'homework': renderHomework(); break;
      case 'reading': if (arg) renderArticle(arg); else renderReadingList(); break;
      case 'exam': if (arg) renderExam(arg, arg2); else renderExamList(); break;
      case 'cards': renderCards(); break;
      case 'words': renderDailyWords(); break;
      case 'resources': renderResources(); break;
      case 'settings': renderSettings(); break;
      default: renderHome();
    }
    updateNav();
    checkAchievements();
  }

  // ---------------------------------------------------------------- события
  let listenCount = 0;
  const saveDebounced = (() => { let t; return () => { clearTimeout(t); t = setTimeout(save, 400); }; })();

  document.addEventListener('click', (ev) => {
    // клик по слову → перевод; клик мимо всплывающего окна → закрыть его
    const word = ev.target.closest('.w');
    if (word) { showWord(word); return; }
    if (!ev.target.closest('#wpop')) hidePop();

    const el = ev.target.closest('[data-act]');
    if (!el || el.tagName === 'INPUT') return;
    const act = el.dataset.act;
    switch (act) {
      // чтение
      case 'wp-close': hidePop(); break;
      case 'wp-add': {
        const added = addCards([[el.dataset.pl, el.dataset.ru]], view.article || view.sid || 'reading');
        save(); updateNav();
        toast(added ? '«' + el.dataset.pl + '» добавлено в карточки' : 'Это слово уже есть в карточках');
        break;
      }
      case 'looked-add': {
        const list = (state.reading[el.dataset.id] && state.reading[el.dataset.id].looked) || [];
        const pairs = list.map((w) => lookup(w, el.dataset.id)).filter(Boolean).map((r) => [r.lemma, r.ru]);
        const added = addCards(pairs, el.dataset.id);
        save(); updateNav();
        toast(added ? 'Добавлено ' + added + ' ' + plural(added, 'слово', 'слова', 'слов') : 'Все эти слова уже в карточках');
        break;
      }
      case 'read-aloud': speak(ARTICLE_BY_ID[view.article].text, Number(el.dataset.rate)); break;
      case 'wq-check': checkWordQuiz(el); {
        const m = el.dataset.ctx.match(/^hw:(.+):(\d+)$/);
        const cb = m && document.querySelector('input[data-hwdone="' + m[1] + '"][data-i="' + m[2] + '"]');
        if (cb && taskState(m[1], m[2]).done) cb.checked = true;
      } break;
      case 'words-add': {
        const added = addCards((WORDLISTS[el.dataset.lesson] || []).map((w) => [w[0], w[1]]), el.dataset.lesson);
        save(); updateNav();
        toast(added ? 'Добавлено ' + added + ' ' + plural(added, 'слово', 'слова', 'слов') + ' в карточки' : 'Эти слова уже в карточках');
        break;
      }
      case 'daily-add': {
        const list = dailyWords();
        const added = addCards(list.map((w) => [w.pl, w.ru]), 'daily');
        state.daily.done = true;
        save(); updateNav();
        toast(added ? 'Добавлено ' + added + ' ' + plural(added, 'слово', 'слова', 'слов') + ' — повторение сегодня в «Карточках»' : 'Эти слова уже в карточках');
        renderDailyWords();
        break;
      }
      case 'daily-more': {
        dailyWords();
        const extra = freshWords(track(), dailyGoal(), new Set(state.daily.words));
        state.daily.words = state.daily.words.concat(extra);
        state.daily.done = false;
        delete state.daily.quiz;
        save();
        toast('Добавлено ещё ' + extra.length + ' ' + plural(extra.length, 'слово', 'слова', 'слов'));
        renderDailyWords();
        break;
      }
      case 'set-daily':
        state.settings.dailyWords = Number(el.dataset.n);
        // сегодняшний список подстроится под новую норму
        if (state.daily && state.daily.date === today() && !state.daily.done) state.daily = null;
        save();
        renderSettings();
        break;
      case 'card-add-own': {
        const pl = document.getElementById('own-pl').value.trim(), ru = document.getElementById('own-ru').value.trim();
        if (!pl || !ru) { toast('Заполните слово и перевод'); break; }
        const added = addCards([[pl, ru]], 'own');
        save(); updateNav();
        toast(added ? '«' + pl + '» добавлено — повторение сегодня' : 'Это слово уже есть в карточках');
        renderCards();
        break;
      }

      // интерактивный экзамен
      case 'x-play': {
        const ex = EXAM_BY_ID[view.exam], es = examState(ex.id);
        const t = ex.parts.find((p) => p.key === view.part).tasks.find((x) => x.id === el.dataset.t);
        speakScript(t.script, 0.92);
        es.plays[t.id] = (es.plays[t.id] || 0) + 1;
        save();
        if (!state.settings.examTraining && !es.checked[view.part]) {
          el.nextElementSibling.textContent = 'прослушано ' + es.plays[t.id] + ' из ' + t.plays;
          if (es.plays[t.id] >= t.plays) el.disabled = true;
        }
        break;
      }
      case 'x-check': case 'x-recheck': checkExamPart(); break;
      case 'x-override': {
        const es = examState(view.exam);
        es.overrides[el.dataset.f] = true;
        checkExamPart();
        break;
      }
      case 'x-reset': {
        if (!confirm('Стереть ответы этой части и пройти её заново?')) break;
        const ex = EXAM_BY_ID[view.exam], es = examState(ex.id), part = ex.parts.find((p) => p.key === view.part);
        const prefixes = part.kind ? [part.key + '.'] : part.tasks.map((t) => t.id + '.');
        [es.answers, es.overrides].forEach((obj) => Object.keys(obj).forEach((k) => { if (prefixes.some((p) => k.startsWith(p))) delete obj[k]; }));
        (part.tasks || []).forEach((t) => delete es.plays[t.id]);
        delete es.checked[part.key];
        clearInterval(examTimer.id); examTimer.key = null;
        save(); renderExam(ex.id, part.key);
        break;
      }
      case 'x-full': {
        const ex = EXAM_BY_ID[el.dataset.id], es = examState(ex.id);
        const started = Object.keys(es.checked).length || Object.keys(es.answers).length;
        if (started && !confirm('Начать новую попытку целиком? Текущие ответы этого экзамена будут очищены, результаты прошлых попыток сохранятся.')) break;
        state.exams[ex.id] = { answers: {}, checked: {}, overrides: {}, plays: {}, history: es.history || [], full: { started: Date.now(), done: false } };
        clearInterval(examTimer.id); examTimer.key = null;
        save();
        location.hash = '#/exam/' + ex.id + '/' + ex.parts[0].key;
        break;
      }
      case 'x-reset-all':
        if (!confirm('Стереть все ответы и результаты этого экзамена? История попыток сохранится.')) break;
        state.exams[el.dataset.id] = { answers: {}, checked: {}, overrides: {}, plays: {}, history: (state.exams[el.dataset.id] || {}).history || [] };
        save(); route();
        break;
      case 'xt-toggle':
        if (examTimer.id) { clearInterval(examTimer.id); examTimer.id = null; el.textContent = 'Продолжить'; }
        else if (examTimer.left > 0) { examTimer.id = setInterval(examTick, 1000); el.textContent = 'Пауза'; }
        break;
      case 'x-prep':
        clearInterval(examTimer.id);
        examTimer.left = 300;
        examTimer.id = setInterval(examTick, 1000);
        document.getElementById('xtimer').textContent = fmtSec(300);
        document.getElementById('xt-btn').textContent = 'Пауза';
        break;
      case 'x-dialog': {
        const t = EXAM_BY_ID[view.exam].parts.find((p) => p.key === 'M').tasks.find((x) => x.dialog);
        if (dialogIdx >= t.dialog.length) dialogIdx = 0;
        const items = el.closest('.xdialog').querySelectorAll('li');
        if (dialogIdx === 0) items.forEach((li) => { li.textContent = '…'; li.className = ''; });
        speakScript([{ v: 'K', t: t.dialog[dialogIdx] }], 0.95);
        items[dialogIdx].textContent = t.dialog[dialogIdx];
        items[dialogIdx].className = 'said';
        dialogIdx++;
        el.textContent = dialogIdx < t.dialog.length ? '▶ Следующая реплика' : '↺ Сначала';
        break;
      }
      case 'x-copy': {
        const text = examState(view.exam).answers[el.dataset.f] || '';
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('Текст скопирован — вставьте его в LanguageTool'), () => toast('Не удалось скопировать'));
        break;
      }
      case 'article-done': completeArticle(el.dataset.id); break;
      case 'listen-mode': {
        const sec = document.getElementById('article-text');
        const on = sec.classList.toggle('listen-only');
        el.textContent = on ? '👁 Показать текст' : '🎧 Режим аудирования';
        if (on) toast('Текст скрыт. Нажмите «Прочитать вслух» и отвечайте на вопросы. На экзамене запись звучит не больше двух раз.', 5000);
        break;
      }

      // практика
      case 'd-play': {
        if (!dictRun) break;
        speak(dictRun.items[dictRun.i].text, Number(el.dataset.rate));
        dictRun.plays++;
        const c = document.getElementById('d-plays');
        if (c) c.textContent = 'прослушано: ' + dictRun.plays + (dictRun.plays > 2 ? ' (на экзамене — максимум 2)' : '');
        break;
      }
      case 'd-check': checkDictation(false); break;
      case 'd-giveup': checkDictation(true); break;
      case 'd-next':
        Object.assign(dictRun, { i: dictRun.i + 1, checked: false, plays: 0, typed: '' });
        renderDictation(dictRun.mode);
        // следующая фраза звучит сразу: клик пользователя разрешает браузеру озвучку
        if (dictRun && dictRun.i < dictRun.items.length) {
          speak(dictRun.items[dictRun.i].text, 0.85);
          dictRun.plays = 1;
          const c = document.getElementById('d-plays');
          if (c) c.textContent = 'прослушано: 1';
        }
        break;
      case 'd-again': { const m = dictRun ? dictRun.mode : 'b1'; dictRun = buildDictation(m); renderDictation(m); break; }
      case 'd-cards': {
        const seen = new Set();
        const pairs = (dictRun.wrong || []).map((x) => lookup(x.w, x.a)).filter((r) => r && !seen.has(r.lemma) && seen.add(r.lemma)).map((r) => [r.lemma, r.ru]);
        const added = addCards(pairs, 'dictation');
        save(); updateNav();
        toast(added ? 'Добавлено ' + added + ' ' + plural(added, 'слово', 'слова', 'слов') + ' в карточки' : 'Эти слова уже в карточках');
        break;
      }
      case 'gap-check': checkGaps(); break;
      case 'gap-new': gapRun = buildGapRun(null, gapRun && gapRun.id); renderGaps(); break;
      case 'title-check': checkTitles(); break;
      case 'title-new': titleRun = buildTitleRun(); renderTitles(); break;
      case 'train-again': renderTraining(view.training === 'weak' ? null : view.training); break;
      case 'gram-more': renderGrammar(view.generated); break;
      case 'topic-cards': {
        const tp = TOPICS.find((x) => x.id === el.dataset.id);
        const added = addCards(tp.words.map((x) => [x[0], x[1]]), 'topic:' + tp.id);
        save(); updateNav();
        toast(added ? 'Добавлено ' + added + ' ' + plural(added, 'слово', 'слова', 'слов') + ' — повторение сегодня в «Карточках»' : 'Эти слова уже в карточках');
        renderTopics(tp.id);
        break;
      }
      case 'ls-save': {
        const val = (id) => (document.getElementById(id).value || '').trim();
        const minutes = Math.max(1, Math.min(600, Math.round(Number(val('ls-min'))) || 0));
        if (!val('ls-src') && !val('ls-sum')) { toast('Напишите, что слушали, и пару предложений о содержании'); break; }
        const pairs = val('ls-words').split('\n').map((l) => l.match(/^(.+?)\s+[—–-]\s+(.+)$/)).filter(Boolean).map((m) => [m[1].trim(), m[2].trim()]);
        const added = addCards(pairs, 'listen');
        listenLog().push({ date: today(), src: val('ls-src').slice(0, 200), minutes, summary: (val('ls-sum') + (val('ls-who') ? ' · ' + val('ls-who') : '')).slice(0, 600), words: pairs.map((p) => p[0]).join(', ').slice(0, 600) });
        save(); stopNbTimer();
        toast('Записано: ' + minutes + ' мин' + (added ? ', новых слов в карточках: ' + added : ''));
        renderListen();
        break;
      }
      case 'print': window.print(); break;
      case 'print-new': renderPrint(); break;
      case 'rep-open': {
        if (el.nextElementSibling && el.nextElementSibling.classList.contains('rep-form')) break;
        el.insertAdjacentHTML('afterend', '<div class="rep-form"><textarea class="w-text" rows="2" maxlength="1000" placeholder="Что не так? Например: опечатка в варианте b), спорный ответ, неверный перевод"></textarea><button class="btn small primary" data-act="rep-save" data-key="' + esc(el.dataset.key) + '">Сохранить замечание</button></div>');
        el.nextElementSibling.querySelector('textarea').focus();
        break;
      }
      case 'rep-save': {
        const form = el.closest('.rep-form'), text = form.querySelector('textarea').value.trim();
        if (!text) { toast('Опишите, что не так'); break; }
        reports().push({ date: today(), key: el.dataset.key, place: reportPlace(el.dataset.key), text: text.slice(0, 1000) });
        save();
        form.innerHTML = '<p class="good-text small">✓ Замечание сохранено. Список — в ⚙ Настройках, его можно отправить преподавателю или автору.</p>';
        break;
      }
      case 'rep-del': reports().splice(Number(el.dataset.i), 1); save(); renderSettings(); break;
      case 'rep-dl': downloadFile('polski-zamechaniya-' + today() + '.txt', reportsText(), 'text/plain'); break;
      case 'rep-copy': if (navigator.clipboard) navigator.clipboard.writeText(reportsText()).then(() => toast('Список скопирован'), () => toast('Не удалось скопировать')); break;
      case 'teacher-dl': downloadFile('polski-otchet-' + today() + '.html', teacherReport(), 'text/html'); toast('Отчёт скачан — откройте его в браузере, распечатайте или отправьте преподавателю'); break;
      case 'set-goal': state.settings.weekGoal = Number(el.dataset.n); save(); renderStats(); break;
      // тест уровня
      case 'pl-pick': {
        const q = Number(el.dataset.q), j = Number(el.dataset.j);
        plRun.ans[q] = plRun.ans[q] === j ? undefined : j;
        el.closest('.opts').querySelectorAll('.opt').forEach((b) => b.classList.toggle('picked', Number(b.dataset.j) === plRun.ans[q]));
        break;
      }
      case 'pl-say': speak(PLACEMENT[Number(el.dataset.q)].say, 0.9); break;
      case 'pl-done': {
        const left = PLACEMENT.length - Object.values(plRun.ans).filter((x) => x != null).length;
        if (left && !confirm('Без ответа ' + left + ' ' + plural(left, 'вопрос', 'вопроса', 'вопросов') + '. Пропущенные считаются неверными. Показать результат?')) break;
        plRun.done = true;
        const r = placementResult();
        state.placement = { date: today(), A1: r.score.A1, A2: r.score.A2, B1: r.score.B1, rec: r.rec };
        save();
        renderPlacement();
        break;
      }
      case 'pl-again': plRun = null; renderPlacement(); window.scrollTo(0, 0); break;
      case 'pl-choose': {
        const t = el.dataset.t;
        plRun = null;
        if (!state.profile) { ob = { step: 0, name: '', track: t, days: SUGGEST_DAYS[3].slice(), examDate: '', startDate: today() }; location.hash = '#/'; route(); break; }
        if (t !== track()) { setTrack(t); save(); toast('Курс переключён: ' + TRACKS[t].name + '. Прогресс другого курса сохранён.', 4500); }
        location.hash = '#/'; route();
        break;
      }
      // произношение
      case 'pr-play': { const it = pronRun.items[pronRun.i]; speak(it.p[it.target][0], 0.8); break; }
      case 'pr-pick': { const it = pronRun.items[pronRun.i]; if (it.ans != null) break; it.ans = el.dataset.k; if (it.ans === it.target) pronRun.ok++; renderPron(); break; }
      case 'pr-both': { const it = pronRun.items[pronRun.i]; speak(it.p.a[0] + '. ' + it.p.b[0] + '.', 0.75); break; }
      case 'pr-next': pronRun.i++; renderPron(); break;
      case 'pr-again': { const ph = pronRun.ph; pronRun = null; renderPron(); pronRun.ph = ph; break; }
      case 'ph-say': speak(PRACTICE_DATA.pronPhrases[pronRun.ph % PRACTICE_DATA.pronPhrases.length], 0.85); break;
      case 'ph-next': pronRun.ph++; pronRun.heard = null; renderPron(); break;
      case 'ph-mic': listenPhrase(); break;
      // тетрадь
      case 'nb-timer': startNbTimer(Number(el.dataset.min) * 60); break;
      case 'nb-new': { const t = nbRun.type; stopNbTimer(); nbRun = buildNbRun(t); renderNotebook(t); break; }
      case 'nb-done': {
        const v = document.getElementById('nb-mistakes').value.trim();
        const log = nbState().log;
        log.push({ date: today(), type: nbRun.type, mistakes: v === '' ? null : Math.max(0, Math.round(Number(v)) || 0) });
        if (log.length > 200) log.splice(0, log.length - 200);
        save();
        stopNbTimer();
        toast(v === '' ? 'Задание записано в тетрадь ✍️' : 'Записано: ошибок — ' + (Math.max(0, Math.round(Number(v)) || 0)) + '. Перепишите их правильно 3 раза.');
        location.hash = '#/practice/notebook';
        route();
        break;
      }
      case 'nbd-play': speak(nbRun.sents[nbRun.i], 0.85); break;
      case 'nbd-next': nbRun.i = Math.min(nbRun.i + 1, nbRun.sents.length - 1); renderNotebook('dictation'); speak(nbRun.sents[nbRun.i], 0.85); break;
      case 'nbd-show': nbRun.shown = true; renderNotebook('dictation'); break;
      case 'nbg-show': nbRun.shown = true; renderNotebook('grammar'); break;
      case 'nbw-show': nbRun.shown = true; renderNotebook('words'); break;
      case 'nbw-cards': {
        const added = addCards(nbRun.words.map((x) => [x.pl, x.ru]), 'notebook');
        save(); updateNav();
        toast(added ? 'Добавлено ' + added + ' ' + plural(added, 'слово', 'слова', 'слов') + ' в карточки' : 'Эти слова уже в карточках');
        break;
      }
      case 'sp-prep': startSpTimer('prep', Number(el.dataset.sec)); break;
      case 'sp-talk': {
        startSpTimer('talk', Number(el.dataset.sec));
        const recBtn = document.querySelector('.rec [data-act="rec"]');
        if (recBtn && !rec) toggleRecord(recBtn);
        break;
      }
      case 'sp-model': speak(SPEAK_BY_ID[el.dataset.id].model, 0.9); break;
      case 'sp-done': {
        practiceState().speak[el.dataset.id] = today();
        save();
        const note = document.getElementById('sp-done-note');
        if (note) note.textContent = '✓ Выполнено сегодня';
        toast('Задание отмечено. Попробуйте его ещё раз через несколько дней — ответ станет увереннее.');
        break;
      }
      case 'w-check': checkWriting(); break;
      case 'w-lt': languageTool(); break;

      // онбординг
      case 'ob-per': obCollect(); ob.days = SUGGEST_DAYS[Number(el.dataset.n)].slice(); renderOnboarding(); break;
      case 'ob-track': obCollect(); ob.track = el.dataset.t; renderOnboarding(); break;
      case 'set-track': {
        const t = el.dataset.t;
        if (t === track()) break;
        setTrack(t);
        save();
        toast('Курс переключён: ' + TRACKS[t].name + '. Прогресс другого курса сохранён.', 4500);
        if (!(location.hash || '').startsWith('#/lesson')) location.hash = '#/';
        route();
        break;
      }
      case 'ob-day': {
        obCollect();
        const d = Number(el.dataset.d);
        ob.days = ob.days.includes(d) ? ob.days.filter((x) => x !== d) : ob.days.concat(d);
        renderOnboarding(); break;
      }
      case 'ob-next':
        obCollect();
        if (ob.step === 1 && !ob.days.length) { toast('Выберите хотя бы один день'); break; }
        ob.step++; renderOnboarding(); break;
      case 'ob-back': obCollect(); ob.step--; renderOnboarding(); break;
      case 'ob-finish':
        obCollect();
        state.profile = { name: ob.name, track: ob.track, days: ob.days.slice().sort(), examDate: trackExam(ob.track) ? ob.examDate : '', examDates: { [ob.track]: trackExam(ob.track) ? ob.examDate : '' }, startDate: ob.startDate || today(), createdAt: today() };
        save(); ob = null;
        location.hash = '#/';
        route();
        toast('План составлен! Удачи на экзамене 💪');
        break;

      // упражнения и урок
      case 'choose': onChoose(el); break;
      case 'gap': onGap(el.dataset.key); break;
      case 'match': onMatch(el.dataset.key); break;
      case 'speak': speak(el.dataset.text); break;
      case 'listen': {
        const l = SESSION_BY_ID[view.sid].lesson;
        speak(l.listening.script, Number(el.dataset.rate));
        listenCount++;
        const c = document.getElementById('listen-count');
        if (c) c.textContent = 'Прослушано: ' + listenCount + (listenCount > 2 ? ' (на экзамене — максимум 2)' : '');
        break;
      }
      case 'stop-speech': if ('speechSynthesis' in window) speechSynthesis.cancel(); break;
      case 'to-rule': focusRule(el.dataset.rule, el.dataset.anchor); break;
      case 'to-anchor': { const t = document.getElementById(el.dataset.anchor); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); break; }
      case 'show-script': {
        const d = document.getElementById('script-details');
        if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        break;
      }
      case 'addcards': {
        const s = SESSION_BY_ID[el.dataset.sid];
        const added = addCards(sessionVocab(s), s.lesson ? s.lesson.id : s.id);
        save(); updateNav();
        toast(added ? 'Добавлено ' + added + ' ' + plural(added, 'слово', 'слова', 'слов') : 'Все слова уже в карточках');
        break;
      }
      case 'complete': completeSession(el.dataset.sid); break;
      case 'uncomplete': {
        const sid = el.dataset.sid;
        if (!confirm('Снять отметку о прохождении занятия?')) break;
        delete state.sessions[sid];
        const h = state.homework[sid];
        if (h && !Object.values(h.tasks).some((t) => t.done || t.text)) delete state.homework[sid];
        save(); route(); break;
      }

      // таймер
      case 'timer-set':
        clearInterval(timer.id); timer.id = null;
        timer.total = timer.left = Number(el.dataset.min) * 60;
        document.getElementById('timer').textContent = fmtSec(timer.left);
        document.getElementById('timer-btn').textContent = 'Старт';
        break;
      case 'timer-toggle':
        if (timer.id) { clearInterval(timer.id); timer.id = null; el.textContent = 'Продолжить'; }
        else if (timer.left > 0) { timer.id = setInterval(tickTimer, 1000); el.textContent = 'Пауза'; }
        else toast('Сначала выберите длительность');
        break;
      case 'timer-reset':
        clearInterval(timer.id); timer.id = null; timer.left = timer.total;
        document.getElementById('timer').textContent = fmtSec(timer.left);
        document.getElementById('timer-btn').textContent = 'Старт';
        break;

      // ДЗ
      case 'rec': toggleRecord(el); break;
      case 'copy': {
        const text = (taskState(el.dataset.sid, el.dataset.i).text || '');
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('Текст скопирован — вставьте его в LanguageTool'), () => toast('Не удалось скопировать'));
        break;
      }

      // карточки
      case 'cards-start': cardRun = { queue: shuffle(dueCards()), shown: false }; renderCards(); break;
      case 'card-show': cardRun.shown = true; renderCards(); break;
      case 'grade': gradeCard(Number(el.dataset.g)); break;
      case 'card-dir': state.settings.cardDir = el.dataset.d; save(); renderCards(); break;

      // настройки
      case 'set-per': settingsDays = SUGGEST_DAYS[Number(el.dataset.n)].slice(); renderSettings(); break;
      case 'set-day': {
        const d = Number(el.dataset.d);
        settingsDays = settingsDays.includes(d) ? settingsDays.filter((x) => x !== d) : settingsDays.concat(d);
        renderSettings(); break;
      }
      case 'set-save': {
        if (!settingsDays.length) { toast('Выберите хотя бы один день'); break; }
        state.profile.days = settingsDays.slice().sort();
        state.profile.name = document.getElementById('set-name').value.trim();
        state.profile.examDate = document.getElementById('set-exam').value;
        (state.profile.examDates = state.profile.examDates || {})[track()] = state.profile.examDate;
        save(); settingsDays = null;
        toast('Сохранено. План пересчитан.');
        route(); break;
      }
      case 'export': {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'polski-b1-' + today() + '.json';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        break;
      }
      case 'ics': {
        const t = (document.getElementById('set-time') || {}).value || '19:00';
        state.settings.remindAt = t; save();
        downloadFile('polski-zanyatiya.ics', calendarIcs(t), 'text/calendar');
        toast('Откройте скачанный файл — календарь предложит добавить занятия');
        break;
      }
      case 'share-file': {
        const name = 'polski-' + today() + '.json', text = JSON.stringify(state);
        const file = window.File ? new File([text], name, { type: 'application/json' }) : null;
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: 'Прогресс Polski' }).catch(() => {});
        else { downloadFile(name, text, 'application/json'); toast('Файл скачан — отправьте его себе и загрузите на другом устройстве (⚙ → «Загрузить копию»)'); }
        break;
      }
      case 'share-link':
        packState().then((data) => {
          const link = location.href.split('#')[0] + '#/import/' + data;
          const out = document.getElementById('share-out');
          if (out) out.innerHTML = '<p class="muted small">Длина ссылки: ' + link.length + ' символов. Отправьте её себе (почта, мессенджер) и откройте на другом устройстве.</p><textarea class="w-text" rows="3" readonly>' + esc(link) + '</textarea>';
          if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => toast('Ссылка скопирована'), () => {});
        });
        break;
      case 'reset':
        if (!confirm('Удалить весь прогресс, ДЗ и карточки? Это действие нельзя отменить.')) break;
        state = defaults(); save(); ob = null;
        location.hash = '#/'; route();
        break;
    }
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') hidePop();
    if (ev.key === 'Enter' && ev.target.matches('.gap-in')) { ev.preventDefault(); onGap(ev.target.dataset.key); }
    if (ev.key === 'Enter' && !ev.shiftKey && ev.target.id === 'd-in' && dictRun && !dictRun.checked) { ev.preventDefault(); checkDictation(false); }
  });

  document.addEventListener('input', (ev) => {
    const t = ev.target;
    if (t.dataset.ef && view.exam && t.type !== 'radio' && t.tagName !== 'SELECT') {
      examState(view.exam).answers[t.dataset.ef] = t.value;
      saveDebounced();
      const wcEl = document.querySelector('[data-wc-ex="' + t.dataset.ef + '"]');
      if (wcEl) {
        const n = words(t.value), target = Number((wcEl.textContent.match(/≈\s*(\d+)/) || [])[1]) || 0;
        wcEl.textContent = n + ' ' + plural(n, 'слово', 'слова', 'слов') + ' / ≈ ' + target;
        wcEl.classList.toggle('good-text', n >= target * 0.9);
      }
      return;
    }
    if (t.id === 'g-search') {
      const q = t.value.toLowerCase().trim();
      document.querySelectorAll('.g-rule').forEach((r) => { r.hidden = !!q && !r.dataset.s.includes(q); });
      document.querySelectorAll('.g-group').forEach((g) => { g.hidden = !g.querySelector('.g-rule:not([hidden])'); });
      const empty = document.getElementById('g-empty');
      if (empty) empty.hidden = !!document.querySelector('.g-rule:not([hidden])');
      return;
    }
    if (t.dataset.wid && WRITE_BY_ID[t.dataset.wid]) {
      const task = WRITE_BY_ID[t.dataset.wid], ps = practiceState();
      ps.write[task.id] = Object.assign(ps.write[task.id] || { ok: 0, total: 0 }, { text: t.value, date: today() });
      const n = words(t.value), wc = document.getElementById('w-wc');
      if (wc) { wc.textContent = n + ' / ' + task.min + '–' + task.max + ' слов'; wc.classList.toggle('good-text', n >= task.min && n <= task.max); }
      saveDebounced();
      return;
    }
    if (t.dataset.hwtext) {
      const sid = t.dataset.hwtext, i = t.dataset.i;
      taskState(sid, i).text = t.value;
      const task = homeworkFor(SESSION_BY_ID[sid])[i];
      const wc = words(t.value);
      const el = document.querySelector('[data-wc="' + sid + '-' + i + '"]');
      if (el) {
        el.textContent = wc + ' ' + plural(wc, 'слово', 'слова', 'слов') + (task.minWords ? ' / мин. ' + task.minWords : '');
        el.classList.toggle('good-text', !!task.minWords && wc >= task.minWords);
      }
      saveDebounced();
    } else if (t.dataset.mock) {
      state.mock = state.mock || {};
      state.mock[t.dataset.mock] = state.mock[t.dataset.mock] || {};
      state.mock[t.dataset.mock][t.dataset.f] = t.value;
      saveDebounced();
      updateCalc();
    } else if (t.id === 'card-search') {
      const q = t.value.toLowerCase().trim();
      document.querySelectorAll('#card-table tr').forEach((tr) => { tr.hidden = q && !tr.dataset.s.includes(q); });
    }
  });

  document.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.dataset.ef && view.exam && (t.type === 'radio' || t.tagName === 'SELECT')) {
      examState(view.exam).answers[t.dataset.ef] = t.value;
      save();
      if (t.dataset.ef === 'P.set') renderExam(view.exam, view.part);
      return;
    }
    if (t.dataset.ed) {
      state.examday = state.examday || {};
      if (t.checked) state.examday[t.dataset.ed] = true; else delete state.examday[t.dataset.ed];
      save();
      return;
    }
    if (t.dataset.act === 'x-training') {
      state.settings.examTraining = t.checked;
      save();
      return;
    }
    if (t.dataset.hwdone) {
      const sid = t.dataset.hwdone;
      const task = homeworkFor(SESSION_BY_ID[sid])[t.dataset.i];
      const st = taskState(sid, t.dataset.i);
      if (t.checked && task.type === 'write' && task.minWords && words(st.text || '') < task.minWords &&
        !confirm('В тексте меньше ' + task.minWords + ' слов (на экзамене короткий текст теряет баллы). Всё равно отметить?')) { t.checked = false; return; }
      st.done = t.checked;
      const h = state.homework[sid];
      const wasComplete = !!h.completed;
      if (hwDone(sid)) { h.completed = today(); toast('ДЗ по занятию выполнено! 👏'); } else delete h.completed;
      save();
      updateNav();
      // обновляем на месте, чтобы не потерять запись голоса и открытую самопроверку
      const tasks = homeworkFor(SESSION_BY_ID[sid]);
      const card = t.closest('.hw');
      t.closest('.task').classList.toggle('task-done', t.checked);
      const pill = card && card.querySelector('.pill');
      if (pill) pill.textContent = tasks.filter((_, i) => h.tasks[i] && h.tasks[i].done).length + '/' + tasks.length;
      // блок переезжает между «открытыми» и «выполненными» — перерисовываем, только если нет несохранённой записи
      const hasRecording = !!document.querySelector('.rec audio:not([hidden])') || !!rec;
      if (wasComplete !== !!h.completed && !hasRecording) renderHomework();
    } else if (t.dataset.paper) {
      if (t.checked) state.papers[t.dataset.paper] = today(); else delete state.papers[t.dataset.paper];
      save();
      route();
    } else if (t.dataset.hwcheck) {
      const st = taskState(t.dataset.hwcheck, t.dataset.i);
      st.checks = st.checks || [];
      st.checks[t.dataset.ci] = t.checked;
      save();
    } else if (t.dataset.act === 'import' && t.files && t.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (!data || !data.profile || !Array.isArray(data.profile.days)) throw new Error('bad');
          state = sanitize(Object.assign(defaults(), data));
          state.settings = Object.assign(defaults().settings, state.settings);
          save(); ob = null;
          toast('Прогресс загружен');
          location.hash = '#/'; route();
        } catch (e) { toast('Файл не похож на резервную копию этого приложения'); }
      };
      reader.readAsText(t.files[0]);
      t.value = '';
    }
  });

  // ---------------------------------------------------------------- панель польских букв
  (function polishKeyboard() {
    const kb = document.getElementById('plkb');
    let target = null, upper = false;
    const letters = ['ą', 'ć', 'ę', 'ł', 'ń', 'ó', 'ś', 'ź', 'ż'];
    const draw = () => {
      kb.innerHTML = letters.map((c) => '<button type="button" data-ch="' + c + '">' + (upper ? c.toUpperCase() : c) + '</button>').join('') +
        '<button type="button" data-shift class="' + (upper ? 'on' : '') + '">⇧</button>';
    };
    draw();
    // на телефоне: пока открыта экранная клавиатура, прячем нижнюю панель и держим польские буквы над клавиатурой
    const TYPING = 'input:not([type=checkbox]):not([type=radio]):not([type=file]), textarea, select';
    const placeKb = () => {
      const vv = window.visualViewport;
      const covered = vv ? Math.max(0, window.innerHeight - vv.height - vv.offsetTop) : 0;
      kb.style.bottom = (covered + 8) + 'px';
    };
    if (window.visualViewport) { visualViewport.addEventListener('resize', placeKb); visualViewport.addEventListener('scroll', placeKb); }
    document.addEventListener('focusin', (e) => {
      if (e.target.matches(TYPING)) document.body.classList.add('typing');
      if (e.target.matches('input.pl, textarea.pl') && !e.target.disabled) { target = e.target; kb.hidden = false; placeKb(); }
    });
    document.addEventListener('focusout', () => {
      setTimeout(() => {
        const a = document.activeElement;
        if (!a || !a.matches('input.pl, textarea.pl')) kb.hidden = true;
        if (!a || !a.matches(TYPING)) document.body.classList.remove('typing');
      }, 150);
    });
    kb.addEventListener('mousedown', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      e.preventDefault();
      if (b.hasAttribute('data-shift')) { upper = !upper; draw(); return; }
      if (!target) return;
      const ch = upper ? b.dataset.ch.toUpperCase() : b.dataset.ch;
      target.setRangeText(ch, target.selectionStart, target.selectionEnd, 'end');
      target.dispatchEvent(new Event('input', { bubbles: true }));
      if (upper) { upper = false; draw(); }
    });
  })();

  // ---------------------------------------------------------------- офлайн-режим
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* например, http по локальной сети — без офлайна */ }); });
  }

  // ---------------------------------------------------------------- проверка локальных материалов
  // Через сервер — запрос HEAD. С диска (file://) запросы запрещены, поэтому файл подключается как <script>:
  // есть файл — срабатывает onload, нет — onerror. PDF при этом не выполняется: разбор падает на первом символе,
  // а сообщение об этой ошибке подавляется ниже.
  // С диска браузер считает PDF «чужим» скриптом и присылает ошибку без имени файла («Script error.»),
  // поэтому, пока идёт проверка, гасим такие ошибки, а также ошибки от файлов из materials*/.
  let probing = 0;
  window.addEventListener('error', (e) => {
    const fromMaterials = e.filename && /\/materials(_a1|_b1)?\//.test(e.filename);
    if (fromMaterials || (probing > 0 && !e.filename)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  function probeFile(url) {
    if (!LOCAL_HOST) return Promise.resolve(false);
    if (location.protocol !== 'file:') {
      if (!window.fetch) return Promise.resolve(false);
      return window.fetch(url, { method: 'HEAD', cache: 'no-store' }).then((r) => !!r.ok).catch(() => false);
    }
    return new Promise((resolve) => {
      const s = document.createElement('script');
      let finished = false;
      probing++;
      // счётчик уменьшаем на следующем шаге: ошибка разбора приходит до onload
      const finish = (v) => { if (finished) return; finished = true; s.remove(); setTimeout(() => { probing--; }, 0); resolve(v); };
      s.onload = () => finish(true);
      s.onerror = () => finish(false);
      setTimeout(() => finish(false), 10000);
      s.src = url;
      document.head.appendChild(s);
    });
  }
  function probeLocalFiles() {
    const urls = [A1.book, A1.workbook, A1.reader].concat(KPK2 ? [KPK2.sb, KPK2.wb, KPK2.tables].concat(KPK2.readers.map((b) => b.file)).map((u) => fileUrl(u)) : []);
    EXAMS.forEach((ex) => ex.parts.forEach((p) => {
      (p.tasks || []).forEach((t) => { if (t.photo) urls.push(t.photo.pdf); });
      (p.sets || []).forEach((s) => ['a', 'b'].forEach((k) => { if (s[k] && s[k].photo) urls.push(s[k].photo.pdf); }));
    }));
    const todo = [...new Set(urls.filter(Boolean).map(fileKey))].filter((u) => !(u in fileAvail));
    if (!todo.length) return;
    Promise.all(todo.map((u) => probeFile(u).then((ok) => { fileAvail[u] = ok; }))).then(() => {
      try { sessionStorage.setItem(FILES_KEY, JSON.stringify(fileAvail)); } catch (e) { /* без кеша — проверим снова */ }
      // если что-то нашлось — перерисуем страницу, чтобы появились ссылки (пока ничего не введено)
      const typing = document.activeElement && document.activeElement.matches('input, textarea');
      if (todo.some((u) => fileAvail[u]) && !typing && !Object.keys(view.attempt || {}).length) route();
    });
  }

  window.addEventListener('hashchange', route);
  route();
  probeLocalFiles();
})();
