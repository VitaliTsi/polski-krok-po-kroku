/* Бесплатные внешние материалы и информация об экзамене.
   Все ссылки ведут на сторонние сайты; приложение их только рекомендует. */
(function () {
  'use strict';

  // Часто используемые источники (переиспользуются в уроках)
  const R = {
    cert: { title: 'certyfikatpolski.pl — официальный сайт экзамена', url: 'https://certyfikatpolski.pl/', note: 'Правила, даты сессий, список экзаменационных центров' },
    samples: { title: 'Przykładowe testy i zbiory zadań', url: 'https://certyfikatpolski.pl/o-egzaminie/przykladowe-testy-zbiory-zadan/', note: 'Официальная страница: примерные тесты и экзаменационные работы прошлых лет' },
    easy: { title: 'Easy Polish (YouTube)', url: 'https://www.youtube.com/@EasyPolish', note: 'Уличные интервью с субтитрами PL/EN — живая речь' },
    realpolish: { title: 'Real Polish — подкаст', url: 'https://realpolish.pl/', note: 'Подкаст на простом польском с транскриптами' },
    radio: { title: 'Polskie Radio', url: 'https://www.polskieradio.pl/', note: 'Новости и передачи — аудирование уровня B1+' },
    tvp: { title: 'TVP VOD', url: 'https://vod.tvp.pl/', note: 'Сериалы и передачи польского ТВ, многое бесплатно' },
    wolne: { title: 'Wolne Lektury', url: 'https://wolnelektury.pl/', note: 'Бесплатная библиотека, много книг с аудиоверсией' },
    wikt: { title: 'Wiktionary (pl)', url: 'https://pl.wiktionary.org/', note: 'Таблицы склонения и спряжения любого слова' },
    pwn: { title: 'Słownik języka polskiego PWN', url: 'https://sjp.pwn.pl/', note: 'Толковый словарь' },
    poradnia: { title: 'Poradnia językowa PWN', url: 'https://sjp.pwn.pl/poradnia/', note: 'Ответы лингвистов на спорные вопросы' },
    lt: { title: 'LanguageTool', url: 'https://languagetool.org/', note: 'Бесплатная проверка грамматики и орфографии польского текста' },
    glosbe: { title: 'Glosbe PL–RU', url: 'https://glosbe.com/pl/ru', note: 'Словарь с примерами употребления' },
    forvo: { title: 'Forvo', url: 'https://forvo.com/languages/pl/', note: 'Произношение слов носителями' },
    deepl: { title: 'DeepL Translator', url: 'https://www.deepl.com/translator', note: 'Качественный переводчик для проверки себя' },
    anki: { title: 'Anki', url: 'https://apps.ankiweb.net/', note: 'Бесплатные интервальные карточки (ПК и Android)' },
    wikiGrammar: { title: 'Polish grammar — Wikipedia (EN)', url: 'https://en.wikipedia.org/wiki/Polish_grammar', note: 'Сводка всей грамматики' },
    wikibooks: { title: 'Wikibooks: Polish', url: 'https://en.wikibooks.org/wiki/Polish', note: 'Бесплатный учебник польского (EN)' },
    unsplash: { title: 'Unsplash: фото Польши', url: 'https://unsplash.com/s/photos/poland', note: 'Картинки для тренировки описания иллюстраций (часть «Mówienie»)' },
  };

  const yt = (q) => ({
    title: 'YouTube: «' + q + '»',
    url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q),
    note: 'Подборка бесплатных видеоуроков по теме',
  });

  // Категории = части экзамена
  const CATEGORIES = [
    { name: 'Официально об экзамене', items: [R.samples, R.cert, yt('egzamin certyfikatowy B1 język polski'), yt('egzamin B1 polski obywatelstwo')] },
    { name: 'Rozumienie ze słuchu (аудирование)', items: [R.easy, R.realpolish, R.radio, R.tvp] },
    { name: 'Rozumienie tekstów pisanych (чтение)', items: [R.wolne, { title: 'Wikipedia po polsku', url: 'https://pl.wikipedia.org/', note: 'Статьи на темы экзамена: город, работа, здоровье, экология' }] },
    { name: 'Poprawność gramatyczna (грамматика)', items: [R.wikiGrammar, R.wikibooks, R.wikt, R.poradnia, yt('gramatyka polska B1 egzamin')] },
    { name: 'Pisanie (письмо)', items: [R.lt, R.pwn, R.glosbe, R.deepl, yt('egzamin B1 polski pisanie list')] },
    { name: 'Mówienie (говорение)', items: [R.unsplash, R.forvo, yt('egzamin B1 polski mówienie')] },
    { name: 'Лексика', items: [R.anki] },
  ];

  // Структура экзамена B1 — ориентировочно. Формат время от времени обновляется,
  // поэтому в интерфейсе всегда даётся ссылка на официальный сайт.
  // Данные сверены с регламентами экзаменационных центров (PB, WUM, AGH) и официальными экзаменационными листами B1.
  const EXAM = {
    title: 'Państwowy egzamin certyfikatowy z języka polskiego jako obcego — poziom B1',
    note: 'Письменная часть ≈ 3 ч 10 мин, устная ≈ 15 мин, всего 160 баллов. Формат и даты сессий могут меняться — перед экзаменом сверьтесь с certyfikatpolski.pl и регламентом своего экзаменационного центра (регистрация идёт через центр).',
    passPct: 50,
    parts: [
      { key: 'S', name: 'Rozumienie ze słuchu', ru: 'Аудирование', time: '≈ 25–30 мин', points: 30, what: 'Диалоги, объявления, интервью. Первая запись звучит один раз, остальные — дважды. Задания: верно/неверно, выбор ответа, сопоставление.' },
      { key: 'C', name: 'Rozumienie tekstów pisanych', ru: 'Чтение', time: '45 мин', points: 30, what: 'Объявления, письма, статьи. Поиск информации, заголовки к абзацам, верно/неверно.' },
      { key: 'G', name: 'Poprawność gramatyczna', ru: 'Грамматика', time: '45 мин', points: 30, what: 'Падежи, формы глаголов, вид, предлоги, трансформации предложений.' },
      { key: 'P', name: 'Pisanie', ru: 'Письмо', time: '75 мин', points: 30, what: 'Две работы: короткий текст (поздравление, приглашение, объявление) и более длинный (письмо, рассказ, мнение).' },
      { key: 'M', name: 'Mówienie', ru: 'Говорение', time: '≈ 15 мин', points: 40, what: 'Три задания: описание картинки, высказывание на тему, реакция в ситуации / диалог.' },
    ],
    passRule: 'Нужно набрать не менее 50% баллов в каждой части отдельно (15 из 30, в говорении 20 из 40). Баллы между частями не переносятся: провал одной части — провал экзамена, поэтому тренируйте все пять.',
    // Архив официальных экзаменационных работ B1 (PDF на certyfikatpolski.pl).
    // sheet — задания (arkusz egzaminacyjny), key — транскрипции записей и ключ ответов (опубликованы для сессий 2024 г.).
    papers: (() => {
      const U = 'https://certyfikatpolski.pl/wp-content/uploads/';
      return [
        { id: '2024-06', label: 'Июнь 2024', sheet: U + '2025/02/22-23.06.2024-B1_arkusz_egzaminacyjny.pdf', key: U + '2025/02/22-23.06.2024-B1_transkrypcja.pdf' },
        { id: '2024-04', label: 'Апрель 2024', sheet: U + '2025/02/20-21.04.2024-B1_arkusz_egzaminacyjny.pdf', key: U + '2025/02/20-21.04.2024-B1_transkrypcja.pdf' },
        { id: '2024-02', label: 'Февраль 2024', sheet: U + '2025/02/4-5.02.2024-B1_arkusz_egzaminacyjny.pdf', key: U + '2025/02/4-5.02.2024-B1_transkrypcja.pdf' },
        { id: '2023-11', label: 'Ноябрь 2023', sheet: U + '2025/07/2023_11_18_19_B1_arkusz_egzaminacyjny.pdf' },
        { id: '2023-06', label: 'Июнь 2023', sheet: U + '2025/07/2023_06_24_25_B1_arkusz_egzaminacyjny.pdf' },
        { id: '2023-04', label: 'Апрель 2023', sheet: U + '2025/07/2023_04_15_16_B1_arkusz_egzaminacyjny.pdf' },
        { id: '2023-02', label: 'Февраль 2023', sheet: U + '2025/07/2023_02_5_6_B1_arkusz_egzaminacyjny.pdf' },
        { id: '2022-11', label: 'Ноябрь 2022', sheet: U + '2026/01/2022.11.5-6_B1_Arkusz_egzaminacyjny.pdf' },
        { id: '2022-06', label: 'Июнь 2022', sheet: U + '2026/01/2022.06.25-26_B1_Arkusz_egzaminacyjny.pdf' },
        { id: '2022-03', label: 'Март 2022', sheet: U + '2026/01/2022.03.26-27_B1_Arkusz_egzaminacyjny.pdf' },
        { id: '2022-02', label: 'Февраль 2022', sheet: U + '2026/01/2022.02.6-7_B1_Arkusz_egzaminacyjny.pdf' },
        { id: '2021-11', label: 'Ноябрь 2021', sheet: U + '2026/07/2021.11.20-21_B1_Arkusz_egzaminacyjny.pdf' },
        { id: '2021-06', label: 'Июнь 2021', sheet: U + '2026/07/2021.06.19-20_B1_Arkusz_egzaminacyjny.pdf' },
        { id: '2021-05', label: 'Май 2021', sheet: U + '2026/07/2021.05.8-9_B1_Arkusz_egzaminacyjny.pdf' },
        { id: '2021-01', label: 'Январь 2021', sheet: U + '2026/07/2021.01.30-31_B1_Arkusz_egzaminacyjny.pdf' },
        { id: 'sample-2020', label: 'Примерный тест (2020)', sheet: U + '2020/12/B1_przykladowy_test_2020_03.pdf' },
        { id: 'sample-early', label: 'Примерный тест (ранний образец)', sheet: U + '2017/05/5_B1_test.pdf' },
      ];
    })(),
  };
  const paper = (id) => EXAM.papers.find((p) => p.id === id);

  // ссылки для домашних заданий уроков
  R.paper = (id, what) => { const p = paper(id); return { title: 'Экзамен B1, ' + p.label.toLowerCase() + (what ? ' — ' + what : ''), url: p.sheet }; };
  R.paperKey = (id) => { const p = paper(id); return { title: 'Транскрипция и ключ: ' + p.label.toLowerCase(), url: p.key }; };

  window.PL_R = R;
  window.PL_YT = yt;
  window.PL_RESOURCES = CATEGORIES;
  window.PL_EXAM = EXAM;

  // Экзамен A2 — по официальному примерному тесту Państwowej Komisji (t_a2.pdf): четыре части, 120 баллов.
  // Чтение и грамматика на A2 — одна часть («z rozpoznawaniem struktur gramatycznych»).
  window.PL_EXAM_A2 = {
    title: 'Państwowy egzamin certyfikatowy z języka polskiego jako obcego — poziom A2',
    note: 'Письменная часть ≈ 2 ч (аудирование 25 мин, чтение с грамматикой 45 мин, письмо 45 мин), устная — до 10 минут после 5 минут подготовки. Всего 120 баллов. Формат и даты сессий сверяйте на certyfikatpolski.pl.',
    passPct: 50,
    parts: [
      { key: 'S', name: 'Rozumienie ze słuchu', ru: 'Аудирование', time: '25 мин', points: 30, what: '5 заданий: кто говорит и где, верно/неверно, сопоставление, запись чисел. Каждую запись слушают дважды.' },
      { key: 'C', name: 'Rozumienie tekstów pisanych z rozpoznawaniem struktur gramatycznych', ru: 'Чтение и грамматика', time: '45 мин', points: 30, what: '6 заданий: выбрать форму слова, вставить слова из рамки, надписи, короткие тексты, анкета по тексту, подписи к картинкам.' },
      { key: 'P', name: 'Pisanie', ru: 'Письмо', time: '45 мин', points: 20, what: 'Один из двух наборов: короткий текст (поздравление ≈ 20 слов или SMS ≈ 10 слов) и длинный (описание человека ≈ 80 слов или каникул ≈ 90 слов).' },
      { key: 'M', name: 'Mówienie', ru: 'Говорение', time: 'до 10 мин', points: 40, what: 'Три задания: рассказ о себе и близких, описание человека по фотографии, диалог-ситуация (например, пригласить в кино).' },
    ],
    passRule: 'Нужно набрать не менее 50% баллов в каждой части отдельно (аудирование и чтение — 15 из 30, письмо — 10 из 20, говорение — 20 из 40).',
  };
})();
