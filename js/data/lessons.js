/* Курс подготовки к państwowy egzamin certyfikatowy z języka polskiego, poziom B1.
   Каждый урок помечен частями экзамена, которые он тренирует:
   S — Rozumienie ze słuchu, C — Rozumienie tekstów pisanych, G — Poprawność gramatyczna,
   P — Pisanie, M — Mówienie. */
(function () {
  'use strict';
  const R = window.PL_R;
  const yt = window.PL_YT;

  // ---- конструкторы упражнений ----
  // X(ruleId, 'объяснение') — почему ответ именно такой + ссылка на правило из rules.js
  const X = (r, t) => ({ r, t });
  const fx = (ex) => (ex && typeof ex === 'object' ? { r: ex.r, ex: ex.t } : { r: null, ex: ex || '' });
  const ch = (q, o, a, ex, part = 'G') => Object.assign({ type: 'choice', q, o, a, part }, fx(ex));
  const gap = (q, a, ex, part = 'G') => Object.assign({ type: 'gap', q, a: Array.isArray(a) ? a : [a], part }, fx(ex));
  const match = (q, pairs, ex, part = 'G') => Object.assign({ type: 'match', q, pairs, part }, fx(ex));
  const tf = (q, isTrue, ex, part = 'C') => ch(q, ['Prawda', 'Fałsz'], isTrue ? 0 : 1, ex, part);

  // ---- домашние задания ----
  const hw = {
    write: (prompt, minWords, checklist = []) => ({ type: 'write', part: 'P', prompt, minWords, checklist }),
    speak: (prompt, seconds = 90) => ({ type: 'speak', part: 'M', prompt, seconds }),
    listen: (text, res) => ({ type: 'listen', part: 'S', text, res }),
    read: (text, res) => ({ type: 'read', part: 'C', text, res }),
    vocab: () => ({ type: 'vocab', part: 'G', text: 'Повторите карточки со словами урока (раздел «Карточки»).' }),
  };

  const L = [];

  // =====================================================================
  L.push({
    id: 'l01', parts: ['G', 'M', 'P'], minutes: 45,
    title: 'Mianownik i biernik — powtórka',
    ru: 'Повторение: именительный и винительный падежи',
    theme: 'Ja i moja rodzina',
    theory: `
<p><b>Mianownik</b> (kto? co?) — словарная форма, подлежащее: <i>Mój brat jest studentem.</i></p>
<p><b>Biernik</b> (kogo? co?) — прямое дополнение после <i>mieć, lubić, kochać, znać, widzieć, kupować, odwiedzać</i>, а также после <i>czekać na, patrzeć na, prosić o</i>.</p>
<table class="t"><tr><th>Тип</th><th>Mianownik</th><th>Biernik</th></tr>
<tr><td>м.р. одушевл.</td><td>mój starszy brat</td><td>mojego starszego brata</td></tr>
<tr><td>м.р. неодушевл.</td><td>nowy dom</td><td>nowy dom (= M.)</td></tr>
<tr><td>ж.р. на -a</td><td>moja młodsza siostra</td><td>moją młodszą siostrę</td></tr>
<tr><td>ж.р. на -i / согласный</td><td>ta pani, ta noc</td><td>tę panią, tę noc</td></tr>
<tr><td>ср.р.</td><td>małe dziecko</td><td>małe dziecko (= M.)</td></tr>
<tr><td>мн.ч. мужско-личн.</td><td>moi bracia</td><td>moich braci</td></tr>
<tr><td>мн.ч. остальные</td><td>moje siostry</td><td>moje siostry (= M.)</td></tr></table>
<div class="tip">В разговоре часто слышно <i>tą książkę</i>, но на экзамене пишите нормативное <b>tę</b>.</div>
<div class="tip">После отрицания biernik меняется на dopełniacz: <i>Mam brata → Nie mam brata</i> (следующий урок).</div>`,
    vocab: [['rodzeństwo', 'братья и сёстры'], ['teściowa', 'тёща / свекровь'], ['teść', 'тесть / свёкор'], ['kuzyn / kuzynka', 'двоюродный брат / сестра'], ['wnuk / wnuczka', 'внук / внучка'], ['szwagier', 'муж сестры, брат жены/мужа'], ['bratowa', 'жена брата'], ['żonaty', 'женат'], ['zamężna', 'замужем'], ['rozwiedziony', 'разведён'], ['nazwisko panieńskie', 'девичья фамилия'], ['wychowywać', 'воспитывать']],
    exercises: [
      ch('Mam ___ siostrę.', ['młodsza', 'młodszą', 'młodszej'], 1, X('acc-fem', 'mieć + biernik. Прилагательное ж.р. в biernik: młodsza → młodszą (siostra → siostrę). «młodszej» — это dopełniacz/celownik.')),
      ch('Znasz ___? (mój brat)', ['mój brat', 'mojego brata', 'moim bratem'], 1, X('acc-masc-anim', 'znać + biernik. Brat — одушевлённый м.р., поэтому biernik = dopełniacz: mojego brata. «moim bratem» — narzędnik.')),
      gap('Kocham ___ (moja mama).', 'moją mamę', X('acc-fem', 'kochać + biernik: moja → moją, mama → mamę.')),
      gap('Mamy ___ (nowy samochód).', 'nowy samochód', X('acc-inanim', 'Samochód — неодушевлённый м.р.: biernik = mianownik, форма не меняется.')),
      gap('W niedzielę odwiedzam ___ (babcia).', 'babcię', X('acc-fem', 'odwiedzać + biernik: babcia → babcię. Хотя babcia — одушевлённая, у ж.р. окончание всегда -ę.')),
      ch('Widzę ___ (ci studenci).', ['te studenty', 'tych studentów', 'tymi studentami'], 1, X('acc-pl-mo', 'Studenci — мужско-личная группа, в biernik мн.ч. = dopełniacz: tych studentów. «te studenty» — частая ошибка.')),
      ch('Czekam na ___ (moja koleżanka).', ['moja koleżanka', 'mojej koleżanki', 'moją koleżankę'], 2, X('acc-prep', 'czekać na + biernik: moją koleżankę. Dopełniacz (mojej koleżanki) здесь не нужен — отрицания нет.')),
      gap('Lubię ___ (ta pani).', 'tę panią', X('acc-fem', 'ta → tę (норма для экзамена; «tą» — разговорное), pani → panią.')),
      match('Соедините слова с переводом', [['rodzeństwo', 'братья и сёстры'], ['bratowa', 'жена брата'], ['wnuczka', 'внучка'], ['zamężna', 'замужем'], ['teściowa', 'тёща / свекровь']], X('vocab', 'Bratowa — жена брата, szwagier — муж сестры. Zamężna — о женщине, żonaty — о мужчине.')),
    ],
    resources: [yt('biernik polish grammar'), R.wikt, R.easy],
    homework: [
      hw.write('Napisz tekst «Moja rodzina» (80–100 słów): kto jest w rodzinie, gdzie mieszkają, czym się zajmują, kogo często odwiedzasz.', 80, ['Минимум 5 форм в biernik', 'Есть прилагательные с существительными', 'Проверено в LanguageTool']),
      hw.speak('Rozmowa wstępna (как в начале экзамена): przedstaw się — imię, skąd jesteś, od kiedy mieszkasz w Polsce, rodzina, praca. 1–2 minuty.', 120),
      hw.listen('Посмотрите любое уличное интервью Easy Polish о семье, выпишите 5 новых слов.', R.easy),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l02', parts: ['G', 'S', 'P'], minutes: 50,
    title: 'Dopełniacz',
    ru: 'Родительный падеж',
    theme: 'Zakupy i jedzenie',
    theory: `
<p><b>Dopełniacz</b> (kogo? czego?) — самый частый падеж на экзамене. Когда используется:</p>
<ul>
<li>отрицание: <i>Nie mam <b>czasu</b>. Nie lubię <b>mleka</b>.</i></li>
<li>количество: <i>dużo, mało, trochę, kilogram, butelka, pięć</i>… → <i>butelka <b>wody</b>, pięć <b>jabłek</b></i></li>
<li>принадлежность: <i>dom <b>brata</b>, samochód <b>mojego ojca</b></i></li>
<li>предлоги: <i>do, od, z (откуда), bez, dla, u, obok, koło, około, według, podczas, oprócz, zamiast, wśród</i></li>
<li>глаголы: <i>szukać, potrzebować, słuchać, uczyć się, bać się, życzyć, używać, zapomnieć</i></li></ul>
<table class="t"><tr><th></th><th>ед.ч.</th><th>мн.ч.</th></tr>
<tr><td>м.р.</td><td>-a: brata, kota, chleba, sera<br>-u: domu, sklepu, czasu, soku</td><td>-ów: domów, pomidorów<br>-i/-y после мягких: nauczycieli</td></tr>
<tr><td>ж.р.</td><td>-y/-i: kawy, wody, apteki, ulicy</td><td>нулевое: kobiet, książek, ulic, lekcji</td></tr>
<tr><td>ср.р.</td><td>-a: mleka, piwa, miasta</td><td>нулевое: jabłek, miast, miejsc</td></tr>
<tr><td>прил.</td><td>-ego (м./ср.), -ej (ж.)</td><td>-ych / -ich</td></tr></table>
<div class="tip">Окончание м.р. -a/-u часто приходится запоминать: проверяйте форму в Wiktionary.</div>`,
    listening: {
      title: 'W sklepie spożywczym',
      script: `— Dzień dobry, poproszę pół kilo sera żółtego i dziesięć deko szynki.
— Coś jeszcze?
— Tak, jeszcze bochenek chleba i dwie bułki.
— Niestety, chleba już nie ma. Może być chleb tostowy?
— Nie, dziękuję. To wszystko. Ile płacę?
— Dwadzieścia osiem złotych pięćdziesiąt groszy.
— Czy mogę zapłacić kartą?
— Oczywiście.`,
    },
    vocab: [['pieczywo', 'хлебобулочные изделия'], ['bochenek', 'буханка'], ['wędlina', 'колбасные изделия'], ['twaróg', 'творог'], ['plasterek', 'ломтик'], ['deko (dekagram)', '10 граммов'], ['paragon', 'чек'], ['kasa samoobsługowa', 'касса самообслуживания'], ['promocja', 'акция, скидка'], ['reklamacja', 'претензия, возврат'], ['opakowanie', 'упаковка'], ['data ważności', 'срок годности']],
    exercises: [
      ch('Ile sera kupuje klient?', ['dziesięć deko', 'pół kilograma', 'kilogram'], 1, X('listen', 'В записи: «poproszę pół kilo sera żółtego». «Dziesięć deko» относится к szynce — классическая ловушка: цифра звучит, но о другом продукте.'), 'S'),
      ch('Czego nie ma w sklepie?', ['bułek', 'szynki', 'chleba'], 2, X('listen', 'Продавщица говорит: «Niestety, chleba już nie ma». Ответ — после слова «niestety».'), 'S'),
      ch('Ile płaci klient?', ['28,50 zł', '18,50 zł', '28,15 zł'], 0, X('listen', '«Dwadzieścia osiem złotych pięćdziesiąt groszy» = 28,50 zł. Записывайте цифры сразу во время прослушивания.'), 'S'),
      ch('Nie mam ___.', ['czas', 'czasu', 'czasem'], 1, X('gen-neg', 'Mam czas (biernik) → Nie mam czasu (dopełniacz). После «nie» дополнение переходит в dopełniacz.')),
      gap('Poproszę kilogram ___ (jabłka).', 'jabłek', X('gen-pl', 'kilogram + dopełniacz. Jabłko — ср.р., в dopełniacz мн.ч. нулевое окончание с беглым e: jabłek.')),
      gap('Przepraszam, szukam ___ (apteka).', 'apteki', X('gen-verb', 'szukać + dopełniacz (не biernik!): apteka → apteki. После k пишется -i.')),
      ch('Butelka ___, proszę.', ['woda', 'wodę', 'wody'], 2, X('gen-qty', 'Butelka чего? → dopełniacz: woda → wody.')),
      gap('Nie piję ___ (zimne mleko).', 'zimnego mleka', X('gen-neg', 'Piję zimne mleko → Nie piję zimnego mleka. Прилагательное ср.р. в dopełniacz: -ego.')),
      ch('Idę do ___.', ['sklepa', 'sklepu', 'sklepie'], 1, X('gen-prep', 'do + dopełniacz. У sklep окончание -u: sklepu. «sklepie» — miejscownik (w sklepie).')),
      gap('W koszyku jest pięć ___ (pomidor).', 'pomidorów', X('gen-pl', 'После 5+ — dopełniacz мн.ч. М.р. → -ów: pomidorów.')),
      ch('To jest samochód ___.', ['mój ojciec', 'mojego ojca', 'moim ojcem'], 1, X('gen-poss', 'Чей автомобиль? Владелец стоит в dopełniacz: samochód mojego ojca.')),
    ],
    resources: [yt('dopełniacz polish genitive'), R.wikt, yt('w sklepie po polsku dialog')],
    homework: [
      hw.write('Napisz krótką wiadomość (50–60 słów) do współlokatora: co trzeba kupić na weekend i czego już nie ma w lodówce.', 50, ['Минимум 6 форм dopełniacz', 'Есть количества (kilogram, butelka, dużo…)', 'Есть отрицание']),
      hw.listen('Послушайте 1 эпизод Real Polish и выпишите 5 форм dopełniacz.', R.realpolish),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l03', parts: ['G', 'M', 'P'], minutes: 45,
    title: 'Narzędnik',
    ru: 'Творительный падеж',
    theme: 'Praca i zawody',
    theory: `
<p><b>Narzędnik</b> (kim? czym?) используется:</p>
<ul>
<li><i>być / zostać + профессия</i>: <i>Jestem <b>lekarzem</b>. Chcę zostać <b>programistą</b>.</i></li>
<li>с кем/с чем: <i>z <b>kolegą</b>, kawa z <b>mlekiem</b></i></li>
<li>местоположение: <i>przed, za, nad, pod, między</i> — <i>przed <b>domem</b>, nad <b>morzem</b></i></li>
<li>транспорт: <i>jechać <b>autobusem</b>, <b>tramwajem</b></i></li>
<li>глаголы: <i>interesować się, zajmować się, opiekować się, kierować, martwić się</i></li></ul>
<table class="t"><tr><th></th><th>ед.ч.</th><th>мн.ч.</th></tr>
<tr><td>м.р. / ср.р.</td><td>-em: lekarzem, oknem</td><td rowspan="2">-ami: kolegami, kobietami<br>искл.: ludźmi, dziećmi, przyjaciółmi, pieniędzmi</td></tr>
<tr><td>ж.р.</td><td>-ą: kobietą, pielęgniarką</td></tr>
<tr><td>прил.</td><td>-ym/-im (м./ср.), -ą (ж.)</td><td>-ymi / -imi</td></tr></table>
<div class="tip">Ловушка экзамена: <i>To jest lekarz</i> (mianownik после <b>to</b>), но <i>On jest lekarzem</i> (narzędnik).</div>`,
    vocab: [['umowa o pracę', 'трудовой договор'], ['umowa zlecenie', 'договор подряда'], ['etat / pół etatu', 'полная / половина ставки'], ['wynagrodzenie', 'зарплата, вознаграждение'], ['urlop', 'отпуск'], ['zwolnienie lekarskie', 'больничный'], ['rozmowa kwalifikacyjna', 'собеседование'], ['życiorys (CV)', 'резюме'], ['list motywacyjny', 'мотивационное письмо'], ['pracodawca', 'работодатель'], ['kierownik', 'руководитель'], ['nadgodziny', 'сверхурочные']],
    exercises: [
      ch('Moja siostra jest ___.', ['pielęgniarka', 'pielęgniarką', 'pielęgniarkę'], 1, X('ins-prof', 'być + профессия → narzędnik: pielęgniarka → pielęgniarką.')),
      gap('Interesuję się ___ (polityka).', 'polityką', X('ins-verb', 'interesować się czym? → narzędnik: polityka → polityką.')),
      gap('Jeżdżę do pracy ___ (tramwaj).', 'tramwajem', X('ins-transport', 'Чем? Транспорт стоит в narzędnik без предлога: tramwaj → tramwajem.')),
      ch('Rozmawiam z ___.', ['nowi koledzy', 'nowych kolegów', 'nowymi kolegami'], 2, X('ins-z', 'z kim? → narzędnik мн.ч.: прилагательное -ymi, существительное -ami: nowymi kolegami.')),
      gap('Pies śpi pod ___ (stół).', 'stołem', X('ins-place', 'Где? (без движения) pod + narzędnik: pod stołem. Куда? было бы pod stół.')),
      ch('To jest ___.', ['dobry nauczyciel', 'dobrym nauczycielem', 'dobrego nauczyciela'], 0, X('ins-to-jest', 'После «to jest» — mianownik. Narzędnik был бы в «On jest dobrym nauczycielem».')),
      gap('Chcę zostać ___ (programista).', 'programistą', X('ins-prof', 'zostać kim? → narzędnik. Programista — м.р. на -a, склоняется как ж.р.: programistą.')),
      gap('W piątek spotykam się z ___ (przyjaciele).', 'przyjaciółmi', X('ins-pl-exc', 'z + narzędnik мн.ч. Исключение: przyjaciele → przyjaciółmi (не «przyjacielami»).')),
      ch('Mój szef zajmuje się ___.', ['marketing', 'marketingu', 'marketingiem'], 2, X('ins-verb', 'zajmować się czym? → narzędnik: marketing → marketingiem.')),
    ],
    resources: [yt('narzędnik polish instrumental case'), yt('rozmowa kwalifikacyjna po polsku'), R.wikt],
    homework: [
      hw.write('Napisz tekst «Moja praca» lub «Praca moich marzeń» (100 słów): kim jesteś, czym się zajmujesz, z kim pracujesz, czym jeździsz do pracy.', 100, ['Минимум 6 форм narzędnik', 'Использованы zajmować się / interesować się', 'Проверено в LanguageTool']),
      hw.speak('Opisz swój typowy dzień pracy (1,5 minuty). Używaj narzędnika: z kim, czym, gdzie.', 90),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l04', parts: ['G', 'C', 'P'], minutes: 50,
    title: 'Miejscownik',
    ru: 'Предложный падеж',
    theme: 'Mieszkanie i miasto',
    theory: `
<p><b>Miejscownik</b> (o kim? o czym?) — только с предлогами <b>w, na, o, po, przy</b>:</p>
<ul><li><i>w domu, na poczcie</i> — где; <i>o pracy</i> — о чём; <i>po obiedzie</i> — после; <i>po parku</i> — по; <i>przy stole</i> — у, при.</li></ul>
<table class="t"><tr><th>Окончание</th><th>Когда</th><th>Примеры</th></tr>
<tr><td>-e (+ чередование)</td><td>твёрдая основа м./ср./ж.р.</td><td>stół → stole, miasto → mieście, Kraków → Krakowie, szkoła → szkole, poczta → poczcie, Polska → Polsce, ręka → ręce</td></tr>
<tr><td>-u</td><td>м./ср.р. на k, g, ch, мягкие; dom, syn, pan</td><td>w parku, na brzegu, w pokoju, w domu, o synu</td></tr>
<tr><td>-i / -y</td><td>ж.р. на мягкий / c, cz, rz…</td><td>w kuchni, na ulicy, w Gdyni</td></tr>
<tr><td>-ach</td><td>мн.ч.</td><td>w domach, na ulicach</td></tr>
<tr><td>прил.</td><td>-ym/-im, -ej; мн. -ych/-ich</td><td>w dużym mieście, w nowej kuchni</td></tr></table>
<div class="tip">Чередования: t→ci, d→dzi, r→rz, ł→l, k→c, g→dz, s→si, st→ści, ch→sz (mucha → musze).</div>`,
    passage: {
      title: 'Ogłoszenie',
      text: `Wynajmę dwupokojowe mieszkanie (48 m²) na trzecim piętrze w bloku z windą, na osiedlu Zielone Wzgórze. Mieszkanie jest umeblowane, kuchnia w pełni wyposażona (lodówka, pralka, zmywarka). Blisko przystanek tramwajowy, szkoła i park.
Czynsz: 2400 zł miesięcznie + media (ok. 350 zł). Kaucja w wysokości jednego czynszu. Nie dla palących. Zwierzęta po uzgodnieniu z właścicielem. Mieszkanie dostępne od 1 lutego. Kontakt telefoniczny po 17:00.`,
    },
    vocab: [['wynajmować', 'снимать / сдавать'], ['czynsz', 'квартплата'], ['kaucja', 'залог'], ['media', 'коммунальные услуги'], ['właściciel', 'владелец'], ['umowa najmu', 'договор аренды'], ['umeblowany', 'меблированный'], ['kawalerka', 'однокомнатная квартира'], ['piętro', 'этаж'], ['winda', 'лифт'], ['osiedle', 'жилой район'], ['po uzgodnieniu', 'по согласованию']],
    exercises: [
      tf('Mieszkanie jest na parterze.', false, X('read', 'В тексте: «na trzecim piętrze». Parter — первый (нулевой) этаж.')),
      tf('W mieszkaniu jest zmywarka.', true, X('read', '«kuchnia w pełni wyposażona (lodówka, pralka, zmywarka)».')),
      tf('Za media trzeba płacić dodatkowo.', true, X('read', '«Czynsz: 2400 zł miesięcznie + media» — знак «+» значит, что media оплачиваются отдельно.')),
      tf('Można mieć psa bez pytania właściciela.', false, X('read', '«Zwierzęta po uzgodnieniu z właścicielem» — только после согласования с владельцем.')),
      ch('Ile wynosi kaucja?', ['350 zł', '2400 zł', '2750 zł'], 1, X('read', '«Kaucja w wysokości jednego czynszu», а czynsz = 2400 zł. 350 zł — это media, ловушка.'), 'C'),
      gap('Mieszkam w ___ (Polska).', 'Polsce', X('loc-e', 'w (где?) + miejscownik. Polska: k → c перед -e: w Polsce.')),
      ch('Moja mama pracuje na ___.', ['poczty', 'pocztą', 'poczcie'], 2, X('loc-e', 'na (где?) + miejscownik: poczta → poczcie (t → ci).')),
      gap('Rozmawiamy o ___ (nowe mieszkanie).', 'nowym mieszkaniu', X('loc-adj', 'o (о чём?) + miejscownik: прилагательное -ym, mieszkanie → mieszkaniu.')),
      ch('W niedzielę spacerujemy po ___.', ['parku', 'parkie', 'parkiem'], 0, X('loc-u', 'po (по) + miejscownik. После k окончание -u: w parku, po parku. «parkiem» — narzędnik.')),
      gap('Klucze leżą na ___ (stół).', 'stole', X('loc-e', 'na (где?) + miejscownik: stół → stole (ó → o, ł → l).')),
      gap('Po ___ (obiad) idę na spacer.', 'obiedzie', X('loc-e', 'po (после) + miejscownik: obiad → obiedzie (d → dzi, a → e).')),
    ],
    resources: [yt('miejscownik polish locative case'), R.wikt, yt('ogłoszenia mieszkanie wynajem czytanie po polsku')],
    homework: [
      hw.write('Napisz ogłoszenie (40–60 słów): wynajmujesz pokój w swoim mieszkaniu. Podaj: gdzie, jakie, ile kosztuje, dla kogo, kontakt.', 40, ['Есть цена и условия', 'Минимум 4 формы miejscownik', 'Формат объявления']),
      hw.write('Opisz swoje mieszkanie lub dzielnicę (80–100 słów).', 80, ['Минимум 6 форм miejscownik']),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l05', parts: ['G', 'P', 'C'], minutes: 45,
    title: 'Celownik',
    ru: 'Дательный падеж',
    theme: 'Święta, prezenty, uczucia',
    theory: `
<p><b>Celownik</b> (komu? czemu?):</p>
<ul><li>кому даём/помогаем: <i>dawać, kupować, pomagać, dziękować, ufać, wierzyć, przeszkadzać</i></li>
<li>состояния: <i>Jest <b>mi</b> zimno. <b>Podoba mi się</b>. <b>Smakuje mi</b>. <b>Brakuje mi</b> rodziny.</i></li>
<li>предлоги: <i>dzięki, przeciw(ko), wbrew, ku</i></li></ul>
<table class="t"><tr><th></th><th>ед.ч.</th><th>мн.ч.</th></tr>
<tr><td>м.р.</td><td>-owi: Markowi, studentowi, lekarzowi<br>искл.: bratu, ojcu, panu, psu, kotu, chłopcu<br>на -a (kolega, tata) — как ж.р.: koledze, tacie</td><td rowspan="3">-om: rodzicom, dzieciom</td></tr>
<tr><td>ж.р.</td><td>как miejscownik: mamie, siostrze, Ani</td></tr>
<tr><td>ср.р.</td><td>-u: dziecku, oknu</td></tr>
<tr><td>прил.</td><td>-emu (м./ср.), -ej (ж.)</td><td>-ym / -im</td></tr></table>
<p>Местоимения: <i>mi/mnie, ci/tobie, mu/jemu, jej, nam, wam, im</i>. Длинные формы — под ударением и после предлогов: <i>dzięki tobie</i>.</p>`,
    vocab: [['Wigilia', 'Сочельник'], ['opłatek', 'облатка'], ['Boże Narodzenie', 'Рождество'], ['Wielkanoc', 'Пасха'], ['pisanka', 'расписное яйцо'], ['Sylwester', 'новогодняя ночь'], ['imieniny', 'именины'], ['rocznica', 'годовщина'], ['składać życzenia', 'поздравлять'], ['zaproszenie', 'приглашение'], ['Wszystkich Świętych', 'День всех святых (1.11)'], ['choinka', 'ёлка']],
    exercises: [
      ch('Kupiłem kwiaty ___.', ['mamę', 'mamie', 'mamą'], 1, X('dat-fem', 'Купил (что?) kwiaty (komu?) mamie — получатель в celownik. «mamę» — biernik, означало бы «купил маму».')),
      gap('Pomagam ___ (mój brat) w lekcjach.', 'mojemu bratu', X('dat-masc-exc', 'pomagać komu? → celownik. Прилагательное -emu, brat — исключение: bratu (не «bratowi»).')),
      ch('Ten film bardzo ___ się podobał.', ['mnie', 'mi', 'mną'], 1, X('dat-pron', 'podobać się komu? → celownik. Без ударения — короткая форма: mi.')),
      gap('Dziękuję ___ (pan) za pomoc.', 'panu', X('dat-masc-exc', 'dziękować komu? → celownik. Pan — исключение: panu.')),
      ch('Daj ___ zabawkę.', ['dziecka', 'dzieckiem', 'dziecku'], 2, X('dat-neut', 'dać komu? → celownik. Ср.р.: dziecko → dziecku.')),
      gap('Jest ___ (ja) zimno.', 'mi', X('dat-pron', 'Состояния (zimno, ciepło, smutno, przykro) — с celownik: Jest mi zimno.')),
      gap('Wysłałam kartkę ___ (rodzice).', 'rodzicom', X('dat-pl', 'wysłać komu? → celownik мн.ч. -om: rodzicom.')),
      ch('Dzięki ___ zdałem egzamin.', ['ci', 'tobie', 'cię'], 1, X('dat-pron', 'dzięki + celownik. После предлога — только длинная форма: tobie.')),
      ch('Brakuje mi ___.', ['rodzinę', 'rodziny', 'rodzinie'], 1, X('brakuje', 'brakować komu? (mi) czego? → dopełniacz: rodziny.')),
    ],
    resources: [yt('celownik polish dative case'), { title: 'Wigilia — Wikipedia (pl)', url: 'https://pl.wikipedia.org/wiki/Wigilia_Bożego_Narodzenia', note: 'Текст для чтения о традициях' }, R.wikt],
    homework: [
      hw.write('Napisz e-mail do kolegi (60–80 słów): zapraszasz go na swoje imieniny/urodziny. Napisz kiedy, gdzie, co planujesz i co ma przynieść.', 60, ['Есть приветствие и прощание', 'Минимум 4 формы celownik', 'Есть дата и время']),
      hw.read('Прочитайте статью о Wigilii в польской Википедии (первые 3 абзаца) и выпишите 8 новых слов.', { title: 'Wigilia — Wikipedia', url: 'https://pl.wikipedia.org/wiki/Wigilia_Bożego_Narodzenia' }),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l06', parts: ['G', 'S', 'P', 'M'], minutes: 50,
    title: 'Czas przeszły',
    ru: 'Прошедшее время',
    theme: 'Wakacje i podróże',
    theory: `
<p>Основа инфинитива без <b>-ć</b> + <b>ł/ła/ło/li/ły</b> + личное окончание:</p>
<table class="t"><tr><th></th><th>м.р.</th><th>ж.р.</th></tr>
<tr><td>ja</td><td>robiłem</td><td>robiłam</td></tr>
<tr><td>ty</td><td>robiłeś</td><td>robiłaś</td></tr>
<tr><td>on / ona / ono</td><td>robił</td><td>robiła / robiło</td></tr>
<tr><td>my</td><td>robiliśmy (м.-личн.)</td><td>robiłyśmy</td></tr>
<tr><td>wy</td><td>robiliście</td><td>robiłyście</td></tr>
<tr><td>oni / one</td><td>robili</td><td>robiły</td></tr></table>
<p><b>Мужско-личная форма</b> (-li) — если в группе есть хотя бы один мужчина: <i>Marek i Ania byli</i>. Иначе — <b>-ły</b>: <i>Ania i Kasia były, dzieci jadły, psy biegały</i>.</p>
<p>Нерегулярные: <i>iść → szedłem/szłam/szli; jeść → jadłem/jedli; móc → mogłem/mogła; wziąć → wziąłem/wzięła/wzięli; mieć → miałem/mieli; chcieć → chciałem/chcieli</i>.</p>`,
    listening: {
      title: 'Wakacje nad morzem',
      script: `W zeszłe wakacje pojechałem z żoną nad morze, do Łeby. Jechaliśmy pociągiem prawie sześć godzin, bo w Gdyni mieliśmy przesiadkę. Pierwszego dnia padał deszcz, więc poszliśmy do muzeum. Potem na szczęście pogoda się poprawiła i codziennie chodziliśmy na plażę. Najbardziej podobały nam się ruchome wydmy. Wróciliśmy do domu zmęczeni, ale bardzo zadowoleni.`,
    },
    vocab: [['nocleg', 'ночлег'], ['zakwaterowanie', 'размещение'], ['bilet powrotny', 'билет туда-обратно'], ['przesiadka', 'пересадка'], ['opóźnienie', 'опоздание, задержка'], ['bagaż podręczny', 'ручная кладь'], ['zwiedzać', 'осматривать (достопримечательности)'], ['wycieczka', 'экскурсия, поездка'], ['przewodnik', 'гид, путеводитель'], ['pamiątka', 'сувенир'], ['nad morzem / w górach', 'на море / в горах'], ['wydma', 'дюна']],
    exercises: [
      ch('Dokąd pojechali?', ['w góry', 'nad morze', 'nad jezioro'], 1, X('listen', '«pojechałem z żoną nad morze, do Łeby». Łeba — город на море, рядом знаменитые дюны.'), 'S'),
      ch('Jak podróżowali?', ['samochodem', 'pociągiem bez przesiadki', 'pociągiem z przesiadką'], 2, X('listen', '«Jechaliśmy pociągiem… bo w Gdyni mieliśmy przesiadkę».'), 'S'),
      ch('Co robili pierwszego dnia?', ['byli na plaży', 'byli w muzeum', 'odpoczywali w hotelu'], 1, X('listen', '«Pierwszego dnia padał deszcz, więc poszliśmy do muzeum». Пляж — уже потом, когда погода улучшилась.'), 'S'),
      gap('Wczoraj (ja, m) ___ (być) w kinie.', 'byłem', X('past-form', 'być → był- + окончание 1 л. м.р. -em: byłem (ж.р. — byłam).')),
      ch('Ania i Kasia ___ do Gdańska.', ['pojechali', 'pojechały', 'pojechało'], 1, X('past-mo', 'Только женщины → немужско-личная форма -ły: pojechały.')),
      ch('Marek i Ania ___ na plaży.', ['były', 'było', 'byli'], 2, X('past-mo', 'В группе есть мужчина (Marek) → мужско-личная форма -li: byli.')),
      gap('Co (ty, f) ___ (robić) wczoraj?', 'robiłaś', X('past-form', 'robić → robił- + ж.р. -a + 2 л. -ś: robiłaś.')),
      gap('On ___ (iść) powoli do domu.', 'szedł', X('past-irr', 'iść — нерегулярный: on szedł, ona szła, oni szli.')),
      gap('Ona nie ___ (móc) przyjść.', 'mogła', X('past-irr', 'móc → on mógł, ona mogła (ó → o).')),
      gap('Dzieci ___ (jeść) lody.', 'jadły', X('past-mo', 'jeść → jadł-. Dzieci — не мужско-личная группа, поэтому -ły: jadły.')),
      gap('Kto ___ (wziąć) mój parasol? (on)', 'wziął', X('past-irr', 'wziąć → on wziął, ona wzięła, oni wzięli.')),
    ],
    resources: [yt('czas przeszły polish past tense'), R.realpolish, R.easy],
    homework: [
      hw.write('Napisz tekst «Moje najlepsze wakacje» (100–120 słów) — typowe zadanie z części «Pisanie».', 100, ['Всё в прошедшем времени', 'Есть хотя бы 2 нерегулярные формы', 'Логичный порядок: начало — события — впечатления']),
      hw.speak('Opowiedz o podróży, która cię zaskoczyła (1,5–2 minuty, czas przeszły).', 120),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l07', parts: ['G', 'P'], minutes: 50,
    title: 'Aspekt czasownika',
    ru: 'Вид глагола',
    theme: 'Codzienność i nawyki',
    theory: `
<p><b>Niedokonany</b> (несов.) — процесс, повтор, привычка: <i>Codziennie <b>robię</b> zakupy. Wczoraj <b>czytałem</b> przez godzinę.</i></p>
<p><b>Dokonany</b> (сов.) — результат, однократное завершённое действие: <i><b>Przeczytałem</b> książkę.</i> Настоящего времени нет: <i>zrobię</i> = сделаю.</p>
<table class="t"><tr><th>Способ</th><th>Пары</th></tr>
<tr><td>приставка</td><td>robić–zrobić, pisać–napisać, czytać–przeczytać, jeść–zjeść, pić–wypić, gotować–ugotować</td></tr>
<tr><td>суффикс</td><td>kupować–kupić, dawać–dać, wstawać–wstać, otwierać–otworzyć, zapominać–zapomnieć</td></tr>
<tr><td>разные корни</td><td>brać–wziąć, mówić–powiedzieć, oglądać–obejrzeć, kłaść–położyć, widzieć–zobaczyć</td></tr></table>
<p>Маркеры: <i>codziennie, często, zwykle, zawsze, przez godzinę</i> → ndk; <i>nagle, w końcu, już, wreszcie, za godzinę</i> → dk.</p>
<div class="tip">Классика экзамена: <i>Kiedy <b>jadłem</b> obiad (фон), <b>zadzwonił</b> telefon (событие).</i></div>`,
    vocab: [['budzik', 'будильник'], ['brać prysznic', 'принимать душ'], ['sprzątać', 'убирать'], ['odkurzać', 'пылесосить'], ['zmywać naczynia', 'мыть посуду'], ['robić pranie', 'стирать'], ['wyrzucać śmieci', 'выносить мусор'], ['dojeżdżać do pracy', 'ездить на работу'], ['zwykle', 'обычно'], ['rzadko', 'редко'], ['nagle', 'вдруг'], ['w końcu', 'наконец']],
    exercises: [
      ch('Codziennie ___ o siódmej.', ['wstaję', 'wstanę'], 0, X('asp-ndk', '«codziennie» — привычка → несовершенный вид: wstaję. «wstanę» (dk) — это будущее «встану».')),
      ch('Obiecuję, że jutro ___ ci tę książkę.', ['oddaję', 'oddam'], 1, X('asp-dk', 'Обещание конкретного результата в будущем → dk: oddam (форма настоящего у dk = будущее).')),
      ch('Wczoraj cały wieczór ___ telewizję.', ['obejrzałem', 'oglądałem'], 1, X('asp-ndk', '«cały wieczór» подчёркивает процесс, а не результат → ndk: oglądałem.')),
      ch('W końcu ___ ten raport!', ['skończyłem', 'kończyłem'], 0, X('asp-dk', '«W końcu» — достигнут результат → dk: skończyłem.')),
      ch('Kiedy ___ obiad, zadzwonił telefon.', ['zjadłem', 'jadłem'], 1, X('asp-bg', 'Обед — длительный фон (ndk: jadłem), звонок — событие (dk). С «zjadłem» звонок был бы после обеда, а «kiedy» тут значит «в то время как».')),
      gap('Przepraszam, (ja, m) ___ (zapomnieć) o spotkaniu.', 'zapomniałem', X('past-form', 'zapomnieć → zapomniał- + -em. Обратите внимание: e → a (zapomnieć → zapomniałem).')),
      match('Соедините видовые пары', [['kupować', 'kupić'], ['brać', 'wziąć'], ['mówić', 'powiedzieć'], ['oglądać', 'obejrzeć'], ['kłaść', 'położyć'], ['widzieć', 'zobaczyć']], X('asp-pairs', 'Пары brać–wziąć, mówić–powiedzieć, oglądać–obejrzeć, kłaść–położyć образованы от разных корней — их нужно выучить.')),
      ch('Za godzinę ___ obiad.', ['ugotuję', 'gotuję'], 0, X('asp-dk', '«Za godzinę» + готовый результат → dk: ugotuję (= приготовлю).')),
    ],
    resources: [yt('aspekt dokonany niedokonany'), R.poradnia],
    homework: [
      hw.write('Napisz dwa krótkie teksty (po 50 słów): «Mój zwykły dzień» (ndk) i «Wczoraj zdarzyło się coś niezwykłego» (dk + ndk).', 100, ['В первом — только несовершенный вид', 'Во втором — фон (ndk) + события (dk)']),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l08', parts: ['G', 'P', 'M'], minutes: 45,
    title: 'Czas przyszły',
    ru: 'Будущее время',
    theme: 'Plany na przyszłość',
    theory: `
<p><b>Dokonany</b> — простая форма: <i>zrobię, pojadę, kupię, napiszę</i>.</p>
<p><b>Niedokonany</b> — сложная форма: <i>będę + инфинитив</i> или <i>będę + форма на -ł</i>: <i>będę robić = będę robił/robiła</i>. Обе правильные.</p>
<table class="t"><tr><th>być</th><th></th></tr>
<tr><td>będę, będziesz, będzie</td><td>będziemy, będziecie, będą</td></tr></table>
<p>Планы: <i>mieć zamiar, zamierzać, planować + инфинитив</i>.</p>
<div class="tip">В придаточных времени/условия польский использует будущее: <i>Kiedy <b>będziesz</b> w Warszawie, zadzwoń.</i> Ошибка: «będę zrobić» — с dk глаголом <b>będę</b> не используется.</div>`,
    vocab: [['zamierzać', 'намереваться'], ['mieć zamiar', 'собираться'], ['postanowienie', 'решение, зарок'], ['pojutrze', 'послезавтра'], ['wkrótce', 'скоро'], ['w przyszłym tygodniu', 'на следующей неделе'], ['za miesiąc', 'через месяц'], ['przeprowadzić się', 'переехать'], ['oszczędzać', 'копить, экономить'], ['cel', 'цель'], ['marzenie', 'мечта'], ['prędzej czy później', 'рано или поздно']],
    exercises: [
      ch('Jutro ___ cały dzień w domu.', ['jestem', 'będę', 'byłem'], 1, X('fut-ndk', '«Jutro» — будущее. Być в будущем: będę.')),
      gap('W przyszłym roku (ja) ___ (pojechać) do Hiszpanii.', 'pojadę', X('fut-dk', 'pojechać — dk, будущее образуется простой формой: pojadę (без «będę»).')),
      ch('Wieczorem (my) ___ oglądać mecz.', ['będą', 'będziecie', 'będziemy'], 2, X('fut-ndk', 'Подлежащее «my» → będziemy. będą — oni, będziecie — wy.')),
      ch('Za tydzień (ja) ___ egzamin.', ['będę zdać', 'zdam', 'zdaję'], 1, X('fut-dk', 'zdać — dk → простое будущее: zdam. «będę» с совершенным видом не используется. «zdaję» = сдаю (процесс, не обязательно успешно).')),
      gap('Oni ___ (mieć) dużo pracy.', ['będą mieli', 'będą mieć'], X('fut-ndk', 'mieć — ndk: będą + инфинитив или форма на -li. Обе формы правильные.')),
      ch('Kiedy ___ w Warszawie, zadzwoń do mnie.', ['jesteś', 'będziesz', 'byłeś'], 1, X('fut-clause', 'Речь о будущем, поэтому и после «kiedy» будущее время: będziesz (в отличие от русского «когда будешь» — тут совпадает, но в английском было бы настоящее).')),
      gap('Mam ___ kupić nowy telefon.', 'zamiar', X('mieć-zamiar', 'Устойчивое выражение: mieć zamiar + инфинитив = собираться.')),
      ch('Co ___ robić w weekend?', ['będziesz', 'zrobisz', 'jesteś'], 0, X('fut-ndk', 'Перед инфинитивом robić нужно вспомогательное będziesz. «zrobisz» — это уже готовая форма dk, инфинитив после неё не ставится.')),
    ],
    resources: [yt('czas przyszły polish future tense'), R.easy],
    homework: [
      hw.write('E-mail do kolegi (80–100 słów): opisz swoje plany na najbliższe wakacje i zaproponuj wspólny wyjazd.', 80, ['Есть оба типа будущего (pojadę / będę zwiedzać)', 'Есть приглашение/предложение', 'Неформальный стиль: Cześć…, Pozdrawiam']),
      hw.speak('Jakie masz plany na najbliższy rok? (1,5 minuty)', 90),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l09', parts: ['G', 'S', 'M'], minutes: 50,
    title: 'Czasowniki ruchu',
    ru: 'Глаголы движения',
    theme: 'Transport i miasto',
    theory: `
<table class="t"><tr><th>Однонаправленный (сейчас, один раз)</th><th>Разнонаправленный (регулярно)</th></tr>
<tr><td>iść — идти пешком</td><td>chodzić</td></tr>
<tr><td>jechać — ехать</td><td>jeździć</td></tr>
<tr><td>lecieć — лететь</td><td>latać</td></tr>
<tr><td>nieść / wieźć — нести / везти</td><td>nosić / wozić</td></tr></table>
<p>Приставки (пары dk/ndk):</p>
<table class="t"><tr><th>dk</th><th>ndk</th><th>значение</th></tr>
<tr><td>przyjść / przyjechać</td><td>przychodzić / przyjeżdżać</td><td>прийти / приехать</td></tr>
<tr><td>wyjść / wyjechać</td><td>wychodzić / wyjeżdżać</td><td>выйти / уехать</td></tr>
<tr><td>wejść / wjechać</td><td>wchodzić / wjeżdżać</td><td>войти / въехать</td></tr>
<tr><td>przejść / przejechać</td><td>przechodzić / przejeżdżać</td><td>перейти / проехать</td></tr>
<tr><td>dojść / dojechać</td><td>dochodzić / dojeżdżać</td><td>дойти / доехать</td></tr>
<tr><td>odejść / odjechać</td><td>odchodzić / odjeżdżać</td><td>отойти / отъехать</td></tr>
<tr><td>zejść / zjechać</td><td>schodzić / zjeżdżać</td><td>спуститься</td></tr>
<tr><td>pójść / pojechać</td><td>—</td><td>пойти / поехать</td></tr></table>
<div class="tip">iść + приставка → <i>-jść</i>: przyjdę, wyjdę, wejdę, pójdę.</div>`,
    listening: {
      title: 'Komunikat na dworcu',
      script: `Uwaga, uwaga. Pociąg ekspresowy z Warszawy Centralnej do Krakowa Głównego, planowy odjazd godzina czternasta dwadzieścia, odjedzie z opóźnieniem około dwudziestu pięciu minut. Pociąg odjedzie z peronu trzeciego, tor piąty. Opóźnienie może ulec zmianie. Za utrudnienia przepraszamy.`,
    },
    vocab: [['przystanek', 'остановка'], ['peron / tor', 'платформа / путь'], ['rozkład jazdy', 'расписание'], ['bilet ulgowy', 'льготный билет'], ['kontroler (pot. kanar)', 'контролёр'], ['mandat', 'штраф'], ['skasować bilet', 'прокомпостировать билет'], ['skrzyżowanie', 'перекрёсток'], ['rondo', 'круговое движение'], ['skręcić w lewo', 'повернуть налево'], ['prosto', 'прямо'], ['utrudnienia', 'затруднения (в движении)']],
    exercises: [
      ch('Dokąd jedzie pociąg?', ['do Warszawy', 'do Krakowa', 'do Katowic'], 1, X('listen', '«z Warszawy Centralnej do Krakowa Głównego» — z = откуда, do = куда. Warszawa — пункт отправления.'), 'S'),
      ch('O której pociąg miał odjechać?', ['12:20', '14:45', '14:20'], 2, X('listen', '«planowy odjazd godzina czternasta dwadzieścia» = 14:20. 14:45 — это с учётом опоздания, но вопрос про плановое время.'), 'S'),
      ch('Jakie jest opóźnienie?', ['około 25 minut', 'około 15 minut', 'około 45 minut'], 0, X('listen', '«z opóźnieniem około dwudziestu pięciu minut» = ~25 минут.'), 'S'),
      ch('Z którego peronu odjedzie pociąg?', ['z piątego', 'z trzeciego', 'z drugiego'], 1, X('listen', '«z peronu trzeciego, tor piąty» — peron (платформа) и tor (путь) — разные вещи. Пятый — это путь.'), 'S'),
      ch('Codziennie ___ do pracy pieszo.', ['idę', 'chodzę'], 1, X('motion-multi', '«Codziennie» — регулярное действие → chodzę. idę — только сейчас / один раз.')),
      ch('Teraz ___ do sklepu, zaraz wracam.', ['chodzę', 'idę'], 1, X('motion-uni', '«Teraz» — конкретное движение в одну сторону → idę.')),
      ch('Często ___ do Krakowa pociągiem.', ['jadę', 'jeżdżę'], 1, X('motion-multi', '«Często» — повторяющиеся поездки → jeżdżę.')),
      ch('___ przez ulicę tylko na zielonym świetle.', ['Wychodzę', 'Przechodzę', 'Dochodzę'], 1, X('motion-prefix', 'prze- + przez = через: przechodzić przez ulicę. wy- = выходить, do- = доходить.')),
      ch('O której ___ z domu?', ['wchodzisz', 'przychodzisz', 'wychodzisz'], 2, X('motion-prefix', 'wy- + z = выходить откуда: wychodzić z domu. w- = входить (wchodzić do domu).')),
      gap('W przyszłym tygodniu (my) ___ (polecieć) do Londynu.', 'polecimy', X('fut-dk', 'polecieć — dk → простое будущее: polecimy.')),
      match('Соедините', [['przyjść', 'прийти'], ['wyjść', 'выйти'], ['wejść', 'войти'], ['przejść', 'перейти'], ['zejść', 'спуститься'], ['odejść', 'отойти']], X('motion-prefix', 'przy- = при-, wy- = вы-, w- = в-, prze- = пере-, z- = с- (вниз), od- = от-. После приставки iść → -jść.')),
    ],
    resources: [yt('czasowniki ruchu iść chodzić jechać jeździć'), yt('komunikaty na dworcu po polsku')],
    homework: [
      hw.speak('Opisz drogę z dworca do twojego domu (ok. 1 minuty): skręć, idź prosto, przejdź przez…', 60),
      hw.listen('Найдите на YouTube вокзальные объявления на польском, послушайте 3 штуки и запишите: куда, во сколько, какой перрон.', yt('komunikaty na dworcu PKP')),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l10', parts: ['G', 'S', 'P', 'M'], minutes: 50,
    title: 'Tryb rozkazujący',
    ru: 'Повелительное наклонение',
    theme: 'Zdrowie, u lekarza',
    theory: `
<p>Берём 3 л. мн.ч. настоящего (или простого будущего) и отбрасываем <b>-ą</b>:</p>
<table class="t"><tr><th>oni</th><th>ty</th><th>my</th><th>wy</th></tr>
<tr><td>czytają</td><td>czytaj!</td><td>czytajmy!</td><td>czytajcie!</td></tr>
<tr><td>piszą</td><td>pisz!</td><td>piszmy!</td><td>piszcie!</td></tr>
<tr><td>robią</td><td>rób!</td><td>róbmy!</td><td>róbcie!</td></tr>
<tr><td>idą</td><td>idź!</td><td>idźmy! / chodźmy!</td><td>idźcie!</td></tr></table>
<p>Нерегулярные: <i>być → bądź, mieć → miej, wziąć → weź, dać → daj, jeść → jedz, spać → śpij, pić → pij</i>.</p>
<p>Вежливо: <i><b>Proszę</b> usiąść / oddychać. <b>Niech pan/pani</b> usiądzie.</i> Отрицание обычно с ndk: <i>Nie pal! Nie jedz tego!</i></p>`,
    listening: {
      title: 'Telefon do przychodni',
      script: `— Przychodnia Zdrowie, dzień dobry, w czym mogę pomóc?
— Dzień dobry, chciałbym zapisać się do lekarza rodzinnego. Nazywam się Piotr Nowak.
— Czy ma pan już kartę w naszej przychodni?
— Tak, byłem u państwa w zeszłym roku.
— Dobrze. Najbliższy wolny termin u doktor Kowalskiej jest w czwartek o szesnastej trzydzieści.
— W czwartek niestety pracuję do siedemnastej. Czy jest coś w piątek rano?
— W piątek mogę zaproponować godzinę ósmą piętnaście.
— Świetnie, to mi pasuje.
— Co panu dolega?
— Od tygodnia mam kaszel i boli mnie gardło. Nie mam gorączki.
— Rozumiem. Proszę przyjść dziesięć minut wcześniej i zabrać dowód osobisty.
— Dobrze, dziękuję bardzo. Do widzenia.`,
    },
    vocab: [['przychodnia', 'поликлиника'], ['lekarz rodzinny', 'семейный врач'], ['skierowanie', 'направление'], ['recepta', 'рецепт'], ['zwolnienie lekarskie (L4)', 'больничный лист'], ['gorączka', 'температура, жар'], ['kaszel', 'кашель'], ['katar', 'насморк'], ['przeziębienie', 'простуда'], ['Co panu dolega?', 'Что вас беспокоит?'], ['zapisać się do lekarza', 'записаться к врачу'], ['ubezpieczenie zdrowotne', 'медицинская страховка']],
    exercises: [
      ch('Dlaczego czwartek nie pasuje Piotrowi?', ['ma inną wizytę', 'pracuje do 17:00', 'wyjeżdża'], 1, X('listen', '«W czwartek niestety pracuję do siedemnastej» — ответ после «niestety».'), 'S'),
      ch('Kiedy jest wizyta?', ['w czwartek o 16:30', 'w piątek o 8:30', 'w piątek o 8:15'], 2, X('listen', '«W piątek mogę zaproponować godzinę ósmą piętnaście» = 8:15. Четверг 16:30 Пётр отклонил.'), 'S'),
      ch('Jakie objawy ma Piotr?', ['gorączkę i kaszel', 'kaszel i ból gardła', 'ból głowy'], 1, X('listen', '«mam kaszel i boli mnie gardło. Nie mam gorączki» — отрицание «nie mam» исключает температуру.'), 'S'),
      ch('Co musi zabrać?', ['skierowanie', 'dowód osobisty', 'receptę'], 1, X('listen', '«Proszę… zabrać dowód osobisty».'), 'S'),
      gap('___ (wziąć, ty) ten lek trzy razy dziennie.', 'Weź', X('imp-irr', 'wziąć — нерегулярный императив: weź (wy: weźcie).')),
      ch('Proszę głęboko ___.', ['oddychaj', 'oddychać', 'oddycha'], 1, X('imp-polite', 'После вежливого «Proszę» ставится инфинитив: Proszę oddychać.')),
      gap('Nie ___ (palić, ty) papierosów!', 'pal', X('imp-form', 'palą → pal! Запрет — с несовершенным видом: Nie pal!')),
      ch('___ spokojny, wszystko będzie dobrze.', ['Być', 'Jesteś', 'Bądź'], 2, X('imp-irr', 'być — нерегулярный императив: bądź (wy: bądźcie).')),
      ch('Niech pani ___ na tym krześle.', ['usiądź', 'usiądzie', 'usiąść'], 1, X('imp-polite', 'Niech + 3-е лицо глагола: niech pani usiądzie. «usiądź» — на «ты».')),
      gap('___ (pić, wy) dużo wody!', 'Pijcie', X('imp-form', 'piją → pij! → для wy добавляем -cie: pijcie!')),
      gap('___ (iść, my) już do domu!', ['Chodźmy', 'Idźmy'], X('imp-irr', 'Для «my» правильны обе формы, но в речи гораздо чаще «Chodźmy!».')),
    ],
    resources: [yt('tryb rozkazujący polish imperative'), yt('u lekarza po polsku dialog'), { title: 'NFZ — Wikipedia (pl)', url: 'https://pl.wikipedia.org/wiki/Narodowy_Fundusz_Zdrowia', note: 'Чтение: как устроена медицина в Польше' }],
    homework: [
      hw.write('Napisz e-mail do szefa (50–70 słów): jesteś chory, nie przyjdziesz do pracy, kiedy wrócisz, co trzeba zrobić za ciebie.', 50, ['Формальный стиль: Szanowny Panie / Szanowna Pani', 'Есть причина и сроки', 'Есть просьба (proszę + inf.)']),
      hw.speak('Dialog u lekarza: opisz objawy, zapytaj o leki i zwolnienie. Nagraj obie role (1,5 minuty).', 90),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l11', parts: ['G', 'P', 'M'], minutes: 45,
    title: 'Tryb przypuszczający',
    ru: 'Сослагательное наклонение',
    theme: 'Marzenia i rady',
    theory: `
<p>Форма на <b>-ł</b> + <b>by</b> + личное окончание:</p>
<table class="t"><tr><th></th><th>м.р.</th><th>ж.р.</th></tr>
<tr><td>ja</td><td>zrobiłbym</td><td>zrobiłabym</td></tr>
<tr><td>ty</td><td>zrobiłbyś</td><td>zrobiłabyś</td></tr>
<tr><td>on/ona</td><td>zrobiłby</td><td>zrobiłaby</td></tr>
<tr><td>my</td><td>zrobilibyśmy</td><td>zrobiłybyśmy</td></tr>
<tr><td>wy</td><td>zrobilibyście</td><td>zrobiłybyście</td></tr>
<tr><td>oni/one</td><td>zrobiliby</td><td>zrobiłyby</td></tr></table>
<ul><li>вежливость: <i>Chciałbym zapytać… Czy mógłbyś mi pomóc?</i></li>
<li>совет: <i>Na twoim miejscu poszedłbym do lekarza.</i></li>
<li>нереальное условие: <i><b>Gdybym</b> miał czas, <b>pojechałbym</b> w góry.</i> (gdybym, gdybyś, gdyby, gdybyśmy, gdybyście, gdyby + форма на -ł)</li>
<li>реальное условие — без by: <i>Jeśli <b>będę</b> miał czas, <b>pojadę</b>.</i></li>
<li>желание о другом: <i>Chcę, <b>żebyś</b> przyszedł.</i></li></ul>`,
    vocab: [['marzyć o', 'мечтать о'], ['na twoim miejscu', 'на твоём месте'], ['radzić', 'советовать'], ['warto', 'стоит (имеет смысл)'], ['opłaca się', 'выгодно'], ['spełnić marzenie', 'исполнить мечту'], ['wygrać w lotto', 'выиграть в лотерею'], ['żałować', 'жалеть'], ['mieć szczęście', 'везти'], ['szansa', 'шанс'], ['powinieneś / powinnaś', 'ты должен / должна'], ['propozycja', 'предложение']],
    exercises: [
      gap('(ja, m) ___ (chcieć) zarezerwować stolik na dwie osoby.', 'Chciałbym', X('cond-form', 'Вежливая просьба: chciał- + by + -m = chciałbym (ж.р. chciałabym).')),
      ch('Czy ___ mi pomóc?', ['mogłeś', 'mógłbyś', 'możesz by'], 1, X('cond-form', 'móc → mógł + by + -ś = mógłbyś. «mogłeś» — прошедшее время («ты мог»).')),
      gap('Gdybym ___ (mieć, f) więcej pieniędzy, kupiłabym dom.', 'miała', X('cond-gdyby', 'После «gdybym» — только форма на -ł без by: miała (by уже есть в «gdybym»).')),
      ch('Gdybyśmy wygrali w lotto, ___ dookoła świata.', ['pojedziemy', 'pojechaliśmy', 'pojechalibyśmy'], 2, X('cond-gdyby', 'Нереальное условие с gdyby → в главной части тоже сослагательное: pojechalibyśmy.')),
      ch('Jeśli jutro ___ ładna pogoda, pójdziemy na plażę.', ['będzie', 'byłaby', 'jest'], 0, X('cond-real', 'Реальное условие с «jeśli» о будущем → будущее время: będzie. Сослагательное — только с gdyby.')),
      gap('Na twoim miejscu (ja, m) ___ (zadzwonić) do niego.', 'zadzwoniłbym', X('cond-form', 'Совет «на твоём месте я бы…» → сослагательное: zadzwonił + by + -m.')),
      ch('Mama chce, ___ wrócił wcześnie.', ['że', 'żebyś', 'gdybyś'], 1, X('zeby', 'Желание, чтобы другой человек что-то сделал → żeby + -ś: żebyś wrócił. «że» — только для фактов.')),
      ch('Ty ___ więcej odpoczywać.', ['powinieneś', 'powinien', 'powinno'], 0, X('powinien', 'ty (м.р.) → powinieneś; powinien — on.')),
    ],
    resources: [yt('tryb przypuszczający gdybym polish conditional'), R.poradnia],
    homework: [
      hw.write('«Co byś zrobił/zrobiła, gdybyś wygrał/wygrała milion złotych?» (100 słów)', 100, ['Минимум 5 форм с -bym/-byś', 'Есть хотя бы одно «gdyby…»']),
      hw.speak('Twój kolega nie może znaleźć pracy. Daj mu 4–5 rad (1 minuta): Na twoim miejscu…, Powinieneś…, Warto…', 60),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l12', parts: ['G', 'P', 'M'], minutes: 45,
    title: 'Stopniowanie przymiotników i przysłówków',
    ru: 'Степени сравнения',
    theme: 'Ubrania i porównania',
    theory: `
<p>Сравнительная: <b>-szy / -ejszy</b>; превосходная: <b>naj-</b> + сравнительная.</p>
<table class="t"><tr><th>Тип</th><th>Примеры</th></tr>
<tr><td>-szy</td><td>nowy → nowszy → najnowszy; młody → młodszy</td></tr>
<tr><td>-ejszy</td><td>ładny → ładniejszy; łatwy → łatwiejszy; ciepły → cieplejszy</td></tr>
<tr><td>чередование</td><td>wysoki → wyższy, niski → niższy, drogi → droższy, krótki → krótszy, bliski → bliższy</td></tr>
<tr><td>нерегулярные</td><td>dobry → lepszy, zły → gorszy, duży → większy, mały → mniejszy</td></tr>
<tr><td>описательная</td><td>bardziej / najbardziej + прил.: bardziej zmęczony, najbardziej interesujący</td></tr></table>
<p>Наречия: <i>szybko → szybciej, dobrze → lepiej, źle → gorzej, dużo → więcej, mało → mniej</i>.</p>
<p>Сравнение: <b>niż</b> + mianownik <i>(wyższy niż brat)</i> или <b>od</b> + dopełniacz <i>(wyższy od brata)</i>. Конструкции: <i>coraz lepiej; im więcej…, tym lepiej</i>.</p>`,
    vocab: [['przymierzalnia', 'примерочная'], ['rozmiar', 'размер'], ['pasować', 'подходить'], ['za ciasny', 'слишком тесный'], ['za luźny', 'слишком свободный'], ['wyprzedaż', 'распродажа'], ['rabat', 'скидка'], ['zwrot towaru', 'возврат товара'], ['wymiana', 'обмен'], ['płaszcz', 'пальто'], ['kurtka', 'куртка'], ['spodnie', 'брюки']],
    exercises: [
      gap('Ta sukienka jest ___ (ładny) niż tamta.', 'ładniejsza', X('comp-form', 'ładny → ładniejszy, и согласуем с sukienka (ж.р.): ładniejsza.')),
      ch('To jest ___ film w tym roku.', ['lepszy', 'najdobrzejszy', 'najlepszy'], 2, X('comp-irr', '«w tym roku» — лучший из всех → превосходная степень. dobry — нерегулярный: najlepszy.')),
      gap('Mój brat jest ___ (wysoki) ode mnie.', 'wyższy', X('comp-form', 'wysoki → wyższy (чередование s → ż).')),
      ch('Mówisz po polsku coraz ___.', ['lepszy', 'lepiej', 'dobrze'], 1, X('comp-irr', 'Как говоришь? → нужно наречие: dobrze → lepiej. lepszy — прилагательное.')),
      ch('Kraków jest mniejszy ___ Warszawa.', ['od', 'jak', 'niż'], 2, X('comp-niz-od', '«Warszawa» в mianownik → нужен niż. После «od» было бы «od Warszawy».')),
      gap('Kraków jest mniejszy od ___ (Warszawa).', 'Warszawy', X('comp-niz-od', 'od + dopełniacz: Warszawa → Warszawy.')),
      gap('Ten płaszcz jest ___ (drogi) niż kurtka.', 'droższy', X('comp-form', 'drogi → droższy (чередование g → ż).')),
      ch('Im więcej się uczysz, ___ wiesz.', ['więcej', 'tym więcej', 'tak więcej'], 1, X('im-tym', 'Конструкция «im…, tym…» — вторая часть обязательно с «tym».')),
      ch('To jest ___ książka, jaką czytałem.', ['bardziej interesująca', 'najbardziej interesująca', 'interesująca'], 1, X('comp-analytic', '«jaką czytałem» — самая из всех → превосходная. Interesujący — длинное прилагательное, поэтому najbardziej.')),
    ],
    resources: [yt('stopniowanie przymiotników'), yt('w sklepie odzieżowym po polsku')],
    homework: [
      hw.write('Porównaj dwa miasta, w których mieszkałeś/mieszkałaś (100 słów).', 100, ['Минимум 6 сравнительных форм', 'Есть niż и od', 'Есть вывод: Moim zdaniem…']),
      hw.speak('Zakupy w internecie czy w sklepie? Porównaj i powiedz, co wolisz (1,5 minuty).', 90),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l13', parts: ['G', 'C', 'P'], minutes: 50,
    title: 'Liczebniki',
    ru: 'Числительные, даты, время, цены',
    theme: 'Ogłoszenia, daty i ceny',
    theory: `
<table class="t"><tr><th>Число</th><th>Форма существительного</th><th>Пример</th></tr>
<tr><td>1</td><td>mianownik ед.ч.</td><td>jeden kot, jedna kobieta</td></tr>
<tr><td>2, 3, 4 (22, 23, 24…)</td><td>mianownik мн.ч.</td><td>dwa koty, dwie kobiety, trzy okna</td></tr>
<tr><td>5+ (и 11–21, 25…)</td><td>dopełniacz мн.ч.</td><td>pięć kotów, dwanaście lat</td></tr>
<tr><td>мужчины (люди)</td><td>dwóch/trzech/pięciu + dopełniacz</td><td>dwóch studentów (или dwaj studenci)</td></tr>
<tr><td>дети, смешанные группы</td><td>собирательные</td><td>dwoje dzieci, troje dzieci</td></tr></table>
<p><b>Деньги/годы:</b> 1 złoty, 2–4 złote, 5+ złotych; 1 rok, 2–4 lata, 5+ lat; 22 lata, 25 lat.</p>
<p><b>Даты</b> — порядковое в dopełniacz + месяц в dopełniacz: <i>trzeciego maja, dwudziestego piątego grudnia</i>. Месяцы: stycznia, lutego, marca, kwietnia, maja, czerwca, lipca, sierpnia, września, października, listopada, grudnia.</p>
<p><b>Время:</b> <i>o piątej, o wpół do szóstej (5:30), piętnaście po piątej, za kwadrans szósta (5:45)</i>.</p>`,
    vocab: [['połowa', 'половина'], ['ćwierć', 'четверть'], ['kwadrans', 'четверть часа'], ['wpół do', 'половина (о времени)'], ['około', 'около'], ['ponad', 'более'], ['prawie', 'почти'], ['większość', 'большинство'], ['kilkanaście', 'больше десяти (11–19)'], ['kilkadziesiąt', 'несколько десятков'], ['miesięcznie', 'ежемесячно'], ['zatrudnić', 'нанять']],
    exercises: [
      match('Чтение: кому подходит объявление?', [
        ['Szukasz pracy na wakacje', 'Zatrudnimy studentów do pracy sezonowej nad morzem (lipiec–sierpień).'],
        ['Chcesz poprawić polski', 'Lekcje polskiego dla obcokrajowców, przygotowanie do egzaminu B1.'],
        ['Chcesz kupić tani rower dla dziecka', 'Sprzedam rowerek dziecięcy, stan bardzo dobry, 150 zł.'],
        ['Zgubiłeś psa', 'Znaleziono małego czarnego psa w okolicy parku. Tel. po 18:00.'],
        ['Szukasz pokoju blisko uczelni', 'Pokój do wynajęcia dla studentki, 5 minut od uniwersytetu, 900 zł.'],
      ], X('read', 'Ищите ключевое слово ситуации в объявлении: «na wakacje» ↔ «lipiec–sierpień», «poprawić polski» ↔ «lekcje polskiego», «zgubiłeś psa» ↔ «znaleziono psa».'), 'C'),
      ch('Mam dwadzieścia dwa ___.', ['lat', 'lata', 'roku'], 1, X('num-234', 'Последняя цифра 2 (22) → mianownik мн.ч.: lata. Сравните: 25 lat.')),
      ch('To kosztuje pięć ___.', ['złote', 'złoty', 'złotych'], 2, X('num-5', '5+ → dopełniacz мн.ч.: złotych. 2–4 złote, 1 złoty.')),
      gap('Kupiłam trzy ___ (bilet).', 'bilety', X('num-234', '3 → mianownik мн.ч.: bilety.')),
      ch('W sali jest pięciu ___.', ['studenci', 'studentów', 'studentami'], 1, X('num-5', 'Мужчины + 5 → pięciu + dopełniacz мн.ч.: studentów.')),
      ch('Mam ___ córki.', ['dwa', 'dwoje', 'dwie'], 2, X('num-dwie', 'Córka — ж.р. → dwie. dwa — для м.р./ср.р., dwoje — для детей и смешанных групп.')),
      gap('Spotkajmy się o ___ (5, порядк.).', 'piątej', X('num-date', 'Время: o + порядковое в miejscownik ж.р. (godzina): o piątej.')),
      ch('Urodziłem się trzeciego ___.', ['maj', 'maja', 'majem'], 1, X('num-date', 'В дате месяц стоит в dopełniacz: trzeciego maja.')),
      gap('Mam dwoje ___ (dziecko).', 'dzieci', X('num-dwie', 'Собирательное dwoje + dopełniacz мн.ч.: dzieci.')),
      ch('Mieszkam w Polsce od pięciu ___.', ['lata', 'lat', 'roki'], 1, X('num-5', 'pięć → dopełniacz мн.ч.: lat (rok → lata → lat).')),
    ],
    resources: [yt('liczebniki polskie daty godziny'), R.wikt],
    homework: [
      hw.write('Ogłoszenie (40–60 słów): sprzedajesz meble przed przeprowadzką. Podaj ceny, daty i godziny kontaktu.', 40, ['Минимум 3 цены в правильной форме', 'Есть дата словами', 'Есть время']),
      hw.read('Откройте любой сайт объявлений на польском (поиск «ogłoszenia lokalne»), прочитайте 10 объявлений и выпишите 10 новых слов.', { title: 'Поиск: ogłoszenia lokalne', url: 'https://www.google.com/search?q=og%C5%82oszenia+lokalne' }),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l14', parts: ['G', 'P'], minutes: 45,
    title: 'Zaimki i «się»',
    ru: 'Местоимения, «się», «swój»',
    theme: 'Relacje międzyludzkie',
    theory: `
<table class="t"><tr><th>M.</th><th>D./B.</th><th>C.</th><th>N.</th><th>Ms.</th></tr>
<tr><td>ja</td><td>mnie</td><td>mi / mnie</td><td>mną</td><td>mnie</td></tr>
<tr><td>ty</td><td>ciebie / cię</td><td>tobie / ci</td><td>tobą</td><td>tobie</td></tr>
<tr><td>on</td><td>jego / go / niego</td><td>jemu / mu / niemu</td><td>nim</td><td>nim</td></tr>
<tr><td>ona</td><td>D.: jej / niej<br>B.: ją / nią</td><td>jej / niej</td><td>nią</td><td>niej</td></tr>
<tr><td>my</td><td>nas</td><td>nam</td><td>nami</td><td>nas</td></tr>
<tr><td>wy</td><td>was</td><td>wam</td><td>wami</td><td>was</td></tr>
<tr><td>oni</td><td>ich / nich</td><td>im / nim</td><td>nimi</td><td>nich</td></tr></table>
<ul><li>Короткие формы без ударения: <i>Widzę <b>cię</b>. Daj <b>mi</b>.</i> Длинные — под ударением и после предлогов: <i>dla <b>ciebie</b>, o <b>tobie</b></i>.</li>
<li>После предлога 3-е лицо получает <b>n-</b>: <i>do niego, z nią, o nich</i>.</li>
<li><b>się</b>: возвратность (<i>myć się</i>), взаимность (<i>poznać się</i>), безличность (<i>Mówi się, że…</i>). <i>siebie/sobie/sobą</i> — себя.</li>
<li><b>swój</b> — когда владелец = подлежащее: <i>Anna wzięła <b>swój</b> parasol</i> (свой), <i>jej parasol</i> — чужой (другой женщины).</li></ul>`,
    vocab: [['przyjaźń', 'дружба'], ['znajomy', 'знакомый'], ['zaufanie', 'доверие'], ['kłótnia', 'ссора'], ['pogodzić się', 'помириться'], ['rozstać się', 'расстаться'], ['zakochać się', 'влюбиться'], ['umówić się', 'договориться о встрече'], ['ślub / wesele', 'свадебная церемония / свадьба'], ['polegać na kimś', 'полагаться на кого-то'], ['dogadywać się', 'находить общий язык'], ['wspierać', 'поддерживать']],
    exercises: [
      ch('Czekam na ___. (on)', ['jego', 'go', 'niego'], 2, X('pron-n', 'После предлога «na» местоимение 3-го лица получает n-: na niego.')),
      ch('To prezent dla ___. (ty)', ['cię', 'ciebie', 'tobie'], 1, X('pron-long', 'dla + dopełniacz, после предлога — длинная форма: ciebie. «tobie» — celownik.')),
      gap('Rozmawiałem z ___ (ona) wczoraj.', 'nią', X('pron-n', 'z + narzędnik; после предлога — n-форма: z nią.')),
      ch('Pomóż ___, proszę. (ja)', ['mnie', 'mną', 'mi'], 2, X('dat-pron', 'pomagać komu? → celownik; без ударения — короткая форма: mi.')),
      ch('Anna zabrała ___ parasol (свой).', ['jej', 'swój', 'jego'], 1, X('swoj', 'Владелец (Anna) — подлежащее → swój. «jej parasol» значило бы зонт другой женщины.')),
      gap('Oni często kłócą ___.', 'się', X('sie', 'kłócić się — возвратный глагол, się обязательно.')),
      ch('Opowiedz mi o ___. (wy)', ['wam', 'wami', 'was'], 2, X('pron-loc', 'o + miejscownik: o was. wam — celownik, wami — narzędnik.')),
      gap('Poznaliśmy ___ na studiach.', 'się', X('sie', 'Взаимное действие (познакомились друг с другом) → się.')),
      ch('W Polsce ___, że trzynastka przynosi pecha.', ['mówi się', 'mówią się', 'mówi siebie'], 0, X('sie', 'Безличная конструкция: 3 л. ед.ч. + się = «говорят, принято говорить».')),
    ],
    resources: [yt('zaimki osobowe polish pronouns cases'), yt('swój czy mój polish')],
    homework: [
      hw.write('List do przyjaciela (100 słów): pokłócił się z dziewczyną/chłopakiem. Pociesz go i daj radę.', 100, ['Неформальное начало и конец', 'Минимум 5 местоимений в косвенных падежах', 'Есть «swój»']),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l15', parts: ['G', 'P', 'M'], minutes: 50,
    title: 'Zdania złożone i wyrażanie opinii',
    ru: 'Сложные предложения, мнение',
    theme: 'Moim zdaniem…',
    theory: `
<ul><li><b>że</b> — утверждение: <i>Myślę, że to dobry pomysł.</i></li>
<li><b>który/która/które</b> склоняется как прилагательное: <i>Kobieta, <b>którą</b> poznałem. Dom, w <b>którym</b> mieszkam.</i></li>
<li><b>żeby/aby</b> — цель или желание (+ форма на -ł с другим подлежащим): <i>Uczę się, <b>żeby</b> zdać. Chcę, <b>żebyś</b> przyszedł.</i></li>
<li>причина: <i>bo, ponieważ, dlatego że</i>; следствие: <i>dlatego, więc</i>; уступка: <i>chociaż, mimo że, mimo + D.</i></li></ul>
<div class="tip">Перед <i>że, który, żeby, bo, ponieważ, chociaż, ale</i> в польском <b>всегда запятая</b> — на экзамене это проверяют в письме.</div>
<p><b>Фразы для мнения:</b> Moim zdaniem… / Uważam, że… / Wydaje mi się, że… / Jestem przekonany, że… / Zgadzam się z…, Nie zgadzam się z… / Z jednej strony…, z drugiej strony… / Plusem jest…, minusem… / Podsumowując…</p>`,
    vocab: [['moim zdaniem', 'по-моему'], ['uważam, że', 'я считаю, что'], ['wydaje mi się', 'мне кажется'], ['zgadzam się', 'я согласен'], ['z jednej strony', 'с одной стороны'], ['z drugiej strony', 'с другой стороны'], ['zaleta / wada', 'преимущество / недостаток'], ['mimo że', 'несмотря на то что'], ['dlatego', 'поэтому'], ['podsumowując', 'подводя итог'], ['przede wszystkim', 'прежде всего'], ['na przykład', 'например']],
    exercises: [
      ch('To jest film, o ___ ci mówiłem.', ['który', 'którego', 'którym'], 2, X('ktory', 'mówić o czym? → o + miejscownik: o którym.')),
      ch('Uczę się polskiego, ___ zdać egzamin.', ['że', 'żeby', 'bo'], 1, X('zeby-cel', 'Цель («чтобы сдать») → żeby + инфинитив.')),
      ch('Poszedł na spacer, ___ padał deszcz.', ['więc', 'żeby', 'chociaż'], 2, X('concession', 'Пошёл гулять вопреки дождю → уступка: chociaż. «więc» означало бы «поэтому».')),
      gap('Kobieta, ___ wczoraj poznałem, jest lekarką.', 'którą', X('ktory', 'poznać kogo? → biernik ж.р.: którą.')),
      ch('Mimo ___ poszliśmy na spacer.', ['deszcz', 'deszczem', 'deszczu'], 2, X('concession', 'mimo + dopełniacz: deszcz → deszczu.')),
      ch('___ zdaniem to dobry pomysł.', ['Mój', 'Moim', 'Mnie'], 1, X('opinion', 'Устойчивое выражение в narzędnik: moim zdaniem.')),
      gap('Chcę, ___ (żeby + ty) przyszedł jutro.', 'żebyś', X('zeby', 'Желание о другом лице: żeby + окончание лица: żebyś (ty).')),
      ch('Jestem zmęczony, ___ idę spać.', ['ponieważ', 'chociaż', 'dlatego'], 2, X('dlatego', 'Вторая часть — следствие (иду спать из-за усталости) → dlatego. «ponieważ» вводит причину.')),
      ch('Где правильно поставлена запятая?', ['Myślę że masz rację.', 'Myślę, że masz rację.', 'Myślę, że, masz rację.'], 1, X('comma', 'Запятая ставится перед «że», и только перед ним.')),
    ],
    resources: [yt('wyrażanie opinii po polsku B1'), yt('spójniki polskie że żeby który'), R.lt],
    homework: [
      hw.write('Wypowiedź argumentacyjna (120–150 słów): «Czy warto mieszkać w dużym mieście?»', 120, ['Вступление с тезисом', 'Минимум 2 аргумента «за» и 1 «против»', 'Минимум 5 союзов (że, bo, chociaż, dlatego, który…)', 'Вывод: Podsumowując…']),
      hw.speak('Wypowiedz się na temat (2 minuty): «Praca zdalna — plusy i minusy».', 120),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l16', parts: ['G', 'C'], minutes: 50,
    title: 'Imiesłowy i strona bierna',
    ru: 'Причастия и страдательный залог',
    theme: 'Media i wiadomości',
    theory: `
<ul><li><b>Действительное причастие</b> (-ący): от ndk, 3 л. мн.ч. + -cy: <i>czytają → czytający student, pracująca kobieta</i>.</li>
<li><b>Страдательное причастие</b> (-ny, -ony, -ty): <i>napisany list, zrobione zadanie, zamknięte drzwi, otwarty sklep</i>.</li>
<li><b>Страдательный залог</b>: <i><b>zostać</b> + прич.</i> — событие (<i>Dom <b>został zbudowany</b> w 1990 roku</i>); <i><b>być</b> + прич.</i> — состояние (<i>Sklep <b>jest otwarty</b></i>). Деятель: <i>przez + biernik</i>.</li>
<li><b>Безличные формы на -no/-to</b> — очень часты в новостях: <i>Zbudowano nowy most. W gazecie napisano, że…</i></li></ul>
<div class="tip">В части «Rozumienie tekstów» такие формы встречаются постоянно — важно их узнавать, даже если сами вы их редко используете.</div>`,
    passage: {
      title: 'Wiadomości lokalne',
      text: `Od przyszłego miesiąca bilety komunikacji miejskiej zdrożeją średnio o 10 procent. Bilet jednorazowy będzie kosztował 6 zł zamiast 5,50 zł. Według urzędników podwyżka jest konieczna z powodu rosnących cen energii. Nie zmienią się natomiast ceny biletów miesięcznych dla uczniów i studentów. Decyzja została przyjęta przez radę miasta w ubiegły czwartek. Część mieszkańców protestuje i zbiera podpisy pod petycją.`,
    },
    vocab: [['wiadomości', 'новости'], ['artykuł', 'статья'], ['nagłówek', 'заголовок'], ['dziennikarz', 'журналист'], ['wywiad', 'интервью'], ['prognoza pogody', 'прогноз погоды'], ['podwyżka', 'повышение (цен, зарплаты)'], ['zdrożeć', 'подорожать'], ['według', 'согласно, по словам'], ['rada miasta', 'городской совет'], ['zatrzymać', 'задержать'], ['petycja', 'петиция']],
    exercises: [
      ch('O czym jest tekst?', ['o nowych liniach tramwajowych', 'o cenach biletów', 'o cenach energii dla mieszkańców'], 1, X('read', 'Главная тема — первое предложение: «bilety… zdrożeją». Цены энергии упомянуты только как причина.'), 'C'),
      ch('Ile będzie kosztował bilet jednorazowy?', ['5,50 zł', '6 zł', '6,50 zł'], 1, X('read', '«będzie kosztował 6 zł zamiast 5,50 zł» — zamiast = вместо, 5,50 — старая цена.'), 'C'),
      tf('Bilety miesięczne dla studentów też zdrożeją.', false, X('read', '«Nie zmienią się natomiast ceny biletów miesięcznych dla uczniów i studentów».')),
      tf('Wszyscy mieszkańcy akceptują decyzję.', false, X('read', '«Część mieszkańców protestuje» — część (часть) ≠ wszyscy (все).')),
      ch('Złodziej ___ zatrzymany przez policję wczoraj wieczorem.', ['jest', 'został', 'będzie'], 1, X('pass-zostac', 'Однократное событие в прошлом (wczoraj) → zostać + причастие: został zatrzymany.')),
      gap('Sklep jest ___ (otworzyć) od 8 do 20.', 'otwarty', X('part-pass', 'Состояние: być + причастие. otworzyć → otwarty (sklep — м.р.).')),
      ch('W gazecie ___, że ceny wzrosną.', ['napisany', 'napisano', 'napisana'], 1, X('impersonal-no', 'Подлежащего нет → безличная форма: napisano («написали»).')),
      gap('List został ___ (wysłać) wczoraj.', 'wysłany', X('part-pass', 'wysłać → wysłany (list — м.р.).')),
      ch('Kobieta ___ obok mnie jest lekarką.', ['siedzący', 'siedząca', 'siedziana'], 1, X('part-act', 'Причастие согласуется с kobieta (ж.р.): siedząca.')),
      ch('Drzwi są ___.', ['zamknięty', 'zamknięci', 'zamknięte'], 2, X('part-pass', 'Drzwi — только мн.ч., не мужско-личное → zamknięte.')),
      gap('Ten wiersz został napisany ___ Wisławę Szymborską.', 'przez', X('przez', 'Кем? в пассиве → przez + biernik.')),
    ],
    resources: [R.radio, yt('strona bierna polish passive voice'), yt('wiadomości po polsku wolno')],
    homework: [
      hw.read('Прочитайте 3 новости на Polskie Radio. Для каждой напишите 2–3 предложения: что, где, когда. Выпишите 5 причастий/форм на -no/-to.', R.radio),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l17', parts: ['G', 'P', 'M'], minutes: 45,
    title: 'Rzeczowniki odczasownikowe i imiesłów -ąc',
    ru: 'Отглагольные существительные, деепричастие',
    theme: 'Czas wolny i sport',
    theory: `
<p><b>Отглагольные существительные</b> на <b>-nie / -cie</b> (ср.р., склоняются): <i>czytać → czytanie, pływać → pływanie, gotować → gotowanie, palić → palenie, żyć → życie, myć → mycie</i>.</p>
<p><i>Moje hobby to <b>gotowanie</b>. Interesuję się <b>pływaniem</b>. <b>Palenie</b> wzbronione. Nie lubię <b>sprzątania</b>.</i></p>
<p><b>Деепричастие -ąc</b> (одновременно, ndk): <i>czytają → czytając</i>. <i><b>Idąc</b> do pracy, słucham podcastów.</i></p>
<div class="tip">Подлежащее должно быть одно и то же! ❌ <i>Jadąc autobusem, zepsuł się silnik.</i> ✅ <i>Jadąc autobusem, czytam książkę.</i></div>
<p>Узнавайте также формы на <i>-wszy / -łszy</i> (сделав): <i>Zjadłszy obiad, wyszedł.</i> — книжный стиль, встречаются в текстах.</p>`,
    vocab: [['wędkowanie', 'рыбалка'], ['majsterkowanie', 'мастерить, «сделай сам»'], ['bieganie', 'бег'], ['siłownia', 'спортзал'], ['karnet', 'абонемент'], ['drużyna', 'команда'], ['kibic', 'болельщик'], ['mecz', 'матч'], ['wynik', 'результат'], ['remis', 'ничья'], ['zawody', 'соревнования'], ['spędzać wolny czas', 'проводить свободное время']],
    exercises: [
      gap('Moje hobby to ___ (gotować).', 'gotowanie', X('verbal-noun', 'gotować → gotowanie (-nie). После «to» — mianownik.')),
      ch('Interesuję się ___.', ['pływanie', 'pływania', 'pływaniem'], 2, X('verbal-noun', 'interesować się czym? → narzędnik ср.р.: pływaniem.')),
      gap('___ (słuchać) muzyki, gotuję obiad.', 'Słuchając', X('adv-part', 'Одновременное действие того же подлежащего: słuchają → słuchając.')),
      ch('Które zdanie jest poprawne?', ['Jadąc autobusem, zepsuł się silnik.', 'Jadąc autobusem, czytam książkę.', 'Jadąc autobusem, padał deszcz.'], 1, X('adv-part', 'Ехал автобусом и читаю — одно лицо (я). Двигатель и дождь не могут «ехать автобусом».')),
      ch('___ wzbronione.', ['Palić', 'Palący', 'Palenie'], 2, X('verbal-noun', 'Нужно существительное (подлежащее, ср.р. — как wzbronione): palenie.')),
      gap('Nie lubię ___ (sprzątać) w weekend.', 'sprzątania', X('gen-neg', 'Lubię sprzątanie → Nie lubię sprzątania: после отрицания — dopełniacz.')),
      ch('Wracając do domu, ___ starego kolegę.', ['spotkałem', 'spotkał mnie', 'było spotkanie'], 0, X('adv-part', 'Тот, кто возвращался (я), должен быть подлежащим главной части: spotkałem.')),
      gap('Dzięki ___ (biegać) mam więcej energii.', 'bieganiu', X('dat-use', 'dzięki + celownik; bieganie — ср.р. → bieganiu.')),
    ],
    resources: [yt('rzeczowniki odczasownikowe polish'), R.easy],
    homework: [
      hw.write('Opisz swoje hobby i wyjaśnij, dlaczego warto je mieć (100 słów).', 100, ['Минимум 4 отглагольных существительных', 'Минимум 2 деепричастия на -ąc', 'Есть аргумент «warto, bo…»']),
      hw.speak('Jak spędzasz wolny czas? Co robiłeś/robiłaś w ostatni weekend? (1,5 minuty)', 90),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l18', parts: ['G', 'S', 'P', 'M'], minutes: 50,
    title: 'Pytania pośrednie i mowa zależna',
    ru: 'Косвенные вопросы и косвенная речь',
    theme: 'W urzędzie',
    theory: `
<ul><li>Косвенный вопрос — обычный порядок слов: <i>Czy wie pan, <b>gdzie jest</b> urząd?</i></li>
<li>Вопрос «да/нет» → <b>czy</b>: <i>Zapytała, <b>czy</b> mam czas.</i></li>
<li><b>Согласования времён нет!</b> <i>Powiedział: «Jestem zmęczony» → Powiedział, że <b>jest</b> zmęczony.</i> (<i>był</i> значило бы «был раньше»).</li>
<li>Просьба → <b>żeby</b> + форма на -ł: <i>Poprosił, <b>żebym</b> zamknęła okno.</i></li></ul>
<p>Вежливые формулы в учреждении: <i>Chciałbym się dowiedzieć… Czy mógłby pan mi powiedzieć… Przepraszam, gdzie mogę złożyć wniosek?</i> Обращение <b>Pan/Pani</b> + 3-е лицо глагола.</p>`,
    listening: {
      title: 'W urzędzie',
      script: `— Dzień dobry, w czym mogę pomóc?
— Dzień dobry, chciałabym złożyć wniosek o kartę pobytu. Jakie dokumenty są potrzebne?
— Potrzebny jest wypełniony wniosek, cztery aktualne zdjęcia, kopia paszportu i potwierdzenie opłaty. Jeśli pani pracuje, proszę też dołączyć umowę o pracę.
— A ile wynosi opłata?
— To zależy od rodzaju zezwolenia. Wszystkie informacje są na naszej stronie internetowej.
— Czy muszę umówić wizytę?
— Tak, wizytę trzeba zarezerwować przez internet. Wolne terminy pojawiają się zwykle w poniedziałki rano.
— Dziękuję bardzo.`,
    },
    vocab: [['urząd', 'учреждение, ведомство'], ['wniosek', 'заявление'], ['formularz', 'бланк'], ['wypełnić', 'заполнить'], ['podpis', 'подпись'], ['karta pobytu', 'карта побыту'], ['zameldowanie', 'регистрация по месту жительства'], ['załącznik', 'приложение'], ['opłata', 'плата, пошлина'], ['okienko', 'окошко'], ['kolejka', 'очередь'], ['pełnomocnictwo', 'доверенность']],
    exercises: [
      ch('Po co kobieta przyszła do urzędu?', ['po paszport', 'złożyć wniosek o kartę pobytu', 'zameldować się'], 1, X('listen', '«chciałabym złożyć wniosek o kartę pobytu». Паспорт упоминается только как копия в документах.'), 'S'),
      ch('Ile zdjęć potrzebuje?', ['dwa', 'trzy', 'cztery'], 2, X('listen', '«cztery aktualne zdjęcia».'), 'S'),
      ch('Co trzeba dołączyć, jeśli się pracuje?', ['umowę o pracę', 'zaświadczenie o zarobkach', 'nic'], 0, X('listen', '«Jeśli pani pracuje, proszę też dołączyć umowę o pracę».'), 'S'),
      ch('Jak umówić wizytę?', ['telefonicznie', 'przez internet', 'w okienku'], 1, X('listen', '«wizytę trzeba zarezerwować przez internet».'), 'S'),
      ch('Powiedział, że ___ zmęczony (сейчас).', ['był', 'jest', 'będzie'], 1, X('reported-tense', 'Время прямой речи сохраняется: «Jestem zmęczony» → że jest zmęczony. «był» значило бы, что устал раньше.')),
      ch('Zapytała, ___ mam czas.', ['że', 'żeby', 'czy'], 2, X('indirect-czy', 'Вопрос «да/нет» в косвенной речи → czy.')),
      ch('Poprosił, ___ zamknęła okno.', ['że', 'czy', 'żebym'], 2, X('indirect-zeby', 'Косвенная просьба → żeby + лицо: żebym (я).')),
      gap('Czy wie pan, ___ jest urząd miasta?', 'gdzie', X('indirect-q', 'Спрашиваем о месте → gdzie, порядок слов прямой: gdzie jest urząd.')),
      gap('Mama powiedziała: «Jestem zmęczona». → Mama powiedziała, że ___ zmęczona.', 'jest', X('reported-tense', 'В польском нет согласования времён: «jestem» → «jest» (меняется только лицо).')),
      ch('___ wypełnić ten formularz? (вежливо к мужчине)', ['Czy mógłby pan', 'Czy mógłbyś', 'Możesz'], 0, X('pan-pani', 'Вежливо: pan + 3-е лицо: mógłby pan. «mógłbyś» — на «ты».')),
    ],
    resources: [yt('w urzędzie po polsku dialog'), yt('mowa zależna polish reported speech')],
    homework: [
      hw.write('Formalny e-mail do urzędu (80–100 słów): pytasz, jakie dokumenty są potrzebne do zameldowania i jak umówić wizytę.', 80, ['Szanowni Państwo… Z poważaniem', 'Минимум 2 косвенных вопроса (czy, jakie, jak)', 'Есть «Będę wdzięczny/wdzięczna za odpowiedź»']),
      hw.speak('Odegraj rozmowę w urzędzie: pytasz o dokumenty, terminy i opłaty (1,5 minuty).', 90),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l19', parts: ['P', 'G'], minutes: 60,
    title: 'Pisanie 1: e-mail i list',
    ru: 'Письмо: формальный и неформальный стиль',
    theme: 'Korespondencja',
    theory: `
<table class="t"><tr><th></th><th>Неформальный</th><th>Формальный</th></tr>
<tr><td>Начало</td><td>Cześć Kasiu! / Droga Kasiu, / Kochana Mamo,</td><td>Szanowni Państwo, / Szanowny Panie, / Szanowna Pani,</td></tr>
<tr><td>Повод</td><td>Dziękuję za list! / Piszę, bo…</td><td>Piszę w sprawie… / Zwracam się z prośbą o…</td></tr>
<tr><td>Конец</td><td>Pozdrawiam serdecznie / Ściskam / Buziaki</td><td>Z poważaniem / Z wyrazami szacunku</td></tr>
<tr><td>Местоимения</td><td>Ty, Twój — часто с большой буквы</td><td>Pan / Pani / Państwo + 3-е лицо</td></tr></table>
<p><b>Звательный падеж (wołacz)</b> в обращениях: <i>Anna → Anno, Kasia → Kasiu, Marek → Marku, Tomasz → Tomaszu, pan dyrektor → Panie Dyrektorze</i>.</p>
<p><b>Структура на экзамене:</b> обращение → повод → основная часть (ответьте на <u>все</u> пункты задания!) → просьба/вопрос → прощание → подпись. Не выполненный пункт задания = потерянные баллы.</p>
<p>Полезное: <i>W załączniku przesyłam… · Będę wdzięczny za szybką odpowiedź · Z góry dziękuję · Przepraszam, że tak długo nie pisałem · Niestety muszę złożyć reklamację…</i></p>`,
    vocab: [['w sprawie', 'по вопросу'], ['zwracać się z prośbą', 'обращаться с просьбой'], ['z góry dziękuję', 'заранее благодарю'], ['w załączniku', 'во вложении'], ['z poważaniem', 'с уважением'], ['reklamacja', 'рекламация, жалоба'], ['zwrot pieniędzy', 'возврат денег'], ['niezwłocznie', 'безотлагательно'], ['uprzejmie proszę', 'покорно прошу'], ['potwierdzić', 'подтвердить'], ['odwołać', 'отменить'], ['przełożyć', 'перенести']],
    exercises: [
      ch('Какое окончание подходит к формальному письму?', ['Buziaki', 'Z poważaniem', 'Trzymaj się'], 1, X('letter-formal', '«Z poważaniem» — стандартная формальная подпись. Buziaki и Trzymaj się — только друзьям.')),
      gap('Droga ___ (Anna),', 'Anno', X('vocative', 'Обращение → wołacz: Anna → Anno.')),
      gap('Cześć ___ (Marek)!', 'Marku', X('vocative', 'Wołacz: Marek → Marku.')),
      gap('Szanowny Panie ___ (Dyrektor),', 'Dyrektorze', X('vocative', 'Wołacz: dyrektor → dyrektorze (r → rz).')),
      ch('Piszę ___ sprawie reklamacji.', ['o', 'na', 'w'], 2, X('letter-phrases', 'Устойчивое выражение: w sprawie + dopełniacz.')),
      ch('Zwracam się z ___ o informację.', ['prośba', 'prośbą', 'proszę'], 1, X('letter-phrases', 'z + narzędnik: z prośbą o + biernik.')),
      gap('Z góry ___ za odpowiedź.', 'dziękuję', X('letter-phrases', 'Формула: Z góry dziękuję za… («заранее благодарю за…»).')),
      ch('Какая фраза неформальная?', ['Uprzejmie proszę o kontakt.', 'Odezwij się szybko!', 'Będę wdzięczny za informację.'], 1, X('letter-formal', 'Императив на «ты» (odezwij się) — неформальный стиль.')),
      ch('W formalnym liście do kobiety piszemy:', ['Czy możesz mi odpowiedzieć?', 'Czy mogłaby Pani odpowiedzieć?', 'Czy mogłabyś odpowiedzieć?'], 1, X('pan-pani', 'Формально: Pani + 3-е лицо + вежливое сослагательное: mogłaby Pani.')),
    ],
    resources: [R.lt, yt('jak napisać list formalny po polsku'), yt('egzamin B1 polski pisanie')],
    homework: [
      hw.write('List nieformalny (100–120 słów): zaproś przyjaciela do siebie na weekend — co będziecie robić, jak dojechać, co zabrać.', 100, ['Звательный падеж в обращении', 'Все пункты задания выполнены', 'Неформальное прощание']),
      hw.write('List formalny — reklamacja (100–120 słów): kupiłeś przez internet buty, które przyszły uszkodzone. Opisz problem i zażądaj wymiany lub zwrotu pieniędzy.', 100, ['Szanowni Państwo / Z poważaniem', 'Есть дата покупки и номер заказа', 'Чёткое требование', 'Проверено в LanguageTool']),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l20', parts: ['P', 'C', 'G'], minutes: 60,
    title: 'Pisanie 2: opinia, opowiadanie, ogłoszenie',
    ru: 'Письмо: другие экзаменационные жанры',
    theme: 'Środowisko i ekologia',
    theory: `
<p><b>Ogłoszenie / notatka</b> (короткое): кто, что, где, когда, контакт. Без лишних слов, но полными предложениями.</p>
<p><b>Opowiadanie</b> (рассказ): прошедшее время, последовательность — <i>Najpierw… Potem… Nagle… Na koniec…</i>, эмоции и итог.</p>
<p><b>Wypowiedź argumentacyjna</b> (мнение): тезис → аргументы с примерами → контраргумент → вывод.</p>
<p><b>Как не терять баллы:</b></p>
<ul><li>соблюдайте объём (слишком короткий текст оценивается ниже);</li>
<li>выполните все пункты задания;</li>
<li>используйте разные конструкции B1: сложные предложения, вид глагола, сослагательное наклонение;</li>
<li>оставьте 5–10 минут на проверку: окончания, запятые перед <i>że/który</i>, польские буквы.</li></ul>`,
    passage: {
      title: 'Segregacja śmieci',
      text: `W Polsce od kilku lat obowiązuje jednolity system segregacji odpadów. Mieszkańcy muszą dzielić śmieci na pięć frakcji: papier (pojemnik niebieski), szkło (zielony), metale i tworzywa sztuczne (żółty), odpady biodegradowalne (brązowy) oraz odpady zmieszane. Za brak segregacji grożą wyższe opłaty. Według ekspertów najwięcej problemów sprawiają opakowania wielomateriałowe, na przykład kartony po mleku, które wrzuca się do pojemnika żółtego, a nie niebieskiego.`,
    },
    vocab: [['odpady', 'отходы'], ['segregacja', 'сортировка'], ['pojemnik', 'контейнер'], ['szkło', 'стекло'], ['tworzywa sztuczne', 'пластик'], ['zanieczyszczenie', 'загрязнение'], ['środowisko', 'окружающая среда'], ['oszczędzać energię', 'экономить энергию'], ['ekologiczny', 'экологичный'], ['zmiany klimatu', 'изменение климата'], ['recykling', 'переработка'], ['grozić', 'грозить']],
    exercises: [
      ch('Do jakiego pojemnika wrzucamy szkło?', ['niebieskiego', 'zielonego', 'żółtego'], 1, X('read', '«szkło (zielony)».'), 'C'),
      ch('Gdzie wyrzucić karton po mleku?', ['do niebieskiego', 'do brązowego', 'do żółtego'], 2, X('read', '«kartony po mleku… wrzuca się do pojemnika żółtego, a nie niebieskiego». Ловушка: картон кажется бумагой.'), 'C'),
      tf('Za brak segregacji płaci się więcej.', true, X('read', '«Za brak segregacji grożą wyższe opłaty».')),
      tf('Odpady dzieli się na cztery frakcje.', false, X('read', '«na pięć frakcji» — посчитайте: papier, szkło, metale i tworzywa, bio, zmieszane.')),
      ch('Какой порядок подходит для рассказа?', ['Najpierw… Potem… Nagle… Na koniec…', 'Moim zdaniem… Z drugiej strony…', 'Szanowni Państwo… Z poważaniem'], 0, X('writing-genres', 'Рассказ строится во времени. Второй вариант — для текста-мнения, третий — для формального письма.')),
      ch('Wyrzucamy papier ___ niebieskiego pojemnika.', ['w', 'do', 'na'], 1, X('gen-prep', 'Куда бросаем → do + dopełniacz: do niebieskiego pojemnika.')),
      gap('Musimy dbać o ___ (środowisko).', 'środowisko', X('dbac-o', 'dbać o + biernik; ср.р. — форма как в mianownik: środowisko.')),
      ch('Gdyby wszyscy segregowali śmieci, ___ mniej zanieczyszczeń.', ['będzie', 'byłoby', 'było'], 1, X('cond-gdyby', 'Условие с gdyby → в главной части сослагательное: byłoby.')),
    ],
    resources: [R.lt, yt('rozprawka po polsku B1'), { title: 'Wikipedia: Segregacja odpadów', url: 'https://pl.wikipedia.org/wiki/Segregacja_odpadów', note: 'Текст для чтения по теме' }],
    homework: [
      hw.write('Opowiadanie (120–150 słów): «Dzień, w którym wszystko poszło nie tak».', 120, ['Прошедшее время, оба вида', 'Najpierw… Potem… Nagle… Na koniec…', 'Есть эмоции и итог']),
      hw.write('Wypowiedź (120–150 słów): «Co każdy z nas może zrobić dla środowiska?»', 120, ['Тезис, 2–3 аргумента с примерами, вывод', 'Есть gdyby…/żeby…']),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l21', parts: ['M'], minutes: 50,
    title: 'Mówienie: opis ilustracji i sytuacje',
    ru: 'Говорение: описание картинки, реакции',
    theme: 'Egzamin ustny',
    theory: `
<p>Устная часть B1 обычно включает: короткую беседу о себе, описание иллюстрации или реакции в ситуациях, высказывание/диалог по теме (уточните актуальный формат на certyfikatpolski.pl).</p>
<p><b>Описание картинки:</b> <i>Na zdjęciu/obrazku widzę… · Na pierwszym planie… · W tle… · Po lewej / po prawej stronie… · Na środku… · Wydaje mi się, że… · Prawdopodobnie… · Ta osoba wygląda na zmęczoną (wyglądać na + B.) · Jest ubrany w… (+ B.)</i></p>
<p>Схема: <b>что/где</b> → <b>кто и что делает</b> → <b>как выглядят</b> → <b>что, по-вашему, произошло / что будет</b> → <b>связь с вашим опытом</b>.</p>
<p><b>Стратегии:</b> не знаете слова — опишите (<i>to jest rzecz, którą…</i>); попросите повторить (<i>Przepraszam, czy może Pan/Pani powtórzyć?</i>); выиграйте время (<i>Hmm, to trudne pytanie… Niech się zastanowię.</i>).</p>`,
    vocab: [['na pierwszym planie', 'на переднем плане'], ['w tle', 'на заднем плане'], ['po lewej stronie', 'слева'], ['wyglądać na', 'выглядеть (каким-то)'], ['być ubranym w', 'быть одетым в'], ['prawdopodobnie', 'вероятно'], ['chyba', 'наверное'], ['niech się zastanowię', 'дайте подумать'], ['czy może pan powtórzyć', 'не могли бы вы повторить'], ['nawzajem', 'взаимно'], ['nic się nie stało', 'ничего страшного'], ['przykro mi', 'мне жаль']],
    exercises: [
      ch('___ planie widzę dwie osoby.', ['W pierwszym', 'Na pierwszym', 'Po pierwszym'], 1, X('describe', 'Устойчивое выражение: na pierwszym planie (на переднем плане).')),
      ch('Kobieta jest ubrana ___ czerwoną sukienkę.', ['na', 'z', 'w'], 2, X('describe', 'być ubranym w + biernik: w czerwoną sukienkę.')),
      ch('Mężczyzna wygląda ___ zmęczonego.', ['jak', 'na', 'w'], 1, X('describe', 'wyglądać na + biernik = выглядеть каким-то: wygląda na zmęczonego.')),
      gap('W ___ (tło) widać góry.', 'tle', X('loc-e', 'w + miejscownik: tło → tle (ł → l).')),
      ch('Nie zrozumiałeś pytania egzaminatora. Co mówisz?', ['Co?', 'Przepraszam, czy może Pani powtórzyć?', 'Nie wiem.'], 1, X('reactions', 'С экзаменатором — вежливо: Przepraszam + Pani/Pan + просьба. «Co?» звучит грубо.'), 'M'),
      match('Подберите реакцию к ситуации', [['Przepraszam za spóźnienie.', 'Nic się nie stało.'], ['Smacznego!', 'Dziękuję, nawzajem.'], ['Zdałem egzamin!', 'Gratulacje!'], ['Mój dziadek jest w szpitalu.', 'Przykro mi. Życzę mu zdrowia.'], ['Dziękuję za pomoc!', 'Nie ma za co.']], X('reactions', 'Это готовые формулы — их выучивают целиком. «Nawzajem» = «взаимно», «Nie ma za co» = «не за что».'), 'M'),
      ch('Znajomy proponuje kino, a ty nie możesz. Co mówisz?', ['Nie.', 'Szkoda, ale niestety dziś nie mogę. Może w sobotę?', 'Nie chcę z tobą iść.'], 1, X('reactions', 'Вежливый отказ = сожаление + причина/«niestety» + альтернатива. На экзамене оценивают уместность реакции.'), 'M'),
    ],
    resources: [R.unsplash, yt('egzamin B1 polski mówienie opis obrazka'), R.forvo],
    homework: [
      hw.speak('Откройте Unsplash (фото Польши), выберите 3 фото и опишите каждое по схеме (1,5 минуты на фото). Запишите и прослушайте себя.', 270),
      hw.speak('Реакции: придумайте 6 бытовых ситуаций (опоздание, просьба, отказ, поздравление, жалоба, извинение) и ответьте на каждую вслух.', 120),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l22', parts: ['C'], minutes: 50, noReview: true,
    title: 'Rozumienie tekstów pisanych — strategie',
    ru: 'Чтение: стратегии экзамена',
    theme: 'Życie w Polsce',
    theory: `
<p><b>Типы заданий:</b> верно/неверно, выбор ответа, заголовки к абзацам, сопоставление людей и объявлений, пропущенные предложения.</p>
<ol><li>Сначала прочитайте <b>вопросы</b>, потом текст — так вы знаете, что искать.</li>
<li>Ищите <b>ключевые слова</b> и их синонимы: в тексте редко повторяется формулировка из вопроса.</li>
<li>Опасайтесь «ловушек»: слово из текста в неверном варианте ответа, отрицания (<i>nie, nigdy, żaden</i>), ограничители (<i>tylko, wszyscy, zawsze, część</i>).</li>
<li>Не переводите каждое слово — значение незнакомого часто понятно из контекста.</li>
<li>Следите за временем: ≈ 10–12 минут на текст.</li></ol>`,
    passage: {
      title: 'Nowe życie w Gdańsku',
      text: `Nazywam się Olena i od dwóch lat mieszkam w Gdańsku. Przyjechałam do Polski z Ukrainy, ponieważ dostałam propozycję pracy w firmie informatycznej. Na początku nie było łatwo. Nie znałam nikogo, a mój polski był bardzo słaby. W pracy rozmawialiśmy po angielsku, ale w sklepie, w przychodni czy w urzędzie musiałam mówić po polsku.

Po trzech miesiącach zapisałam się na kurs językowy. Zajęcia odbywały się dwa razy w tygodniu wieczorem. Nauczycielka była bardzo cierpliwa, a w grupie poznałam ludzi z całego świata: z Indii, z Brazylii i z Gruzji. Do dzisiaj spotykamy się w każdy piątek w małej kawiarni niedaleko dworca.

Teraz mówię po polsku dużo lepiej. Rozumiem prawie wszystko, kiedy oglądam wiadomości, chociaż nadal mam problemy z przypadkami. W przyszłym roku chcę zdać egzamin na poziomie B1, bo planuję złożyć wniosek o obywatelstwo. Moim zdaniem najważniejsze w nauce języka jest to, żeby nie bać się mówić i nie przejmować się błędami.`,
    },
    vocab: [['propozycja pracy', 'предложение работы'], ['zapisać się na kurs', 'записаться на курс'], ['zajęcia', 'занятия'], ['cierpliwy', 'терпеливый'], ['odbywać się', 'проходить, иметь место'], ['obywatelstwo', 'гражданство'], ['przejmować się', 'переживать'], ['nadal', 'по-прежнему'], ['niedaleko', 'недалеко'], ['na początku', 'вначале']],
    exercises: [
      tf('Olena przyjechała do Polski, żeby studiować.', false, X('read', '«ponieważ dostałam propozycję pracy w firmie informatycznej» — приехала работать.')),
      tf('Na początku w pracy Olena mówiła głównie po angielsku.', true, X('read', '«W pracy rozmawialiśmy po angielsku».')),
      tf('Olena zapisała się na kurs zaraz po przyjeździe.', false, X('read', '«Po trzech miesiącach zapisałam się na kurs» — не сразу.')),
      ch('Jak często odbywały się zajęcia?', ['raz w tygodniu', 'dwa razy w tygodniu', 'codziennie'], 1, X('read', '«Zajęcia odbywały się dwa razy w tygodniu wieczorem». «Raz w tygodniu» (в пятницу) — это встречи в кафе, ловушка.'), 'C'),
      tf('Olena nadal spotyka się z kolegami z kursu.', true, X('read', '«Do dzisiaj spotykamy się w każdy piątek» — do dzisiaj = до сих пор.')),
      tf('Olena nie ma już problemów z gramatyką.', false, X('read', '«nadal mam problemy z przypadkami» — nadal = по-прежнему.')),
      ch('Dlaczego Olena chce zdać egzamin B1?', ['bo potrzebuje go w pracy', 'bo chce złożyć wniosek o obywatelstwo', 'bo chce studiować'], 1, X('read', '«bo planuję złożyć wniosek o obywatelstwo» — причина вводится словом «bo».'), 'C'),
      ch('Jaka jest najważniejsza rada Oleny?', ['uczyć się codziennie gramatyki', 'oglądać wiadomości', 'nie bać się mówić'], 2, X('read', '«najważniejsze… jest to, żeby nie bać się mówić» — ищите слово «najważniejsze».'), 'C'),
      ch('Najlepszy tytuł dla drugiego akapitu:', ['Praca w firmie IT', 'Kurs, który zmienił wszystko', 'Plany na przyszłość'], 1, X('read', 'Второй абзац целиком о курсе: zajęcia, nauczycielka, grupa. Работа — в первом абзаце, планы — в третьем.'), 'C'),
    ],
    resources: [R.cert, R.wolne, { title: 'Wikipedia po polsku', url: 'https://pl.wikipedia.org/', note: 'Читайте 1 статью в день на темы экзамена' }],
    homework: [
      hw.read('Решите часть «Rozumienie tekstów pisanych» из настоящего экзамена B1 (июнь 2024) на время — 45 минут. Проверьте себя по ключу в файле транскрипции (раздел «Экзамен» → «Экзамены прошлых лет») и запишите баллы из 30.', R.paper('2024-06', 'задания')),
      hw.read('Прочитайте рассказ или фрагмент книги на Wolne Lektury (10 минут в день, 3 дня).', R.wolne),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l23', parts: ['S'], minutes: 50, noReview: true,
    title: 'Rozumienie ze słuchu — strategie',
    ru: 'Аудирование: стратегии экзамена',
    theme: 'Komunikaty, wywiady, rozmowy',
    theory: `
<p><b>Типы записей:</b> объявления (вокзал, магазин), телефонные разговоры, радиоинтервью, короткие рассказы.</p>
<ol><li>Используйте время перед записью: прочитайте вопросы, подчеркните ключевые слова (<i>kiedy? ile? gdzie? dlaczego?</i>).</li>
<li>Первое прослушивание — общий смысл, второе — детали.</li>
<li>Цифры, время, даты — записывайте сразу, цифрами.</li>
<li>Следите за «поворотами»: <i>ale, niestety, jednak, właściwie, to znaczy</i> — после них часто правильный ответ.</li>
<li>Не застревайте на пропущенном вопросе — переходите к следующему.</li></ol>
<div class="tip">Ниже — запись, озвученная синтезом речи браузера. Слушайте без текста, максимум два раза, затем отвечайте.</div>`,
    listening: {
      title: 'Wywiad radiowy: rowery miejskie',
      script: `— Dzień dobry Państwu. Dzisiaj rozmawiamy z panią Martą Wiśniewską z urzędu miasta o systemie rowerów miejskich. Pani Marto, kiedy mieszkańcy mogą korzystać z rowerów?
— Dzień dobry. System działa od pierwszego kwietnia do końca listopada. Zimą rowery są w serwisie.
— Ile kosztuje wypożyczenie?
— Pierwsze dwadzieścia minut jest bezpłatne. Potem płaci się złotówkę za każde rozpoczęte pół godziny. Trzeba tylko zarejestrować się w aplikacji i wpłacić dziesięć złotych na konto.
— Gdzie można oddać rower?
— Na każdej stacji w mieście. Mamy już sto dwadzieścia stacji, a w przyszłym roku będzie ich o trzydzieści więcej.
— A co, jeśli rower się zepsuje?
— Wtedy trzeba zgłosić usterkę w aplikacji albo zadzwonić na infolinię. Rower odbierze nasz serwis.
— Dziękuję za rozmowę.`,
    },
    vocab: [['korzystać z', 'пользоваться'], ['wypożyczenie', 'прокат'], ['bezpłatny', 'бесплатный'], ['rozpoczęty', 'начатый'], ['wpłacić', 'внести (деньги)'], ['zgłosić usterkę', 'сообщить о неисправности'], ['infolinia', 'горячая линия'], ['zepsuć się', 'сломаться'], ['serwis', 'сервис, ремонт']],
    exercises: [
      ch('Kiedy działa system rowerów?', ['cały rok', 'od kwietnia do listopada', 'od maja do września'], 1, X('listen', '«od pierwszego kwietnia do końca listopada».'), 'S'),
      ch('Ile kosztuje pierwsze 20 minut?', ['1 zł', '10 zł', 'nic'], 2, X('listen', '«Pierwsze dwadzieścia minut jest bezpłatne» — bezpłatny = бесплатный. 1 zł — за следующие полчаса, 10 zł — депозит.'), 'S'),
      ch('Co trzeba zrobić na początku?', ['kupić kartę w urzędzie', 'zarejestrować się i wpłacić 10 zł', 'zapłacić 20 zł'], 1, X('listen', '«Trzeba tylko zarejestrować się w aplikacji i wpłacić dziesięć złotych na konto».'), 'S'),
      ch('Ile stacji będzie w przyszłym roku?', ['120', '130', '150'], 2, X('listen', '«Mamy już sto dwadzieścia… będzie ich o trzydzieści więcej» → 120 + 30 = 150. «O trzydzieści więcej» = на 30 больше.'), 'S'),
      ch('Co zrobić, gdy rower się zepsuje?', ['zostawić go na stacji', 'zgłosić w aplikacji lub zadzwonić', 'odwieźć do urzędu'], 1, X('listen', '«trzeba zgłosić usterkę w aplikacji albo zadzwonić na infolinię».'), 'S'),
      tf('Zimą można wypożyczać rowery.', false, X('listen', '«Zimą rowery są w serwisie» — зимой велосипеды на обслуживании.'), 'S'),
    ],
    resources: [R.cert, R.radio, R.realpolish, R.easy],
    homework: [
      hw.listen('Часть «Rozumienie ze słuchu» из экзамена B1 (апрель 2024). Если аудиозаписи нет, используйте транскрипцию: сначала прочитайте вопросы, потом попросите кого-нибудь прочитать текст вслух (или прочитайте его один раз сами, не возвращаясь назад) и отвечайте. Ключ — в конце транскрипции.', R.paperKey('2024-04')),
      hw.listen('15 минут Polskie Radio каждый день в течение 3 дней: после каждой передачи — 3 предложения о том, что поняли.', R.radio),
    ],
  });

  // =====================================================================
  L.push({
    id: 'l24', parts: ['G'], minutes: 60,
    title: 'Poprawność gramatyczna — test mieszany',
    ru: 'Грамматика: смешанный тест в формате экзамена',
    theme: 'Powtórka gramatyki',
    theory: `
<p>В части «Poprawność gramatyczna» проверяют формы в контексте. Алгоритм для каждого пропуска:</p>
<ol><li>Какое слово управляет формой? (<i>предлог, глагол, числительное, отрицание</i>)</li>
<li>Какой падеж оно требует? Вспомните: <i>do/bez/dla → D.; z (с кем) → N.; w/na (где) → Ms.; na/w (куда) → B.</i></li>
<li>Род и число (мужско-личный?).</li>
<li>Для глагола: время, вид (процесс или результат?), лицо, род.</li></ol>
<div class="tip">Трансформации: пассив ↔ актив, прямая речь → косвенная, «jeśli» → «gdyby», числительное + существительное.</div>`,
    vocab: [],
    exercises: [
      gap('Nie widziałem wczoraj ___ (twoja siostra).', 'twojej siostry', X('gen-neg', 'Widziałem twoją siostrę → Nie widziałem twojej siostry: отрицание → dopełniacz.')),
      ch('Jadę na urlop ___ morze.', ['nad', 'na', 'do'], 0, X('ins-place', 'Море — «nad»: куда? nad morze (biernik), где? nad morzem (narzędnik).')),
      gap('Byliśmy na wakacjach nad ___ (morze).', 'morzem', X('ins-place', 'Где? nad + narzędnik: nad morzem.')),
      ch('Wczoraj ___ cały dzień, a dziś jestem zmęczony.', ['przepracowałem', 'pracowałem', 'popracuję'], 1, X('asp-ndk', '«cały dzień» — длительный процесс → ndk: pracowałem.')),
      gap('W grupie jest sześciu ___ (Polak).', 'Polaków', X('num-5', 'Мужчины + 6 → sześciu + dopełniacz мн.ч.: Polaków.')),
      ch('Gdybym znał odpowiedź, ___ ci.', ['powiem', 'powiedziałbym', 'powiedziałem'], 1, X('cond-gdyby', 'Gdyby… → сослагательное в главной части: powiedziałbym.')),
      gap('Ten dom ___ (zbudować) w XIX wieku. (безличная форма)', 'zbudowano', X('impersonal-no', 'Безличная форма прошедшего: zbudować → zbudowano.')),
      ch('Daj ___ spokój!', ['ją', 'jej', 'nią'], 1, X('dat-pron', 'dać komu? → celownik: jej. ją — biernik, nią — narzędnik.')),
      gap('Interesujemy się ___ (polska historia).', 'polską historią', X('ins-verb', 'interesować się czym? → narzędnik ж.р.: polską historią.')),
      ch('Zapytał mnie, ___ znam Kraków.', ['że', 'czy', 'żeby'], 1, X('indirect-czy', 'Косвенный вопрос «да/нет» → czy.')),
      gap('Mieszkam tu od trzech ___ (rok).', 'lat', X('gen-prep', 'od + dopełniacz: od trzech lat (у rok во мн.ч. dopełniacz — lat).')),
      ch('Mimo ___ wyszliśmy z domu.', ['zła pogoda', 'złej pogody', 'złą pogodę'], 1, X('concession', 'mimo + dopełniacz: złej pogody.')),
      gap('Spotkałem się z ___ (moi przyjaciele).', 'moimi przyjaciółmi', X('ins-pl-exc', 'z + narzędnik мн.ч.: moimi + исключение przyjaciółmi.')),
      ch('Kiedy ___ do domu, zadzwoń do mnie.', ['wrócisz', 'wracasz', 'wróciłbyś'], 0, X('fut-clause', 'Речь о будущем → после kiedy будущее время (dk): wrócisz.')),
    ],
    resources: [R.cert, R.wikt, R.poradnia],
    homework: [
      hw.read('Решите часть «Poprawność gramatyczna» из экзамена B1 (февраль 2024) на время — 45 минут. Проверьте по ключу, выпишите все ошибки и найдите правило к каждой (раздел «Экзамен» → «Экзамены прошлых лет»).', R.paper('2024-02', 'задания')),
      hw.vocab(),
    ],
  });

  // =====================================================================
  L.push({
    id: 'mock', special: 'mock', parts: ['S', 'C', 'G', 'P', 'M'], minutes: 180,
    title: 'Egzamin próbny',
    ru: 'Пробный экзамен в реальных условиях',
    theme: 'Generalna próba',
    theory: `
<p>Проведите полный пробный экзамен по <b>настоящей экзаменационной работе B1</b> из архива ниже. Лучше взять сессию, которую вы ещё не решали, например ноябрь 2023. Условия — как на экзамене:</p>
<ul><li>все письменные части подряд, с перерывом только между блоками;</li>
<li>без словаря и телефона, на время (таймер ниже);</li>
<li>письмо — на бумаге от руки, затем перепечатайте и проверьте в LanguageTool;</li>
<li>говорение — запишите себя (раздел ДЗ после урока).</li></ul>
<p>Затем внесите баллы в калькулятор: он покажет, какую часть нужно подтянуть.</p>`,
    vocab: [],
    exercises: [],
    resources: [R.cert, R.lt],
    homework: [
      hw.speak('Устная часть: 1) расскажите о себе (2 мин), 2) опишите случайное фото с Unsplash (2 мин), 3) выскажитесь на тему «Czy warto uczyć się języków obcych?» (3 мин).', 420),
      hw.write('Перепечатайте свои письменные работы из пробного экзамена и проверьте их в LanguageTool. Выпишите повторяющиеся ошибки.', 0, ['Найдены и классифицированы ошибки']),
    ],
  });

  window.PL_LESSONS = L;
})();
