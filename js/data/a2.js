/* Курс A2: 20 уроков для подготовки к государственному экзамену A2.
   Ориентир — требования экзамена A2 и тематика курса «Polski krok po kroku A2». Учебника в приложении нет,
   поэтому теория, диалоги и упражнения написаны заново, без ссылок на страницы.
   Уроки m01–m20; повторение вставляется автоматически после каждых 4 уроков. */
(function () {
  'use strict';
  const X = (r, t) => ({ r, t });
  const fx = (ex) => (ex && typeof ex === 'object' ? { r: ex.r, ex: ex.t } : { r: null, ex: ex || '' });
  const ch = (q, o, a, ex, part = 'G') => Object.assign({ type: 'choice', q, o, a, part }, fx(ex));
  const gap = (q, a, ex, part = 'G') => Object.assign({ type: 'gap', q, a: Array.isArray(a) ? a : [a], part }, fx(ex));
  const match = (q, pairs, ex, part = 'G') => Object.assign({ type: 'match', q, pairs, part }, fx(ex));
  const L = (ex) => X('a2-listen', ex);
  const yt = window.PL_YT;

  const hw = {
    write: (prompt, minWords, checklist = []) => ({ type: 'write', part: 'P', prompt, minWords, checklist }),
    speak: (prompt, seconds = 60) => ({ type: 'speak', part: 'M', prompt, seconds }),
    vocab: () => ({ type: 'vocab', part: 'G', text: 'Повторите карточки со словами урока (раздел «Карточки»).' }),
  };

  const M = [];
  function lesson(o) {
    const n = M.length + 1;
    o.id = 'm' + String(n).padStart(2, '0');
    o.level = 'A2';
    o.minutes = o.minutes || 45;
    o.resources = o.resources || [];
    o.homework = (o.homework || []).concat([hw.vocab()]);
    M.push(o);
  }

  // =================================================================== 1
    lesson({
      parts: ['M', 'S', 'G'],
      title: 'Kim jesteś?', ru: 'Рассказ о себе и семье; три типа спряжения в настоящем времени (-m/-sz, -ę/-isz, -ę/-esz)', theme: 'Przedstawianie siebie i rodziny',
      theory: `
  <p><b>Рассказ о себе</b> — первое задание устной части экзамена A2: экзаменатор задаёт вопросы о вас, семье, работе и интересах.</p>
  <p><i>Nazywam się Olga Bondar. · Mam na imię Olga. · Mam dwadzieścia osiem lat.</i> (возраст — с глаголом <b>mieć</b>) · <i>Pochodzę z Ukrainy.</i> (z + dopełniacz) · <i>Mieszkam w Krakowie. · Pracuję jako pielęgniarka. · Studiuję informatykę. · Mam męża i syna.</i></p>
  <p><b>Три типа спряжения</b></p>
  <table class="t"><tr><th></th><th>-m / -sz: czytać</th><th>-ę / -isz: mówić</th><th>-ę / -esz: pisać</th></tr>
  <tr><td>ja</td><td>czytam</td><td>mówię</td><td>piszę</td></tr>
  <tr><td>ty</td><td>czytasz</td><td>mówisz</td><td>piszesz</td></tr>
  <tr><td>on, ona, pan, pani</td><td>czyta</td><td>mówi</td><td>pisze</td></tr>
  <tr><td>my</td><td>czytamy</td><td>mówimy</td><td>piszemy</td></tr>
  <tr><td>wy</td><td>czytacie</td><td>mówicie</td><td>piszecie</td></tr>
  <tr><td>oni, one, państwo</td><td>czytają</td><td>mówią</td><td>piszą</td></tr></table>
  <p>Как <b>czytać</b>: mieć, mieszkać, znać, słuchać. Как <b>mówić</b>: robić, lubić, uczyć się (после cz, sz, ż, rz — <i>-y</i>: uczysz się). Как <b>pisać</b>: глаголы на <i>-ować</i>: pracować → pracuję, pracujesz; studiować → studiuję.</p>`,
      listening: {
        title: 'Na egzaminie',
        script: `— Dzień dobry. Proszę powiedzieć kilka słów o sobie.
  — Nazywam się Olga Bondar. Mam dwadzieścia osiem lat. Pochodzę z Ukrainy, z Kijowa.
  — Gdzie pani mieszka?
  — Od dwóch lat mieszkam w Krakowie. Pracuję jako pielęgniarka w szpitalu.
  — Ma pani rodzinę w Polsce?
  — Tak, mieszkam z mężem. Mąż jest informatykiem. Mamy syna, ma pięć lat.
  — A co pani robi w wolnym czasie?
  — Czytam książki i uczę się gotować polskie dania.`,
      },
      vocab: [['pochodzić z', 'быть родом из'], ['wiek', 'возраст'], ['zawód', 'профессия'], ['mąż', 'муж'], ['żona', 'жена'], ['rodzeństwo', 'братья и сёстры'], ['dziecko', 'ребёнок'], ['żonaty', 'женатый'], ['zamężna', 'замужняя'], ['studiować', 'учиться в вузе'], ['zainteresowania', 'интересы, увлечения'], ['urodzić się', 'родиться']],
      exercises: [
        ch('Ile lat ma Olga?', ['dwadzieścia pięć', 'dwadzieścia osiem', 'trzydzieści osiem'], 1, L('«Mam dwadzieścia osiem lat» — dwadzieścia osiem = 28.'), 'S'),
        ch('Kim z zawodu jest Olga?', ['informatyczką', 'pielęgniarką', 'nauczycielką'], 1, L('«Pracuję jako pielęgniarka». Informatykiem jest её муж — ловушка.'), 'S'),
        ch('On ___ w banku.', ['pracuje', 'pracujesz', 'pracuję'], 0, X('a2-01-conj', 'pracować → (on) pracuje: глаголы на -ować спрягаются как -ę/-esz: pracuję, pracujesz, pracuje.')),
        gap('Czy ty ___ (mówić) po polsku?', 'mówisz', X('a2-01-conj', 'mówić → ty mówisz: тип -ę/-isz.')),
        gap('My ___ (mieszkać) w Gdańsku.', 'mieszkamy', X('a2-01-conj', 'mieszkać → my mieszkamy: тип -m/-sz.')),
        gap('Oni ___ (pisać) e-mail do szefa.', 'piszą', X('a2-01-conj', 'pisać → oni piszą: s → sz во всех формах настоящего времени.')),
        ch('Ile ___ lat?', ['masz', 'jesteś', 'jest'], 0, X('a2-01-intro', 'Возраст — с глаголом mieć: Ile masz lat? — Mam trzydzieści lat.')),
        ch('Pochodzę ___ Polski.', ['z', 'w', 'do'], 0, X('a2-01-intro', 'pochodzić z + dopełniacz: z Polski, z Ukrainy, z Litwy.')),
        match('Соедините вопрос и ответ', [['Jak masz na imię?', 'Mam na imię Piotr.'], ['Skąd pochodzisz?', 'Z Litwy.'], ['Gdzie pracujesz?', 'W szkole.'], ['Ile masz lat?', 'Trzydzieści dwa.'], ['Masz rodzeństwo?', 'Tak, mam siostrę.']], X('a2-01-intro', 'Типичные вопросы экзаменатора в первом задании устной части.')),
      ],
      resources: [yt('przedstawianie się po polsku A2'), yt('koniugacja czasowników polski')],
      homework: [
        hw.write('Напишите о себе и своей семье (60–80 слов): имя, возраст, откуда вы, где живёте и работаете или учитесь, семья, интересы.', 60, ['Есть «mam … lat» и «pochodzę z …»', 'Глаголы всех трёх типов спряжения', 'Есть рассказ о семье']),
        hw.speak('Ответьте вслух на вопросы экзаменатора: Jak się pan/pani nazywa? Skąd pan/pani pochodzi? Gdzie pan/pani pracuje? Co pan/pani robi w wolnym czasie? Говорите 1–2 минуты.', 90),
      ],
    });
  
    // =================================================================== 2
    lesson({
      parts: ['M', 'P', 'G', 'S'],
      title: 'Jaki on jest?', ru: 'Внешность и характер; согласование прилагательных; мужско-личная форма мн.ч. (mili / miłe)', theme: 'Wygląd i charakter',
      theory: `
  <p><b>Прилагательное согласуется с существительным</b> в роде и числе:</p>
  <table class="t"><tr><th>м.р.</th><th>ж.р.</th><th>ср.р.</th><th>мн.ч. (мужско-личн.)</th><th>мн.ч. (остальные)</th></tr>
  <tr><td>wysoki brat</td><td>wysoka siostra</td><td>wysokie dziecko</td><td>wysocy bracia</td><td>wysokie siostry</td></tr>
  <tr><td>miły kolega</td><td>miła koleżanka</td><td>miłe dziecko</td><td>mili koledzy</td><td>miłe koleżanki</td></tr>
  <tr><td>młody student</td><td>młoda studentka</td><td>młode zwierzę</td><td>młodzi studenci</td><td>młode studentki</td></tr></table>
  <p><b>Мужско-личная форма</b> (в группе есть мужчина) меняет согласный: miły → mili, młody → młodzi, dobry → dobrzy, wysoki → wysocy, wesoły → weseli.</p>
  <p><b>Внешность:</b> <i>Jest wysoki / niski, szczupły / gruby. Ma krótkie / długie, jasne / ciemne włosy. Ma niebieskie / brązowe / zielone oczy. Nosi okulary. Ma brodę.</i> Włosy и oczy — мн.ч. не мужско-личное, поэтому <i>długie włosy, niebieskie oczy</i>.</p>
  <p><b>Характер:</b> miły, sympatyczny, wesoły, spokojny, nerwowy, pracowity, leniwy, inteligentny.</p>
  <p>На экзамене A2 в письме часто просят описать человека из семьи (около 80 слов), а в устной части — охарактеризовать человека с фотографии.</p>`,
      listening: {
        title: 'Zdjęcie brata',
        script: `— Kto to jest na tym zdjęciu?
  — To mój brat Michał. Ma trzydzieści lat.
  — Jest bardzo wysoki!
  — Tak, ma prawie dwa metry. Ma krótkie, ciemne włosy i niebieskie oczy.
  — A jaki on jest?
  — Jest wesoły i bardzo pracowity. Czasami jest trochę nerwowy, ale to dobry brat.
  — A ta dziewczyna obok niego?
  — To jego żona, Kasia. Jest niska, ma długie jasne włosy i nosi okulary.`,
      },
      vocab: [['wysoki', 'высокий'], ['niski', 'низкий'], ['szczupły', 'стройный'], ['włosy', 'волосы'], ['oczy', 'глаза'], ['broda', 'борода'], ['okulary', 'очки'], ['nosić', 'носить'], ['wesoły', 'весёлый'], ['pracowity', 'трудолюбивый'], ['leniwy', 'ленивый'], ['sympatyczny', 'симпатичный, приятный']],
      exercises: [
        ch('Jakie oczy ma Michał?', ['brązowe', 'niebieskie', 'zielone'], 1, L('«Ma krótkie, ciemne włosy i niebieskie oczy».'), 'S'),
        ch('Kto nosi okulary?', ['Michał', 'Kasia', 'rodzice'], 1, L('«To jego żona, Kasia… nosi okulary».'), 'S'),
        ch('Moja siostra jest ___.', ['wysoki', 'wysoka', 'wysokie'], 1, X('a2-02-adj', 'siostra — ж.р. → прилагательное на -a: wysoka.')),
        ch('To jest ___ dziecko.', ['spokojny', 'spokojna', 'spokojne'], 2, X('a2-02-adj', 'dziecko — ср.р. → окончание -e: spokojne.')),
        gap('Moi koledzy są bardzo ___ (miły).', 'mili', X('a2-02-plural', 'koledzy — мужчины → мужско-личная форма: miły → mili.')),
        gap('Moje koleżanki są bardzo ___ (miły).', 'miłe', X('a2-02-plural', 'Только женщины → форма на -e: miłe.')),
        ch('Ci studenci są ___.', ['młode', 'młodzi', 'młody'], 1, X('a2-02-plural', 'studenci — мужско-личная группа: młody → młodzi (d → dz).')),
        ch('Ona ma ___ włosy.', ['długie', 'długa', 'długi'], 0, X('a2-02-adj', 'włosy — мн.ч., не мужско-личное → długie.')),
        match('Подберите противоположности', [['wysoki', 'niski'], ['gruby', 'szczupły'], ['wesoły', 'smutny'], ['pracowity', 'leniwy'], ['młody', 'stary']], X('a2-02-adj', 'Антонимы для описания внешности и характера.')),
      ],
      resources: [yt('opis osoby po polsku A2'), yt('przymiotniki liczba mnoga męskoosobowa')],
      homework: [
        hw.write('Опишите человека из своей семьи (около 80 слов): кто это, сколько ему лет, как он выглядит, какой у него характер, чем он занимается.', 70, ['Есть внешность: рост, волосы, глаза', 'Есть 3–4 черты характера', 'Прилагательные согласованы по роду']),
        hw.speak('Найдите фото знакомого человека и опишите его 1–2 минуты: внешность, одежда, какой у него может быть характер (как задание 2 устной части).', 90),
      ],
    });
  
    // =================================================================== 3
    lesson({
      parts: ['G', 'S', 'M'],
      title: 'Mój dzień', ru: 'Распорядок дня; возвратные глаголы с się; время (o której? wpół do…); как часто', theme: 'Codzienne czynności',
      theory: `
  <p><b>Возвратные глаголы</b>: <i>się</i> не меняется по лицам: <i>myję się, myjesz się, myje się</i>. Обычно стоит рядом с глаголом, но не в начале предложения: <i>Codziennie się myję. / Myję się codziennie.</i></p>
  <p>Частые: budzić się, myć się, ubierać się, czesać się, spieszyć się, kłaść się spać (<i>kładę się, kładziesz się, kładą się</i>).</p>
  <p><b>Która jest godzina?</b></p>
  <table class="t"><tr><th>8:00</th><td>Jest ósma.</td></tr><tr><th>8:15</th><td>ósma piętnaście · kwadrans po ósmej</td></tr>
  <tr><th>8:30</th><td>ósma trzydzieści · wpół do dziewiątej</td></tr><tr><th>8:45</th><td>ósma czterdzieści pięć · za kwadrans dziewiąta</td></tr></table>
  <p><b>O której?</b> — <i>o</i> + порядковое числительное ж.р.: o pierwszej, o drugiej, o trzeciej, o piątej, o ósmej, o dwunastej. <b>Od … do …</b>: <i>od ósmej do szesnastej</i>.</p>
  <p><b>Как часто?</b> zawsze → zwykle → często → czasami → rzadko → nigdy. После <i>nigdy</i> обязательно <i>nie</i>: <i>Nigdy nie jem śniadania.</i></p>`,
      listening: {
        title: 'Dzień Marka',
        script: `— Marek, o której wstajesz?
  — W tygodniu zawsze wstaję o szóstej. Szybko się myję, ubieram się i jem śniadanie.
  — Tak wcześnie? O której zaczynasz pracę?
  — Pracuję od siódmej do piętnastej. Po pracy zwykle idę na siłownię.
  — A wieczorem?
  — Gotuję kolację, czasami oglądam film. Kładę się spać o dziesiątej.
  — A w weekend?
  — W weekend nigdy nie wstaję przed dziewiątą!`,
      },
      vocab: [['wstawać', 'вставать'], ['budzić się', 'просыпаться'], ['myć się', 'умываться'], ['ubierać się', 'одеваться'], ['śniadanie', 'завтрак'], ['obiad', 'обед'], ['kolacja', 'ужин'], ['kłaść się spać', 'ложиться спать'], ['zawsze', 'всегда'], ['zwykle', 'обычно'], ['rzadko', 'редко'], ['nigdy', 'никогда']],
      exercises: [
        ch('O której Marek wstaje w tygodniu?', ['o szóstej', 'o siódmej', 'o dziewiątej'], 0, L('«W tygodniu zawsze wstaję o szóstej». O siódmej он начинает работу.'), 'S'),
        ch('Co Marek zwykle robi po pracy?', ['gotuje obiad', 'idzie na siłownię', 'śpi'], 1, L('«Po pracy zwykle idę na siłownię».'), 'S'),
        gap('Rano myję ___ i ubieram się.', 'się', X('a2-03-reflexive', 'myć się — возвратный глагол: (ja) myję się.')),
        ch('Wieczorem dzieci ___ spać o dziewiątej.', ['kładą się', 'kładzie się', 'kładę się'], 0, X('a2-03-reflexive', 'kłaść się: ja kładę się, on kładzie się, oni kładą się.')),
        ch('Zaczynam pracę ___.', ['o ósmej', 'w ósmej', 'na ósmą'], 0, X('a2-03-time', 'О которой? — o + порядковое числительное ж.р.: o ósmej.')),
        gap('Lekcja jest od dziewiątej do ___ (11:00).', 'jedenastej', X('a2-03-time', 'od … do … + dopełniacz: od dziewiątej do jedenastej.')),
        ch('8:30 to po polsku:', ['wpół do ósmej', 'wpół do dziewiątej', 'dziewiąta trzydzieści'], 1, X('a2-03-time', 'wpół do dziewiątej — «половина девятого», то есть 8:30. Можно сказать и «ósma trzydzieści».')),
        ch('W weekend ___ nie pracuję.', ['zawsze', 'nigdy', 'często'], 1, X('a2-03-freq', 'nigdy требует отрицания nie: Nigdy nie pracuję.')),
        match('Соедините время и запись', [['kwadrans po ósmej', '8:15'], ['wpół do dziesiątej', '9:30'], ['dwunasta', '12:00'], ['siedemnasta czterdzieści', '17:40'], ['za kwadrans siódma', '6:45']], X('a2-03-time', 'kwadrans = 15 минут; wpół do… = половина следующего часа.')),
      ],
      resources: [yt('godziny po polsku'), yt('czasowniki zwrotne polski')],
      homework: [
        hw.write('Опишите свой обычный будний день (60–80 слов): во сколько встаёте, что делаете утром, на работе или учёбе и вечером. Используйте 4 возвратных глагола.', 60, ['Есть время: o siódmej, od … do …', 'Есть zawsze / zwykle / czasami / nigdy nie', 'Возвратные глаголы с się']),
        hw.speak('Расскажите вслух, как проходит ваш выходной день (1 минута).', 60),
      ],
    });
  
    // =================================================================== 4
    lesson({
      parts: ['G', 'S'],
      title: 'Na zakupach', ru: 'Покупки; biernik ед.ч.; dopełniacz после слов количества; сотни и цены (złoty / złote / złotych)', theme: 'Zakupy',
      theory: `
  <p><b>Что покупаем — biernik:</b> ж.р. <i>-a → -ę</i>: kawa → <i>kawę</i>, woda → <i>wodę</i>, kiełbasa → <i>kiełbasę</i>. Неодушевлённые м.р. и ср.р. не меняются: <i>chleb, ser, mleko, masło</i>. Одушевлённые м.р. → <i>-a</i>: kurczak → <i>kurczaka</i>.</p>
  <p><b>Сколько — dopełniacz:</b> <i>kilo jabłek, pół kilo sera, butelka wody, karton mleka, litr soku, puszka pomidorów, dziesięć jajek, trochę cukru</i>.</p>
  <p><b>Сотни:</b> sto, dwieście, trzysta, czterysta, pięćset, sześćset, siedemset, osiemset, dziewięćset, tysiąc.</p>
  <table class="t"><tr><th>1</th><td>jeden złoty, jeden grosz</td></tr><tr><th>2, 3, 4 (22–24, 32–34…)</th><td>dwa złote, trzy grosze</td></tr><tr><th>5–21, 25–31…</th><td>pięć złotych, dwadzieścia groszy</td></tr></table>
  <p><b>В магазине:</b> <i>Poproszę… · Coś jeszcze? · Ile płacę? · Ile kosztuje ten ser? · Czy mogę zapłacić kartą? · Gotówką.</i></p>`,
      listening: {
        title: 'W sklepie',
        script: `— Dzień dobry, co dla pani?
  — Dzień dobry. Poproszę kilo jabłek i pół kilo pomidorów.
  — Proszę bardzo. Coś jeszcze?
  — Tak, butelkę wody mineralnej i chleb.
  — Jasny czy ciemny?
  — Ciemny, poproszę. Ile płacę?
  — Razem dwadzieścia trzy złote pięćdziesiąt groszy.
  — Czy mogę zapłacić kartą?
  — Oczywiście.`,
      },
      vocab: [['kilo', 'килограмм'], ['pół kilo', 'полкило'], ['butelka', 'бутылка'], ['karton', 'пакет, коробка'], ['puszka', 'банка (жестяная)'], ['paczka', 'пачка'], ['płacić', 'платить'], ['kosztować', 'стоить'], ['kartą', 'картой'], ['gotówką', 'наличными'], ['reszta', 'сдача'], ['koszyk', 'корзина']],
      exercises: [
        ch('Ile pomidorów kupuje klientka?', ['kilo', 'pół kilo', 'dwa kilo'], 1, L('«kilo jabłek i pół kilo pomidorów» — kilo относится к яблокам.'), 'S'),
        ch('Ile płaci klientka?', ['23,50 zł', '32,50 zł', '20,50 zł'], 0, L('«dwadzieścia trzy złote pięćdziesiąt groszy» = 23,50 zł.'), 'S'),
        ch('Poproszę ___.', ['kawa', 'kawę', 'kawy'], 1, X('a2-04-acc', 'poprosić (что?) → biernik; ж.р. -a → -ę: kawę.')),
        ch('Kupuję ___ i masło.', ['chleb', 'chleba', 'chlebem'], 0, X('a2-04-acc', 'Неодушевлённый м.р. в biernik не меняется: chleb.')),
        gap('Poproszę kilo ___ (jabłka).', 'jabłek', X('a2-04-qty', 'После kilo — dopełniacz мн.ч.: jabłka → jabłek.')),
        gap('Poproszę butelkę ___ (woda).', 'wody', X('a2-04-qty', 'butelka (чего?) → dopełniacz: woda → wody.')),
        ch('To kosztuje dwadzieścia dwa ___.', ['złote', 'złotych', 'złoty'], 0, X('a2-04-price', '2, 3, 4 (и 22, 23, 24…) → złote; 5–21 → złotych; 1 → złoty.')),
        ch('Bilet kosztuje pięć ___.', ['złote', 'złotych', 'złoty'], 1, X('a2-04-price', 'От 5 → złotych.')),
        match('Соедините число и слово', [['200', 'dwieście'], ['300', 'trzysta'], ['500', 'pięćset'], ['900', 'dziewięćset'], ['1000', 'tysiąc']], X('a2-04-price', 'Сотни: sto, dwieście, trzysta, czterysta, pięćset … dziewięćset.')),
      ],
      resources: [yt('zakupy po polsku dialog'), yt('liczebniki polskie setki')],
      homework: [
        hw.write('Напишите SMS соседу или соседке (10–20 слов): попросите купить вам в магазине 3 продукта с количеством (kilo, butelka, karton).', 10, ['Есть «Czy możesz kupić…»', 'Слова меры + dopełniacz']),
        hw.speak('Разыграйте вслух диалог в магазине: поздоровайтесь, попросите 4 продукта, спросите цену и способ оплаты.', 60),
      ],
    });
  
    // =================================================================== 5
    lesson({
      parts: ['M', 'S', 'G'],
      title: 'W restauracji i kawiarni', ru: 'Заказ в ресторане и кафе; dopełniacz после отрицания (nie jem mięsa, nie ma zupy)', theme: 'Jedzenie na mieście',
      theory: `
  <p><b>Заказ:</b> <i>Poproszę zupę pomidorową. · Dla mnie kawa z mlekiem. · Na deser szarlotka. · Co pan / pani poleca? · Czy są dania wegetariańskie? · Poproszę rachunek. · Czy mogę zapłacić kartą?</i> Официант: <i>Co podać? · Coś do picia? · Smacznego!</i></p>
  <p><b>Dopełniacz после отрицания:</b> если глагол требует biernik, при <i>nie</i> ставим dopełniacz:</p>
  <table class="t"><tr><th>Утверждение (biernik)</th><th>Отрицание (dopełniacz)</th></tr>
  <tr><td>Jem mięso.</td><td>Nie jem mięsa.</td></tr>
  <tr><td>Piję kawę.</td><td>Nie piję kawy.</td></tr>
  <tr><td>Mam czas.</td><td>Nie mam czasu.</td></tr>
  <tr><td>Jest zupa pomidorowa.</td><td>Nie ma zupy pomidorowej.</td></tr></table>
  <p>Прилагательное тоже в dopełniacz: <i>nie piję czarnej kawy, nie ma zupy pomidorowej</i>.</p>`,
      listening: {
        title: 'W restauracji',
        script: `— Dzień dobry, czy ten stolik jest wolny?
  — Tak, proszę bardzo. Oto menu.
  — Czy są dania wegetariańskie? Nie jem mięsa.
  — Tak, polecam pierogi ruskie albo naleśniki ze szpinakiem.
  — To poproszę pierogi. A na deser szarlotkę.
  — A do picia?
  — Dla mnie sok pomarańczowy. Nie piję kawy wieczorem.
  — Dobrze. Dziękuję.`,
      },
      vocab: [['stolik', 'столик'], ['menu', 'меню'], ['kelner', 'официант'], ['zamawiać', 'заказывать'], ['rachunek', 'счёт'], ['napój', 'напиток'], ['deser', 'десерт'], ['danie', 'блюдо'], ['wegetariański', 'вегетарианский'], ['polecać', 'рекомендовать'], ['Smacznego!', 'Приятного аппетита!'], ['głodny', 'голодный']],
      exercises: [
        ch('Dlaczego klient pyta o dania wegetariańskie?', ['bo jest głodny', 'bo nie je mięsa', 'bo nie ma pieniędzy'], 1, L('«Czy są dania wegetariańskie? Nie jem mięsa».'), 'S'),
        ch('Co klient pije?', ['kawę', 'herbatę', 'sok pomarańczowy'], 2, L('«Dla mnie sok pomarańczowy. Nie piję kawy wieczorem».'), 'S'),
        ch('Nie jem ___.', ['mięso', 'mięsa', 'mięsem'], 1, X('a2-05-neg', 'После отрицания biernik → dopełniacz: jem mięso → nie jem mięsa.')),
        gap('Nie piję ___ (kawa).', 'kawy', X('a2-05-neg', 'nie pić (чего?) → dopełniacz: kawy.')),
        gap('Dzisiaj nie ma ___ (zupa pomidorowa).', 'zupy pomidorowej', X('a2-05-neg', 'nie ma + dopełniacz: zupa pomidorowa → zupy pomidorowej.')),
        ch('Poproszę ___, chcę zapłacić.', ['rachunek', 'rachunku', 'menu'], 0, X('a2-05-order', 'Poproszę rachunek — «принесите, пожалуйста, счёт».')),
        ch('Kelner mówi przed jedzeniem:', ['Na zdrowie!', 'Smacznego!', 'Dziękuję!'], 1, X('a2-05-order', 'Smacznego! — «приятного аппетита». Na zdrowie! говорят, поднимая бокал.')),
        ch('___ mnie herbata z cytryną.', ['Dla', 'Do', 'Na'], 0, X('a2-05-order', 'При заказе: Dla mnie… — «мне…».')),
        match('Соедините реплики', [['Czy ten stolik jest wolny?', 'Tak, proszę usiąść.'], ['Co pan poleca?', 'Polecam pierogi.'], ['Czy mogę zapłacić kartą?', 'Oczywiście.'], ['Coś do picia?', 'Wodę mineralną.']], X('a2-05-order', 'Типичные реплики в ресторане.')),
      ],
      resources: [yt('w restauracji po polsku dialog'), yt('dopełniacz po negacji')],
      homework: [
        hw.write('Напишите SMS другу (10–20 слов): пригласите его в кафе — где и во сколько встретиться.', 10, ['Есть место и время', 'Есть вопрос: Masz czas?']),
        hw.speak('Разыграйте вслух заказ в ресторане: спросите о вегетарианских блюдах, закажите обед и напиток, попросите счёт.', 90),
      ],
    });
  
    // =================================================================== 6
    lesson({
      parts: ['G', 'S', 'C'],
      title: 'Moje mieszkanie', ru: 'Квартира и комнаты; miejscownik ед.ч. (w kuchni, na stole, przy oknie); объявления о сдаче жилья', theme: 'Mieszkanie',
      theory: `
  <p><b>Где? — miejscownik</b> после предлогов <i>w, na, przy, o, po</i>:</p>
  <table class="t"><tr><th>Mianownik</th><th>Miejscownik</th><th>Что происходит</th></tr>
  <tr><td>stół</td><td>na stole</td><td>ó → o, ł → l, окончание -e</td></tr>
  <tr><td>okno</td><td>przy oknie</td><td>n → ni, -e</td></tr>
  <tr><td>szafa</td><td>w szafie</td><td>f → fi, -e</td></tr>
  <tr><td>łazienka</td><td>w łazience</td><td>k → c, -e</td></tr>
  <tr><td>biurko, pokój</td><td>na biurku, w pokoju</td><td>после k, g, ch и мягких — -u</td></tr>
  <tr><td>kuchnia, mieszkanie</td><td>w kuchni, w mieszkaniu</td><td>мягкая основа: ж.р. -i, ср.р. -u</td></tr></table>
  <p>Исключение: <i>dom → w domu</i>. Прилагательное: <i>w dużym pokoju, w małej kuchni</i>.</p>
  <p><b>Объявления:</b> <i>Wynajmę mieszkanie: 2 pokoje, 45 m², trzecie piętro, umeblowane, blisko metra. Czynsz 2000 zł + opłaty.</i> wynajmę — сдам, szukam — ищу, opłaty — коммунальные платежи.</p>`,
      listening: {
        title: 'Telefon w sprawie ogłoszenia',
        script: `— Dzień dobry, dzwonię w sprawie ogłoszenia. Czy mieszkanie jest jeszcze wolne?
  — Tak. To dwa pokoje z kuchnią i łazienką na trzecim piętrze.
  — Czy jest balkon?
  — Tak, jest mały balkon w salonie. W sypialni jest duża szafa.
  — A czy mieszkanie jest umeblowane?
  — Tak, w kuchni są nowe meble, a w salonie jest kanapa i stół.
  — Ile kosztuje miesięcznie?
  — Dwa tysiące złotych plus opłaty.`,
      },
      vocab: [['pokój', 'комната'], ['salon', 'гостиная'], ['sypialnia', 'спальня'], ['kuchnia', 'кухня'], ['łazienka', 'ванная'], ['piętro', 'этаж'], ['balkon', 'балкон'], ['meble', 'мебель'], ['szafa', 'шкаф'], ['wynająć', 'снять или сдать (жильё)'], ['ogłoszenie', 'объявление'], ['opłaty', 'коммунальные платежи']],
      exercises: [
        ch('Na którym piętrze jest mieszkanie?', ['na drugim', 'na trzecim', 'na czwartym'], 1, L('«na trzecim piętrze».'), 'S'),
        ch('Gdzie jest balkon?', ['w sypialni', 'w kuchni', 'w salonie'], 2, L('«jest mały balkon w salonie». В спальне — шкаф.'), 'S'),
        ch('Książka leży na ___.', ['stół', 'stole', 'stołu'], 1, X('a2-06-loc', 'na + miejscownik: stół → na stole (ó → o, ł → l).')),
        gap('Gotuję obiad w ___ (kuchnia).', 'kuchni', X('a2-06-loc', 'kuchnia → w kuchni (мягкая основа, ж.р. → -i).')),
        gap('Pralka jest w ___ (łazienka).', 'łazience', X('a2-06-loc', 'k → c: łazienka → w łazience.')),
        ch('Biurko stoi przy ___.', ['okno', 'oknie', 'okna'], 1, X('a2-06-loc', 'przy + miejscownik: okno → przy oknie.')),
        ch('Mieszkam w dużym ___.', ['mieszkaniu', 'mieszkanie', 'mieszkania'], 0, X('a2-06-loc', 'w + miejscownik: mieszkanie → w mieszkaniu; прилагательное: w dużym.')),
        ch('W ogłoszeniu słowo «umeblowane» znaczy, że w mieszkaniu ___.', ['są meble', 'nie ma mebli', 'jest balkon'], 0, X('a2-06-flat', 'umeblowany = с мебелью (meble).'), 'C'),
        match('Где это обычно стоит?', [['łóżko', 'w sypialni'], ['wanna', 'w łazience'], ['lodówka', 'w kuchni'], ['kanapa', 'w salonie']], X('a2-06-flat', 'Комнаты после w — в miejscowniku: w sypialni, w łazience, w kuchni, w salonie.')),
      ],
      resources: [yt('miejscownik po polsku'), yt('mieszkanie po polsku słownictwo')],
      homework: [
        hw.write('Опишите свою квартиру или комнату (60–80 слов): сколько комнат, что где стоит (w, na, przy + miejscownik), что вам нравится.', 60, ['5 предлогов места с miejscownikiem', 'Есть оценка: podoba mi się…']),
        hw.speak('Позвоните вслух по объявлению: спросите об этаже, балконе, мебели и цене.', 60),
      ],
    });
  
    // =================================================================== 7
    lesson({
      parts: ['G', 'S', 'M'],
      title: 'Jak dojść do…?', ru: 'Как пройти; повелительное наклонение (idź, skręć, proszę iść); предлоги места + narzędnik и dopełniacz', theme: 'W mieście',
      theory: `
  <p><b>Спросить дорогу:</b> <i>Przepraszam, jak dojść do muzeum? · Gdzie jest najbliższa apteka? · Czy to daleko?</i></p>
  <p><b>Повелительное наклонение</b></p>
  <table class="t"><tr><th>Инфинитив</th><th>ty</th><th>wy</th><th>Вежливо (pan / pani)</th></tr>
  <tr><td>iść</td><td>idź</td><td>idźcie</td><td>proszę iść</td></tr>
  <tr><td>jechać</td><td>jedź</td><td>jedźcie</td><td>proszę jechać</td></tr>
  <tr><td>skręcić</td><td>skręć</td><td>skręćcie</td><td>proszę skręcić</td></tr>
  <tr><td>przejść</td><td>przejdź</td><td>przejdźcie</td><td>proszę przejść</td></tr></table>
  <p><b>Направления:</b> prosto, w lewo, w prawo, na rogu, na skrzyżowaniu, do końca ulicy, przez most (<i>przez</i> + biernik), po lewej / prawej stronie.</p>
  <p><b>Где находится:</b> + narzędnik: <i>przed kinem, za domem, nad rzeką, pod mostem, między bankiem a pocztą</i>. + dopełniacz: <i>obok banku, naprzeciwko dworca, koło parku, blisko centrum, daleko od centrum</i>.</p>`,
      listening: {
        title: 'Na ulicy',
        script: `— Przepraszam, jak dojść do muzeum?
  — To niedaleko. Proszę iść prosto do skrzyżowania, a potem skręcić w prawo.
  — W prawo, dobrze. A potem?
  — Proszę przejść przez most. Muzeum jest po lewej stronie, naprzeciwko kościoła.
  — Czy to daleko?
  — Nie, około dziesięciu minut pieszo.
  — Dziękuję bardzo!
  — Nie ma za co.`,
      },
      vocab: [['prosto', 'прямо'], ['w lewo', 'налево'], ['w prawo', 'направо'], ['skrzyżowanie', 'перекрёсток'], ['róg', 'угол'], ['most', 'мост'], ['skręcić', 'повернуть'], ['przejść', 'перейти'], ['naprzeciwko', 'напротив'], ['obok', 'рядом с'], ['daleko', 'далеко'], ['niedaleko', 'недалеко']],
      exercises: [
        ch('Gdzie trzeba skręcić?', ['w lewo', 'w prawo', 'nigdzie'], 1, L('«do skrzyżowania, a potem skręcić w prawo».'), 'S'),
        ch('Gdzie jest muzeum?', ['obok mostu', 'naprzeciwko kościoła', 'za kościołem'], 1, L('«Muzeum jest po lewej stronie, naprzeciwko kościoła».'), 'S'),
        gap('(ty) ___ (skręcić) w lewo na rogu.', 'skręć', X('a2-07-imp', 'skręcić → (ty) skręć!')),
        ch('Proszę ___ prosto.', ['idź', 'iść', 'idzie'], 1, X('a2-07-imp', 'Вежливо: proszę + инфинитив: Proszę iść prosto.')),
        ch('Spotkajmy się przed ___.', ['kino', 'kinem', 'kina'], 1, X('a2-07-place', 'przed + narzędnik: kino → przed kinem.')),
        gap('Bank jest obok ___ (poczta).', 'poczty', X('a2-07-place', 'obok + dopełniacz: poczta → obok poczty.')),
        ch('Samochód stoi za ___.', ['domem', 'domu', 'dom'], 0, X('a2-07-place', 'za (где?) + narzędnik: za domem.')),
        gap('Apteka jest między bankiem a ___ (sklep).', 'sklepem', X('a2-07-place', 'między … a … + narzędnik: sklep → sklepem.')),
        match('Соедините инфинитив и повелительную форму (ty)', [['iść', 'idź'], ['jechać', 'jedź'], ['przejść', 'przejdź'], ['skręcić', 'skręć'], ['zapytać', 'zapytaj']], X('a2-07-imp', 'Повелительное наклонение, 2-е лицо ед.ч.')),
      ],
      resources: [yt('jak dojść do po polsku'), yt('tryb rozkazujący polski')],
      homework: [
        hw.write('Напишите другу SMS (около 20 слов), как дойти от остановки до вашего дома: используйте prosto, skręć, obok, naprzeciwko.', 15, ['Есть повелительное наклонение', 'Есть 2 предлога места']),
        hw.speak('Объясните вслух дорогу от вашего дома до ближайшего магазина (1 минута).', 60),
      ],
    });
  
    // =================================================================== 8
    lesson({
      parts: ['G', 'S', 'C'],
      title: 'W podróży', ru: 'Вокзал и билеты; глаголы движения (iść / jechać, chodzić / jeździć); транспорт в narzędniku; надписи', theme: 'Podróże i transport',
      theory: `
  <p><b>Пешком</b> — iść / chodzić, <b>на транспорте</b> — jechać / jeździć. Сейчас, в одну сторону: <i>idę, jadę</i>. Регулярно: <i>chodzę, jeżdżę</i>.</p>
  <table class="t"><tr><th></th><th>jechać (сейчас)</th><th>jeździć (регулярно)</th></tr>
  <tr><td>ja</td><td>jadę</td><td>jeżdżę</td></tr><tr><td>ty</td><td>jedziesz</td><td>jeździsz</td></tr>
  <tr><td>on, ona</td><td>jedzie</td><td>jeździ</td></tr><tr><td>my</td><td>jedziemy</td><td>jeździmy</td></tr>
  <tr><td>wy</td><td>jedziecie</td><td>jeździcie</td></tr><tr><td>oni</td><td>jadą</td><td>jeżdżą</td></tr></table>
  <p><b>На чём — narzędnik:</b> <i>jadę autobusem, tramwajem, pociągiem, samochodem, metrem, taksówką; lecę samolotem</i>. Велосипед: <i>rowerem</i> или <i>na rowerze</i>.</p>
  <p><b>В кассе:</b> <i>Poproszę bilet do Torunia. · W jedną stronę czy powrotny? · Normalny czy ulgowy? · Z którego peronu odjeżdża pociąg?</i></p>
  <p><b>Надписи</b> (задание на чтение на экзамене A2): <i>Kasy czynne 6.00–22.00</i> — кассы работают; <i>Nieczynne</i> — не работает; <i>Proszę nie wchodzić</i> — входить нельзя; <i>Wejście / Wyjście</i>; <i>Wyjście awaryjne</i> — запасной выход; <i>Zakaz palenia</i> — курить запрещено.</p>`,
      listening: {
        title: 'W kasie biletowej',
        script: `— Dzień dobry, poproszę bilet do Torunia.
  — W jedną stronę czy powrotny?
  — Powrotny, na dzisiaj.
  — Normalny czy ulgowy?
  — Ulgowy, jestem studentką. O której jest pociąg?
  — Najbliższy pociąg odjeżdża o czternastej dwadzieścia z peronu drugiego.
  — Dziękuję. Ile płacę?
  — Czterdzieści osiem złotych.`,
      },
      vocab: [['dworzec', 'вокзал'], ['peron', 'платформа'], ['bilet ulgowy', 'льготный билет'], ['w jedną stronę', 'в одну сторону'], ['powrotny', 'туда и обратно (о билете)'], ['odjazd', 'отправление'], ['przyjazd', 'прибытие'], ['opóźnienie', 'опоздание, задержка'], ['lotnisko', 'аэропорт'], ['jeździć', 'ездить (регулярно)'], ['pasażer', 'пассажир'], ['bagaż', 'багаж']],
      exercises: [
        ch('Jaki bilet kupuje pasażerka?', ['normalny w jedną stronę', 'ulgowy powrotny', 'normalny powrotny'], 1, L('«Powrotny, na dzisiaj» и «Ulgowy, jestem studentką».'), 'S'),
        ch('Z którego peronu odjeżdża pociąg?', ['z pierwszego', 'z drugiego', 'z czwartego'], 1, L('«z peronu drugiego».'), 'S'),
        ch('Codziennie ___ do pracy tramwajem.', ['jadę', 'jeżdżę', 'idę'], 1, X('a2-08-motion', 'Регулярно (codziennie) и на транспорте → jeździć: jeżdżę.')),
        ch('Teraz ___ do sklepu, wrócę za dziesięć minut.', ['idę', 'chodzę', 'jeżdżę'], 0, X('a2-08-motion', 'Сейчас, пешком, в одну сторону → iść: idę.')),
        gap('Jadę do Krakowa ___ (pociąg).', 'pociągiem', X('a2-08-transport', 'На чём едем → narzędnik: pociąg → pociągiem.')),
        gap('Oni ___ (jechać) na wakacje samochodem.', 'jadą', X('a2-08-motion', 'jechać: ja jadę, oni jadą.')),
        ch('Napis «Nieczynne» oznacza, że', ['jest otwarte', 'nie działa, jest zamknięte', 'trzeba czekać'], 1, X('a2-08-signs', 'nieczynny = не работает, закрыт.'), 'C'),
        ch('Napis «Proszę nie wchodzić» oznacza, że', ['wolno wejść', 'nie wolno wejść', 'trzeba zapukać'], 1, X('a2-08-signs', 'nie wchodzić = не входить, то есть входить нельзя.'), 'C'),
        match('Где можно прочитать эту надпись?', [['Kasy czynne 6.00–22.00', 'na dworcu'], ['Odprawa bagażowa', 'na lotnisku'], ['Przymierzalnia', 'w sklepie z ubraniami'], ['Zakaz kąpieli', 'nad jeziorem']], X('a2-08-signs', 'Как в задании экзамена: подумайте, где такая надпись нужна.'), 'C'),
      ],
      resources: [yt('na dworcu po polsku dialog'), yt('iść jechać chodzić jeździć')],
      homework: [
        hw.write('Напишите сообщение другу (20–30 слов): когда и на чём вы приезжаете и во сколько вас встречать на вокзале.', 20, ['Есть транспорт в narzędniku', 'Есть время прибытия']),
        hw.speak('Купите вслух билет в кассе: куда, туда и обратно или в одну сторону, льготный или нормальный, во сколько поезд.', 60),
      ],
    });
  
    // =================================================================== 9
    lesson({
      parts: ['G', 'S', 'M'],
      title: 'Co robiłeś w weekend?', ru: 'Прошлые выходные; прошедшее время (-łem / -łam, -liśmy / -łyśmy, -li / -ły)', theme: 'Weekend',
      theory: `
  <p><b>Прошедшее время:</b> основа инфинитива + <i>-ł-</i> + окончание лица. Местоимение обычно не нужно: <i>Wczoraj czytałam.</i></p>
  <table class="t"><tr><th></th><th>мужчина / группа с мужчиной</th><th>женщина / группа без мужчин</th></tr>
  <tr><td>ja</td><td>robiłem</td><td>robiłam</td></tr>
  <tr><td>ty</td><td>robiłeś</td><td>robiłaś</td></tr>
  <tr><td>on / ona / ono</td><td>robił</td><td>robiła / robiło</td></tr>
  <tr><td>my</td><td>robiliśmy</td><td>robiłyśmy</td></tr>
  <tr><td>wy</td><td>robiliście</td><td>robiłyście</td></tr>
  <tr><td>oni / one</td><td>robili</td><td>robiły</td></tr></table>
  <p><b>-eć → -iał-, -ieli:</b> mieć → <i>miałem, mieliśmy</i>; widzieć → <i>widziałam, widzieli</i>.</p>
  <p><b>Когда:</b> wczoraj, przedwczoraj, w zeszły weekend, w sobotę, tydzień temu, rok temu.</p>`,
      listening: {
        title: 'Po weekendzie',
        script: `— Cześć Ania! Co robiłaś w weekend?
  — W sobotę sprzątałam mieszkanie, a potem oglądałam film z siostrą. A ty?
  — Ja w sobotę grałem w piłkę z kolegami. Wieczorem byliśmy w pubie.
  — A w niedzielę?
  — W niedzielę odwiedziłem rodziców. Mama ugotowała pyszny obiad.
  — My w niedzielę spacerowałyśmy po parku, bo była ładna pogoda.
  — Super. Ja wieczorem tylko czytałem książkę.`,
      },
      vocab: [['wczoraj', 'вчера'], ['przedwczoraj', 'позавчера'], ['w zeszły weekend', 'в прошлые выходные'], ['temu', 'назад'], ['sprzątać', 'убирать'], ['odwiedzić', 'навестить'], ['grać w piłkę', 'играть в футбол'], ['spacerować', 'гулять'], ['oglądać', 'смотреть'], ['odpoczywać', 'отдыхать'], ['nudzić się', 'скучать'], ['spotkać się', 'встретиться']],
      exercises: [
        ch('Co robiła Ania w sobotę?', ['grała w piłkę', 'sprzątała i oglądała film', 'odwiedziła rodziców'], 1, L('«W sobotę sprzątałam mieszkanie, a potem oglądałam film».'), 'S'),
        ch('Kogo chłopak odwiedził w niedzielę?', ['siostrę', 'kolegów', 'rodziców'], 2, L('«W niedzielę odwiedziłem rodziców».'), 'S'),
        gap('Wczoraj (ja, ж.р.) ___ (czytać) książkę.', 'czytałam', X('a2-09-past', 'ja (ж.р.): czyta-ł-am → czytałam.')),
        gap('Wczoraj (ja, м.р.) ___ (pracować) do późna.', 'pracowałem', X('a2-09-past', 'ja (м.р.): pracowa-ł-em → pracowałem.')),
        ch('Moi rodzice ___ w kinie.', ['byli', 'były', 'był'], 0, X('a2-09-plural', 'Группа с мужчиной → -li: byli.')),
        ch('Moje siostry ___ w kinie.', ['byli', 'były', 'była'], 1, X('a2-09-plural', 'Только женщины → -ły: były.')),
        ch('(my, с мужчинами) ___ w piłkę.', ['Graliśmy', 'Grałyśmy', 'Grali'], 0, X('a2-09-plural', 'my, в группе есть мужчина → -liśmy: graliśmy.')),
        gap('Czy ty (м.р.) ___ (mieć) czas w sobotę?', 'miałeś', X('a2-09-past', 'mieć → miał-: ty (м.р.) miałeś.')),
        match('Соедините лицо и форму глагола robić', [['ja (ж.р.)', 'robiłam'], ['ty (м.р.)', 'robiłeś'], ['ona', 'robiła'], ['my (ж.р.)', 'robiłyśmy'], ['oni', 'robili']], X('a2-09-past', 'Окончания: -łem/-łam, -łeś/-łaś, -ł/-ła, -liśmy/-łyśmy, -li/-ły.')),
      ],
      resources: [yt('czas przeszły polski A2'), yt('co robiłeś w weekend po polsku')],
      homework: [
        hw.write('Опишите свои прошлые выходные (60–80 слов): что вы делали в субботу и в воскресенье, с кем, как было.', 60, ['8 глаголов в прошедшем времени', 'Есть формы мн.ч. (byliśmy / byłyśmy)']),
        hw.speak('Расскажите вслух, что вы делали вчера — с утра до вечера (1 минута).', 60),
      ],
    });
  
    // =================================================================== 10
    lesson({
      parts: ['P', 'G', 'S', 'M'],
      title: 'Wakacje', ru: 'Рассказ о каникулах; нерегулярное прошедшее время (szedł, jadł, mógł, wziął)', theme: 'Wakacje i urlop',
      theory: `
  <p><b>Нерегулярное прошедшее время</b> — формы нужно запомнить:</p>
  <table class="t"><tr><th>Инфинитив</th><th>on</th><th>ona</th><th>oni</th></tr>
  <tr><td>iść</td><td>szedł</td><td>szła</td><td>szli</td></tr>
  <tr><td>przyjść</td><td>przyszedł</td><td>przyszła</td><td>przyszli</td></tr>
  <tr><td>jeść</td><td>jadł</td><td>jadła</td><td>jedli</td></tr>
  <tr><td>móc</td><td>mógł</td><td>mogła</td><td>mogli</td></tr>
  <tr><td>wziąć</td><td>wziął</td><td>wzięła</td><td>wzięli</td></tr></table>
  <p>Окончания лица те же, что у обычных глаголов: <i>szłam, przyszedłem, jedliśmy, mogłaś</i>.</p>
  <p><b>Рассказ о каникулах</b> (письменное задание A2, около 90 слов): <i>Gdzie?</i> nad morzem, nad jeziorem, w górach, na wsi, za granicą. <i>Z kim?</i> z rodziną, z przyjaciółmi. <i>Gdzie mieszkałeś?</i> w hotelu, w pensjonacie, pod namiotem. <i>Co robiłeś?</i> zwiedzałem, pływałem, opalałem się. <i>Pogoda:</i> było ciepło, była ładna pogoda, padał deszcz.</p>`,
      listening: {
        title: 'Jak były wakacje?',
        script: `— Cześć Kasia! Jak były wakacje?
  — Fantastyczne! Byłam z mężem dwa tygodnie nad morzem, w Sopocie.
  — Gdzie mieszkaliście?
  — W małym pensjonacie blisko plaży. Codziennie jedliśmy świeże ryby.
  — A pogoda?
  — Przez pierwszy tydzień było gorąco, ale potem padał deszcz. Wtedy poszliśmy do muzeum w Gdańsku.
  — A ja nie mogłem pojechać na urlop, bo miałem dużo pracy.
  — Oj, szkoda!`,
      },
      vocab: [['wakacje', 'каникулы'], ['urlop', 'отпуск'], ['nad morzem', 'на море'], ['w górach', 'в горах'], ['za granicą', 'за границей'], ['plaża', 'пляж'], ['pensjonat', 'гостевой дом, пансионат'], ['namiot', 'палатка'], ['zwiedzać', 'осматривать (достопримечательности)'], ['opalać się', 'загорать'], ['pływać', 'плавать'], ['pogoda', 'погода']],
      exercises: [
        ch('Gdzie mieszkała Kasia na wakacjach?', ['w hotelu', 'w pensjonacie', 'pod namiotem'], 1, L('«W małym pensjonacie blisko plaży».'), 'S'),
        ch('Co robili, kiedy padał deszcz?', ['spali', 'poszli do muzeum', 'pływali'], 1, L('«potem padał deszcz. Wtedy poszliśmy do muzeum».'), 'S'),
        ch('Wczoraj on ___ do pracy pieszo.', ['szedł', 'szli', 'szła'], 0, X('a2-10-irr', 'iść → on szedł, ona szła, oni szli.')),
        gap('Na wakacjach (my, с мужчиной) ___ (jeść) dużo ryb.', 'jedliśmy', X('a2-10-irr', 'jeść → on jadł, но мн.ч. мужско-личн. jedli → my jedliśmy.')),
        ch('Niestety, ona nie ___ przyjść.', ['mógł', 'mogła', 'mogli'], 1, X('a2-10-irr', 'móc → on mógł, ona mogła, oni mogli.')),
        gap('Ona ___ (wziąć) parasol, bo padał deszcz.', 'wzięła', X('a2-10-irr', 'wziąć → on wziął, ona wzięła.')),
        ch('Byliśmy na wakacjach ___ morzem.', ['nad', 'w', 'na'], 0, X('a2-10-holiday', 'nad morzem, nad jeziorem — но w górach, za granicą.')),
        ch('W górach ___ bardzo zimno.', ['był', 'było', 'była'], 1, X('a2-10-holiday', 'Безличные фразы — средний род: było zimno, było ciepło. Но: była ładna pogoda, padał deszcz.')),
        match('Соедините инфинитив и форму «on»', [['iść', 'szedł'], ['jeść', 'jadł'], ['móc', 'mógł'], ['wziąć', 'wziął'], ['przyjść', 'przyszedł']], X('a2-10-irr', 'Нерегулярное прошедшее время — учите формы наизусть.')),
      ],
      resources: [yt('wakacje po polsku A2'), yt('czas przeszły czasowniki nieregularne polski')],
      homework: [
        hw.write('Опишите свои последние каникулы (около 90 слов): где вы были, с кем, где жили, что делали, какая была погода, понравилось ли вам.', 80, ['Есть ответы на все 5 вопросов задания', 'Есть нерегулярные формы: byłem/byłam, poszliśmy, jedliśmy', 'Есть оценка: podobało mi się']),
        hw.speak('Расскажите вслух о самой интересной поездке в вашей жизни (1–2 минуты).', 90),
      ],
    });

  // =================================================================== 11
    lesson({
      parts: ['G', 'S', 'P'],
      title: 'Plany na przyszłość', ru: 'Планы: будущее время (będę + инфинитив, простое будущее dk), mieć zamiar', theme: 'Plany',
      theory: `
  <p><b>Будущее время несовершенного вида</b> — będę + инфинитив (или форма на -ł): <i>Jutro będę pracować. · W lipcu będę odpoczywał(a).</i></p>
  <table class="t"><tr><th></th><th>być (будущее)</th><th>пример</th></tr>
  <tr><td>ja</td><td>będę</td><td>będę czytać</td></tr><tr><td>ty</td><td>będziesz</td><td>będziesz pracować</td></tr>
  <tr><td>on, ona, pan, pani</td><td>będzie</td><td>będzie spać</td></tr><tr><td>my</td><td>będziemy</td><td>będziemy mieszkać</td></tr>
  <tr><td>wy</td><td>będziecie</td><td>będziecie gotować</td></tr><tr><td>oni, one</td><td>będą</td><td>będą odpoczywać</td></tr></table>
  <p><b>Простое будущее совершенного вида</b> — глагол dk спрягается как настоящее время: <i>zrobić → zrobię, zrobisz, zrobi · pojechać → pojadę, pojedziesz, pojedzie · napisać → napiszę · kupić → kupię</i>. Ошибка: <s>będę zrobić</s>.</p>
  <p><b>Намерения:</b> <i>Mam zamiar studiować w Krakowie. · Planuję wyjazd do Włoch. · Chcę nauczyć się pływać.</i></p>
  <p><b>Когда?</b> jutro, pojutrze, w weekend, za tydzień, w przyszłym tygodniu, w przyszłym miesiącu, w przyszłym roku, za rok.</p>`,
      listening: {
        title: 'Wakacyjne plany',
        script: `— Co będziesz robić w wakacje, Kasiu?
  — W lipcu będę pracować w kawiarni, a w sierpniu pojadę nad morze.
  — Sama?
  — Nie, z siostrą. Mamy zamiar spać pod namiotem.
  — Super! A ja w przyszłym tygodniu zacznę kurs angielskiego.
  — Naprawdę? Gdzie?
  — W szkole językowej niedaleko dworca. Zajęcia będą dwa razy w tygodniu.`,
      },
      vocab: [['plan', 'план'], ['planować', 'планировать'], ['mieć zamiar', 'собираться (что-то сделать)'], ['przyszłość', 'будущее'], ['jutro', 'завтра'], ['pojutrze', 'послезавтра'], ['za tydzień', 'через неделю'], ['w przyszłym roku', 'в следующем году'], ['wyjazd', 'поездка, отъезд'], ['marzenie', 'мечта'], ['namiot', 'палатка'], ['kurs', 'курс']],
      exercises: [
        ch('Co Kasia będzie robić w lipcu?', ['odpoczywać nad morzem', 'pracować w kawiarni', 'uczyć się angielskiego'], 1, L('«W lipcu będę pracować w kawiarni» — на море она поедет в августе.'), 'S'),
        ch('Ile razy w tygodniu będą zajęcia kursu?', ['raz', 'dwa razy', 'codziennie'], 1, L('«Zajęcia będą dwa razy w tygodniu».'), 'S'),
        ch('Jutro ___ długo spać.', ['będę', 'jestem', 'byłem'], 0, X('a2-11-bede', 'Jutro → будущее: będę + инфинитив.')),
        gap('W przyszłym roku (my) ___ mieszkać w Gdańsku.', 'będziemy', X('a2-11-bede', 'my → będziemy + инфинитив.')),
        ch('Czy (ty) ___ jutro w domu?', ['będziesz', 'będzie', 'jesteś'], 0, X('a2-11-bede', 'ty → będziesz.')),
        gap('Wieczorem ___ (ja, napisać) e-mail do szefa.', 'napiszę', X('a2-11-dk', 'napisać (dk) → napiszę: простое будущее, без «będę».')),
        ch('W sobotę Tomek ___ do babci.', ['pojedzie', 'pojechał', 'pojechać'], 0, X('a2-11-dk', 'W sobotę (в будущем) → pojedzie: pojadę, pojedziesz, pojedzie.')),
        gap('Mam ___ kupić nowy rower.', 'zamiar', X('a2-11-zamiar', 'mieć zamiar + инфинитив = собираться.')),
        ch('Oni ___ zamiar wyjechać za granicę.', ['ma', 'mają', 'mamy'], 1, X('a2-11-zamiar', 'oni mają zamiar.')),
        match('Соедините', [['jutro', 'завтра'], ['pojutrze', 'послезавтра'], ['za tydzień', 'через неделю'], ['w przyszłym roku', 'в следующем году']], X('a2-11-bede', 'Слова будущего времени: jutro, pojutrze, za tydzień, w przyszłym roku.')),
      ],
      resources: [yt('czas przyszły polski A2'), yt('mieć zamiar po polsku')],
      homework: [
        hw.write('Напишите о своих планах на ближайшие выходные или каникулы (50–70 слов): куда поедете, с кем, что будете делать.', 50, ['Есть будущее с będę + инфинитив', 'Есть простое будущее dk (pojadę, zrobię)', 'Есть «mam zamiar»']),
        hw.speak('Расскажите вслух о планах на следующий год: работа или учёба, отдых, мечты. Используйте «będę…», «mam zamiar…», «pojadę…».', 90),
      ],
    });
  
    // =================================================================== 12
    lesson({
      parts: ['G', 'S'],
      title: 'Robiłem czy zrobiłem?', ru: 'Вид глагола: процесс (ndk) и результат (dk) в прошедшем и будущем времени', theme: 'Codzienne sprawy',
      theory: `
  <p>У большинства польских глаголов есть пара: <b>несовершенный вид (ndk)</b> и <b>совершенный (dk)</b> — как в русском «делать / сделать».</p>
  <table class="t"><tr><th>ndk — процесс, повтор</th><th>dk — результат, одно действие</th></tr>
  <tr><td>Codziennie czytam gazetę.</td><td>Wczoraj przeczytałem całą książkę.</td></tr>
  <tr><td>Długo pisałam list.</td><td>W końcu napisałam list.</td></tr>
  <tr><td>Kiedy gotowałam obiad, zadzwonił telefon.</td><td>Ugotowałam obiad i zjedliśmy.</td></tr>
  <tr><td>Jutro będę oglądać filmy cały wieczór.</td><td>Jutro obejrzę ten film.</td></tr></table>
  <p><b>Подсказки:</b> codziennie, często, zawsze, długo, przez godzinę → ndk; w końcu, już, raz, wczoraj o piątej → dk.</p>
  <p><b>Пары:</b> robić / zrobić, pisać / napisać, czytać / przeczytać, jeść / zjeść, pić / wypić, gotować / ugotować, dzwonić / zadzwonić, kupować / kupić, oglądać / obejrzeć.</p>
  <p>Помните: настоящее время есть только у ndk. <i>Przeczytam</i> — это будущее («прочитаю»).</p>`,
      listening: {
        title: 'Co robiłeś wczoraj?',
        script: `— Cześć, Marek! Co robiłeś wczoraj wieczorem?
  — Długo czytałem książkę, ale jej nie przeczytałem. Jest bardzo gruba.
  — A ja w końcu napisałam list motywacyjny!
  — Brawo! Wysłałaś go już?
  — Tak, rano. A potem przez godzinę gotowałam obiad dla rodziców.
  — Co ugotowałaś?
  — Zupę pomidorową. Wszyscy zjedli wszystko!`,
      },
      vocab: [['robić / zrobić', 'делать / сделать'], ['pisać / napisać', 'писать / написать'], ['czytać / przeczytać', 'читать / прочитать'], ['kupować / kupić', 'покупать / купить'], ['oglądać / obejrzeć', 'смотреть / посмотреть'], ['gotować / ugotować', 'готовить / приготовить'], ['jeść / zjeść', 'есть / съесть'], ['dzwonić / zadzwonić', 'звонить / позвонить'], ['w końcu', 'наконец'], ['już', 'уже'], ['jeszcze nie', 'ещё не'], ['list motywacyjny', 'сопроводительное письмо (к резюме)']],
      exercises: [
        ch('Czy Marek przeczytał książkę?', ['tak, całą', 'nie, czytał ją, ale nie skończył', 'nie czytał jej'], 1, L('«Długo czytałem książkę, ale jej nie przeczytałem» — czytałem = процесс, przeczytałem = результат.'), 'S'),
        ch('Co ugotowała dziewczyna?', ['zupę pomidorową', 'rybę z ziemniakami', 'pierogi'], 0, L('«Zupę pomidorową».'), 'S'),
        ch('Codziennie ___ gazetę.', ['czytam', 'przeczytam', 'przeczytałem'], 0, X('a2-12-ndk', 'codziennie — повтор → ndk; настоящее время есть только у ndk.')),
        ch('Wczoraj w końcu ___ ten film.', ['oglądałem', 'obejrzałem', 'oglądam'], 1, X('a2-12-dk', 'w końcu — результат → dk.')),
        ch('Przez dwie godziny ___ zadanie domowe.', ['robiłam', 'zrobiłam', 'zrobię'], 0, X('a2-12-ndk', 'przez dwie godziny — длительность → ndk.')),
        ch('Kiedy ___ obiad, zadzwonił telefon.', ['gotowałam', 'ugotowałam', 'ugotuję'], 0, X('a2-12-ndk', 'Фон (процесс), на который «наложилось» событие (zadzwonił) → ndk.')),
        ch('Czy już ___ ten list?', ['wysłałeś', 'wysyłałeś', 'wysyłasz'], 0, X('a2-12-dk', 'już — результат → dk: wysłać → wysłałeś.')),
        gap('Wczoraj ___ (ja, м.р., kupić) nowy telefon.', 'kupiłem', X('a2-12-dk', 'kupić (dk), прошедшее время, ja (м.р.) → kupiłem.')),
        gap('Jutro ___ (ja, zadzwonić) do mamy.', 'zadzwonię', X('a2-12-dk', 'dk в будущем: zadzwonić → zadzwonię.')),
        match('Найдите пару dk', [['pisać', 'napisać'], ['czytać', 'przeczytać'], ['oglądać', 'obejrzeć'], ['kupować', 'kupić'], ['jeść', 'zjeść']], X('a2-12-pairs', 'Обычно dk = приставка (na-, prze-, z-); бывает другая основа: oglądać → obejrzeć, kupować → kupić.')),
      ],
      resources: [yt('aspekt dokonany niedokonany polski'), yt('Polish verb aspect explained')],
      homework: [
        hw.write('Опишите вчерашний день (50–70 слов): что вы делали долго или регулярно (ndk) и что успели сделать (dk).', 50, ['Есть 3 глагола ndk', 'Есть 3 глагола dk', 'Есть «w końcu» или «już»']),
        hw.speak('Расскажите вслух, что вы сделали на этой неделе и что ещё не сделали («Już napisałem…, jeszcze nie kupiłam…»).', 60),
      ],
    });
  
    // =================================================================== 13
    lesson({
      parts: ['M', 'S', 'G'],
      title: 'U lekarza', ru: 'У врача и в аптеке: boli mnie…, местоимения в celowniku, musieć / powinien', theme: 'Zdrowie',
      theory: `
  <p><b>У врача:</b> <i>Co panu / pani dolega?</i> — Что вас беспокоит?</p>
  <table class="t"><tr><th>ед.ч. — boli</th><th>мн.ч. — bolą</th></tr>
  <tr><td>Boli mnie głowa / gardło / brzuch / ząb / ucho.</td><td>Bolą mnie zęby / oczy / uszy / nogi / plecy.</td></tr></table>
  <p>То, что болит, стоит в mianowniku. <i>Plecy</i> (спина) — только мн.ч.: <i>bolą mnie plecy</i>. Ещё: <i>Mam gorączkę, katar, kaszel. Jest mi niedobrze.</i></p>
  <p><b>Кому? (celownik местоимений):</b> ja → mi, ty → ci, on → mu, ona → jej, my → nam, wy → wam, oni → im. <i>Jest mi zimno. Co mu dolega?</i></p>
  <p><b>Надо и стоит:</b> musieć — muszę, musisz, musi, musimy, musicie, muszą + инфинитив. powinien — powinienem / powinnam, powinieneś / powinnaś, powinien / powinna: <i>Powinieneś odpocząć.</i></p>
  <p><b>В аптеке:</b> <i>Poproszę coś na ból głowy / na kaszel. · Czy ten lek jest bez recepty? · Jak to brać? — Dwa razy dziennie.</i></p>`,
      listening: {
        title: 'W gabinecie',
        script: `— Dzień dobry, panie doktorze.
  — Dzień dobry. Co pani dolega?
  — Od wczoraj boli mnie gardło i mam gorączkę.
  — Proszę otworzyć usta… Gardło jest czerwone. Czy boli panią też głowa?
  — Tak, trochę. I bardzo bolą mnie plecy.
  — To grypa. Musi pani zostać w domu trzy dni i dużo pić. Wypiszę pani receptę.
  — Dziękuję. Czy mogę dostać zwolnienie?
  — Oczywiście.`,
      },
      vocab: [['lekarz', 'врач'], ['pacjent / pacjentka', 'пациент / пациентка'], ['Co panu dolega?', 'Что вас беспокоит?'], ['boli mnie…', 'у меня болит…'], ['głowa', 'голова'], ['gardło', 'горло'], ['brzuch', 'живот'], ['plecy', 'спина'], ['gorączka', 'высокая температура'], ['kaszel', 'кашель'], ['recepta', 'рецепт'], ['apteka', 'аптека']],
      exercises: [
        ch('Co boli pacjentkę od wczoraj?', ['gardło', 'brzuch', 'ucho'], 0, L('«Od wczoraj boli mnie gardło».'), 'S'),
        ch('Co powiedział lekarz?', ['pacjentka może iść do pracy', 'pacjentka musi zostać w domu trzy dni', 'pacjentka nie potrzebuje leków'], 1, L('«Musi pani zostać w domu trzy dni i dużo pić».'), 'S'),
        ch('Boli mnie ___.', ['głowa', 'głowę', 'głowy'], 0, X('a2-13-boli', 'То, что болит, — в mianowniku: boli mnie głowa.')),
        ch('___ mnie zęby.', ['Boli', 'Bolą', 'Bolę'], 1, X('a2-13-boli', 'zęby — мн.ч. → bolą.')),
        ch('Bolą mnie ___.', ['plecy', 'plecu', 'plecach'], 0, X('a2-13-boli', 'plecy — только мн.ч.: bolą mnie plecy.')),
        gap('Jest ___ (ja) zimno.', 'mi', X('a2-13-celownik', 'Кому холодно? ja → mi: jest mi zimno.')),
        ch('Co ___ (on) dolega?', ['mu', 'go', 'on'], 0, X('a2-13-celownik', 'on → mu (celownik): Co mu dolega?')),
        gap('Masz gorączkę. ___ (ty, musieć) zostać w łóżku.', 'Musisz', X('a2-13-musiec', 'ty musisz + инфинитив.')),
        ch('(Ty, м.р.) ___ więcej spać.', ['Powinieneś', 'Powinnaś', 'Powinien'], 0, X('a2-13-musiec', 'ty (м.р.) powinieneś, ty (ж.р.) powinnaś, on powinien.')),
        gap('Poproszę coś ___ ból głowy.', 'na', X('a2-13-apteka', 'Лекарство от чего? — na + biernik: na ból głowy, na kaszel.')),
        match('Соедините', [['głowa', 'голова'], ['gardło', 'горло'], ['brzuch', 'живот'], ['ząb', 'зуб'], ['ucho', 'ухо']], X('a2-13-boli', 'Части тела: głowa, gardło, brzuch, ząb (мн.ч. zęby), ucho (мн.ч. uszy).')),
      ],
      resources: [yt('u lekarza po polsku dialog'), yt('w aptece po polsku')],
      homework: [
        hw.write('Напишите сообщение начальнику (30–40 слов): вы заболели, что у вас болит, когда вы были у врача и когда вернётесь на работу.', 30, ['Есть «boli mnie…» или «bolą mnie…»', 'Есть musieć или powinienem / powinnam']),
        hw.speak('Разыграйте разговор с врачом: опишите 3 симптома, ответьте на вопросы, спросите о лекарстве и больничном.', 90),
      ],
    });
  
    // =================================================================== 14
    lesson({
      parts: ['S', 'G', 'M'],
      title: 'Pogoda i pory roku', ru: 'Погода, времена года (zimą, latem), время суток, месяцы и даты', theme: 'Pogoda',
      theory: `
  <p><b>Jaka jest pogoda?</b> <i>Jest ciepło / zimno / gorąco / chłodno. Jest słonecznie / pochmurno. Pada deszcz / śnieg. Świeci słońce. Wieje wiatr.</i></p>
  <p><b>Градусы:</b> 1 stopień, 2–4 stopnie, 5+ stopni: <i>Jest dwadzieścia stopni. W nocy będzie minus pięć stopni.</i></p>
  <table class="t"><tr><th>Время года</th><th>Когда? (narzędnik)</th></tr>
  <tr><td>wiosna</td><td>wiosną</td></tr><tr><td>lato</td><td>latem</td></tr><tr><td>jesień</td><td>jesienią</td></tr><tr><td>zima</td><td>zimą</td></tr></table>
  <p><b>Время суток:</b> rano, w południe, po południu, wieczorem, w nocy.</p>
  <p><b>Месяцы — «в каком?»</b> w + miejscownik: w styczniu, w lutym, w marcu, w kwietniu, w maju, w czerwcu, w lipcu, w sierpniu, <b>we</b> wrześniu, w październiku, w listopadzie, w grudniu.</p>
  <p><b>Даты:</b> <i>Dzisiaj jest szesnasty maja</i> (какое число?) · <i>Urodziłam się szesnastego maja</i> (когда? — порядковое число в dopełniaczu).</p>`,
      listening: {
        title: 'Prognoza na jutro',
        script: `— Jaka będzie jutro pogoda w Krakowie?
  — Rano będzie pochmurno i chłodno, tylko osiem stopni.
  — A po południu?
  — Po południu będzie padać deszcz i będzie wiać silny wiatr.
  — Szkoda, chciałam iść w góry.
  — W weekend będzie lepiej: słonecznie i ciepło, nawet dwadzieścia stopni.
  — To pojadę w sobotę!`,
      },
      vocab: [['pogoda', 'погода'], ['słońce', 'солнце'], ['deszcz', 'дождь'], ['śnieg', 'снег'], ['wiatr', 'ветер'], ['chmura', 'туча, облако'], ['pochmurno', 'пасмурно'], ['słonecznie', 'солнечно'], ['stopień', 'градус'], ['wiosna', 'весна'], ['jesień', 'осень'], ['pora roku', 'время года']],
      exercises: [
        ch('Jaka będzie jutro pogoda rano?', ['słonecznie i ciepło', 'pochmurno i chłodno', 'będzie padać śnieg'], 1, L('«Rano będzie pochmurno i chłodno».'), 'S'),
        ch('Kiedy dziewczyna pojedzie w góry?', ['jutro rano', 'jutro po południu', 'w sobotę'], 2, L('«To pojadę w sobotę!» — в выходные будет тепло.'), 'S'),
        ch('Dzisiaj ___ deszcz.', ['pada', 'świeci', 'wieje'], 0, X('a2-14-pogoda', 'pada deszcz / śnieg; świeci słońce; wieje wiatr.')),
        ch('___ słońce i jest ciepło.', ['Świeci', 'Pada', 'Wieje'], 0, X('a2-14-pogoda', 'słońce świeci.')),
        ch('Jest bardzo zimno, minus dziesięć ___.', ['stopni', 'stopnie', 'stopień'], 0, X('a2-14-pogoda', '1 stopień, 2–4 stopnie, 5 и больше — stopni.')),
        ch('Lubię jeździć na nartach ___.', ['zima', 'zimą', 'zimie'], 1, X('a2-14-narz', 'Когда? — narzędnik: zimą, latem, wiosną, jesienią.')),
        gap('___ (lato) jeździmy nad morze.', 'Latem', X('a2-14-narz', 'lato → latem.')),
        gap('Moje urodziny są w ___ (maj).', 'maju', X('a2-14-daty', 'w + miejscownik: w maju.')),
        ch('Kiedy masz urodziny? — ___ marca.', ['Piętnasty', 'Piętnastego', 'Piętnastym'], 1, X('a2-14-daty', 'Когда? → порядковое число в dopełniaczu: piętnastego marca.')),
        match('Соедините месяц и форму «в …»', [['styczeń', 'w styczniu'], ['luty', 'w lutym'], ['wrzesień', 'we wrześniu'], ['listopad', 'w listopadzie'], ['grudzień', 'w grudniu']], X('a2-14-daty', 'w + miejscownik; перед «wrz-» — «we»: we wrześniu.')),
      ],
      resources: [yt('pogoda po polsku słownictwo'), yt('miesiące i daty po polsku')],
      homework: [
        hw.write('Напишите открытку другу из поездки (40–60 слов): где вы, какая погода, что вы делаете утром и вечером.', 40, ['Есть 2–3 выражения о погоде', 'Есть rano / wieczorem / latem']),
        hw.speak('Расскажите о любимом времени года: какая погода, что вы делаете (zimą…, latem…), почему вы его любите.', 90),
      ],
    });
  
    // =================================================================== 15
    lesson({
      parts: ['M', 'S', 'G'],
      title: 'Czas wolny', ru: 'Свободное время: interesować się + narzędnik, grać w / na, приглашение в кино', theme: 'Czas wolny i rozrywka',
      theory: `
  <p><b>Интересы:</b> <i>Interesuję się muzyką / sportem / historią</i> (interesować się + narzędnik). <i>Lubię czytać</i> (lubić + инфинитив) · <i>Lubię muzykę</i> (lubić + biernik).</p>
  <table class="t"><tr><th>grać w + biernik — игры, спорт</th><th>grać na + miejscownik — инструменты</th></tr>
  <tr><td>w piłkę, w tenisa, w szachy, w karty</td><td>na gitarze, na pianinie, na skrzypcach</td></tr></table>
  <p><b>Приглашение</b> (задание 3 устного экзамена A2): <i>Masz ochotę pójść do kina? · Może pójdziemy w sobotę na nową komedię? · Seans jest o dziewiętnastej. · Spotkajmy się przed kinem o wpół do siódmej.</i></p>
  <p><b>Ответы:</b> <i>Chętnie! · Świetny pomysł! · Niestety nie mogę, bo… · Może innym razem?</i></p>
  <p><b>Время:</b> o wpół do ósmej = 7.30 · kwadrans po szóstej = 6.15 · za kwadrans siódma = 6.45.</p>`,
      listening: {
        title: 'Idziemy do kina?',
        script: `— Cześć, Ania! Masz ochotę pójść ze mną do kina?
  — Chętnie! Na jaki film?
  — Na nową polską komedię. Podobno jest bardzo śmieszna.
  — Super. Kiedy?
  — W piątek. Seans jest o dwudziestej.
  — W piątek niestety nie mogę, mam lekcję gry na gitarze. Może w sobotę?
  — Dobrze, w sobotę też jest seans o dwudziestej. Spotkajmy się przed kinem o wpół do ósmej.
  — Świetnie, do zobaczenia!`,
      },
      vocab: [['czas wolny', 'свободное время'], ['hobby', 'хобби'], ['interesować się', 'интересоваться'], ['grać w piłkę', 'играть в мяч, в футбол'], ['grać na gitarze', 'играть на гитаре'], ['seans', 'сеанс'], ['komedia', 'комедия'], ['Masz ochotę…?', 'Хочешь…?'], ['chętnie', 'охотно, с удовольствием'], ['może innym razem', 'может, в другой раз'], ['spotkajmy się', 'давай встретимся'], ['bilet', 'билет']],
      exercises: [
        ch('Dlaczego Ania nie może iść do kina w piątek?', ['ma lekcję gry na gitarze', 'pracuje', 'nie lubi komedii'], 0, L('«W piątek niestety nie mogę, mam lekcję gry na gitarze».'), 'S'),
        ch('O której godzinie spotkają się przed kinem?', ['o 20.00', 'o 19.30', 'o 18.30'], 1, L('«o wpół do ósmej» — половина восьмого, то есть 19.30.'), 'S'),
        ch('Interesuję się ___.', ['muzyka', 'muzyką', 'muzykę'], 1, X('a2-15-interes', 'interesować się + narzędnik: muzyką.')),
        gap('Mój brat interesuje się ___ (sport).', 'sportem', X('a2-15-interes', 'sport → sportem (narzędnik).')),
        ch('Lubię ___ książki.', ['czytać', 'czytam', 'czytałem'], 0, X('a2-15-interes', 'lubić + инфинитив: lubię czytać.')),
        ch('W weekend gram ___ tenisa.', ['w', 'na', 'z'], 0, X('a2-15-grac', 'grać w + biernik — игры и спорт: w tenisa.')),
        ch('Moja córka gra na ___.', ['pianino', 'pianinie', 'pianina'], 1, X('a2-15-grac', 'grać na + miejscownik — инструменты: na pianinie.')),
        ch('— Masz ochotę pójść na koncert? — ___', ['Chętnie!', 'Smacznego!', 'Na zdrowie!'], 0, X('a2-15-zaproszenie', 'Согласие: Chętnie! / Świetny pomysł! «Smacznego» говорят за едой, «Na zdrowie» — тост или когда чихнули.')),
        gap('Spotkajmy się ___ kinem o siódmej.', 'przed', X('a2-15-zaproszenie', 'Место встречи: przed kinem (przed + narzędnik).')),
        match('Соедините время', [['o wpół do ósmej', '19.30'], ['o dwudziestej', '20.00'], ['kwadrans po szóstej', '18.15'], ['za kwadrans siódma', '18.45']], X('a2-15-zaproszenie', 'wpół do ósmej — половина восьмого; kwadrans po — четверть после; za kwadrans — без четверти.')),
      ],
      resources: [yt('zaproszenie do kina po polsku dialog'), yt('czas wolny po polsku A2')],
      homework: [
        hw.write('Напишите SMS другу (10–20 слов): пригласите его в кино — фильм, день, время и место встречи.', 10, ['Есть фильм, день, время и место', 'Есть «Masz ochotę…?» или «Może pójdziemy…?»']),
        hw.speak('Задание 3 устного экзамена A2: пригласите коллегу в кино — предложите фильм, дату, время и место встречи; ответьте, если он скажет «w piątek nie mogę».', 90),
      ],
    });
  
    // =================================================================== 16
    lesson({
      parts: ['C', 'S', 'G'],
      title: 'Praca', ru: 'Работа: профессии (być + narzędnik, pracować jako), место работы, объявление, анкета', theme: 'Praca i zawody',
      theory: `
  <p><b>Профессия:</b> <i>Kim jesteś z zawodu? — Jestem nauczycielem / lekarką</i> (być + narzędnik). Но: <i>Pracuję jako kierowca</i> (jako + mianownik).</p>
  <table class="t"><tr><th>м.р.</th><th>ж.р.</th><th>Где? (w / na + miejscownik)</th></tr>
  <tr><td>nauczyciel</td><td>nauczycielka</td><td>w szkole</td></tr>
  <tr><td>lekarz</td><td>lekarka</td><td>w szpitalu, w przychodni</td></tr>
  <tr><td>sprzedawca</td><td>sprzedawczyni</td><td>w sklepie</td></tr>
  <tr><td>kelner</td><td>kelnerka</td><td>w restauracji</td></tr>
  <tr><td>urzędnik</td><td>urzędniczka</td><td>w urzędzie, na poczcie</td></tr></table>
  <p><b>Объявление:</b> <i>Firma zatrudni kierowcę. Wymagania: prawo jazdy, doświadczenie, znajomość języka angielskiego. Oferujemy: umowę o pracę, dobrą pensję.</i></p>
  <p><b>Анкета</b> (задание V чтения A2): miejsce urodzenia, miejsce zamieszkania, wykształcenie (podstawowe / średnie / wyższe), zawód, miejsce pracy, stan cywilny (kawaler / żonaty; panna / zamężna). В анкете пишут именительный падеж: <i>Urodziłem się w Krakowie → miejsce urodzenia: Kraków.</i></p>`,
      listening: {
        title: 'Telefon w sprawie pracy',
        script: `— Dzień dobry, nazywam się Piotr Malinowski. Dzwonię w sprawie ogłoszenia.
  — Dzień dobry. Szukamy kierowcy. Ma pan prawo jazdy kategorii C?
  — Tak, mam. Od pięciu lat pracuję jako kierowca w firmie transportowej.
  — Dlaczego chce pan zmienić pracę?
  — Teraz pracuję w nocy, a chciałbym pracować w dzień.
  — Rozumiem. Zapraszam na rozmowę we wtorek o dziesiątej.
  — Dziękuję, na pewno będę.`,
      },
      vocab: [['praca', 'работа'], ['zawód', 'профессия'], ['pracować jako', 'работать кем-то'], ['szef / szefowa', 'начальник / начальница'], ['firma', 'фирма, компания'], ['ogłoszenie', 'объявление'], ['prawo jazdy', 'водительские права'], ['doświadczenie', 'опыт'], ['pensja', 'зарплата'], ['rozmowa kwalifikacyjna', 'собеседование'], ['wykształcenie', 'образование'], ['stan cywilny', 'семейное положение']],
      exercises: [
        ch('Kim jest z zawodu pan Piotr?', ['kierowcą', 'sprzedawcą', 'kelnerem'], 0, L('«Od pięciu lat pracuję jako kierowca».'), 'S'),
        ch('Dlaczego pan Piotr chce zmienić pracę?', ['bo zarabia za mało', 'bo pracuje w nocy', 'bo nie lubi szefa'], 1, L('«Teraz pracuję w nocy, a chciałbym pracować w dzień».'), 'S'),
        ch('Moja siostra jest ___.', ['lekarka', 'lekarką', 'lekarkę'], 1, X('a2-16-zawod', 'być + narzędnik: jest lekarką.')),
        gap('Mój tata jest ___ (inżynier).', 'inżynierem', X('a2-16-zawod', 'inżynier → inżynierem (narzędnik).')),
        ch('Pracuję jako ___.', ['kelner', 'kelnerem', 'kelnera'], 0, X('a2-16-pracowac', 'pracować jako + mianownik: jako kelner. Сравните: jestem kelnerem.')),
        gap('Ona pracuje w ___ (szpital).', 'szpitalu', X('a2-16-pracowac', 'w + miejscownik: w szpitalu.')),
        ch('Jan ma żonę. Jego stan cywilny:', ['kawaler', 'żonaty', 'zamężna'], 1, X('a2-16-ankieta', 'Мужчина с женой — żonaty, без жены — kawaler; женщина с мужем — zamężna, без мужа — panna.')),
        ch('«Skończyłam studia na uniwersytecie». Wykształcenie:', ['podstawowe', 'średnie', 'wyższe'], 2, X('a2-16-ankieta', 'Вуз → wykształcenie wyższe; школа — średnie.')),
        gap('«Urodziłem się w Krakowie». → Miejsce urodzenia: ___', 'Kraków', X('a2-16-ankieta', 'В анкете — именительный падеж: w Krakowie → Kraków.'), 'C'),
        match('Соедините профессии (м.р. — ж.р.)', [['nauczyciel', 'nauczycielka'], ['sprzedawca', 'sprzedawczyni'], ['kelner', 'kelnerka'], ['urzędnik', 'urzędniczka']], X('a2-16-zawod', 'Женские формы: -ka (nauczycielka, kelnerka), -czka (urzędniczka); sprzedawca → sprzedawczyni.')),
      ],
      resources: [yt('zawody po polsku A2'), yt('rozmowa kwalifikacyjna po polsku')],
      homework: [
        hw.write('Заполните анкету о себе по-польски (miejsce urodzenia, miejsce zamieszkania, wykształcenie, zawód, miejsce pracy, stan cywilny) и напишите о своей работе или учёбе (40–50 слов).', 40, ['Есть «jestem + narzędnik» или «pracuję jako…»', 'Есть «pracuję w + miejscownik»']),
        hw.speak('Задание 1 устного экзамена: расскажите о своей работе или учёбе — кем и где вы работаете, что вам нравится, а что нет.', 90),
      ],
    });
  
    // =================================================================== 17
    lesson({
      parts: ['M', 'S', 'G'],
      title: 'Na poczcie, w banku i w urzędzie', ru: 'Вежливые просьбы (chciałbym, czy mógłby pan…?), бланки, личные данные', theme: 'Usługi i urzędy',
      theory: `
  <p><b>Вежливое желание:</b> мужчина — <i>chciałbym</i>, женщина — <i>chciałabym</i> + инфинитив: <i>Chciałabym wysłać paczkę. · Chciałbym otworzyć konto.</i></p>
  <table class="t"><tr><th>Просьба к…</th><th>форма</th></tr>
  <tr><td>мужчине (pan)</td><td>Czy mógłby pan mi pomóc?</td></tr>
  <tr><td>женщине (pani)</td><td>Czy mogłaby pani powtórzyć?</td></tr>
  <tr><td>другу / подруге</td><td>Czy mógłbyś / mogłabyś…?</td></tr>
  <tr><td>разрешение</td><td>Czy mogę zapłacić kartą?</td></tr></table>
  <p><b>Poczta:</b> list polecony, paczka, znaczek, adres nadawcy / odbiorcy. <b>Bank:</b> konto, przelew, wpłacić / wypłacić pieniądze, bankomat. <b>Urząd:</b> formularz, wniosek, podpis, okienko.</p>
  <p><b>Бланк:</b> imię, nazwisko, data urodzenia, adres, numer telefonu, podpis. <i>Proszę wypełnić formularz drukowanymi literami.</i></p>`,
      listening: {
        title: 'Na poczcie',
        script: `— Dzień dobry. Chciałabym wysłać tę paczkę do Niemiec.
  — Dzień dobry. Proszę położyć paczkę na wadze… Dwa kilogramy. Priorytet czy zwykła?
  — Priorytet, proszę. Ile to kosztuje?
  — Osiemdziesiąt pięć złotych. Proszę wypełnić ten formularz.
  — Czy mogłaby pani mi pomóc? Nie wiem, co tu wpisać.
  — Tutaj adres odbiorcy, a tutaj pani adres i podpis.
  — Dziękuję. Czy mogę zapłacić kartą?
  — Oczywiście.`,
      },
      vocab: [['poczta', 'почта'], ['paczka', 'посылка'], ['list polecony', 'заказное письмо'], ['znaczek', 'марка'], ['bank', 'банк'], ['konto', 'счёт (в банке)'], ['przelew', 'перевод (денег)'], ['bankomat', 'банкомат'], ['urząd', 'ведомство, учреждение'], ['formularz', 'бланк, форма'], ['wniosek', 'заявление'], ['podpis', 'подпись']],
      exercises: [
        ch('Dokąd kobieta wysyła paczkę?', ['do Niemiec', 'do Czech', 'do Francji'], 0, L('«Chciałabym wysłać tę paczkę do Niemiec».'), 'S'),
        ch('Ile kosztuje wysłanie paczki?', ['58 zł', '85 zł', '80 zł'], 1, L('«Osiemdziesiąt pięć złotych» = 85 zł.'), 'S'),
        ch('(Ja, ж.р.) ___ otworzyć konto.', ['Chciałabym', 'Chciałbym', 'Chciałaby'], 0, X('a2-17-chcialbym', 'Женщина о себе — chciałabym, мужчина — chciałbym.')),
        gap('(Ja, м.р.) ___ (chcieć) wysłać list polecony.', 'Chciałbym', X('a2-17-chcialbym', 'chciał + bym → chciałbym.')),
        ch('Czy ___ pan powtórzyć?', ['mógłby', 'mogłaby', 'mógłbyś'], 0, X('a2-17-mogby', 'К мужчине вежливо: Czy mógłby pan…?')),
        ch('Czy ___ pani mi pomóc?', ['mogłaby', 'mógłby', 'możesz'], 0, X('a2-17-mogby', 'К женщине вежливо: Czy mogłaby pani…?')),
        gap('Czy ___ (ja) zapłacić kartą?', 'mogę', X('a2-17-mogby', 'Czy mogę…? — Можно мне…?')),
        ch('Proszę wypełnić ten ___.', ['formularz', 'formularza', 'formularzem'], 0, X('a2-17-dane', 'wypełnić co? → biernik; formularz (м.р. неодуш.) не меняется.')),
        ch('Pieniądze z konta wypłacam w ___.', ['bankomacie', 'bankomat', 'bankomatem'], 0, X('a2-17-dane', 'w + miejscownik: bankomat → w bankomacie (t → c).')),
        match('Соедините', [['znaczek', 'марка'], ['przelew', 'перевод денег'], ['podpis', 'подпись'], ['wniosek', 'заявление'], ['adres odbiorcy', 'адрес получателя']], X('a2-17-dane', 'Ключевые слова почты, банка и ведомства.')),
      ],
      resources: [yt('na poczcie po polsku dialog'), yt('w banku po polsku A2')],
      homework: [
        hw.write('Напишите короткий e-mail в банк или ведомство (40–60 слов): что вы хотите сделать (открыть счёт, получить документ) и вежливая просьба о встрече.', 40, ['Есть chciałbym / chciałabym', 'Есть «Czy mógłby pan / mogłaby pani…?»', 'Есть вежливое начало и конец']),
        hw.speak('Разыграйте сцену на почте: вы отправляете посылку, спрашиваете цену, просите помочь с бланком и спрашиваете, можно ли заплатить картой.', 90),
      ],
    });
  
    // =================================================================== 18
    lesson({
      parts: ['P', 'S', 'G'],
      title: 'Święta i życzenia', ru: 'Пожелания и поздравления, SMS, celownik существительных (кому?), польские праздники', theme: 'Święta i okazje',
      theory: `
  <p><b>Поздравление</b> (задание a письменной части A2, около 20 слов):</p>
  <p><i>Droga Kasiu! Wszystkiego najlepszego z okazji urodzin! Życzę Ci dużo zdrowia, szczęścia i sukcesów w pracy. Ściskam, Ola</i></p>
  <p>z okazji + dopełniacz: urodzin, imienin, świąt, ślubu. życzyć + komu? (celownik) + czego? (dopełniacz). Формулы: <i>Sto lat! · Wesołych Świąt! · Szczęśliwego Nowego Roku! · Powodzenia!</i> В письме <i>Ci, Tobie</i> часто пишут с большой буквы.</p>
  <table class="t"><tr><th>Кому? (celownik)</th><th>примеры</th></tr>
  <tr><td>м.р. -owi</td><td>synowi, Tomkowi, nauczycielowi; исключения: bratu, ojcu, panu</td></tr>
  <tr><td>ж.р. -e / -i</td><td>mamie, siostrze, córce, koleżance, babci, cioci</td></tr>
  <tr><td>ср.р. -u</td><td>dziecku</td></tr></table>
  <p><b>SMS</b> (около 10 слов): <i>Cześć! Może kawa jutro o 17 w kawiarni Rynek? Daj znać!</i></p>
  <p><b>Праздники:</b> Nowy Rok — 1 stycznia, Wielkanoc — весной, Wigilia — 24 grudnia, Boże Narodzenie — 25–26 grudnia, imieniny — именины.</p>`,
      listening: {
        title: 'Telefon z życzeniami',
        script: `— Halo, Magda? Wszystkiego najlepszego z okazji urodzin!
  — Dziękuję, Tomek! Pamiętałeś!
  — Oczywiście. Życzę ci dużo zdrowia, szczęścia i samych słonecznych dni.
  — Jesteś kochany! Wieczorem robię małe przyjęcie. Przyjdziesz?
  — Chętnie. O której?
  — O siódmej. Przyjdzie też moja siostra.
  — Super. Do zobaczenia wieczorem!`,
      },
      vocab: [['życzenia', 'пожелания, поздравления'], ['życzyć', 'желать'], ['z okazji', 'по случаю'], ['urodziny', 'день рождения'], ['imieniny', 'именины'], ['prezent', 'подарок'], ['święta', 'праздники'], ['Boże Narodzenie', 'Рождество'], ['Wielkanoc', 'Пасха'], ['Nowy Rok', 'Новый год'], ['przyjęcie', 'вечеринка, приём'], ['zdrowie', 'здоровье']],
      exercises: [
        ch('Dlaczego Tomek dzwoni do Magdy?', ['ma urodziny', 'ma imieniny', 'zdała egzamin'], 0, L('«Wszystkiego najlepszego z okazji urodzin!»'), 'S'),
        ch('O której zaczyna się przyjęcie?', ['o szóstej', 'o siódmej', 'o ósmej'], 1, L('«O siódmej».'), 'S'),
        ch('Wszystkiego najlepszego z okazji ___!', ['urodziny', 'urodzin', 'urodzinach'], 1, X('a2-18-zyczenia', 'z okazji + dopełniacz: z okazji urodzin.')),
        ch('Życzę ci dużo ___.', ['zdrowie', 'zdrowia', 'zdrowiem'], 1, X('a2-18-zyczenia', 'życzyć czego? → dopełniacz: zdrowia, szczęścia.')),
        gap('Życzę ___ (ty) wszystkiego dobrego.', ['ci', 'tobie', 'Ci', 'Tobie'], X('a2-18-celownik', 'ty → ci (tobie — под ударением).')),
        gap('Kupiłem ___ (mama) kwiaty.', 'mamie', X('a2-18-celownik', 'Кому? mama → mamie.')),
        gap('Daję prezent ___ (brat).', 'bratu', X('a2-18-celownik', 'brat → bratu — исключение; обычно м.р. -owi: synowi.')),
        ch('Dziękuję ___ za pomoc.', ['Tomkowi', 'Tomka', 'Tomkiem'], 0, X('a2-18-celownik', 'dziękować + celownik: Tomek → Tomkowi.')),
        ch('Kiedy jest Boże Narodzenie?', ['1 stycznia', '25 grudnia', '1 maja'], 1, X('a2-18-swieta', 'Boże Narodzenie — 25–26 grudnia; Wigilia — 24 grudnia; Nowy Rok — 1 stycznia.')),
        match('Соедините повод и пожелание', [['urodziny', 'Sto lat!'], ['Boże Narodzenie', 'Wesołych Świąt!'], ['Nowy Rok', 'Szczęśliwego Nowego Roku!'], ['egzamin', 'Powodzenia!']], X('a2-18-zyczenia', 'Готовые формулы: Sto lat!, Wesołych Świąt!, Szczęśliwego Nowego Roku!, Powodzenia!')),
      ],
      resources: [yt('życzenia urodzinowe po polsku'), yt('polskie święta i tradycje')],
      homework: [
        hw.write('Задание a письменной части A2: напишите поздравление подруге или другу (около 20 слов) — с днём рождения или с праздником. Затем SMS (около 10 слов) с предложением встретиться.', 20, ['Есть «z okazji + dopełniacz»', 'Есть «życzę ci + dopełniacz»', 'В SMS есть время и место']),
        hw.speak('Расскажите, как вы празднуете день рождения или любимый праздник: когда, с кем, что делаете, кому и что дарите.', 90),
      ],
    });
  
    // =================================================================== 19
    lesson({
      parts: ['G', 'S', 'P'],
      title: 'Lepszy, większy, najładniejszy', ru: 'Сравнительная и превосходная степень прилагательных и наречий, niż / od', theme: 'Porównania',
      theory: `
  <p><b>Сравнительная степень:</b> -szy / -ejszy: <i>tani → tańszy, nowy → nowszy, wysoki → wyższy, ładny → ładniejszy, trudny → trudniejszy.</i></p>
  <p><b>Превосходная:</b> naj- + сравнительная: <i>najtańszy, najnowszy, najładniejszy.</i> Длинные слова: <i>bardziej / najbardziej interesujący.</i> Прилагательное согласуется: <i>wyższy brat, wyższa siostra, wyższe drzewo.</i></p>
  <table class="t"><tr><th>нерегулярные</th><th>сравнительная</th><th>превосходная</th></tr>
  <tr><td>dobry</td><td>lepszy</td><td>najlepszy</td></tr><tr><td>zły</td><td>gorszy</td><td>najgorszy</td></tr>
  <tr><td>duży</td><td>większy</td><td>największy</td></tr><tr><td>mały</td><td>mniejszy</td><td>najmniejszy</td></tr>
  <tr><td>dobrze</td><td>lepiej</td><td>najlepiej</td></tr><tr><td>dużo</td><td>więcej</td><td>najwięcej</td></tr>
  <tr><td>mało</td><td>mniej</td><td>najmniej</td></tr></table>
  <p><b>Наречия:</b> <i>szybko → szybciej → najszybciej, ładnie → ładniej.</i></p>
  <p><b>Сравнение:</b> niż + mianownik (<i>Ewa jest wyższa niż Ania</i>) или od + dopełniacz (<i>Ewa jest wyższa od Ani</i>).</p>`,
      listening: {
        title: 'Który telefon?',
        script: `— Który telefon kupisz, ten czarny czy ten biały?
  — Czarny jest tańszy, ale biały jest nowszy i lepszy.
  — Ile kosztuje biały?
  — Dwa tysiące złotych. To najdroższy telefon w tym sklepie.
  — To za dużo! Czarny jest o połowę tańszy.
  — Masz rację. Kupię czarny, a resztę pieniędzy wydam na wakacje.`,
      },
      vocab: [['tani', 'дешёвый'], ['drogi', 'дорогой'], ['tańszy', 'дешевле'], ['droższy', 'дороже'], ['lepszy', 'лучше'], ['gorszy', 'хуже'], ['większy', 'больше'], ['mniejszy', 'меньше'], ['najlepszy', 'самый лучший'], ['niż', 'чем'], ['coraz', 'всё (более)'], ['o połowę', 'вдвое (на половину)']],
      exercises: [
        ch('Który telefon jest tańszy?', ['czarny', 'biały', 'oba kosztują tyle samo'], 0, L('«Czarny jest tańszy, ale biały jest nowszy i lepszy».'), 'S'),
        ch('Jaki telefon zostanie kupiony na końcu rozmowy?', ['biały', 'czarny', 'żaden'], 1, L('«Kupię czarny, a resztę pieniędzy wydam na wakacje».'), 'S'),
        ch('Ten film jest ___ niż tamten.', ['ciekawszy', 'najciekawszy', 'ciekawy'], 0, X('a2-19-stopien', 'Сравниваем два предмета: сравнительная степень + niż.')),
        gap('Moja siostra jest ___ (wysoki) niż ja.', 'wyższa', X('a2-19-stopien', 'wysoki → wyższy; siostra — ж.р. → wyższa.')),
        ch('To jest ___ restauracja w mieście.', ['najlepsza', 'lepsza', 'najlepszy'], 0, X('a2-19-nieregularne', 'dobry → lepszy → najlepszy; restauracja — ж.р. → najlepsza.')),
        ch('Mówisz po polsku coraz ___!', ['lepiej', 'lepszy', 'najlepszy'], 0, X('a2-19-nieregularne', 'Как? — наречие: dobrze → lepiej → najlepiej.')),
        gap('Ten pokój jest ___ (duży) niż mój.', 'większy', X('a2-19-nieregularne', 'duży → większy → największy.')),
        ch('Tomek jest starszy ___ Marka.', ['od', 'niż', 'jak'], 0, X('a2-19-niz', 'od + dopełniacz (od Marka) или niż + mianownik (niż Marek).')),
        ch('Anna jest młodsza ___ Ewa.', ['niż', 'od', 'jak'], 0, X('a2-19-niz', 'Ewa — mianownik → niż Ewa; с od было бы od Ewy.')),
        match('Соедините', [['dobry', 'lepszy'], ['zły', 'gorszy'], ['mały', 'mniejszy'], ['dużo', 'więcej'], ['mało', 'mniej']], X('a2-19-nieregularne', 'Нерегулярные формы нужно запомнить.')),
      ],
      resources: [yt('stopniowanie przymiotników polski'), yt('Polish comparative adjectives')],
      homework: [
        hw.write('Сравните два города или две страны, которые вы знаете (50–70 слов): что больше, дороже, красивее, где лучше жить.', 50, ['Есть 3–4 сравнительные формы с «niż»', 'Есть хотя бы одна форма «naj-»']),
        hw.speak('Сравните вслух свой город сейчас и несколько лет назад или две свои квартиры: что больше, лучше, удобнее, тише.', 90),
      ],
    });
  
    // =================================================================== 20
    lesson({
      parts: ['S', 'C', 'G', 'P', 'M'],
      title: 'Egzamin A2 krok po kroku', ru: 'Формат экзамена A2 и стратегии: аудирование, надписи, выбор формы, слова из рамки, письмо и говорение', theme: 'Egzamin A2',
      theory: `
  <p><b>Государственный экзамен A2</b> — четыре части. Нужно набрать <b>не меньше 50% в каждой части</b>.</p>
  <table class="t"><tr><th>Часть</th><th>Время</th><th>Баллы</th><th>Что внутри</th></tr>
  <tr><td>Rozumienie ze słuchu</td><td>25 мин</td><td>30</td><td>кто говорит и где, верно/неверно, сопоставление, цифры</td></tr>
  <tr><td>Rozumienie tekstów pisanych z gramatyką</td><td>45 мин</td><td>30</td><td>правильная форма, слова из рамки, надписи, короткие тексты, анкета</td></tr>
  <tr><td>Pisanie</td><td>45 мин</td><td>20</td><td>один комплект из двух: a — 10–20 слов (SMS, поздравление), b — 80–90 слов (описание человека, каникул)</td></tr>
  <tr><td>Mówienie</td><td>до 10 мин</td><td>40</td><td>≈ 5 мин подготовки; о себе, монолог по фото, ситуация-диалог</td></tr></table>
  <p><b>Аудирование:</b> каждую запись слушают <b>два раза</b>. До записи прочитайте вопросы; на «кто / где» ищите ключевые слова (bilet, recepta, rezerwacja).</p>
  <p><b>Выбор формы:</b> смотрите на слово перед пропуском: предлог (<i>w domu</i>), отрицание (<i>nie mam czasu</i>), глагол (<i>jadę autobusem</i>).</p>
  <p><b>Надписи:</b> Nieczynne — не работает; Wejście / Wyjście; Wstęp wolny — вход бесплатный; Zajęte — занято; Szatnia — гардероб.</p>
  <p><b>Письмо оценивают</b> так: выполнение задания 0–6, богатство языка 0–7, правильность 0–7. Ответьте на все пункты задания.</p>`,
      listening: {
        title: 'Kto mówi? Gdzie?',
        script: `— Dzień dobry, czym mogę służyć? Mamy dzisiaj świeże bułki i chleb żytni.
  — Proszę otworzyć książki na stronie dwudziestej i przeczytać tekst.
  — Uwaga! Pociąg do Gdańska odjedzie z peronu trzeciego.
  — Proszę usiąść i powiedzieć, co panu dolega.
  — Państwa pokój ma numer dwieście pięć. Śniadanie jest od siódmej do dziesiątej.`,
      },
      vocab: [['egzamin', 'экзамен'], ['zadanie', 'задание'], ['punkt', 'балл'], ['słuchanie', 'аудирование'], ['czytanie', 'чтение'], ['pisanie', 'письмо (навык)'], ['mówienie', 'говорение'], ['napis', 'надпись'], ['nieczynne', 'не работает, закрыто'], ['szatnia', 'гардероб'], ['wejście', 'вход'], ['wyjście', 'выход']],
      exercises: [
        ch('Gdzie można usłyszeć pierwsze zdanie?', ['w piekarni', 'w aptece', 'na poczcie'], 0, L('«świeże bułki i chleb żytni» — это пекарня (piekarnia).'), 'S'),
        ch('Kto mówi zdanie «Proszę usiąść i powiedzieć, co panu dolega»?', ['nauczyciel', 'lekarz', 'kelner'], 1, L('«co panu dolega» — так спрашивает врач.'), 'S'),
        ch('Napis «Nieczynne» oznacza, że:', ['sklep jest otwarty', 'coś nie działa albo jest zamknięte', 'wstęp jest bezpłatny'], 1, X('a2-20-napisy', 'Nieczynne — не работает, закрыто.'), 'C'),
        ch('Gdzie można zobaczyć napis «Szatnia»?', ['w teatrze', 'na przystanku', 'w samochodzie'], 0, X('a2-20-napisy', 'Szatnia — гардероб: в театре, музее, школе.'), 'C'),
        ch('Mieszkam w (duży / dużym / dużego) domu.', ['duży', 'dużym', 'dużego'], 1, X('a2-20-forma', 'w + miejscownik: w dużym domu. Смотрите на предлог перед пропуском.')),
        ch('Nie mam (czas / czasu / czasem).', ['czas', 'czasu', 'czasem'], 1, X('a2-20-forma', 'После отрицания — dopełniacz: nie mam czasu.')),
        ch('Jadę do pracy (autobus / autobusem / autobusu).', ['autobus', 'autobusem', 'autobusu'], 1, X('a2-20-forma', 'Транспорт — narzędnik без предлога: autobusem.')),
        gap('Wyrazy z ramki: wczoraj, jutro, zawsze. — ___ byłem w kinie.', 'Wczoraj', X('a2-20-ramka', 'byłem — прошедшее время → wczoraj.')),
        gap('Wyrazy z ramki: rower, rowerem, roweru. — Jeżdżę do pracy ___.', 'rowerem', X('a2-20-ramka', 'jeździć czym? → narzędnik: rowerem.')),
        match('Соедините надпись и значение', [['Wejście', 'вход'], ['Wyjście', 'выход'], ['Wstęp wolny', 'вход бесплатный'], ['Proszę nie palić', 'курить запрещено'], ['Zajęte', 'занято']], X('a2-20-napisy', 'Частые надписи: wejście, wyjście, wstęp wolny, zajęte, nieczynne.'), 'C'),
      ],
      resources: [yt('egzamin A2 język polski przykładowy test'), yt('egzamin certyfikatowy A2 mówienie')],
      homework: [
        hw.write('Пробное письмо A2, комплект II: a) SMS другу (около 10 слов) с предложением встретиться; b) опишите свои последние каникулы (около 90 слов): где вы были, с кем, что делали, где жили, какая была погода.', 80, ['В SMS есть время и место', 'В тексте b есть прошедшее время', 'Есть ответы на все вопросы задания']),
        hw.speak('Пробное говорение A2: 1) расскажите о себе и своей семье (1 мин); 2) опишите человека на любой фотографии (2 мин); 3) пригласите друга в кино (1–2 мин).', 240),
      ],
    });


  // ---------------------------------------------------------------- комплект «Polski krok po kroku A2» (Glossa)
  // Файлы лежат в materials_a2/ только в локальной копии. Здесь — лишь названия уроков, номера страниц и имена файлов,
  // по которым приложение открывает ваш PDF на нужной странице и проигрывает записи. Сгенерировано по оглавлению книг.
  const KPK2 = {
    sb: 'materials_a2/KPK A2 SB.pdf', sbOffset: 5, // номер страницы книги = страница PDF + 5
    wb: 'materials_a2/KPK A2 WB.pdf', wbKey: 80, // ключ к рабочей тетради — с 80-й страницы PDF
    tables: 'materials_a2/KPK Tablice Gramatyczne.pdf', // таблица N — страница PDF 2N + 2
    audioDir: 'materials_a2/KPK A2 Audio/',
    lessons: [{"n":1,"title":"Przedstawmy się","topics":"представление себя, внешность и характер; narzędnik","sb":[1,8],"wb":[1,4],"audio":[["201a4-1","A4 (1)",2],["201a4-2","A4 (2)",2],["201a4-3","A4 (3)",2],["201a4-4","A4 (4)",2],["201a4-5","A4 (5)",2],["201d1","D1",7]]},{"n":2,"title":"Dopełniacz jest wszędzie","topics":"катастрофы, биография; dopełniacz","sb":[9,14],"wb":[5,7],"audio":[["202a1","A1",9],["202f1","F1",13],["202g1","G1",14]]},{"n":3,"title":"Teatr żywych fotografii","topics":"кино, сравнение, пересказ; предлоги, цель","sb":[15,20],"wb":[8,10],"audio":[["203a5-a","A5 (a)",16],["203a5-b","A5 (b)",16],["203b3-1","B3 (1)",18],["203b3-2","B3 (2)",18],["203b3-3","B3 (3)",18],["203b3-4","B3 (4)",18],["203b3-5","B3 (5)",18],["203b3-6","B3 (6)",18],["203b3-7","B3 (7)",18],["203b3-8","B3 (8)",18],["203b4-1","B4 (1)",18],["203b4-2","B4 (2)",18],["203b4-3","B4 (3)",18],["203b4-4","B4 (4)",18],["203b4-5","B4 (5)",18],["203b4-6","B4 (6)",18],["203b4-7","B4 (7)",18],["203b4-8","B4 (8)",18],["203b4-9","B4 (9)",18]]},{"n":4,"title":"Dwaj, trzej, czterej","topics":"определения, национальности, профессии, спорт; мн. ч. неличных","sb":[21,26],"wb":[11,14],"audio":[["204a5","A5",22],["204a10-a","A10 (a)",24],["204a10-b","A10 (b)",24],["204a10-c","A10 (c)",24],["204a10-d","A10 (d)",24],["204a10-e","A10 (e)",24],["204a10-f","A10 (f)",24],["204a10-g","A10 (g)",24],["204a10-h","A10 (h)",24],["204b3","B3",25],["204b5-1","B5 (1)",26],["204b5-2","B5 (2)",26],["204b5-3","B5 (3)",26],["204b5-4","B5 (4)",26],["204b5-5","B5 (5)",26],["204b5-6","B5 (6)",26]]},{"n":5,"title":"Jacy oni są straszni!","topics":"описание людей, мнение; мужско-личные прилагательные, ktoś, kto","sb":[27,34],"wb":[15,18],"audio":[["205a6","A6",29],["205b1","B1",30],["205b2","B2",30],["205b3","B3",30],["205c1-a","C1 (a)",32],["205c1-b","C1 (b)",32],["205c1-c","C1 (c)",32],["205c1-d","C1 (d)",32],["205c1-e","C1 (e)",32],["205c1-f","C1 (f)",32]]},{"n":6,"title":"Edukacja","topics":"компьютер, интернет, образование; отглагольные существительные","sb":[35,40],"wb":[19,21],"audio":[["206a2","A2",35],["206a3","A3",36],["206b4","B4",38],["206b5","B5",38],["206c1","C1",39],["206c1-2","C1 (2)",39],["206c1-3","C1 (3)",39],["206c1-4","C1 (4)",39],["206c1-5","C1 (5)",39],["206c1-6","C1 (6)",39],["206c4","C4",40]]},{"n":7,"title":"Praca","topics":"работа, резюме, собеседование, письма","sb":[41,46],"wb":[22,24],"audio":[["207a2","A2",41],["207a4-1","A4 (1)",42],["207a4-2","A4 (2)",42],["207a4-3","A4 (3)",42],["207a4-4","A4 (4)",42],["207a5","A5",42],["207b2","B2",43],["207c4","C4",45]]},{"n":8,"title":"Ja swoje wiem!","topics":"интервью, происхождение и семья; biernik, swój","sb":[47,52],"wb":[25,27],"audio":[["208a1","A1",47],["208b4","B4",50],["208b5","B5",50]]},{"n":9,"title":"Nie zapomnij paszportu!","topics":"запреты и указания, поездки, аэропорт; повелительное, trzeba/można/warto","sb":[53,60],"wb":[28,30],"audio":[["209a3-1","A3 (1)",54],["209a3-2","A3 (2)",54],["209a3-3","A3 (3)",54],["209a3-4","A3 (4)",54],["209b1-1","B1 (1)",54],["209b1-2","B1 (2)",54],["209b2","B2",55],["209b3","B3",55],["209d1-a","D1 (a)",58],["209d1-b","D1 (b)",58],["209d1-c","D1 (c)",58],["209d4-1","D4 (1)",59],["209d4-2","D4 (2)",59],["209d4-3","D4 (3)",59]]},{"n":10,"title":"Kocham cię, Polsko!","topics":"просьба об информации, письма и SMS, Польша; miejscownik, wołacz","sb":[61,66],"wb":[31,33],"audio":[["210a1","A1",61],["210a4","A4",62],["210b1-1","B1 (1)",63],["210b1-2","B1 (2)",63],["210b1-3","B1 (3)",63],["210b1-4","B1 (4)",63],["210b1-5","B1 (5)",63],["210b1-6","B1 (6)",63],["210b5","B5",65]]},{"n":11,"title":"Wejść czy wyjść?","topics":"рассказ с глаголами движения, туризм","sb":[67,72],"wb":[34,37],"audio":[["211a2","A2",67],["211b2","B2",69]]},{"n":12,"title":"Wjazd czy wyjazd?","topics":"дорога, транспорт, жалобы, заправка; глаголы движения","sb":[73,78],"wb":[38,41],"audio":[["212a2","A2",73],["212b1","B1",74],["212c2","C2",76],["212c6-a","C6 (a)",77],["212c6-b","C6 (b)",77],["212c6-c","C6 (c)",77],["212c6-d","C6 (d)",77],["212c6-e","C6 (e)",77],["212d2","D2",78]]},{"n":13,"title":"Komu bije dzwon?","topics":"жизненные проблемы, отношения, волонтёрство; celownik","sb":[79,86],"wb":[42,44],"audio":[["213a2","A2",80],["213b1","B1",81],["213b2","B2",81],["213b5","B5",82],["213d4","D4",86],["213e1","E1",86]]},{"n":14,"title":"Zaduszki","topics":"события, традиции, история; się/siebie, личные местоимения","sb":[87,94],"wb":[45,48],"audio":[["214a3-1","A3 (1)",87],["214a3-2","A3 (2)",87],["214a3-3","A3 (3)",87],["214a8","A8",89],["214b1","B1",90],["214c7","C7",93]]},{"n":15,"title":"Wesołych świąt","topics":"праздничные традиции; даты, повелительное, безличные формы","sb":[95,100],"wb":[49,51],"audio":[["215a2","A2",95],["215a3","A3",95],["215c3","C3",98],["215e1","E1",100]]},{"n":16,"title":"Przygody, przeżycia, wspomnienia","topics":"приключения, время; союзы","sb":[101,106],"wb":[52,55],"audio":[["216a1-1","A1 (1)",101],["216a1-2","A1 (2)",101],["216a1-3","A1 (3)",101]]},{"n":17,"title":"Trochę historii","topics":"прошлое, история Польши; вид глагола","sb":[107,114],"wb":[56,58],"audio":[["217a2","A2",108],["217a8-1","A8 (1)",109],["217a8-2","A8 (2)",109],["217a8-3","A8 (3)",109],["217a8-4","A8 (4)",109],["217a8-5","A8 (5)",109],["217a8-6","A8 (6)",109],["217a8-7","A8 (7)",109],["217c1","C1",113]]},{"n":18,"title":"Królestwo zwierząt","topics":"будущее, животные, идиомы; числительные и даты","sb":[115,120],"wb":[59,62],"audio":[["218e1","E1",119],["218e2","E2",119],["218e7","E7",120],["218f1","F1",120]]},{"n":19,"title":"Zielono mi!","topics":"гипотезы, экология, агротуризм; условное наклонение","sb":[121,126],"wb":[63,65],"audio":[["219a2","A2",122],["219a3","A3",122],["219a5","A5",123],["219b2","B2",124]]},{"n":20,"title":"Rysopis Polaka konsumenta","topics":"покупки, жалобы, сравнение, техника; сложные предложения","sb":[127,134],"wb":[66,69],"audio":[["220a1-2","A1 (2)",127],["220a8","A8",129],["220b2-1","B2 (1)",131],["220b2-2","B2 (2)",131],["220b2-3","B2 (3)",131],["220b2-4","B2 (4)",131],["220b2-5","B2 (5)",131],["220b2-6","B2 (6)",131],["220b2-7","B2 (7)",131],["220c2","C2",133],["220c5","C5",133]]},{"n":21,"title":"Sztuka a piractwo","topics":"кино и театр, эмоции; страдательный залог","sb":[135,140],"wb":[70,72],"audio":[["221a2","A2",135],["221a3","A3",136],["221b1","B1",137],["221b3","B3",138],["221b6","B6",139],["221c2-1","C2 (1)",139],["221c2-2","C2 (2)",139],["221c2-3","C2 (3)",139],["221c2-4","C2 (4)",139],["221c2-5","C2 (5)",139]]},{"n":22,"title":"Muzeum? Dlaczego nie!","topics":"искусство, выставки; существительные на -um","sb":[141,146],"wb":[73,75],"audio":[["222a5-1","A5 (1)",142],["222a5-2","A5 (2)",142],["222a5-3","A5 (3)",142],["222a5-4","A5 (4)",142],["222a5-5","A5 (5)",142],["222b1","B1",144],["222b5","B5",145],["222b7","B7",145],["222b9","B9",146]]},{"n":23,"title":"Czas na egzamin","topics":"повторение, информация об экзаменах","sb":[147,152],"wb":[76,79],"audio":[["223a1","A1",147],["223b1","B1",148],["223b2","B2",148],["223e1","E1",152]]}],
    tableNames: ["mianownik – l. poj.","mianownik – l. mn. rzeczowników niemęskoosobowych","mianownik – l. mn. rzeczowników męskoosobowych","mianownik – l. mn. przymiotników męskoosobowych","dopełniacz – l. poj.","dopełniacz – l. mn.","celownik – l. poj.","celownik – l. mn.","biernik – l. poj.","biernik – l. mn.","narzędnik – l. poj.","narzędnik – l. mn.","miejscownik – l. poj.","miejscownik – l. mn.","wołacz – l. poj.","wołacz – l. mn.","rzeczowniki nieregularne","zaimki dzierżawcze","zaimki osobowe","czas teraźniejszy","czas przeszły","czas przyszły złożony","aspekt w czasie przeszłym","aspekt w czasie przyszłym","pary aspektowe","czasowniki ruchu 1","czasowniki ruchu 2","tryb rozkazujący","tryb warunkowy","przyimki statyczne","przyimki statyczne i dynamiczne","stopniowanie przymiotników","stopniowanie przysłówków","liczebniki"],
    readers: [{"file":"materials_a2/KKP Czytaj 1.pdf","off":-5,"key":69,"stories":[["Makabra",8],["Paszport",12],["Warsztat",18],["Patryk",22],["Karton",28],["Bistro",32],["Japonka",38],["Balkon",42],["Torba",48],["Amadeusz",52]]},{"file":"materials_a2/KPK Czytaj 2.pdf","off":-3,"key":75,"stories":[["Profil",8],["Tatuaż",12],["Milion",18],["Aukcja",22],["Dieta",28],["Stół",32],["Targ",38],["Ogród",42],["Gangster",48],["Eksperyment",52]]},{"file":"materials_a2/KPK Czytaj 3.pdf","off":-3,"key":75,"stories":[["Urodziny",8],["Emerytura",12],["Czas",18],["Poranek",22],["Zakopane",28],["Urlop",32],["Tandem",38],["Alibi",42],["Omlet",48],["Balet",52]]}],
    // урок курса → [уроки учебника], [номера таблиц]
    map: {"m01":[[1],[20,11]],"m02":[[5,1],[4,3]],"m03":[[],[20,34]],"m04":[[20],[9,6,34]],"m05":[[2],[5,6]],"m06":[[10],[13,30]],"m07":[[12,9],[28,30,31]],"m08":[[11,9],[26,27]],"m09":[[16],[21]],"m10":[[19,16],[21]],"m11":[[18],[22,24]],"m12":[[17],[23,24,25]],"m13":[[13],[7,8]],"m14":[[2],[34]],"m15":[[3],[11]],"m16":[[7,6],[11,12]],"m17":[[10],[29]],"m18":[[15,14],[7,8]],"m19":[[20,3],[32,33]],"m20":[[23],[]]},
  };

  window.PL_A2 = { lessons: M, kpk: KPK2 };
})();
