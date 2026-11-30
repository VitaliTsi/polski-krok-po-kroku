/* Курс A1 по программе учебника «Polski krok po kroku A1» (I. Stempek, 2010).
   Теория, диалоги и упражнения написаны заново — из учебника взяты только тематика, грамматика
   уроков и номера страниц. Приложение открывает ваш PDF из папки materials_a1/ на нужной странице.
   book: [первая, последняя] страница PDF урока (в книге номер на 5 больше). */
(function () {
  'use strict';
  const X = (r, t) => ({ r, t });
  const fx = (ex) => (ex && typeof ex === 'object' ? { r: ex.r, ex: ex.t } : { r: null, ex: ex || '' });
  const ch = (q, o, a, ex, part = 'G') => Object.assign({ type: 'choice', q, o, a, part }, fx(ex));
  const gap = (q, a, ex, part = 'G') => Object.assign({ type: 'gap', q, a: Array.isArray(a) ? a : [a], part }, fx(ex));
  const match = (q, pairs, ex, part = 'G') => Object.assign({ type: 'match', q, pairs, part }, fx(ex));
  const L = (ex) => X('a1-listen', ex);

  const BOOK = 'materials_a1/Iwona_Stempek_-_Krok_po_Kroku_Polski_A1_-_2010.pdf';
  const WB = 'materials_a1/Jezyk_polski_dla_cudzoziemcow_Cwiczenia.pdf';
  const READER = 'materials_a1/stelmach_anna_czytaj_krok_po_kroku_1.pdf';
  // разделы сборника «Język polski dla cudzoziemców. Ćwiczenia» → страница PDF (в книге на 2 больше)
  const WB_SECTIONS = {
    mian: ['Mianownik liczby pojedynczej', 7], dop: ['Dopełniacz liczby pojedynczej', 31], dopPl: ['Dopełniacz liczby mnogiej', 39],
    cel: ['Celownik', 49], bier: ['Biernik liczby pojedynczej', 57], narz: ['Narzędnik', 62], miej: ['Miejscownik', 71],
    stop: ['Stopniowanie przymiotników i przysłówków', 81], zaim: ['Zaimki osobowe', 88], zaim2: ['Pozostałe zaimki', 94],
    licz: ['Liczebniki', 100], ter: ['Czas teraźniejszy', 107], przesz: ['Czas przeszły. Aspekt', 114], przysz: ['Czas przyszły. Aspekt', 122],
    rozk: ['Tryb rozkazujący', 126], warun: ['Tryb warunkowy', 130], przyim: ['Przyimki', 137], trans: ['Transformacje zdań', 144],
  };
  const bookRes = (from, to) => ({ title: 'Учебник Krok po kroku A1: стр. ' + (from + 5) + '–' + (to + 5), url: BOOK + '#page=' + from, note: 'Ваш PDF из папки materials_a1' });
  const wbRes = (k) => ({ title: 'Сборник упражнений: ' + WB_SECTIONS[k][0], url: WB + '#page=' + WB_SECTIONS[k][1], note: 'Стр. ' + (WB_SECTIONS[k][1] + 2) + ' книги, ключ — в конце сборника' });
  const yt = window.PL_YT;

  const hw = {
    book: (from, to, n) => ({ type: 'book', part: 'G', text: 'Учебник, урок ' + n + ' (стр. ' + (from + 5) + '–' + (to + 5) + '): прочитайте диалоги вслух, выполните упражнения письменно, в конце — раздел POWTÓRZENIE.', res: bookRes(from, to) }),
    wb: (k) => ({ type: 'book', part: 'G', text: 'Сборник упражнений, раздел «' + WB_SECTIONS[k][0] + '»: сделайте 2–3 упражнения и проверьте себя по ключу в конце сборника.', res: wbRes(k) }),
    write: (prompt, minWords, checklist = []) => ({ type: 'write', part: 'P', prompt, minWords, checklist }),
    speak: (prompt, seconds = 60) => ({ type: 'speak', part: 'M', prompt, seconds }),
    vocab: () => ({ type: 'vocab', part: 'G', text: 'Повторите карточки со словами урока (раздел «Карточки»).' }),
  };

  // общий конструктор урока: добавляет ссылки на учебник/сборник и стандартное ДЗ
  const K = [];
  function lesson(o) {
    const n = K.length + 1;
    o.id = 'k' + String(n).padStart(2, '0');
    o.level = 'A1';
    o.minutes = o.minutes || 40;
    o.resources = [bookRes(o.book[0], o.book[1])].concat((o.wb || []).map(wbRes), o.resources || []);
    o.homework = [hw.book(o.book[0], o.book[1], n)].concat((o.wb || []).slice(0, 1).map(hw.wb), o.homework || [], [hw.vocab()]);
    K.push(o);
  }

  // =================================================================== 1
  lesson({
    book: [1, 6], parts: ['M', 'S', 'G'],
    title: 'Pierwszy dzień w szkole', ru: 'Приветствия, знакомство, алфавит, числа 0–10', theme: 'Powitania i prezentacja',
    theory: `
<p><b>Приветствия и прощания</b></p>
<table class="t"><tr><th></th><th>Вежливо (Pan / Pani)</th><th>По-дружески (ty)</th></tr>
<tr><td>Здравствуйте / привет</td><td>Dzień dobry! · Dobry wieczór!</td><td>Cześć! · Hej!</td></tr>
<tr><td>До свидания / пока</td><td>Do widzenia!</td><td>Cześć! · Na razie!</td></tr>
<tr><td>Как вас / тебя зовут?</td><td>Jak się pan/pani nazywa?</td><td>Jak masz na imię? · Jak się nazywasz?</td></tr>
<tr><td>Ответ</td><td colspan="2">Nazywam się Anna Nowak. · Mam na imię Anna. · Jestem Anna.</td></tr>
<tr><td>Приятно</td><td>Bardzo mi miło.</td><td>Miło mi. — Mnie również.</td></tr></table>
<p><b>Польские буквы:</b> ą, ć, ę, ł, ń, ó, ś, ź, ż. Сочетания: <i>sz</i> = ш, <i>cz</i> = ч, <i>rz</i> = <i>ż</i> = ж, <i>ch</i> = <i>h</i> = х, <i>ł</i> — как английское w, <i>y</i> — «ы», <i>ó</i> = <i>u</i>. Ударение — на предпоследний слог: <i>DZIĘ-ku-ję → dzię-KU-ję</i>.</p>
<p><b>Полезные фразы на уроке:</b> Nie rozumiem. · Nie wiem. · Proszę powtórzyć. · Co to znaczy…? · Jak to się pisze?</p>
<p><b>Числа 0–10:</b> zero, jeden, dwa, trzy, cztery, pięć, sześć, siedem, osiem, dziewięć, dziesięć.</p>`,
    listening: {
      title: 'W sekretariacie',
      script: `— Dzień dobry. Nazywam się Ewa Nowak, jestem sekretarką.
— Dzień dobry. Jestem Paolo Rossi.
— Bardzo mi miło. Jak to się pisze? R, o, s, s, i?
— Tak, dokładnie.
— Dziękuję. Pana sala ma numer siedem. Jest tam, na lewo.
— Dziękuję bardzo. Do widzenia.`,
    },
    vocab: [['dzień dobry', 'добрый день, здравствуйте'], ['dobry wieczór', 'добрый вечер'], ['cześć', 'привет; пока'], ['do widzenia', 'до свидания'], ['na razie', 'пока'], ['dobranoc', 'спокойной ночи'], ['dziękuję', 'спасибо'], ['proszę', 'пожалуйста'], ['przepraszam', 'извините'], ['nie rozumiem', 'не понимаю'], ['miło mi', 'приятно (познакомиться)'], ['tak / nie', 'да / нет']],
    exercises: [
      ch('Kim jest Ewa Nowak?', ['studentką', 'sekretarką', 'nauczycielką'], 1, L('«Nazywam się Ewa Nowak, jestem sekretarką».'), 'S'),
      ch('Jaki numer ma sala?', ['pięć', 'siedem', 'dziesięć'], 1, L('«Pana sala ma numer siedem».'), 'S'),
      ch('Официально утром вы говорите:', ['Cześć!', 'Dzień dobry!', 'Dobranoc!'], 1, X('a1-formal', '«Dzień dobry» — вежливое приветствие днём. «Cześć» — только друзьям, «Dobranoc» — «спокойной ночи».')),
      ch('Как сказать «пока» другу?', ['Do widzenia!', 'Na razie!', 'Dzień dobry!'], 1, X('a1-formal', '«Na razie» и «Cześć» — по-дружески, «Do widzenia» — вежливо.')),
      gap('— Jak masz na imię? — ___ na imię Anna.', 'Mam', X('a1-formal', 'mieć na imię: mam na imię…')),
      gap('Nazywam ___ Jan Kowalski.', 'się', X('a1-formal', 'nazywać się — возвратный глагол: nazywam się…')),
      ch('Как читается «sz» в слове «szkoła»?', ['как «с»', 'как «ш»', 'как «ж»'], 1, X('a1-sounds', 'sz = ш, cz = ч, rz/ż = ж.')),
      ch('В каком слове есть звук «ж»?', ['rzeka', 'szafa', 'czas'], 0, X('a1-sounds', 'rz читается как «ж»: rzeka.')),
      match('Соедините числа', [['trzy', '3'], ['siedem', '7'], ['dziewięć', '9'], ['pięć', '5'], ['dziesięć', '10']], X('a1-numbers', 'Числа 0–10 учите вслух, со звуками ś, ę: sześć, dziewięć, dziesięć.')),
    ],
    resources: [yt('polski alfabet wymowa'), yt('Polish for beginners lesson 1')],
    homework: [
      hw.write('Представьтесь письменно (25–40 слов): Dzień dobry! Nazywam się…, Mam na imię…, Jestem z…', 25, ['Есть приветствие и прощание', 'Использованы «nazywam się» и «mam na imię»']),
      hw.speak('Представьтесь вслух официально и по-дружески. Продиктуйте своё имя и фамилию по буквам по-польски.', 60),
    ],
  });

  // =================================================================== 2
  lesson({
    book: [7, 14], parts: ['G', 'S', 'M'], wb: ['ter'],
    title: 'Cześć, skąd jesteś?', ru: 'Личные данные, местоимения, глагол być, спряжение -m/-sz, числа 11–29', theme: 'Dane osobowe',
    theory: `
<p><b>Личные местоимения:</b> ja, ty, on, ona, ono, my, wy, oni (есть мужчины), one (нет мужчин). Pan / Pani — вежливое «вы» с глаголом в 3-м лице.</p>
<table class="t"><tr><th></th><th>być — быть</th><th>mieszkać — жить (-m, -sz)</th></tr>
<tr><td>ja</td><td>jestem</td><td>mieszkam</td></tr><tr><td>ty</td><td>jesteś</td><td>mieszkasz</td></tr>
<tr><td>on, ona, ono, pan, pani</td><td>jest</td><td>mieszka</td></tr><tr><td>my</td><td>jesteśmy</td><td>mieszkamy</td></tr>
<tr><td>wy</td><td>jesteście</td><td>mieszkacie</td></tr><tr><td>oni, one, państwo</td><td>są</td><td>mieszkają</td></tr></table>
<p>По модели <b>-m, -sz</b>: mieć (mam, masz, ma, mamy, macie, mają), czytać, znać, pamiętać, rozmawiać.</p>
<p><b>Вопросы:</b> Skąd jesteś? — Jestem z Polski / z Ukrainy / z Niemiec. · Gdzie mieszkasz? — Mieszkam w Krakowie. · Co słychać? — Dobrze, dziękuję. / W porządku.</p>
<p><b>Числа 11–29:</b> jedenaście, dwanaście, trzynaście, czternaście, piętnaście, szesnaście, siedemnaście, osiemnaście, dziewiętnaście, dwadzieścia, dwadzieścia jeden…</p>`,
    listening: {
      title: 'Nowy kolega',
      script: `— Cześć, jestem Marta. A ty?
— Cześć, jestem Ivan.
— Skąd jesteś?
— Jestem z Ukrainy, ze Lwowa. A ty?
— Ja jestem z Polski, z Gdańska. Gdzie mieszkasz?
— Mieszkam w akademiku na ulicy Długiej.
— A ja mieszkam z rodzicami. Miło mi!`,
    },
    vocab: [['skąd', 'откуда'], ['gdzie', 'где'], ['mieszkać', 'жить'], ['adres', 'адрес'], ['ulica', 'улица'], ['numer telefonu', 'номер телефона'], ['imię', 'имя'], ['nazwisko', 'фамилия'], ['Co słychać?', 'Как дела?'], ['w porządku', 'нормально, в порядке'], ['akademik', 'общежитие'], ['uczyć się', 'учиться']],
    exercises: [
      ch('Skąd jest Ivan?', ['z Polski', 'z Ukrainy', 'z Niemiec'], 1, L('«Jestem z Ukrainy, ze Lwowa».'), 'S'),
      ch('Gdzie mieszka Ivan?', ['z rodzicami', 'w akademiku', 'w Gdańsku'], 1, L('«Mieszkam w akademiku na ulicy Długiej». С родителями живёт Марта.'), 'S'),
      ch('Ja ___ z Ukrainy.', ['jest', 'jestem', 'jesteś'], 1, X('a1-byc', 'ja jestem, ty jesteś, on/ona jest.')),
      ch('Skąd ___ (wy)?', ['jesteście', 'jesteśmy', 'są'], 0, X('a1-byc', 'wy jesteście.')),
      gap('Gdzie (ty) ___ (mieszkać)?', 'mieszkasz', X('a1-conj-am', 'ty → -sz: mieszkasz.')),
      gap('My ___ (mieszkać) w Krakowie.', 'mieszkamy', X('a1-conj-am', 'my → -my: mieszkamy.')),
      gap('Oni ___ (mieć) dużo pracy.', 'mają', X('a1-conj-am', 'mieć: mam, masz, ma, mamy, macie, mają.')),
      ch('— Co słychać? — …', ['Dobrze, dziękuję.', 'Jestem z Polski.', 'Mam na imię Ola.'], 0, X('a1-formal', '«Co słychać?» = «Как дела?»')),
      match('Соедините числа', [['jedenaście', '11'], ['piętnaście', '15'], ['dziewiętnaście', '19'], ['dwadzieścia', '20'], ['dwadzieścia trzy', '23']], X('a1-numbers', '11–19 оканчиваются на -naście, 20 — dwadzieścia.')),
    ],
    resources: [yt('czasownik być odmiana')],
    homework: [
      hw.write('Анкета о себе (30–50 слов): imię, nazwisko, skąd jesteś, gdzie mieszkasz, numer telefonu (словами!).', 30, ['Есть jestem, mieszkam, mam', 'Номер телефона записан словами']),
      hw.speak('Расскажите о себе 1 минуту: как вас зовут, откуда вы, где живёте.', 60),
    ],
  });

  // =================================================================== 3
  lesson({
    book: [15, 22], parts: ['G', 'C'], wb: ['mian'],
    title: 'Mami, kto to jest?', ru: 'Kto? Co? Предметы в классе, цвета, род, ten/ta/to', theme: 'Rzeczy w klasie',
    theory: `
<p><b>Kto to jest?</b> — о людях и животных. <b>Co to jest?</b> — о предметах. Ответ: <i>To jest…</i> · Вопрос «да/нет»: <i>Czy to jest…? — Tak / Nie, to nie jest…</i></p>
<table class="t"><tr><th>Род</th><th>Окончание</th><th>Пример</th><th>Указательное</th><th>Прилагательное</th></tr>
<tr><td>м.р.</td><td>согласный</td><td>dom, stół, zeszyt</td><td>ten</td><td>nowy, wysoki</td></tr>
<tr><td>ж.р.</td><td>-a (иногда -i)</td><td>książka, tablica, pani</td><td>ta</td><td>nowa, wysoka</td></tr>
<tr><td>ср.р.</td><td>-o, -e, -um</td><td>okno, krzesło, muzeum</td><td>to</td><td>nowe, wysokie</td></tr></table>
<div class="tip">После k, g у прилагательных -i, -ie: wysoki, drogie. Исключения: mężczyzna, kierowca — мужской род на -a.</div>
<p><b>Цвета:</b> biały, czarny, czerwony, niebieski, zielony, żółty, szary, brązowy.</p>`,
    vocab: [['książka', 'книга'], ['zeszyt', 'тетрадь'], ['długopis', 'ручка'], ['ołówek', 'карандаш'], ['krzesło', 'стул'], ['stół', 'стол'], ['okno', 'окно'], ['tablica', 'доска'], ['czerwony', 'красный'], ['niebieski', 'синий, голубой'], ['zielony', 'зелёный'], ['biały', 'белый']],
    exercises: [
      ch('___ to jest? — To jest książka.', ['Kto', 'Co', 'Gdzie'], 1, X('a1-ten', 'Kto? — о людях, Co? — о предметах.')),
      ch('___ okno', ['ten', 'ta', 'to'], 2, X('a1-gender', 'okno — ср.р. (-o) → to.')),
      ch('___ tablica', ['ten', 'ta', 'to'], 1, X('a1-gender', 'tablica — ж.р. (-a) → ta.')),
      ch('___ stół', ['ten', 'ta', 'to'], 0, X('a1-gender', 'stół — м.р. (согласный) → ten.')),
      gap('To jest ___ (czerwony) książka.', 'czerwona', X('a1-adj', 'książka — ж.р. → czerwona.')),
      gap('To jest ___ (nowy) krzesło.', 'nowe', X('a1-adj', 'krzesło — ср.р. → nowe.')),
      ch('Czy to jest długopis? — Nie, to ___ ołówek.', ['jest', 'nie jest', 'są'], 0, X('a1-ten', '«Nie, to jest ołówek» — «Нет, это карандаш».')),
      ch('___ to jest? — To jest pan Adam.', ['Kto', 'Co', 'Jaki'], 0, X('a1-ten', 'О человеке — Kto?')),
    ],
    resources: [yt('rodzaj rzeczownika polski A1')],
    homework: [
      hw.write('Опишите свою комнату или рабочий стол: 6 предложений «To jest…» с цветами (czerwony długopis, biała tablica…).', 25, ['Есть предметы всех трёх родов', 'Прилагательные согласованы']),
    ],
  });

  // =================================================================== 4
  lesson({
    book: [23, 28], parts: ['G', 'M'], wb: ['ter'],
    title: 'Jaki jesteś?', ru: 'Описание человека, прилагательные, спряжение -ę/-isz', theme: 'Opis osoby',
    theory: `
<p><b>Jaki? Jaka? Jakie?</b> — какой? какая? какое? · <i>Jaki jest Tomek? — Tomek jest wysoki i wesoły.</i></p>
<p><b>Антонимы:</b> wysoki — niski, młody — stary, ładny — brzydki, wesoły — smutny, gruby — szczupły, miły — niemiły.</p>
<table class="t"><tr><th></th><th>mówić (-ę, -isz)</th><th>uczyć się (-ę, -ysz)</th></tr>
<tr><td>ja</td><td>mówię</td><td>uczę się</td></tr><tr><td>ty</td><td>mówisz</td><td>uczysz się</td></tr>
<tr><td>on / ona</td><td>mówi</td><td>uczy się</td></tr><tr><td>my</td><td>mówimy</td><td>uczymy się</td></tr>
<tr><td>wy</td><td>mówicie</td><td>uczycie się</td></tr><tr><td>oni</td><td>mówią</td><td>uczą się</td></tr></table>
<p>Так же: robić, lubić, płacić, patrzeć (patrzę, patrzysz), słyszeć (słyszę, słyszysz). После <i>cz, rz, sz, ż</i> пишется <b>-y</b>.</p>`,
    vocab: [['wysoki / niski', 'высокий / низкий'], ['młody / stary', 'молодой / старый'], ['ładny / brzydki', 'красивый / некрасивый'], ['wesoły / smutny', 'весёлый / грустный'], ['miły', 'милый, приятный'], ['przystojny', 'симпатичный (о мужчине)'], ['sympatyczny', 'симпатичный, приятный'], ['zmęczony', 'уставший'], ['pracowity', 'трудолюбивый'], ['leniwy', 'ленивый'], ['mówić', 'говорить'], ['robić', 'делать']],
    exercises: [
      ch('Jaki jest Tomek? — Tomek jest ___.', ['wysoki', 'wysoka', 'wysokie'], 0, X('a1-adj', 'Tomek — м.р., после k → -i: wysoki.')),
      gap('Moja mama jest bardzo ___ (miły).', 'miła', X('a1-adj', 'mama — ж.р. → miła.')),
      ch('Ty ___ po polsku?', ['mówisz', 'mówi', 'mówię'], 0, X('a1-conj-isz', 'mówić: mówię, mówisz, mówi.')),
      gap('Ja ___ (robić) zadanie domowe.', 'robię', X('a1-conj-isz', 'robić: robię, robisz.')),
      gap('Oni ___ (uczyć się) polskiego.', 'uczą się', X('a1-conj-isz', 'uczyć się: … oni uczą się.')),
      ch('On ___ (słyszeć) muzykę.', ['słyszy', 'słyszi', 'słysze'], 0, X('a1-conj-isz', 'После sz → -y: słyszy.')),
      match('Антонимы', [['wysoki', 'niski'], ['młody', 'stary'], ['wesoły', 'smutny'], ['ładny', 'brzydki']], X('vocab', 'Прилагательные удобно учить парами-антонимами.')),
    ],
    resources: [yt('przymiotniki opis osoby po polsku')],
    homework: [
      hw.write('Опишите себя и лучшего друга / подругу (40–60 слов): Jaki jesteś? Jaki jest twój przyjaciel?', 40, ['Минимум 6 прилагательных', 'Прилагательные согласованы с родом']),
      hw.speak('Опишите вслух человека на любом фото (1 минута): Ona jest… On ma…', 60),
    ],
  });

  // =================================================================== 5
  lesson({
    book: [29, 34], parts: ['G', 'M'], wb: ['narz'],
    title: 'Jesteś instruktorem tanga?', ru: 'Профессии и интересы, narzędnik ед.ч., числа 20–100, возраст', theme: 'Zawody i zainteresowania',
    theory: `
<p><b>Kim jesteś?</b> → <b>narzędnik</b> (творительный): <i>Jestem studentem. Ona jest lekarką.</i></p>
<table class="t"><tr><th></th><th>Mianownik</th><th>Narzędnik</th></tr>
<tr><td>м.р.</td><td>student, lekarz, informatyk</td><td>studentem, lekarzem, informatykiem</td></tr>
<tr><td>ж.р.</td><td>studentka, lekarka, nauczycielka</td><td>studentką, lekarką, nauczycielką</td></tr></table>
<p><b>Интересы:</b> <i>Interesuję się muzyką / sportem / historią.</i> (interesować się + narzędnik)</p>
<p><b>Возраст:</b> <i>Ile masz lat? — Mam 23 lata. Mam 30 lat.</i> 1 rok · 2–4 (22–24…) lata · 5+ lat.</p>
<p><b>Десятки:</b> dwadzieścia, trzydzieści, czterdzieści, pięćdziesiąt, sześćdziesiąt, siedemdziesiąt, osiemdziesiąt, dziewięćdziesiąt, sto.</p>`,
    vocab: [['lekarz / lekarka', 'врач'], ['nauczyciel / nauczycielka', 'учитель / учительница'], ['kierowca', 'водитель'], ['informatyk', 'айтишник'], ['sprzedawca', 'продавец'], ['kelner / kelnerka', 'официант / официантка'], ['pielęgniarka', 'медсестра'], ['student / studentka', 'студент / студентка'], ['zawód', 'профессия'], ['interesować się', 'интересоваться'], ['ile masz lat?', 'сколько тебе лет?'], ['hobby', 'хобби']],
    exercises: [
      gap('Jestem ___ (lekarz).', 'lekarzem', X('a1-ins-prof', 'Kim? → narzędnik, м.р. -em.')),
      gap('Ona jest ___ (nauczycielka).', 'nauczycielką', X('a1-ins-prof', 'ж.р. -a → -ą.')),
      ch('Kim jesteś z zawodu?', ['Jestem informatykiem.', 'Jestem informatyk.', 'Jestem informatyka.'], 0, X('a1-ins-prof', 'Jestem + narzędnik: informatykiem.')),
      ch('Interesuję się ___.', ['muzyką', 'muzyka', 'muzykę'], 0, X('a1-ins-prof', 'interesować się czym? → narzędnik: muzyką.')),
      ch('Mam dwadzieścia dwa ___.', ['lat', 'lata', 'rok'], 1, X('a1-age', '22 → lata.')),
      ch('Mój dziadek ma osiemdziesiąt ___.', ['lata', 'lat', 'roku'], 1, X('a1-age', '80 → lat.')),
      match('Соедините числа', [['trzydzieści', '30'], ['czterdzieści', '40'], ['pięćdziesiąt', '50'], ['dziewięćdziesiąt', '90'], ['sto', '100']], X('a1-numbers', 'Десятки от 50 оканчиваются на -dziesiąt.')),
    ],
    resources: [yt('zawody po polsku narzędnik')],
    homework: [
      hw.write('Напишите о трёх знакомых (40–60 слов): kim są, ile mają lat, czym się interesują.', 40, ['Есть narzędnik после «jest»', 'Возраст в правильной форме (lata / lat)']),
      hw.speak('Расскажите (1 минута): kim jesteś z zawodu, czym się interesujesz, ile masz lat.', 60),
    ],
  });

  // =================================================================== 6
  lesson({
    book: [35, 40], parts: ['G', 'M'], wb: ['ter'],
    title: 'Co robisz? Nudzę się!', ru: 'Основные глаголы, хобби и спорт, три спряжения, mój/twój', theme: 'Czas wolny',
    theory: `
<p><b>Три модели спряжения</b> (настоящее время):</p>
<table class="t"><tr><th></th><th>-m, -sz</th><th>-ę, -esz</th><th>-ę, -isz</th></tr>
<tr><td></td><td>czytać</td><td>pisać · gotować</td><td>robić</td></tr>
<tr><td>ja</td><td>czytam</td><td>piszę · gotuję</td><td>robię</td></tr>
<tr><td>ty</td><td>czytasz</td><td>piszesz · gotujesz</td><td>robisz</td></tr>
<tr><td>on / ona</td><td>czyta</td><td>pisze · gotuje</td><td>robi</td></tr>
<tr><td>oni</td><td>czytają</td><td>piszą · gotują</td><td>robią</td></tr></table>
<p><b>Lubić</b> + инфинитив или biernik: <i>Lubię pływać. Lubię kawę.</i> · <b>grać w</b> + игра (w tenisa, w piłkę), <b>grać na</b> + инструмент (na gitarze).</p>
<p><b>mój / moja / moje</b>, <b>twój / twoja / twoje</b> — согласуются с предметом: <i>mój pokój, moja siostra, moje hobby</i>.</p>`,
    vocab: [['czytać', 'читать'], ['pisać', 'писать'], ['gotować', 'готовить'], ['grać w piłkę', 'играть в мяч / футбол'], ['pływać', 'плавать'], ['biegać', 'бегать'], ['oglądać telewizję', 'смотреть телевизор'], ['słuchać muzyki', 'слушать музыку'], ['tańczyć', 'танцевать'], ['spać', 'спать'], ['nudzić się', 'скучать'], ['robić zakupy', 'делать покупки']],
    exercises: [
      gap('Ja ___ (pisać) list.', 'piszę', X('a1-conj-esz', 'pisać: piszę, piszesz, pisze.')),
      gap('Co ty ___ (czytać)?', 'czytasz', X('a1-conj-am', 'czytać — модель -m, -sz: czytasz.')),
      gap('Ona dobrze ___ (gotować).', 'gotuje', X('a1-conj-esz', '-ować → -uję: gotuje.')),
      ch('Lubię ___.', ['pływać', 'pływam', 'pływa'], 0, X('a1-lubic', 'lubić + инфинитив.')),
      ch('To jest ___ pokój.', ['mój', 'moja', 'moje'], 0, X('a1-moj', 'pokój — м.р. → mój.')),
      ch('To jest ___ siostra.', ['twój', 'twoja', 'twoje'], 1, X('a1-moj', 'siostra — ж.р. → twoja.')),
      ch('W weekend gram ___ tenisa.', ['w', 'na', 'z'], 0, X('a1-lubic', 'grać w + игра, grać na + инструмент.')),
    ],
    resources: [yt('koniugacja czasowników polski A1')],
    homework: [
      hw.write('Что вы делаете в свободное время? (40–60 слов): Lubię…, Często…, W weekend…', 40, ['Есть глаголы всех трёх спряжений', 'Есть «lubię + инфинитив»']),
      hw.speak('Расскажите, что вы любите и не любите делать (1 минута).', 60),
    ],
  });

  // =================================================================== 7
  lesson({
    book: [41, 46], parts: ['G', 'S', 'M'], wb: ['bier'],
    title: 'Małe zakupy', ru: 'Покупки в киоске, Ile kosztuje?, biernik ед.ч., числа 100–1000', theme: 'Zakupy',
    theory: `
<p><b>Biernik (кого? что?)</b> — после <i>mieć, kupować, poprosić, lubić, jeść, pić</i>:</p>
<table class="t"><tr><th></th><th>Mianownik</th><th>Biernik</th></tr>
<tr><td>ж.р.</td><td>zimna woda, gazeta</td><td>zimną wodę, gazetę</td></tr>
<tr><td>м.р. неодушевл.</td><td>nowy telefon</td><td>nowy telefon (без изменений)</td></tr>
<tr><td>м.р. одушевл.</td><td>brat, pies</td><td>brata, psa</td></tr>
<tr><td>ср.р.</td><td>piwo, ciastko</td><td>piwo, ciastko (без изменений)</td></tr></table>
<p><b>В магазине:</b> <i>Poproszę…</i> · <i>Ile kosztuje…?</i> · <i>Ile płacę?</i> · <i>Mogę zapłacić kartą?</i> · Цена: 1 złoty, 2–4 złote, 5+ złotych.</p>
<p><b>Сотни:</b> sto, dwieście, trzysta, czterysta, pięćset, sześćset, siedemset, osiemset, dziewięćset, tysiąc.</p>`,
    listening: {
      title: 'W kiosku',
      script: `— Dzień dobry. Poproszę bilet normalny i wodę.
— Gazowaną czy niegazowaną?
— Niegazowaną, proszę.
— Proszę bardzo. Razem siedem złotych pięćdziesiąt groszy.
— Mogę zapłacić kartą?
— Niestety, tylko gotówką.
— Dobrze, proszę.`,
    },
    vocab: [['kiosk', 'киоск'], ['gazeta', 'газета'], ['bilet', 'билет'], ['woda gazowana', 'газированная вода'], ['czekolada', 'шоколад'], ['bułka', 'булочка'], ['kupować', 'покупать'], ['płacić', 'платить'], ['kosztować', 'стоить'], ['złoty / grosz', 'злотый / грош'], ['karta', 'карта'], ['gotówka', 'наличные']],
    exercises: [
      ch('Co kupuje klient?', ['bilet i wodę', 'gazetę i wodę', 'bilet i czekoladę'], 0, L('«Poproszę bilet normalny i wodę».'), 'S'),
      ch('Jak płaci klient?', ['kartą', 'gotówką', 'telefonem'], 1, L('«Niestety, tylko gotówką».'), 'S'),
      ch('Poproszę ___.', ['gazeta', 'gazetę', 'gazety'], 1, X('a1-acc', 'poprosić (что?) → biernik: gazetę.')),
      gap('Kupuję ___ (woda).', 'wodę', X('a1-acc', 'ж.р. -a → -ę.')),
      gap('Mam ___ (nowy telefon).', 'nowy telefon', X('a1-acc', 'м.р. неодушевлённый — без изменений.')),
      gap('Poproszę ___ (zimna kawa).', 'zimną kawę', X('a1-acc', 'прил. -a → -ą, сущ. -a → -ę.')),
      ch('— Ile ___ ten bilet? — Pięć złotych.', ['kosztuje', 'kosztują', 'kosztujesz'], 0, X('a1-conj-esz', 'kosztować → kosztuje.')),
      match('Соедините числа', [['sto', '100'], ['dwieście', '200'], ['trzysta', '300'], ['pięćset', '500'], ['tysiąc', '1000']], X('a1-numbers', '200 — dwieście (особая форма), 300–400 — -sta, 500–900 — -set.')),
    ],
    resources: [yt('w sklepie po polsku A1')],
    homework: [
      hw.write('Диалог в киоске (6–8 реплик): вы покупаете 3 вещи, спрашиваете цену и платите.', 30, ['Есть poproszę + biernik', 'Есть цена в złotych/złote']),
      hw.speak('Разыграйте вслух диалог в киоске за себя и продавца.', 60),
    ],
  });

  // =================================================================== 8
  lesson({
    book: [47, 52], parts: ['G', 'C'], wb: ['narz'],
    title: 'Mami, jesteś głodna?', ru: 'Приёмы пищи, еда, z + narzędnik, прилагательные от существительных', theme: 'Jedzenie',
    theory: `
<p><b>Приёмы пищи:</b> śniadanie (завтрак), drugie śniadanie (второй завтрак), obiad (обед, обычно 14–17), kolacja (ужин).</p>
<p><b>Z czym?</b> → z + narzędnik: <i>kanapka z serem, z szynką; herbata z cytryną; sałatka z pomidorami</i> (мн.ч. <b>-ami</b>).</p>
<p><b>Прилагательные от существительных:</b> pomidor → zupa <i>pomidorowa</i>; pomarańcza → sok <i>pomarańczowy</i>; owoc → herbata <i>owocowa</i>; czekolada → ciasto <i>czekoladowe</i>.</p>
<p><i>Jestem głodny / głodna</i> — я голоден / голодна. <i>Mam ochotę na…</i> — мне хочется…</p>`,
    vocab: [['śniadanie', 'завтрак'], ['obiad', 'обед'], ['kolacja', 'ужин'], ['głodny', 'голодный'], ['chleb', 'хлеб'], ['ser', 'сыр'], ['szynka', 'ветчина'], ['masło', 'масло'], ['jajko', 'яйцо'], ['kanapka', 'бутерброд'], ['herbata', 'чай'], ['sok', 'сок']],
    exercises: [
      gap('Kanapka z ___ (ser).', 'serem', X('a1-ins-z', 'z + narzędnik: serem.')),
      gap('Herbata z ___ (cytryna).', 'cytryną', X('a1-ins-z', 'ж.р. → -ą.')),
      gap('Sałatka z ___ (pomidory).', 'pomidorami', X('a1-ins-z', 'мн.ч. → -ami.')),
      ch('Zupa z pomidorów to zupa ___.', ['pomidorowa', 'pomidorowy', 'pomidory'], 0, X('a1-adj', 'zupa — ж.р. → pomidorowa.')),
      ch('Rano jem ___.', ['śniadanie', 'kolację', 'obiad'], 0, X('vocab', 'rano — śniadanie, wieczorem — kolacja.')),
      ch('Jestem ___ (ж.р.), chcę jeść.', ['głodna', 'głodny', 'głodne'], 0, X('a1-adj', 'ж.р. → głodna.')),
    ],
    resources: [yt('jedzenie po polsku słownictwo')],
    homework: [
      hw.write('Что вы обычно едите на завтрак, обед и ужин? (40–60 слов) Используйте z + narzędnik.', 40, ['Есть три приёма пищи', 'Минимум 3 сочетания «z czym»']),
    ],
  });

  // =================================================================== 9
  lesson({
    book: [53, 58], parts: ['G', 'C'], wb: ['mian'],
    title: 'Lubisz marchewkę?', ru: 'Овощи и фрукты, супермаркет, мн.ч. (не мужско-личное)', theme: 'Owoce i warzywa',
    theory: `
<p><b>Множественное число</b> (предметы, животные, женщины):</p>
<table class="t"><tr><th>Ед.ч.</th><th>Мн.ч.</th><th>Правило</th></tr>
<tr><td>banan, pomidor, kawa</td><td>banany, pomidory, kawy</td><td>твёрдый согласный → -y</td></tr>
<tr><td>ogórek, truskawka</td><td>ogórki, truskawki</td><td>после k, g → -i</td></tr>
<tr><td>jabłko, jajko</td><td>jabłka, jajka</td><td>ср.р. -o → -a</td></tr>
<tr><td>cebula, owoc</td><td>cebule, owoce</td><td>мягкие → -e</td></tr></table>
<p><b>Biernik мн.ч.</b> = mianownik: <i>Lubię truskawki. Kupuję pomidory.</i> Прилагательные → <b>-e</b>: <i>czerwone pomidory, świeże owoce</i>.</p>`,
    vocab: [['jabłko', 'яблоко'], ['banan', 'банан'], ['pomarańcza', 'апельсин'], ['truskawka', 'клубника'], ['ziemniak', 'картофель'], ['pomidor', 'помидор'], ['ogórek', 'огурец'], ['marchewka', 'морковь'], ['cebula', 'лук'], ['kapusta', 'капуста'], ['owoce', 'фрукты'], ['warzywa', 'овощи']],
    exercises: [
      gap('Jeden banan, dwa ___.', 'banany', X('a1-pl', 'твёрдый согласный → -y.')),
      gap('Jedno jabłko, dwa ___.', 'jabłka', X('a1-pl', 'ср.р. -o → -a.')),
      gap('Jeden ogórek, dwa ___.', 'ogórki', X('a1-pl', 'после k → -i; беглое e выпадает.')),
      ch('Lubię ___.', ['truskawki', 'truskawek', 'truskawkami'], 0, X('a1-pl', 'biernik мн.ч. = mianownik.')),
      ch('Te pomidory są ___.', ['czerwone', 'czerwony', 'czerwoni'], 0, X('a1-pl', 'прилагательное мн.ч. → -e.')),
      ch('Kupuję ___.', ['marchewkę', 'marchewka', 'marchewki są'], 0, X('a1-acc', 'ед.ч. ж.р.: marchewkę.')),
    ],
    resources: [yt('owoce i warzywa po polsku')],
    homework: [
      hw.write('Список покупок на неделю (10 продуктов во мн.ч.) и 3 предложения: Lubię…, Nie lubię…', 25, ['Слова во мн.ч. написаны правильно']),
    ],
  });

  // =================================================================== 10
  lesson({
    book: [59, 64], parts: ['G', 'S', 'M'], wb: ['dop'],
    title: 'Uwielbiam polskie jedzenie!', ru: 'Кафе и ресторан, блюда, dopełniacz при отрицании, ze mną / z tobą', theme: 'W restauracji',
    theory: `
<p><b>Отрицание → dopełniacz:</b> <i>Mam czas → Nie mam czasu. Jest zupa → Nie ma zupy. Piję kawę → Nie piję kawy.</i></p>
<table class="t"><tr><th></th><th>Окончание</th><th>Пример</th></tr>
<tr><td>м.р.</td><td>-a / -u</td><td>sernika, czasu</td></tr><tr><td>ж.р.</td><td>-y / -i</td><td>zupy, herbaty, kawy</td></tr><tr><td>ср.р.</td><td>-a</td><td>piwa, mleka</td></tr></table>
<p><b>Местоимения с «z»:</b> ze mną, z tobą, z nim, z nią, z nami, z wami, z nimi.</p>
<p><b>В ресторане:</b> <i>Poproszę kartę. · Co pan/pani poleca? · Dla mnie… · Poproszę rachunek. · Smacznego!</i></p>`,
    listening: {
      title: 'W restauracji',
      script: `— Dzień dobry, co państwo zamawiają?
— Poproszę zupę pomidorową i pierogi ruskie.
— A dla pani?
— Dla mnie kotlet schabowy z ziemniakami. Czy jest sernik?
— Niestety, dzisiaj nie ma sernika. Jest szarlotka.
— To poproszę szarlotkę i kawę z mlekiem.
— Smacznego!`,
    },
    vocab: [['karta', 'меню'], ['zupa', 'суп'], ['pierogi', 'вареники'], ['kotlet schabowy', 'свиная отбивная'], ['deser', 'десерт'], ['ciasto', 'пирог, торт'], ['rachunek', 'счёт'], ['kelner', 'официант'], ['zamawiać', 'заказывать'], ['smacznego!', 'приятного аппетита!'], ['uwielbiać', 'обожать'], ['napój', 'напиток']],
    exercises: [
      ch('Co zamawia mężczyzna?', ['kotlet i szarlotkę', 'zupę i pierogi', 'sernik i kawę'], 1, L('«Poproszę zupę pomidorową i pierogi ruskie».'), 'S'),
      ch('Czego dzisiaj nie ma?', ['szarlotki', 'sernika', 'kawy'], 1, L('«Niestety, dzisiaj nie ma sernika» — отрицание + dopełniacz.'), 'S'),
      gap('Nie mam ___ (czas).', 'czasu', X('a1-gen-neg', 'czas → czasu.')),
      gap('Nie ma ___ (zupa).', 'zupy', X('a1-gen-neg', 'Jest zupa → Nie ma zupy.')),
      ch('Nie piję ___.', ['kawy', 'kawę', 'kawa'], 0, X('a1-gen-neg', 'Piję kawę → Nie piję kawy.')),
      ch('Idziesz ze ___ do kawiarni?', ['mną', 'mnie', 'mi'], 0, X('a1-pron-ins', 'z + narzędnik: ze mną.')),
      gap('Rozmawiam z ___ (ona).', 'nią', X('a1-pron-ins', 'z nią.')),
      ch('Poproszę ___!', ['rachunek', 'rachunku', 'rachunkiem'], 0, X('a1-acc', 'rachunek — м.р. неодушевлённый, в biernik не меняется.')),
    ],
    resources: [yt('w restauracji po polsku dialog')],
    homework: [
      hw.write('Ваше любимое кафе: что там есть и чего нет (40–60 слов). Минимум 3 отрицания.', 40, ['Есть «nie ma + dopełniacz»', 'Есть ze mną / z tobą']),
      hw.speak('Закажите вслух обед в ресторане: суп, второе, десерт и напиток.', 60),
    ],
  });

  // =================================================================== 11
  lesson({
    book: [65, 72], parts: ['G', 'M'], wb: ['zaim2'],
    title: 'Rodzina', ru: 'Семья, Czyj? Czyja?, притяжательные местоимения, как часто', theme: 'Rodzina',
    theory: `
<p><b>Czyj? Czyja? Czyje?</b> — чей? чья? чьё? · <i>Czyj to dom? — Mój. Czyja to książka? — Jej.</i></p>
<table class="t"><tr><th></th><th>м.р.</th><th>ж.р.</th><th>ср.р.</th></tr>
<tr><td>я</td><td>mój</td><td>moja</td><td>moje</td></tr><tr><td>ты</td><td>twój</td><td>twoja</td><td>twoje</td></tr>
<tr><td>мы</td><td>nasz</td><td>nasza</td><td>nasze</td></tr><tr><td>вы</td><td>wasz</td><td>wasza</td><td>wasze</td></tr>
<tr><td>он / она / они</td><td colspan="3">jego / jej / ich — не изменяются</td></tr></table>
<p><b>Как часто:</b> zawsze → zwykle → często → czasami → rzadko → nigdy (+ <i>nie</i>: Nigdy nie piję kawy).</p>
<p><b>Время суток:</b> rano, przed południem, w południe, po południu, wieczorem, w nocy.</p>`,
    vocab: [['rodzina', 'семья'], ['rodzice', 'родители'], ['mama / tata', 'мама / папа'], ['brat', 'брат'], ['siostra', 'сестра'], ['syn', 'сын'], ['córka', 'дочь'], ['dziadek / babcia', 'дедушка / бабушка'], ['mąż / żona', 'муж / жена'], ['zawsze', 'всегда'], ['czasami', 'иногда'], ['nigdy', 'никогда']],
    exercises: [
      ch('___ to jest książka? — Moja.', ['Czyj', 'Czyja', 'Czyje'], 1, X('a1-czyj', 'książka — ж.р. → czyja.')),
      ch('To jest ___ brat (брат Анны).', ['jej', 'jego', 'ich'], 0, X('a1-moj', 'Владелица — женщина → jej.')),
      gap('To jest ___ (nasz) dom.', 'nasz', X('a1-moj', 'dom — м.р. → nasz.')),
      gap('To jest ___ (nasz) córka.', 'nasza', X('a1-moj', 'córka — ж.р. → nasza.')),
      ch('Nigdy ___ piję alkoholu.', ['nie', '—', 'już'], 0, X('a1-freq', 'С nigdy — всегда nie.')),
      ch('Kiedy jesz kolację? — ___.', ['Wieczorem', 'Rano', 'W południe'], 0, X('a1-freq', 'Ужин — вечером.')),
    ],
    resources: [yt('rodzina po polsku słownictwo')],
    homework: [
      hw.write('Опишите свою семью (50–70 слов): kto to jest, ile ma lat, kim jest, jak często się widzicie.', 50, ['Есть притяжательные местоимения', 'Есть наречия частоты']),
      hw.speak('Покажите семейное фото (или представьте) и расскажите о каждом человеке.', 90),
    ],
  });

  // =================================================================== 12
  lesson({
    book: [73, 78], parts: ['G', 'S', 'M'], wb: ['licz'],
    title: 'Co robisz w poniedziałek?', ru: 'Договориться о встрече, приглашение, время, дни недели', theme: 'Spotkania',
    theory: `
<p><b>Дни недели:</b> w poniedziałek, we wtorek, w środę, w czwartek, w piątek, w sobotę, w niedzielę.</p>
<p><b>Который час?</b> — порядковое числительное ж.р.: <i>Jest pierwsza, druga, trzecia… ósma, dziewiąta, dziesiąta…</i> · <b>O której?</b> — <i>o ósmej, o dziewiętnastej</i>.</p>
<p>7:15 — <i>piętnaście po siódmej</i> · 7:30 — <i>wpół do ósmej</i> · 7:45 — <i>za piętnaście ósma</i>.</p>
<p><b>Приглашение:</b> <i>Masz czas w piątek? · Masz ochotę pójść do kina? · Może pójdziemy na kawę?</i> Ответ: <i>Chętnie! · Niestety, nie mogę, jestem zajęty/zajęta.</i></p>`,
    listening: {
      title: 'Zaproszenie do teatru',
      script: `— Cześć Kasia, masz czas w piątek wieczorem?
— W piątek niestety pracuję do dziewiątej. A w sobotę?
— W sobotę też może być. Mam bilety do teatru na siódmą.
— Super! Gdzie się spotkamy?
— Przed teatrem, za piętnaście siódma.
— Dobrze, do zobaczenia!`,
    },
    vocab: [['poniedziałek', 'понедельник'], ['wtorek', 'вторник'], ['środa', 'среда'], ['czwartek', 'четверг'], ['piątek', 'пятница'], ['sobota', 'суббота'], ['niedziela', 'воскресенье'], ['godzina', 'час'], ['spotkanie', 'встреча'], ['mieć ochotę', 'хотеть, иметь желание'], ['chętnie', 'охотно, с удовольствием'], ['zajęty', 'занятой']],
    exercises: [
      ch('Dlaczego Kasia nie może w piątek?', ['jest chora', 'pracuje', 'jest w teatrze'], 1, L('«W piątek niestety pracuję do dziewiątej»'), 'S'),
      ch('O której się spotykają?', ['o 19:00', 'o 18:45', 'o 21:00'], 1, L('«za piętnaście siódma» = 18:45; спектакль — в 19:00.'), 'S'),
      ch('___ środę idę do kina.', ['W', 'We', 'Na'], 0, X('a1-days', 'w środę; но we wtorek.')),
      ch('___ wtorek mam lekcję.', ['W', 'We', 'O'], 1, X('a1-days', 'Перед «w» → we: we wtorek.')),
      ch('Która jest godzina? (8:00)', ['Jest ósma.', 'Jest osiem.', 'O ósmej.'], 0, X('a1-time', 'Время — порядковое числительное ж.р.: ósma.')),
      ch('O której zaczyna się film? (19:00)', ['O dziewiętnastej.', 'Dziewiętnasta.', 'W dziewiętnaście.'], 0, X('a1-time', 'O której? → o + -ej.')),
      gap('Spotkajmy się o ___ (6, порядк.).', 'szóstej', X('a1-time', 'o szóstej.')),
      ch('Masz ochotę pójść na kawę? — ___', ['Chętnie!', 'Proszę.', 'Nie rozumiem.'], 0, X('vocab', 'Chętnie! — с удовольствием.')),
    ],
    resources: [yt('godziny po polsku która godzina')],
    homework: [
      hw.write('Ваше расписание на неделю (7 предложений): W poniedziałek o … mam…', 35, ['Все дни недели с правильным предлогом', 'Время в форме «o …ej»']),
      hw.speak('Пригласите друга в кино (диалог за двоих): день, время, место встречи.', 60),
    ],
  });

  // =================================================================== 13
  lesson({
    book: [79, 86], parts: ['G', 'P'], wb: ['przesz'],
    title: 'Gdzie byłaś, Mami? Byłam w kinie', ru: 'Свободное время, прошедшее время, jeść, pójść', theme: 'Weekend',
    theory: `
<p><b>Прошедшее время:</b> основа + <b>ł</b> + окончание.</p>
<table class="t"><tr><th></th><th>м.р.</th><th>ж.р.</th></tr>
<tr><td>ja</td><td>byłem, robiłem</td><td>byłam, robiłam</td></tr>
<tr><td>ty</td><td>byłeś, robiłeś</td><td>byłaś, robiłaś</td></tr>
<tr><td>on / ona</td><td>był, robił</td><td>była, robiła</td></tr>
<tr><td>my</td><td>byliśmy</td><td>byłyśmy</td></tr>
<tr><td>oni / one</td><td>byli (есть мужчины)</td><td>były</td></tr></table>
<p><b>Особые формы:</b> jeść → jadłem / jadłam / jedli; pójść → poszedłem / poszłam / poszli.</p>
<p><b>Когда:</b> wczoraj, przedwczoraj, w zeszłym tygodniu, w zeszły weekend, rok temu.</p>`,
    vocab: [['wczoraj', 'вчера'], ['przedwczoraj', 'позавчера'], ['w zeszłym tygodniu', 'на прошлой неделе'], ['kino', 'кино'], ['teatr', 'театр'], ['góry', 'горы'], ['wycieczka', 'экскурсия, поездка'], ['zwiedzać', 'осматривать'], ['zdjęcie', 'фотография'], ['wakacje', 'каникулы, отпуск'], ['odpoczywać', 'отдыхать'], ['weekend', 'выходные']],
    exercises: [
      gap('Wczoraj (ja, ж.р.) ___ (być) w kinie.', 'byłam', X('a1-past', 'ja (ж.р.) → byłam.')),
      gap('Wczoraj (ja, м.р.) ___ (być) w pracy.', 'byłem', X('a1-past', 'ja (м.р.) → byłem.')),
      ch('Gdzie ___ w sobotę? (ty, м.р.)', ['byłeś', 'byłaś', 'był'], 0, X('a1-past', 'ty (м.р.) → byłeś.')),
      gap('Ona ___ (oglądać) film.', 'oglądała', X('a1-past', 'ona → -ła.')),
      ch('Co ___ na obiad? (jeść, ty, ж.р.)', ['jadłaś', 'jadłeś', 'jadła'], 0, X('a1-past', 'jeść → jadł-: jadłaś.')),
      ch('Oni ___ do teatru.', ['poszli', 'poszły', 'poszedł'], 0, X('a1-past', 'pójść → oni poszli.')),
    ],
    resources: [yt('czas przeszły A1 polski')],
    homework: [
      hw.write('Мои прошлые выходные (50–70 слов): gdzie byłem/byłam, co robiłem/robiłam, co jadłem/jadłam.', 50, ['Всё в прошедшем времени', 'Есть jeść и pójść в прошедшем']),
    ],
  });

  // =================================================================== 14
  lesson({
    book: [87, 92], parts: ['G', 'S', 'M'], wb: ['zaim'],
    title: 'Z przewodnikiem po Krakowie', ru: 'Как пройти?, объекты в городе, iść/chodzić, jechać/jeździć, местоимения в biernik', theme: 'Miasto',
    theory: `
<table class="t"><tr><th></th><th>сейчас / один раз</th><th>регулярно</th></tr>
<tr><td>пешком</td><td>iść: idę, idziesz, idzie</td><td>chodzić: chodzę, chodzisz</td></tr>
<tr><td>на транспорте</td><td>jechać: jadę, jedziesz, jedzie</td><td>jeździć: jeżdżę, jeździsz</td></tr></table>
<p><b>Как пройти?</b> <i>Przepraszam, jak dojść do…? · Proszę iść prosto, potem w lewo / w prawo. · To blisko / daleko.</i></p>
<p><b>Местоимения в biernik:</b> mnie, cię, go, ją, nas, was, ich — <i>Znam go. Kocham cię. Zapraszam was.</i></p>`,
    listening: {
      title: 'Jak dojść do Rynku?',
      script: `— Przepraszam, jak dojść do Rynku?
— To niedaleko. Proszę iść prosto tą ulicą, a potem skręcić w lewo przy kościele.
— Czy to daleko?
— Nie, około pięciu minut pieszo.
— Dziękuję bardzo!
— Nie ma za co.`,
    },
    vocab: [['rynek', 'рыночная площадь'], ['ulica', 'улица'], ['plac', 'площадь'], ['kościół', 'костёл, церковь'], ['muzeum', 'музей'], ['dworzec', 'вокзал'], ['przystanek', 'остановка'], ['most', 'мост'], ['prosto', 'прямо'], ['w lewo / w prawo', 'налево / направо'], ['blisko / daleko', 'близко / далеко'], ['skręcić', 'повернуть']],
    exercises: [
      ch('Gdzie trzeba skręcić?', ['w prawo przy muzeum', 'w lewo przy kościele', 'w lewo przy moście'], 1, L('«skręcić w lewo przy kościele»'), 'S'),
      ch('Ile minut trzeba iść?', ['około 5', 'około 15', 'około 50'], 0, L('«około pięciu minut pieszo»'), 'S'),
      ch('Teraz ___ do muzeum.', ['idę', 'chodzę'], 0, X('a1-motion', 'Сейчас → idę.')),
      ch('Codziennie ___ na uniwersytet pieszo.', ['chodzę', 'idę'], 0, X('a1-motion', 'Регулярно → chodzę.')),
      ch('Jutro ___ autobusem do Zakopanego.', ['jadę', 'jeżdżę'], 0, X('a1-motion', 'Конкретная поездка → jadę.')),
      ch('Często ___ do Warszawy.', ['jeżdżę', 'jadę'], 0, X('a1-motion', 'Часто → jeżdżę.')),
      ch('Znasz Annę? — Tak, znam ___.', ['ją', 'jej', 'nią'], 0, X('a1-pron-acc', 'znać kogo? → ją.')),
      ch('Kocham ___ (ty).', ['cię', 'ci', 'tobą'], 0, X('a1-pron-acc', 'biernik: cię.')),
    ],
    resources: [yt('jak dojść po polsku kierunki')],
    homework: [
      hw.write('Объясните, как дойти от вашего дома до магазина или остановки (40–60 слов).', 40, ['Есть prosto / w lewo / w prawo', 'Есть iść / jechać']),
      hw.speak('Вы — экскурсовод: «пройдите» вслух по своему городу (1 минута).', 60),
    ],
  });

  // =================================================================== 15
  lesson({
    book: [93, 100], parts: ['G', 'C'], wb: ['dopPl'],
    title: 'Karton czy pudełko?', ru: 'Количество, упаковки, почта, dopełniacz мн.ч., числительные + существительное', theme: 'Ilości i opakowania',
    theory: `
<p><b>Количество и упаковка + dopełniacz:</b> butelka <i>wody</i>, paczka <i>herbaty</i>, puszka <i>coli</i>, kilogram <i>jabłek</i>, litr <i>mleka</i>, dużo / mało / trochę + D.</p>
<table class="t"><tr><th>Ед.ч.</th><th>Dopełniacz мн.ч.</th><th>Правило</th></tr>
<tr><td>pomidor, banan</td><td>pomidorów, bananów</td><td>м.р. -ów</td></tr>
<tr><td>bułka, kawa</td><td>bułek, kaw</td><td>ж.р. — нулевое окончание</td></tr>
<tr><td>jabłko, jajko</td><td>jabłek, jajek</td><td>ср.р. — нулевое окончание</td></tr></table>
<p><b>Числа:</b> 2, 3, 4 + mianownik мн.ч. (<i>dwa listy</i>) · 5+ + dopełniacz мн.ч. (<i>pięć listów</i>).</p>
<p><b>На почте:</b> <i>Chciałbym wysłać list / paczkę. · Poproszę znaczek. · Ile kosztuje list do Ukrainy?</i></p>`,
    vocab: [['butelka', 'бутылка'], ['puszka', 'банка (жестяная)'], ['pudełko', 'коробка'], ['paczka', 'пачка; посылка'], ['kilogram', 'килограмм'], ['litr', 'литр'], ['opakowanie', 'упаковка'], ['poczta', 'почта'], ['list', 'письмо'], ['znaczek', 'марка'], ['koperta', 'конверт'], ['wysłać', 'отправить']],
    exercises: [
      gap('Poproszę butelkę ___ (woda).', 'wody', X('a1-gen-pl', 'butelka + dopełniacz: wody.')),
      gap('Kilogram ___ (jabłka).', 'jabłek', X('a1-gen-pl', 'ср.р. мн.ч. — нулевое окончание: jabłek.')),
      gap('Pięć ___ (bułka).', 'bułek', X('a1-gen-pl', 'ж.р. мн.ч. — нулевое окончание с беглым e: bułek.')),
      ch('Dwa ___.', ['listy', 'listów', 'list'], 0, X('a1-num-noun', '2–4 + mianownik мн.ч.')),
      ch('Pięć ___.', ['listów', 'listy', 'list'], 0, X('a1-num-noun', '5+ + dopełniacz мн.ч.')),
      ch('Czekam na list od ___ (ona).', ['niej', 'jej', 'nią'], 0, X('a1-pron-acc', 'После предлога — n-форма: od niej.')),
      ch('Poproszę paczkę ___.', ['herbaty', 'herbata', 'herbatę'], 0, X('a1-gen-pl', 'paczka + dopełniacz.')),
    ],
    resources: [yt('dopełniacz liczba mnoga A1')],
    homework: [
      hw.write('Список покупок с количествами (10 позиций): butelka…, kilogram…, dwa…, pięć…', 25, ['Есть упаковки с dopełniacz', 'Есть числа 2–4 и 5+']),
    ],
  });

  // =================================================================== 16
  lesson({
    book: [101, 106], parts: ['G', 'S'], wb: ['przysz'],
    title: 'Co ma być, to będzie', ru: 'Планы, погода, времена года, месяцы, будущее время', theme: 'Pogoda i plany',
    theory: `
<p><b>Будущее время:</b></p>
<ul><li>несовершенный вид: <b>będę, będziesz, będzie, będziemy, będziecie, będą</b> + инфинитив — <i>Jutro będę pracować.</i></li>
<li>совершенный вид — простая форма: <i>pojadę, zrobię, kupię, pojedziemy</i>.</li></ul>
<p><b>Погода</b> — наречия: <i>jest ciepło / zimno / słonecznie / pochmurno / gorąco</i>; <i>pada deszcz / śnieg, świeci słońce, wieje wiatr</i>.</p>
<p><b>Времена года:</b> wiosna — wiosną, lato — latem, jesień — jesienią, zima — zimą.</p>
<p><b>Месяцы:</b> styczeń, luty, marzec, kwiecień, maj, czerwiec, lipiec, sierpień, wrzesień, październik, listopad, grudzień · <i>w styczniu, w lipcu</i>.</p>`,
    listening: {
      title: 'Prognoza pogody',
      script: `Jutro w całej Polsce będzie słonecznie i ciepło. Na południu, w górach, temperatura wyniesie dwadzieścia dwa stopnie. Na północy, nad morzem, będzie wiał silny wiatr. W poniedziałek będzie padać deszcz.`,
    },
    vocab: [['wiosna', 'весна'], ['lato', 'лето'], ['jesień', 'осень'], ['zima', 'зима'], ['pogoda', 'погода'], ['słońce', 'солнце'], ['deszcz', 'дождь'], ['śnieg', 'снег'], ['wiatr', 'ветер'], ['ciepło', 'тепло'], ['zimno', 'холодно'], ['pochmurno', 'пасмурно']],
    exercises: [
      ch('Jaka będzie pogoda jutro?', ['deszczowa', 'słoneczna i ciepła', 'zimna'], 1, L('«Jutro… będzie słonecznie i ciepło».'), 'S'),
      ch('Kiedy będzie padać deszcz?', ['jutro', 'w poniedziałek', 'w niedzielę'], 1, L('«W poniedziałek będzie padać deszcz».'), 'S'),
      ch('Jutro ___ padać deszcz.', ['będzie', 'jest', 'był'], 0, X('a1-future', 'будущее: będzie + инфинитив.')),
      gap('W weekend (ja) ___ (być) w domu.', 'będę', X('a1-future', 'być: będę.')),
      ch('Zimą jest ___.', ['zimno', 'zimny', 'zimna'], 0, X('a1-weather', 'Погода — наречие: zimno.')),
      ch('Latem ___ słońce.', ['świeci', 'pada', 'wieje'], 0, X('a1-weather', 'słońce świeci, deszcz pada, wiatr wieje.')),
      gap('W lipcu (my) ___ (pojechać) nad morze.', 'pojedziemy', X('a1-future', 'pojechać — dk: pojedziemy.')),
    ],
    resources: [yt('pogoda po polsku A1')],
    homework: [
      hw.write('Ваши планы на следующие выходные и какая будет погода (40–60 слов).', 40, ['Есть będę + инфинитив', 'Есть погода наречием']),
    ],
  });

  // =================================================================== 17
  lesson({
    book: [107, 112], parts: ['G', 'M'], wb: ['zaim'],
    title: 'Plotki, plotki', ru: 'Самочувствие, чувства и мнения, lubić / podobać się, склонение местоимений', theme: 'Uczucia i opinie',
    theory: `
<p><b>lubić</b> — нравится вообще, давно (+ biernik): <i>Lubię Kraków. Lubię ją.</i></p>
<p><b>podobać się</b> — производит впечатление (кому? — celownik): <i>Ten film mi się podoba. Podobają ci się te buty?</i></p>
<table class="t"><tr><th>Кто</th><th>Кому (C.)</th><th>Кого (B.)</th><th>С кем (N.)</th><th>О ком (Ms.)</th></tr>
<tr><td>ja</td><td>mi / mnie</td><td>mnie</td><td>mną</td><td>mnie</td></tr>
<tr><td>ty</td><td>ci / tobie</td><td>cię</td><td>tobą</td><td>tobie</td></tr>
<tr><td>on</td><td>mu</td><td>go</td><td>nim</td><td>nim</td></tr>
<tr><td>ona</td><td>jej</td><td>ją</td><td>nią</td><td>niej</td></tr></table>
<p><b>Мнение:</b> <i>Co o tym myślisz? · Moim zdaniem… · Zgadzam się. · Nie zgadzam się.</i> · <b>Самочувствие:</b> <i>Jak się czujesz? — Świetnie / Dobrze / Źle.</i></p>`,
    vocab: [['podobać się', 'нравиться'], ['plotka', 'сплетня'], ['zakochany', 'влюблённый'], ['zazdrosny', 'ревнивый'], ['szczęśliwy', 'счастливый'], ['zły', 'злой, сердитый'], ['zdenerwowany', 'раздражённый'], ['myśleć o', 'думать о'], ['moim zdaniem', 'по-моему'], ['zgadzać się', 'соглашаться'], ['czuć się', 'чувствовать себя'], ['wspaniały', 'замечательный']],
    exercises: [
      ch('Ten film bardzo ___ się podoba.', ['mi', 'mnie', 'ja'], 0, X('a1-podobac', 'podobać się komu? → mi.')),
      ch('Podobają ci się ___ buty?', ['te', 'ten', 'ta'], 0, X('a1-podobac', 'buty — мн.ч. → te buty, podobają się.')),
      ch('Lubię ___.', ['Kraków', 'Krakowem', 'Krakowa'], 0, X('a1-podobac', 'lubić + biernik; Kraków (неодуш.) не меняется.')),
      ch('Rozmawiamy o ___ (on).', ['nim', 'niego', 'jego'], 0, X('a1-pron-ins', 'o + miejscownik: o nim.')),
      gap('Myślę o ___ (ty).', 'tobie', X('a1-pron-ins', 'o tobie.')),
      ch('Jak się czujesz? — ___', ['Świetnie, dziękuję!', 'Mam dwadzieścia lat.', 'Jestem z Polski.'], 0, X('vocab', 'Jak się czujesz? — Как ты себя чувствуешь?')),
    ],
    resources: [yt('lubić czy podobać się')],
    homework: [
      hw.write('Что вам нравится и не нравится в городе, где вы живёте (40–60 слов): Podoba mi się…, Nie lubię…', 40, ['Есть podobać się с mi', 'Есть lubić + biernik']),
      hw.speak('Выскажите мнение о любом фильме или сериале (1 минута): Moim zdaniem…', 60),
    ],
  });

  // =================================================================== 18
  lesson({
    book: [113, 118], parts: ['G', 'C'], wb: ['miej'],
    title: 'Pokaż mi swoje mieszkanie', ru: 'Квартира, комнаты и мебель, miejscownik, предлоги na, w, przy, o, po', theme: 'Mieszkanie',
    theory: `
<p><b>Gdzie?</b> → <b>miejscownik</b> (предложный) после <i>w, na, przy, o, po</i>:</p>
<table class="t"><tr><th>Mianownik</th><th>Miejscownik</th></tr>
<tr><td>kuchnia, sypialnia, łazienka</td><td>w kuchni, w sypialni, w łazience</td></tr>
<tr><td>pokój, salon</td><td>w pokoju, w salonie</td></tr>
<tr><td>biurko, okno, łóżko</td><td>na biurku, przy oknie, na łóżku</td></tr>
<tr><td>stół, kanapa, szafa</td><td>na stole, na kanapie, w szafie</td></tr>
<tr><td>duże mieszkanie</td><td>w dużym mieszkaniu (прил. -ym / -ej)</td></tr></table>
<div class="tip">Чередования: t → ci (szafa → w szafie, kot → o kocie), ł → l (stół → na stole), k → c (łazienka → w łazience).</div>`,
    vocab: [['pokój', 'комната'], ['kuchnia', 'кухня'], ['łazienka', 'ванная'], ['sypialnia', 'спальня'], ['salon', 'гостиная'], ['przedpokój', 'прихожая'], ['balkon', 'балкон'], ['szafa', 'шкаф'], ['łóżko', 'кровать'], ['lodówka', 'холодильник'], ['kanapa', 'диван'], ['biurko', 'письменный стол']],
    exercises: [
      gap('Gotuję w ___ (kuchnia).', 'kuchni', X('a1-loc', 'kuchnia → w kuchni.')),
      gap('Śpię w ___ (sypialnia).', 'sypialni', X('a1-loc', 'sypialnia → w sypialni.')),
      gap('Książka jest na ___ (biurko).', 'biurku', X('a1-loc', '-ko → -ku: na biurku.')),
      ch('Kot śpi na ___.', ['kanapie', 'kanapa', 'kanapę'], 0, X('a1-loc', 'kanapa → na kanapie.')),
      ch('Mieszkam w ___ (duże mieszkanie).', ['dużym mieszkaniu', 'duże mieszkanie', 'dużego mieszkania'], 0, X('a1-loc', 'прил. -ym, сущ. -u.')),
      ch('Siedzę przy ___.', ['oknie', 'okno', 'okna'], 0, X('a1-loc', 'przy + miejscownik: oknie.')),
    ],
    resources: [yt('miejscownik A1 mieszkanie')],
    homework: [
      hw.write('Опишите свою квартиру (50–70 слов): Co jest w kuchni? Gdzie stoi kanapa?', 50, ['Минимум 6 форм miejscownik']),
    ],
  });

  // =================================================================== 19
  lesson({
    book: [119, 124], parts: ['G', 'C', 'M'], wb: ['przyim'],
    title: 'Wszędzie dobrze, ale w domu najlepiej', ru: 'Поиск и аренда жилья, предлоги места', theme: 'Wynajem',
    theory: `
<table class="t"><tr><th>Предлог</th><th>Падеж</th><th>Пример</th></tr>
<tr><td>na, w, przy</td><td>miejscownik</td><td>na stole, w szafie, przy oknie</td></tr>
<tr><td>pod, nad, przed, za, między</td><td>narzędnik</td><td>pod łóżkiem, nad stołem, przed domem, między oknem a drzwiami</td></tr>
<tr><td>obok, koło, u, naprzeciwko</td><td>dopełniacz</td><td>obok sklepu, koło parku, u babci</td></tr></table>
<p><b>Аренда:</b> <i>Szukam pokoju do wynajęcia. · Ile wynosi czynsz? · Czy mieszkanie jest umeblowane? · Kiedy mogę je obejrzeć?</i></p>`,
    vocab: [['wynająć', 'снять (жильё)'], ['ogłoszenie', 'объявление'], ['czynsz', 'квартплата'], ['właściciel', 'владелец'], ['do wynajęcia', 'сдаётся'], ['umeblowany', 'с мебелью'], ['obejrzeć', 'осмотреть'], ['pod', 'под'], ['nad', 'над'], ['obok', 'рядом с'], ['między', 'между'], ['naprzeciwko', 'напротив']],
    exercises: [
      ch('Lampa wisi ___ stołem.', ['nad', 'na', 'w'], 0, X('a1-prep-static', 'nad + narzędnik — над.')),
      ch('Kot jest ___ łóżkiem.', ['pod', 'na', 'do'], 0, X('a1-prep-static', 'pod + narzędnik — под.')),
      ch('Sklep jest obok ___.', ['domu', 'dom', 'domem'], 0, X('a1-prep-static', 'obok + dopełniacz: domu.')),
      gap('Szafa stoi między oknem a ___ (drzwi).', 'drzwiami', X('a1-prep-static', 'między + narzędnik: drzwiami.')),
      ch('Szukam ___ do wynajęcia.', ['pokoju', 'pokój', 'pokojem'], 0, X('a1-gen-neg', 'szukać + dopełniacz: pokoju.')),
      ch('Ile wynosi ___?', ['czynsz', 'czynszu', 'czynszem'], 0, X('vocab', 'Ile wynosi czynsz? — сколько составляет квартплата?')),
    ],
    resources: [yt('przyimki miejsca po polsku')],
    homework: [
      hw.write('Объявление: вы сдаёте комнату (30–50 слов). Где она, что рядом, сколько стоит.', 30, ['Есть цена и контакт', 'Минимум 3 предлога места']),
      hw.speak('Позвоните «владельцу» по объявлению: спросите о цене, мебели и времени просмотра.', 60),
    ],
  });

  // =================================================================== 20
  lesson({
    book: [125, 130], parts: ['G', 'S', 'C'], wb: ['przyim'],
    title: 'Podróże kształcą', ru: 'Вокзал, стороны света, туристическая Польша, где? / куда?', theme: 'Podróże po Polsce',
    theory: `
<table class="t"><tr><th>Gdzie? (где)</th><th>Dokąd? (куда)</th></tr>
<tr><td>w Krakowie, w Polsce</td><td>do Krakowa, do Polski</td></tr>
<tr><td>nad morzem, nad jeziorem</td><td>nad morze, nad jezioro</td></tr>
<tr><td>w górach</td><td>w góry</td></tr>
<tr><td>na dworcu, na wsi</td><td>na dworzec, na wieś</td></tr></table>
<p><b>Стороны света:</b> północ, południe, wschód, zachód · <i>Gdańsk leży na północy, Zakopane — na południu.</i></p>
<p><b>На вокзале:</b> <i>Poproszę bilet do Poznania w jedną stronę / w obie strony. · Z którego peronu odjeżdża pociąg?</i></p>`,
    listening: {
      title: 'Komunikat na dworcu',
      script: `Uwaga! Pociąg do Gdańska Głównego odjedzie z peronu drugiego, tor czwarty. Planowy odjazd: godzina dziesiąta piętnaście. Pociąg jest opóźniony o dziesięć minut.`,
    },
    vocab: [['dworzec', 'вокзал'], ['pociąg', 'поезд'], ['bilet w obie strony', 'билет туда-обратно'], ['peron', 'платформа'], ['odjazd / przyjazd', 'отправление / прибытие'], ['północ', 'север'], ['południe', 'юг'], ['wschód', 'восток'], ['zachód', 'запад'], ['morze', 'море'], ['jezioro', 'озеро'], ['opóźniony', 'опаздывающий']],
    exercises: [
      ch('Dokąd jedzie pociąg?', ['do Gdańska', 'do Krakowa', 'do Poznania'], 0, L('«Pociąg do Gdańska Głównego»'), 'S'),
      ch('Z którego peronu?', ['z czwartego', 'z drugiego', 'z dziesiątego'], 1, L('«z peronu drugiego, tor czwarty» — peron и tor не путайте.'), 'S'),
      ch('Jadę ___ Krakowa.', ['do', 'w', 'na'], 0, X('a1-dokad', 'Dokąd? → do + dopełniacz.')),
      ch('Mieszkam ___ Krakowie.', ['w', 'do', 'na'], 0, X('a1-dokad', 'Gdzie? → w + miejscownik.')),
      ch('W lipcu jadę ___ morze.', ['nad', 'w', 'do'], 0, X('a1-dokad', 'nad morze (куда).')),
      ch('Latem byliśmy ___ górach.', ['w', 'na', 'do'], 0, X('a1-dokad', 'w górach (где).')),
      ch('Gdańsk leży na ___ Polski.', ['północy', 'północ', 'północą'], 0, X('a1-dokad', 'na północy (где).')),
    ],
    resources: [yt('podróże po Polsce po polsku A1')],
    homework: [
      hw.write('Куда вы хотите поехать в Польше и почему (40–60 слов)? Используйте gdzie / dokąd.', 40, ['Есть «do …» и «w …»', 'Есть стороны света']),
    ],
  });

  // =================================================================== 21
  lesson({
    book: [131, 138], parts: ['G', 'P'], wb: ['przesz'],
    title: 'Kiedy to było?', ru: 'Биография, даты, поздравления, вид глагола в прошедшем', theme: 'Biografia',
    theory: `
<p><b>Вид глагола в прошедшем времени:</b></p>
<ul><li><b>несовершенный</b> — процесс, длительность, повтор: <i>Wczoraj cały dzień czytałem.</i></li>
<li><b>совершенный</b> — результат: <i>Przeczytałem tę książkę.</i></li></ul>
<p><b>Пары:</b> robić – zrobić, pisać – napisać, czytać – przeczytać, kupować – kupić, oglądać – obejrzeć, uczyć się – nauczyć się.</p>
<p><b>Даты:</b> <i>W którym roku? — W 1995 roku. · Kiedy masz urodziny? — Trzeciego maja.</i></p>
<p><b>Поздравления:</b> <i>Wszystkiego najlepszego! · Sto lat! · Wesołych Świąt! · Szczęśliwego Nowego Roku!</i></p>`,
    vocab: [['urodzić się', 'родиться'], ['skończyć szkołę', 'окончить школу'], ['ożenić się', 'жениться'], ['wyjść za mąż', 'выйти замуж'], ['przeprowadzić się', 'переехать'], ['urodziny', 'день рождения'], ['imieniny', 'именины'], ['życzenia', 'поздравления'], ['Wszystkiego najlepszego!', 'Всего наилучшего!'], ['Sto lat!', '«Сто лет!» (поздравление)'], ['data', 'дата'], ['biografia', 'биография']],
    exercises: [
      ch('Wczoraj cały dzień ___ książkę.', ['czytałem', 'przeczytałem'], 0, X('a1-aspect-past', 'Процесс (cały dzień) → ndk.')),
      ch('W końcu ___ tę książkę!', ['przeczytałem', 'czytałem'], 0, X('a1-aspect-past', 'Результат → dk.')),
      ch('Kiedy się urodziłeś? — ___', ['W 1995 roku.', '1995 rok.', 'Na 1995.'], 0, X('a1-dates', 'W którym roku? → w … roku.')),
      ch('Moje urodziny są ___ maja.', ['trzeciego', 'trzeci', 'trzecia'], 0, X('a1-dates', 'Дата: trzeciego maja.')),
      match('Видовые пары', [['robić', 'zrobić'], ['pisać', 'napisać'], ['czytać', 'przeczytać'], ['kupować', 'kupić'], ['oglądać', 'obejrzeć']], X('a1-aspect-past', 'Пары учите вместе.')),
      ch('Z okazji urodzin mówimy: ___', ['Wszystkiego najlepszego!', 'Smacznego!', 'Na zdrowie!'], 0, X('vocab', 'Wszystkiego najlepszego! — Поздравляю, всего наилучшего!')),
    ],
    resources: [yt('aspekt czasownika A1')],
    homework: [
      hw.write('Ваша короткая биография (60–80 слов): kiedy i gdzie się urodziłeś/urodziłaś, co robiłeś/robiłaś, co zrobiłeś/zrobiłaś.', 60, ['Есть даты', 'Есть пары ndk/dk']),
      hw.write('Напишите поздравление с днём рождения другу (20–30 слов).', 20, ['Есть Wszystkiego najlepszego / Sto lat']),
    ],
  });

  // =================================================================== 22
  lesson({
    book: [139, 144], parts: ['G', 'M'], wb: ['przysz'],
    title: 'Dokąd pojedziemy na weekend?', ru: 'Планы на выходные, разговор по телефону, вид в будущем', theme: 'Plany i telefon',
    theory: `
<p><b>Вид глагола в будущем:</b></p>
<ul><li>процесс → <b>będę + ndk</b>: <i>Cały wieczór będę się uczyć.</i></li>
<li>результат → <b>простая форма dk</b>: <i>Jutro napiszę ci e-mail. Pojedziemy w góry.</i></li></ul>
<p><b>По телефону:</b> <i>Halo? · Słucham. · Czy mogę rozmawiać z…? · Przepraszam, to pomyłka. · Zadzwonię później. · Oddzwonię.</i></p>
<p><b>Планы:</b> <i>Co robisz w weekend? · Mam zamiar… · Chcę pojechać… · Może pojedziemy razem?</i></p>`,
    vocab: [['plan', 'план'], ['zadzwonić', 'позвонить'], ['oddzwonić', 'перезвонить'], ['wiadomość', 'сообщение'], ['halo', 'алло'], ['pomyłka', 'ошибка (номера)'], ['weekend', 'выходные'], ['wycieczka', 'поездка'], ['nocleg', 'ночлег'], ['namiot', 'палатка'], ['zarezerwować', 'забронировать'], ['pojechać', 'поехать']],
    exercises: [
      ch('Jutro ___ ci list (результат).', ['napiszę', 'będę pisać'], 0, X('a1-aspect-fut', 'Результат → dk: napiszę.')),
      ch('Cały wieczór ___ (процесс).', ['będę się uczyć', 'nauczę się'], 0, X('a1-aspect-fut', 'Процесс → będę + ndk.')),
      gap('W sobotę (my) ___ (pojechać) w góry.', 'pojedziemy', X('a1-future', 'pojedziemy.')),
      ch('— Halo? — Dzień dobry, czy rozmawiam z panią Anną? — ___', ['Tak, słucham.', 'Nie ma za co.', 'Smacznego.'], 0, X('vocab', 'Tak, słucham — да, слушаю.')),
      ch('Przepraszam, to ___.', ['pomyłka', 'pomysł', 'plotka'], 0, X('vocab', 'To pomyłka — вы ошиблись номером.')),
      ch('Zadzwonię ___ jutro.', ['do ciebie', 'ciebie', 'tobą'], 0, X('a1-pron-acc', 'dzwonić do kogo? → do ciebie.')),
    ],
    resources: [yt('rozmowa telefoniczna po polsku')],
    homework: [
      hw.write('SMS другу: предложите поехать куда-нибудь на выходные (30–40 слов).', 30, ['Есть будущее время dk', 'Есть вопрос-предложение «Może…?»']),
      hw.speak('Телефонный разговор: вы звоните в хостел и бронируете ночлег на 2 ночи.', 60),
    ],
  });

  // =================================================================== 23
  lesson({
    book: [145, 152], parts: ['G', 'M'], wb: ['stop'],
    title: 'Za małe? Za duże? W sam raz!', ru: 'Одежда, комплименты, материалы и узоры, степени сравнения, nosić / mieć na sobie', theme: 'Ubrania',
    theory: `
<p><b>Степени сравнения прилагательных:</b></p>
<table class="t"><tr><th>Основная</th><th>Сравнительная</th><th>Превосходная</th></tr>
<tr><td>tani</td><td>tańszy</td><td>najtańszy</td></tr><tr><td>ładny</td><td>ładniejszy</td><td>najładniejszy</td></tr>
<tr><td>stary</td><td>starszy</td><td>najstarszy</td></tr><tr><td>dobry</td><td>lepszy</td><td>najlepszy</td></tr>
<tr><td>duży / mały</td><td>większy / mniejszy</td><td>największy / najmniejszy</td></tr></table>
<p><b>Размер:</b> <i>za mały, za duży, w sam raz</i> (как раз). <b>Одежда:</b> <i>mieć na sobie + B.</i> (быть одетым сейчас), <i>nosić + B.</i> (носить обычно).</p>
<p><b>Узоры и материалы:</b> w paski, w kratkę, w kwiaty; z bawełny, z wełny, ze skóry.</p>`,
    vocab: [['sukienka', 'платье'], ['spódnica', 'юбка'], ['spodnie', 'брюки'], ['koszula', 'рубашка'], ['sweter', 'свитер'], ['kurtka', 'куртка'], ['buty', 'обувь'], ['rozmiar', 'размер'], ['przymierzalnia', 'примерочная'], ['w paski', 'в полоску'], ['w kratkę', 'в клетку'], ['bawełna', 'хлопок']],
    exercises: [
      gap('Ta kurtka jest ___ (tani) niż płaszcz.', 'tańsza', X('a1-comp', 'tani → tańszy, ж.р. tańsza.')),
      ch('To jest ___ sukienka w sklepie.', ['najładniejsza', 'ładniejsza', 'najładniejszy'], 0, X('a1-comp', 'Превосходная, ж.р.')),
      ch('Mój brat jest ___ ode mnie.', ['starszy', 'starsza', 'najstarszy'], 0, X('a1-comp', 'stary → starszy (м.р.).')),
      ch('Mam na sobie ___.', ['niebieską sukienkę', 'niebieska sukienka', 'niebieskiej sukienki'], 0, X('a1-nosic', 'mieć na sobie + biernik.')),
      ch('Te spodnie są za małe. Potrzebuję ___ rozmiaru.', ['większego', 'większy', 'duży'], 0, X('a1-comp', 'potrzebować + dopełniacz: większego rozmiaru.')),
      ch('Ta koszula jest ___ paski.', ['w', 'na', 'z'], 0, X('vocab', 'w paski — в полоску, w kratkę — в клетку.')),
    ],
    resources: [yt('ubrania po polsku słownictwo')],
    homework: [
      hw.write('Опишите, во что вы одеты сегодня и что обычно носите (40–60 слов).', 40, ['Есть mieć na sobie + biernik', 'Есть цвета и узоры']),
      hw.speak('Диалог в магазине одежды: примерка, размер, цена, комплимент.', 60),
    ],
  });

  // =================================================================== 24
  lesson({
    book: [153, 160], parts: ['G', 'M'], wb: ['stop'],
    title: 'Jak cię widzą, tak cię piszą', ru: 'Внешность, части тела, у парикмахера, степени сравнения наречий', theme: 'Wygląd',
    theory: `
<p><b>Степени сравнения наречий:</b> szybko → szybciej → najszybciej · ładnie → ładniej → najładniej · dobrze → lepiej → najlepiej · źle → gorzej → najgorzej.</p>
<p><b>Внешность:</b> <i>Ona ma długie, ciemne włosy i niebieskie oczy. On ma brodę i wąsy.</i> · <i>Wyglądasz świetnie!</i> (wyglądać + наречие)</p>
<p><b>У парикмахера:</b> <i>Poproszę strzyżenie. · Trochę krócej / krótsze włosy, proszę. · Może być!</i></p>
<p><b>Одобрение и неодобрение:</b> <i>Super! · Pięknie! · Bardzo ci w tym ładnie. · Hmm, nie wiem… · To mi się nie podoba.</i></p>`,
    vocab: [['włosy', 'волосы'], ['oczy', 'глаза'], ['twarz', 'лицо'], ['głowa', 'голова'], ['ręka', 'рука'], ['noga', 'нога'], ['broda', 'борода'], ['wąsy', 'усы'], ['krótki', 'короткий'], ['długi', 'длинный'], ['fryzjer', 'парикмахер'], ['ćwiczyć', 'упражняться, тренироваться']],
    exercises: [
      gap('Biegam ___ (szybko) niż ty.', 'szybciej', X('a1-comp-adv', 'szybko → szybciej.')),
      ch('Ona śpiewa ___ z nas wszystkich.', ['najlepiej', 'lepiej', 'dobrze'], 0, X('a1-comp-adv', 'dobrze → lepiej → najlepiej.')),
      ch('Ona ma długie ___.', ['włosy', 'włos', 'włosów'], 0, X('a1-pl', 'włosy — мн.ч.')),
      ch('On ma niebieskie ___.', ['oczy', 'oko', 'oczu'], 0, X('a1-pl', 'oko → oczy (исключение).')),
      ch('Wyglądasz ___!', ['świetnie', 'świetny', 'świetna'], 0, X('a1-comp-adv', 'wyglądać + наречие.')),
      ch('Poproszę trochę ___ włosy.', ['krótsze', 'krótko', 'najkrótsze'], 0, X('a1-comp', 'krótki → krótszy, мн.ч. — krótsze włosy.')),
    ],
    resources: [yt('wygląd zewnętrzny po polsku')],
    homework: [
      hw.write('Опишите внешность известного человека (40–60 слов), не называя его. Пусть друг угадает!', 40, ['Есть части тела', 'Есть сравнительная степень']),
    ],
  });

  // =================================================================== 25
  lesson({
    book: [161, 166], parts: ['G', 'S', 'M'], wb: ['rozk'],
    title: 'Ani ręką, ani nogą', ru: 'У врача и стоматолога, идиомы, powinien, советы', theme: 'Zdrowie',
    theory: `
<p><b>Boli mnie…</b> — у меня болит (что болит — mianownik): <i>Boli mnie głowa / gardło / brzuch / ząb. Bolą mnie nogi.</i></p>
<p><b>powinien</b> — должен, следует:</p>
<table class="t"><tr><th></th><th>м.р.</th><th>ж.р.</th></tr>
<tr><td>ja</td><td>powinienem</td><td>powinnam</td></tr><tr><td>ty</td><td>powinieneś</td><td>powinnaś</td></tr>
<tr><td>on / ona</td><td>powinien</td><td>powinna</td></tr><tr><td>oni / one</td><td>powinni</td><td>powinny</td></tr></table>
<p><i>Powinieneś odpocząć. Ona powinna iść do lekarza.</i></p>
<p><b>Идиомы с частями тела:</b> <i>mieć głowę na karku</i> (быть толковым), <i>mieć dwie lewe ręce</i> (быть неумехой), <i>ani ręką, ani nogą</i> (ни туда, ни сюда).</p>`,
    listening: {
      title: 'U lekarza',
      script: `— Dzień dobry, co pani dolega?
— Od wczoraj boli mnie gardło i mam katar.
— Ma pani gorączkę?
— Tak, trzydzieści osiem stopni.
— To przeziębienie. Powinna pani zostać w domu i dużo pić. Tu jest recepta.
— Dziękuję, panie doktorze.`,
    },
    vocab: [['lekarz', 'врач'], ['dentysta', 'стоматолог'], ['ból', 'боль'], ['boleć', 'болеть'], ['gorączka', 'температура, жар'], ['katar', 'насморк'], ['kaszel', 'кашель'], ['lekarstwo', 'лекарство'], ['recepta', 'рецепт'], ['przeziębiony', 'простуженный'], ['zdrowy', 'здоровый'], ['chory', 'больной']],
    exercises: [
      ch('Co boli pacjentkę?', ['głowa', 'gardło', 'ząb'], 1, L('«boli mnie gardło i mam katar»'), 'S'),
      ch('Co radzi lekarz?', ['iść do pracy', 'zostać w domu i dużo pić', 'iść na basen'], 1, L('«Powinna pani zostać w domu i dużo pić»'), 'S'),
      ch('Boli mnie ___.', ['głowa', 'głowę', 'głowy'], 0, X('a1-boli', 'Boli mnie + mianownik.')),
      ch('___ mnie nogi.', ['Bolą', 'Boli', 'Bolę'], 0, X('a1-boli', 'мн.ч. → bolą.')),
      ch('Jesteś chory. ___ iść do lekarza.', ['Powinieneś', 'Powinna', 'Powinno'], 0, X('a1-powinien', 'ty (м.р.) → powinieneś.')),
      gap('Ona ___ (powinien) więcej spać.', 'powinna', X('a1-powinien', 'ona → powinna.')),
      ch('Mam ___.', ['gorączkę', 'gorączka', 'gorączki'], 0, X('a1-acc', 'mieć + biernik: gorączkę.')),
    ],
    resources: [yt('u lekarza po polsku A1')],
    homework: [
      hw.write('Дайте 5 советов простуженному другу (30–50 слов): Powinieneś…, Nie powinieneś…', 30, ['Есть powinieneś / powinnaś']),
      hw.speak('Диалог у врача: опишите симптомы, спросите о лекарстве.', 60),
    ],
  });

  // =================================================================== 26
  lesson({
    book: [167, 172], parts: ['G', 'P', 'M'], wb: ['warun'],
    title: 'Same problemy!', ru: 'Услуги, просьбы, жалобы, кража и происшествия, chciałbym / mógłby pan', theme: 'Problemy i usługi',
    theory: `
<p><b>Вежливые просьбы — сослагательное наклонение:</b></p>
<table class="t"><tr><th></th><th>chcieć</th><th>móc</th></tr>
<tr><td>ja (м.р. / ж.р.)</td><td>chciałbym / chciałabym</td><td>mógłbym / mogłabym</td></tr>
<tr><td>ty</td><td>chciałbyś / chciałabyś</td><td>mógłbyś / mogłabyś</td></tr>
<tr><td>pan / pani</td><td>chciałby pan / chciałaby pani</td><td>mógłby pan / mogłaby pani</td></tr></table>
<p><i>Chciałbym złożyć reklamację. · Czy mógłby pan mi pomóc? · Czy mogłaby pani powtórzyć?</i></p>
<p><b>Проблемы:</b> <i>Ukradli mi portfel! · Zgubiłem telefon. · To jest zepsute. · Chcę zgłosić kradzież / wypadek.</i> Экстренный номер — <b>112</b>.</p>`,
    vocab: [['reklamacja', 'претензия, жалоба'], ['zepsuty', 'сломанный'], ['naprawić', 'починить'], ['zwrot', 'возврат'], ['kradzież', 'кража'], ['ukraść', 'украсть'], ['policja', 'полиция'], ['wypadek', 'авария, несчастный случай'], ['zgłosić', 'заявить, сообщить'], ['pomoc', 'помощь'], ['portfel', 'кошелёк'], ['zgubić', 'потерять']],
    exercises: [
      gap('(ja, м.р.) ___ (chcieć) złożyć reklamację.', 'Chciałbym', X('a1-cond', 'chciał + by + m.')),
      gap('(ja, ж.р.) ___ (chcieć) zwrócić ten telefon.', 'Chciałabym', X('a1-cond', 'chciała + by + m.')),
      ch('Czy ___ mi pan pomóc?', ['mógłby', 'mógłbyś', 'może by'], 0, X('a1-cond', 'К мужчине вежливо: mógłby pan.')),
      ch('Czy ___ pani powtórzyć?', ['mogłaby', 'mógłby', 'mogłabyś'], 0, X('a1-cond', 'К женщине вежливо: mogłaby pani.')),
      ch('Ukradli mi ___!', ['portfel', 'portfela', 'portfelem'], 0, X('a1-acc', 'ukraść co? → biernik; portfel не меняется.')),
      ch('Telefon jest ___, nie działa.', ['zepsuty', 'zepsuta', 'zepsute'], 0, X('a1-adj', 'telefon — м.р. → zepsuty.')),
    ],
    resources: [yt('reklamacja po polsku A1'), { title: 'Czytaj krok po kroku 1', url: READER, note: 'Книга для чтения A1 из вашей папки — читайте по 2–3 страницы' }],
    homework: [
      hw.write('E-mail в магазин (40–60 слов): купленная вещь сломалась, вы хотите обмен или возврат денег.', 40, ['Есть chciałbym / chciałabym', 'Вежливое начало и конец']),
      hw.speak('Позвоните в полицию (112) и сообщите о краже кошелька: где, когда, что было внутри.', 60),
    ],
  });

  window.PL_A1 = { lessons: K, book: BOOK, workbook: WB, reader: READER, wbSections: WB_SECTIONS };
})();
