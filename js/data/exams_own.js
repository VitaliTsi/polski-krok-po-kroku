/* Собственные тренировочные экзамены приложения в формате государственного экзамена.
   Все тексты, диалоги и задания написаны для тренировки — это не материалы Państwowej Komisji, поэтому файл публикуется.
   Формат тот же, что в exams.js (см. описание типов заданий там). Аудирование — без записи: браузер читает script двумя голосами. */
(function () {
  'use strict';
  const mc = (q, o, a, extra) => Object.assign({ q, o, a }, extra || {});
  const K = (t) => ({ v: 'K', t });
  const M = (t) => ({ v: 'M', t });

  const own1 = {
      id: 'own-a2-1',
      level: 'A2',
      source: 'own',
      title: 'Egzamin próbny A2 nr 1',
      subtitle: 'Тренировочный экзамен приложения в формате государственного экзамена A2 — задания написаны для тренировки, это не материалы Komisji',
      parts: [
        // ================================================================ СЛУШАНИЕ
        {
          key: 'S', minutes: 25, max: 30,
          intro: 'Записи нет — нажимайте «Озвучить задание», браузер читает текст двумя голосами. Каждое задание можно прослушать 2 раза, как на экзамене. Отвечайте во время прослушивания.',
          tasks: [
            {
              id: 'A2S1', title: 'Zadanie I', points: 10, per: 1, plays: 2,
              instr: 'Proszę słuchać i zaznaczać poprawne odpowiedzi. Kto to mówi? (1–4) Gdzie oni to mówią? (5–10)',
              example: 'Przykład: «Proszę otworzyć usta i powiedzieć „a”.» → 0. b) dentysta.',
              type: 'mc',
              script: [K('Przykład.'), M('Proszę otworzyć usta i powiedzieć „a”.'), K('Numer jeden.'), M('Bilety do kontroli, proszę!'), K('Numer dwa.'), K('Krótko z tyłu, a z przodu tylko trochę?'), K('Numer trzy.'), M('Dzień dobry, mam dla pani paczkę. Proszę tu podpisać.'), K('Numer cztery.'), K('Ta sukienka jest w rozmiarze trzydzieści osiem. Przynieść większą?'), K('Numer pięć.'), M('Poproszę dwa bilety na film o dziewiętnastej.'), K('Numer sześć.'), K('Chciałabym wysłać ten list priorytetem.'), K('Numer siedem.'), M('Do Dworca Centralnego, proszę. Ile to będzie kosztować?'), K('Numer osiem.'), K('Poproszę pół kilo pomidorów i kilo jabłek.'), K('Numer dziewięć.'), M('Gdzie jest peron trzeci? Mój pociąg odjeżdża za pięć minut.'), K('Numer dziesięć.'), K('Chciałabym otworzyć konto i zamówić kartę.')],
              items: [
                mc('Kto to mówi?', ['kierowca taksówki', 'kontroler biletów', 'kelner'], 1),
                mc('Kto to mówi?', ['fryzjerka', 'lekarka', 'nauczycielka'], 0),
                mc('Kto to mówi?', ['policjant', 'student', 'kurier'], 2),
                mc('Kto to mówi?', ['sprzedawczyni', 'pielęgniarka', 'sekretarka'], 0),
                mc('Gdzie oni to mówią?', ['w teatrze', 'w kinie', 'w muzeum'], 1),
                mc('Gdzie oni to mówią?', ['w banku', 'w hotelu', 'na poczcie'], 2),
                mc('Gdzie oni to mówią?', ['w taksówce', 'w autobusie', 'w samolocie'], 0),
                mc('Gdzie oni to mówią?', ['w piekarni', 'na targu', 'w aptece'], 1),
                mc('Gdzie oni to mówią?', ['na lotnisku', 'na przystanku', 'na dworcu'], 2),
                mc('Gdzie oni to mówią?', ['w urzędzie', 'w banku', 'w sklepie'], 1),
              ],
            },
            {
              id: 'A2S2', title: 'Zadanie II', points: 5, per: 1, plays: 2, labels: ['P', 'F'],
              instr: 'Proszę słuchać informacji radiowej i zaznaczać, czy zdania są prawdziwe – P, czy fałszywe – F.',
              example: 'Przykład: «Od poniedziałku w mieście są zmiany w komunikacji.» → P.',
              type: 'tf',
              script: [K('Uwaga, mieszkańcy Lublina! Od poniedziałku w mieście są zmiany w komunikacji miejskiej. Przez dwa miesiące, do końca sierpnia, ulica Długa będzie zamknięta, bo trwa tam remont. Autobusy numer 5 i 12 będą jeździć ulicą Krótką. Tramwaj numer 3 nie będzie kursował, ale zamiast niego pojadą autobusy zastępcze. W wakacje autobusy jeżdżą rzadziej: w dni robocze co piętnaście minut, a w soboty i niedziele co pół godziny. Bilety kupicie w automatach na przystankach, w kioskach i w aplikacji. Dzieci do siedmiu lat jeżdżą za darmo. Więcej informacji pod numerem telefonu 81 466 29 00.')],
              items: [
                { q: 'Remont ulicy Długiej potrwa dwa miesiące.', a: true },
                { q: 'Tramwaj numer 3 jeździ normalnie.', a: false },
                { q: 'W weekend autobusy jeżdżą co piętnaście minut.', a: false },
                { q: 'Bilet można kupić w aplikacji.', a: true },
                { q: 'Wszystkie dzieci jeżdżą za darmo.', a: false },
              ],
            },
            {
              id: 'A2S3', title: 'Zadanie III', points: 5, per: 1, plays: 2,
              instr: 'Ania i Tomek rozmawiają o sobocie. Proszę słuchać i dopasować osoby do tego, co robiły w sobotę. Uwaga! Dwa opisy są niepotrzebne.',
              example: 'Przykład: 0. Tomek → G (sprzątanie mieszkania).',
              type: 'letters',
              options: [['A', 'zakupy w centrum handlowym'], ['B', 'pływanie w basenie'], ['C', 'wizyta u fryzjera'], ['D', 'jazda na rowerze nad rzeką'], ['E', 'gotowanie obiadu dla rodziny'], ['F', 'wycieczka pociągiem do Krakowa'], ['G', 'sprzątanie mieszkania (przykład)'], ['H', 'oglądanie meczu w barze']],
              script: [K('Cześć, Tomek! Jak minęła sobota?'), M('Cześć, Ania! Szczerze? Nudno. Cały dzień sprzątałem mieszkanie, bo w niedzielę przyjechali rodzice. A ty?'), K('Ja byłam w centrum handlowym. Kupiłam nowe buty i kurtkę na zimę.'), M('A twój brat? Kuba znowu grał w piłkę?'), K('Nie, Kuba był z kolegami w barze i oglądali mecz. Polska wygrała!'), M('Super. A Ewa? Wiem, że chciała iść na basen.'), K('Chciała, ale basen był zamknięty. Więc wzięła rower i pojechała nad rzekę.'), M('A co robił twój tata?'), K('Tata gotował. Zrobił dla nas wszystkich pyszny obiad: zupę pomidorową i kotlety.'), M('Mmm. A Marta? Ona zawsze ma ciekawe plany.'), K('Marta pojechała rano pociągiem do Krakowa. Zwiedzała Wawel i wróciła wieczorem.')],
              items: [{ q: 'Ania', a: 'A' }, { q: 'Kuba', a: 'H' }, { q: 'Ewa', a: 'D' }, { q: 'tata Ani', a: 'E' }, { q: 'Marta', a: 'F' }],
            },
            {
              id: 'A2S4', title: 'Zadanie IV', points: 5, per: 1, plays: 2,
              instr: 'Proszę słuchać nagranych wiadomości i połączyć osoby z informacjami. Uwaga! Jedna informacja jest niepotrzebna.',
              example: 'Przykład: 0. Pani z przychodni → F (przypomina o wizycie u lekarza).',
              type: 'letters',
              options: [['A', 'mówi, że paczka czeka w punkcie odbioru.'], ['B', 'pyta, czy może pożyczyć samochód.'], ['C', 'zaprasza na urodziny.'], ['D', 'mówi, że spóźni się na spotkanie.'], ['E', 'informuje, że naprawa telefonu jest gotowa.'], ['F', 'przypomina o wizycie u lekarza (przykład).'], ['G', 'chce zmienić termin spotkania.']],
              script: [M('Tu Paweł. Nie mogę teraz odebrać. Proszę zostawić wiadomość.'), K('Dzień dobry, tu przychodnia „Zdrowie”. Przypominam, że jutro o dziesiątej ma pan wizytę u doktora Nowaka.'), K('Cześć, tu Agnieszka! W sobotę mam urodziny. Robię małą imprezę w domu o osiemnastej. Przyjdziesz? Zadzwoń!'), M('Dzień dobry, tu serwis „Mobil”. Pana telefon jest już naprawiony. Można go odebrać od poniedziałku do piątku do siedemnastej.'), M('Paweł, tu Marek. Stoję w korku na moście. Będę w kawiarni dwadzieścia minut później. Przepraszam!'), K('Dzień dobry, panie Pawle, mówi Joanna Lis z biura. Niestety, w czwartek nie mogę się spotkać. Czy możemy przełożyć spotkanie na piątek?'), M('Hej, tu brat. Słuchaj, jutro jadę do babci. Czy mogę wziąć twoje auto? Moje jest u mechanika.')],
              items: [{ q: 'Agnieszka', a: 'C' }, { q: 'serwis „Mobil”', a: 'E' }, { q: 'Marek', a: 'D' }, { q: 'Joanna Lis', a: 'G' }, { q: 'brat Pawła', a: 'B' }],
            },
            {
              id: 'A2S5', title: 'Zadanie V', points: 5, per: 1, plays: 2,
              instr: 'Proszę słuchać informacji o nowej bibliotece i wpisywać liczby (jak w przykładzie).',
              example: 'Przykład: Biblioteka „Pod Lipami” jest otwarta od 1 marca.',
              type: 'open',
              script: [K('Dobra wiadomość dla mieszkańców dzielnicy Zielone Wzgórze! Od pierwszego marca działa tu nowa biblioteka „Pod Lipami”. Biblioteka ma 12 tysięcy książek, filmy i gry dla dzieci. Jest otwarta od poniedziałku do piątku od dziewiątej do dwudziestej, a w soboty od dziesiątej do czternastej. Książki można wypożyczyć na 30 dni. Karta biblioteczna jest bezpłatna, ale za zgubioną kartę trzeba zapłacić 5 złotych. W każdą środę o siedemnastej są tu zajęcia dla dzieci. Biblioteka jest na ulicy Lipowej 24, blisko przystanku autobusu numer 8.')],
              items: [
                { pre: 'W bibliotece jest', post: 'tysięcy książek.', a: ['12', 'dwanaście'] },
                { pre: 'W soboty biblioteka jest otwarta do godziny', post: '.', a: ['14', '14.00', '14:00', 'czternastej', 'czternasta'] },
                { pre: 'Książki można wypożyczyć na', post: 'dni.', a: ['30', 'trzydzieści'] },
                { pre: 'Za zgubioną kartę trzeba zapłacić', post: 'złotych.', a: ['5', 'pięć'] },
                { pre: 'Biblioteka jest na ulicy Lipowej, numer', post: '.', a: ['24', 'dwadzieścia cztery'] },
              ],
            },
          ],
        },

        // ================================================================ ЧТЕНИЕ И ГРАММАТИКА (одна часть на A2)
        {
          key: 'C', minutes: 45, max: 30,
          intro: 'На уровне A2 чтение и грамматика — одна часть экзамена: 6 заданий, 45 минут.',
          tasks: [
            {
              id: 'A2C1', title: 'Zadanie I', points: 5, per: 0.5, type: 'gapsel',
              instr: 'Proszę podkreślić poprawną formę.',
              example: 'Przykład: Mieszkam w (Gdańsk, Gdańsku, Gdańskiem) → Gdańsku.',
              text: 'Mieszkam w [Gdańsku] od dwóch lat. Codziennie jeżdżę do pracy {1}, bo to szybko i tanio. Rano w tramwaju jest dużo {2}. Pracuję w {3} obok dworca. Po pracy często robię zakupy. W sklepie kupuję chleb, mleko i dwa {4} wody. W piątki chodzę z koleżanką do {5} na kawę i ciastko. W weekend lubię spacerować po {6} mieście. Wczoraj {7} do fryzjera, bo w sobotę idę na wesele. Fryzjerka była bardzo {8}. Jutro {9} kupić prezent dla młodej pary. Myślę, że Gdańsk jest {10} niż moje rodzinne miasto.',
              gaps: [
                { o: ['tramwaj', 'tramwajem', 'tramwaju'], a: 'tramwajem', r: 'a2-08-transport' },
                { o: ['ludzie', 'ludźmi', 'ludzi'], a: 'ludzi', r: 'a2-04-qty' },
                { o: ['biurze', 'biuro', 'biura'], a: 'biurze', r: 'a2-06-loc' },
                { o: ['butelka', 'butelki', 'butelek'], a: 'butelki', r: 'a2-04-qty' },
                { o: ['kawiarni', 'kawiarnię', 'kawiarnia'], a: 'kawiarni' },
                { o: ['starym', 'stare', 'starego'], a: 'starym', r: 'a2-06-loc' },
                { o: ['poszłam', 'pójdę', 'idę'], a: 'poszłam', r: 'a2-10-irr' },
                { o: ['miłą', 'miła', 'miłej'], a: 'miła', r: 'a2-02-adj' },
                { o: ['muszę', 'musiałam', 'musi'], a: 'muszę', r: 'a2-13-musiec' },
                { o: ['ładny', 'ładniejszy', 'najładniejszy'], a: 'ładniejszy', r: 'a2-19-niz' },
              ],
            },
            {
              id: 'A2C2', title: 'Zadanie II', points: 5, per: 0.5, type: 'gapbank',
              instr: 'Proszę uzupełnić tekst wyrazami z ramki.',
              example: 'Przykład: Marek przeprowadził się do Wrocławia w styczniu.',
              bank: ['pokój', 'pracy', 'metrem', 'tanie', 'sąsiadów', 'piętrze', 'dworca', 'sklepy', 'nowym', 'czasu'],
              text: 'Marek przeprowadził się do Wrocławia w styczniu. Wynajmuje mały {1} w mieszkaniu z dwoma studentami. Mieszkanie jest na trzecim {2}, niestety bez windy. Do centrum jest blisko, a do {3} tylko dziesięć minut pieszo. Marek nie jeździ {4}, bo we Wrocławiu metra nie ma. Do {5} jeździ rowerem. W okolicy są małe {6} i piekarnia, w której chleb i bułki są bardzo smaczne i {7}. Marek ma miłych {8}. Starsza pani z parteru często daje mu ciasto. Marek lubi swoje życie w {9} mieście, ale ma mało wolnego {10}.',
              gaps: [{ a: 'pokój' }, { a: 'piętrze' }, { a: 'dworca' }, { a: 'metrem' }, { a: 'pracy' }, { a: 'sklepy' }, { a: 'tanie' }, { a: 'sąsiadów' }, { a: 'nowym' }, { a: 'czasu' }],
            },
            {
              id: 'A2C3', title: 'Zadanie III', points: 5, per: 1, type: 'mc',
              instr: 'Proszę przeczytać napisy i podkreślić poprawną odpowiedź.',
              example: 'Przykład: «Peron 2» — Ten napis można przeczytać a) na dworcu.',
              items: [
                mc('«Wyjście awaryjne». Ten napis oznacza, że', ['tu można kupić bilet.', 'tędy można wyjść, kiedy jest niebezpiecznie.', 'tu nie wolno wchodzić nikomu.'], 1, { r: 'a2-20-napisy' }),
                mc('«Bilety do nabycia u kierowcy». Ten napis można przeczytać', ['w autobusie.', 'w kinie.', 'w banku.'], 0, { r: 'a2-20-napisy' }),
                mc('«Przerwa obiadowa 13.00–13.30». Ten napis oznacza, że', ['obiad kosztuje mniej.', 'restauracja jest otwarta tylko do 13.00.', 'przez pół godziny nikt tu nie obsługuje klientów.'], 2, { r: 'a2-20-napisy' }),
                mc('«Przymierzalnia». Ten napis można przeczytać', ['w sklepie z ubraniami.', 'w aptece.', 'na poczcie.'], 0, { r: 'a2-20-napisy' }),
                mc('«Uwaga! Świeżo malowane». Ten napis oznacza, że', ['ławka jest nowa.', 'nie wolno siadać ani dotykać.', 'tu można kupić farbę.'], 1, { r: 'a2-20-napisy' }),
              ],
            },
            {
              id: 'A2C4', title: 'Zadanie IV', points: 5, per: 1, type: 'mc',
              instr: 'Proszę przeczytać teksty i zaznaczyć poprawną odpowiedź.',
              example: 'Przykład: «Sklep „Pod Zegarem” zaprasza od 7.00 do 21.00, w niedziele nieczynne.» W niedzielę sklep c) jest zamknięty.',
              items: [
                mc('Klienci, którzy przyjdą w czwartek,', ['zapłacą za strzyżenie mniej.', 'nie mogą przyjść bez rezerwacji.', 'dostaną kosmetyki za darmo.'], 0, { text: 'Salon fryzjerski „Nożyczki” zaprasza! W każdy czwartek strzyżenie 20% taniej. Nie trzeba się umawiać. Polecamy też kosmetyki do włosów.' }),
                mc('Kto może zrobić zakupy w tym sklepie przez internet?', ['tylko osoby z kartą klienta', 'wszyscy klienci', 'tylko mieszkańcy centrum'], 1, { text: 'Zakupy z dostawą do domu! Zamów przez stronę internetową lub aplikację. Dostawa na terenie miasta kosztuje 10 zł, a przy zamówieniu powyżej 150 zł jest gratis.' }),
                mc('Pan Jan', ['sprzedaje stary rower.', 'szuka pracy jako kurier.', 'chce kupić używany rower.'], 2, { text: 'Kupię używany rower miejski w dobrym stanie, do 400 zł. Najlepiej z koszykiem. Proszę dzwonić po 16.00. Jan, tel. 602 111 304.' }),
                mc('W czasie remontu', ['poczta nie działa.', 'listy i paczki można nadać w innym miejscu.', 'poczta jest otwarta dłużej.'], 1, { text: 'Szanowni Klienci! Od 3 do 14 lutego nasza placówka jest w remoncie. Zapraszamy na pocztę przy ulicy Mickiewicza 8, czynną od 8.00 do 20.00.' }),
                mc('Uczniowie z legitymacją', ['płacą za bilet połowę ceny.', 'nie mogą wejść w poniedziałek.', 'wchodzą do muzeum za darmo.'], 0, { text: 'Muzeum Miasta – bilet normalny 20 zł, ulgowy (uczniowie i studenci z legitymacją) 10 zł. We wtorki wstęp wolny dla wszystkich. W poniedziałki muzeum jest nieczynne.' }),
              ],
            },
            {
              id: 'A2C5', title: 'Zadanie V', points: 5, per: 0.5, type: 'open',
              instr: 'Proszę na podstawie tekstu wypełnić formularz nowego klienta siłowni «Forma».',
              example: 'Przykład: 0. imię i nazwisko — Karolina Wójcik.',
              text: 'Nazywam się Karolina Wójcik. Mam 27 lat. Urodziłam się w Rzeszowie, ale od roku mieszkam w Łodzi, na ulicy Piotrkowskiej. Jestem fryzjerką i pracuję w salonie w centrum. Nie mam męża, mieszkam z siostrą. Pracuję od wtorku do soboty, więc na siłownię chcę chodzić w poniedziałki i w niedziele, zawsze rano. Kiedyś grałam w siatkówkę, teraz chcę po prostu mieć więcej energii. Najbardziej lubię jogę i taniec. Nie lubię biegać. O siłowni dowiedziałam się od koleżanki z pracy. Chcę kupić karnet na trzy miesiące.',
              items: [
                { pre: 'wiek:', a: ['27', '27 lat', 'dwadzieścia siedem', 'dwadzieścia siedem lat'] },
                { pre: 'miejsce urodzenia:', a: ['Rzeszów', 'w Rzeszowie'] },
                { pre: 'miasto zamieszkania:', a: ['Łódź', 'w Łodzi'] },
                { pre: 'zawód:', a: ['fryzjerka', 'fryzjer'], r: 'a2-16-zawod' },
                { pre: 'stan cywilny:', a: ['panna', 'niezamężna', 'wolna', 'nie ma męża'], r: 'a2-16-ankieta' },
                { pre: 'dni wizyt na siłowni:', a: ['poniedziałek i niedziela', 'poniedziałki i niedziele', 'w poniedziałki i w niedziele', 'w poniedziałki i niedziele', 'poniedziałek, niedziela'] },
                { pre: 'pora dnia:', a: ['rano', 'ranek', 'rano przed pracą'] },
                { pre: 'ulubione zajęcia:', a: ['joga i taniec', 'joga, taniec', 'taniec i joga'] },
                { pre: 'skąd wie o siłowni:', a: ['od koleżanki z pracy', 'od koleżanki', 'koleżanka z pracy', 'koleżanka'] },
                { pre: 'rodzaj karnetu:', a: ['na trzy miesiące', 'trzy miesiące', '3 miesiące', 'na 3 miesiące', 'karnet na trzy miesiące'] },
              ],
            },
            {
              id: 'A2C6', title: 'Zadanie VI', points: 5, per: 1, type: 'letters',
              instr: 'Proszę połączyć sytuacje z podpisami. Uwaga! Jeden podpis jest niepotrzebny.',
              example: 'Przykład: Sytuacja 0: Ludzie stoją w długiej kolejce do kasy w supermarkecie. → D (Dzisiaj wszyscy robią zakupy!).',
              options: [['A', 'Uwaga, korek na moście!'], ['B', 'Nowa kawiarnia już otwarta.'], ['C', 'Przepraszamy, winda nie działa.'], ['D', 'Dzisiaj wszyscy robią zakupy! (przykład)'], ['E', 'Rowerem do pracy – zdrowo i szybko.'], ['F', 'Wyprzedaż! Wszystko 50% taniej.'], ['G', 'Pociąg ma opóźnienie.']],
              items: [
                { q: 'Sytuacja 1: Dużo samochodów stoi na moście i nic nie jedzie.', a: 'A' },
                { q: 'Sytuacja 2: Mężczyzna w garniturze jedzie na rowerze ścieżką rowerową. W koszyku ma teczkę.', a: 'E' },
                { q: 'Sytuacja 3: Na drzwiach windy wisi kartka, starsza pani idzie po schodach.', a: 'C' },
                { q: 'Sytuacja 4: Ludzie czekają na peronie i patrzą na tablicę: „+40 min”.', a: 'G' },
                { q: 'Sytuacja 5: W oknie sklepu z ubraniami jest duży czerwony napis z procentami.', a: 'F' },
              ],
            },
          ],
        },

        // ================================================================ ПИСЬМО
        {
          key: 'P', minutes: 45, max: 20, kind: 'writing',
          intro: 'Выберите ОДИН комплект (zestaw) и выполните оба задания из него — a и b.',
          sets: [
            { id: 'I', a: { prompt: 'Pani / Pana koleżanka przeprowadziła się do nowego mieszkania. Proszę napisać do niej krótką wiadomość z gratulacjami i zapytać, kiedy można ją odwiedzić.', words: 20 },
              b: { prompt: 'Proszę opisać swoją dzielnicę lub swoje miasto (np. gdzie Pani / Pan mieszka, co jest w okolicy: sklepy, parki, transport, co się Pani / Panu podoba, a co nie).', words: 80 } },
            { id: 'II', a: { prompt: 'Spóźni się Pani / Pan na spotkanie z kolegą, bo autobus nie przyjechał. Proszę napisać do niego SMS.', words: 15 },
              b: { prompt: 'Proszę opisać, jak wyglądały Pani / Pana ostatnie duże zakupy (np. gdzie Pani była / Pan był, z kim, co Pani kupiła / Pan kupił, ile to kosztowało, czy była Pani zadowolona / był Pan zadowolony).', words: 90 } },
          ],
          criteria: [
            ['task', 'Wykonanie zadania', 6, 'Оба текста написаны, все пункты раскрыты, объём примерно соблюдён'],
            ['rich', 'Bogactwo językowe', 7, 'Разнообразные слова и конструкции уровня A2, связки (i, ale, bo, potem)'],
            ['correct', 'Poprawność językowa', 7, 'Мало ошибок в окончаниях, формах глаголов, польских буквах'],
          ],
        },

        // ================================================================ ГОВОРЕНИЕ
        {
          key: 'M', minutes: 10, max: 40, kind: 'speaking',
          intro: 'Устная часть в формате экзамена A2: около 5 минут на подготовку, затем три задания в разговоре с экзаменатором. Фото для описания в приложении нет — представьте сцену по описанию.',
          warmup: ['Dzień dobry. Jak się Pani / Pan nazywa?', 'Skąd Pani / Pan pochodzi?', 'Gdzie Pani / Pan teraz mieszka? Jak tam jest?', 'Jak Pani / Pan jeździ do pracy albo do szkoły?', 'Gdzie Pani / Pan najczęściej robi zakupy?', 'Co Pani / Pan lubi robić w weekend?'],
          tasks: [
            { id: 'A2M1', title: 'Zadanie 1 — przedstawienie siebie i innych', prompt: 'Proszę odpowiadać na pytania egzaminatora (na temat Pani / Pana, Pani / Pana rodziny, miejsca zamieszkania, pracy / studiów, zainteresowań). Pytania egzaminatora — powyżej.', seconds: 90 },
            { id: 'A2M2', title: 'Zadanie 2 — monolog', prompt: 'Na podstawie ilustracji proszę scharakteryzować osobę z fotografii (wygląd, ubranie, co robi, jaka jest, co, Pani / Pana zdaniem, lubi).',
              scene: 'Молодой мужчина лет 30 стоит на остановке трамвая в большом городе. Он высокий, с короткими тёмными волосами и бородой, в джинсах, синей куртке и с рюкзаком. В одной руке у него стакан кофе, в другой — телефон, он улыбается и смотрит на часы.', seconds: 90 },
            { id: 'A2M3', title: 'Zadanie 3 — sytuacja komunikacyjna', prompt: 'Jest Pani / Pan w sklepie z butami. Chce Pani / Pan kupić buty na zimę. Proszę powiedzieć, czego Pani / Pan szuka (kolor, rozmiar), zapytać o cenę i poprosić o inny rozmiar.', seconds: 90,
              // реплики продавца написаны для тренировки
              dialog: ['Dzień dobry! W czym mogę pomóc?', 'Oczywiście. Jaki kolor Pani / Pan woli?', 'A jaki rozmiar?', 'Proszę, te są bardzo ciepłe i wygodne. Jak leżą?', 'Rozumiem, zaraz przyniosę większe. Kosztują 260 złotych.', 'Płaci Pani / Pan kartą czy gotówką?'] },
          ],
          criteria: [
            ['t1', 'Zadanie 1 (przedstawienie siebie i innych)', 4, 'Ответы на все вопросы о себе, семье, интересах и работе'],
            ['t2', 'Zadanie 2 (monolog)', 10, 'Описаны внешность, одежда, характер и занятия человека, есть предположения'],
            ['t3', 'Zadanie 3 (sytuacja komunikacyjna)', 10, 'Названы цвет и размер, есть вопрос о цене и просьба о другом размере; вежливые формы'],
            ['lex', 'Słownictwo', 6, 'Достаточно слов для всех тем'],
            ['gram', 'Struktury gramatyczne', 6, 'Правильные формы глаголов и падежей'],
            ['phon', 'Wymowa', 4, 'Понятное произношение'],
          ],
        },
      ],
    };

  // Тренировочный экзамен A2 №2 — задания написаны для приложения по образцу формата государственного экзамена A2.
    // Темы: дом и семья, здоровье, погода и времена года, праздники.
    const own2 = {
      id: 'own-a2-2',
      level: 'A2',
      source: 'own',
      title: 'Egzamin próbny A2 nr 2',
      subtitle: 'Тренировочный экзамен приложения в формате государственного экзамена A2 — задания написаны для тренировки, это не материалы Komisji',
      parts: [
        // ================================================================ СЛУШАНИЕ
        {
          key: 'S', minutes: 25, max: 30,
          intro: 'Записи нет — задания озвучивает браузер двумя голосами (кнопка «Озвучить задание»). Как на экзамене, каждое задание можно прослушать два раза. Отвечайте во время прослушивания.',
          tasks: [
            {
              id: 'A2S1', title: 'Zadanie I', points: 10, per: 1, plays: 2,
              instr: 'Proszę słuchać i zaznaczać poprawne odpowiedzi. Kto to mówi? (1–4) Gdzie oni to mówią? (5–10)',
              example: 'Przykład: «Proszę otworzyć książki na stronie dziesiątej.» → 0. c) nauczyciel.',
              type: 'mc',
              script: [K('Numer jeden.'), M('Proszę głęboko oddychać. Jeszcze raz. Dziękuję, może się pan już ubrać.'), K('Numer dwa.'), K('Kochanie, umyj ręce i siadaj do stołu. Tata już je zupę!'), K('Numer trzy.'), M('Jutro na południu Polski spadnie śnieg. W nocy temperatura spadnie do minus pięciu stopni.'), K('Numer cztery.'), K('Ten lek bierze pani trzy razy dziennie po jedzeniu. Płaci pani dwadzieścia złotych.'), K('Numer pięć.'), M('Poproszę dwa bilety normalne na pociąg do Gdańska na dwudziestego czwartego grudnia.'), K('Numer sześć.'), K('Czy może pan przesunąć tę szafę pod okno? A łóżko postawimy obok drzwi.'), K('Numer siedem.'), M('Dzień dobry, mam wizytę u doktora Nowaka na dziesiątą. Gdzie mam poczekać?'), K('Numer osiem.'), K('Poproszę kilo jabłek, pół kilo śliwek i jednego ananasa.'), K('Numer dziewięć.'), M('Proszę zapiąć pasy. Za chwilę lądujemy w Warszawie. Na zewnątrz są dwa stopnie i pada deszcz.'), K('Numer dziesięć.'), K('Wszystkiego najlepszego, babciu! Sto lat! A teraz zdmuchnij świeczki na torcie!')],
              items: [
                mc('Kto to mówi?', ['pacjent', 'lekarz', 'fryzjer'], 1), mc('Kto to mówi?', ['mama', 'kelnerka', 'lekarka'], 0),
                mc('Kto to mówi?', ['listonosz', 'kucharz', 'prezenter pogody'], 2), mc('Kto to mówi?', ['sekretarka', 'farmaceutka', 'fryzjerka'], 1),
                mc('Gdzie oni to mówią?', ['w kinie', 'na dworcu', 'w hotelu'], 1), mc('Gdzie oni to mówią?', ['w parku', 'w mieszkaniu', 'w restauracji'], 1),
                mc('Gdzie oni to mówią?', ['w przychodni', 'w banku', 'na poczcie'], 0), mc('Gdzie oni to mówią?', ['w aptece', 'w bibliotece', 'na targu'], 2),
                mc('Gdzie oni to mówią?', ['w samolocie', 'w taksówce', 'w autobusie'], 0), mc('Gdzie oni to mówią?', ['w szkole', 'w pracy', 'na urodzinach'], 2),
              ],
            },
            {
              id: 'A2S2', title: 'Zadanie II', points: 5, per: 1, plays: 2, labels: ['P', 'F'],
              instr: 'Proszę słuchać prognozy pogody i zaznaczać, czy zdania są prawdziwe – P, czy fałszywe – F.',
              example: 'Przykład: «Prognoza jest na długi weekend w maju.» → P.',
              type: 'tf',
              script: [K('Dzień dobry, oto prognoza pogody na długi weekend majowy. W piątek, pierwszego maja, w całym kraju będzie słonecznie i ciepło, od osiemnastu do dwudziestu dwóch stopni. W sobotę na północy, nad morzem, będzie padać deszcz i będzie wiał silny wiatr. Na południu, w górach, nadal będzie świecić słońce. W niedzielę, trzeciego maja, wszędzie będzie chłodniej, tylko dwanaście, czternaście stopni. Wieczorem możliwe są burze. Turystom, którzy jadą w góry, radzimy zabrać ciepłe kurtki i parasole.')],
              items: [
                { q: 'W piątek będzie ciepło w całej Polsce.', a: true },
                { q: 'W sobotę nad morzem będzie ładna pogoda.', a: false },
                { q: 'W sobotę w górach będzie świecić słońce.', a: true },
                { q: 'W niedzielę będzie cieplej niż w piątek.', a: false },
                { q: 'Turyści w górach powinni mieć parasole.', a: true },
              ],
            },
            {
              id: 'A2S3', title: 'Zadanie III', points: 5, per: 1, plays: 2,
              instr: 'Ania i Tomek rozmawiają o prezentach świątecznych dla rodziny. Proszę słuchać i zaznaczyć, kto dostanie jaki prezent. Uwaga! Dwa prezenty są niepotrzebne.',
              example: 'Przykład: 0. Tomek → G (zegarek).',
              type: 'letters',
              options: [['A', 'nowy kryminał'], ['B', 'ciepły szalik'], ['C', 'gra planszowa'], ['D', 'perfumy'], ['E', 'rower'], ['F', 'kalendarz ze zdjęciami'], ['G', 'zegarek (przykład)'], ['H', 'słuchawki']],
              script: [K('Tomek, za tydzień Wigilia, a my nie mamy jeszcze prezentów dla rodziny! Twój prezent już mam – zegarek, ale nie powiem ci, jaki.'), M('Dobrze, dobrze. To zacznijmy od babci. Ona ciągle mówi, że zimą jest jej zimno.'), K('Tak, kupmy jej ciepły szalik. Babcia lubi kolor czerwony.'), M('A dziadek? Myślałem o rowerze, ale dziadek ma osiemdziesiąt lat…'), K('Rower to nie jest dobry pomysł. Dziadek lubi wieczorem grać z nami w karty i w szachy. Może jakąś nową grę planszową?'), M('Świetnie. A twoja mama? Ona tak lubi gotować…'), K('Książek kucharskich ma już chyba dwadzieścia! W tym roku zrobię dla niej kalendarz z naszymi zdjęciami z wakacji.'), M('Dobry pomysł. A Kuba? Mój brat cały czas słucha muzyki w autobusie.'), K('No to wiadomo – nowe słuchawki. Jego stare są już zepsute.'), M('A Ola? Może perfumy?'), K('Ola nie lubi perfum. Ona dużo czyta, szczególnie kryminały. Kupmy jej nowy kryminał.')],
              items: [{ q: 'babcia', a: 'B' }, { q: 'dziadek', a: 'C' }, { q: 'mama Ani', a: 'F' }, { q: 'Kuba', a: 'H' }, { q: 'Ola', a: 'A' }],
            },
            {
              id: 'A2S4', title: 'Zadanie IV', points: 5, per: 1, plays: 2,
              instr: 'Proszę słuchać wiadomości nagranych na telefonie Marty i połączyć informacje.',
              example: 'Przykład: 0. listonosz → F (mówi, że paczka jest na poczcie).',
              type: 'letters',
              options: [['A', 'zaprasza na grilla w sobotę.'], ['B', 'odwołuje wizytę u dentysty.'], ['C', 'prosi o przepis na ciasto.'], ['D', 'mówi, że jest chory i nie przyjdzie do pracy.'], ['E', 'pyta o klucze do mieszkania.'], ['F', 'mówi, że paczka jest na poczcie (przykład).']],
              script: [K('Cześć, tu Marta. Teraz nie mogę rozmawiać. Proszę zostawić wiadomość.'), M('Dzień dobry, mówi listonosz. Nie było pani w domu, a mam dla pani paczkę. Paczka czeka na poczcie na ulicy Lipowej do piątku.'), K('Marta, tu Kasia! W sobotę są urodziny Piotra. Robimy grilla w ogrodzie o piątej. Przyjdziesz? Weź męża i dzieci!'), M('Cześć, Marto, tu Robert z pracy. Mam gorączkę i boli mnie gardło, więc jutro nie przyjdę do biura. Powiedz, proszę, szefowej.'), K('Dzień dobry, gabinet stomatologiczny «Uśmiech». Niestety, doktor Lis jest chora i jutrzejsza wizyta o dziesiątej jest odwołana. Proszę zadzwonić, żeby umówić nowy termin.'), K('Martusiu, tu babcia. Twój sernik był pyszny! Napisz mi, proszę, jak go zrobiłaś, bo chcę go upiec na święta.'), M('Pani Marto, tu Michał, sąsiad z trzeciego piętra. Czy ma pani jeszcze moje zapasowe klucze? Zostawiłem swoje w pracy i nie mogę wejść do mieszkania.')],
              items: [{ q: 'Kasia', a: 'A' }, { q: 'Robert', a: 'D' }, { q: 'gabinet «Uśmiech»', a: 'B' }, { q: 'babcia', a: 'C' }, { q: 'sąsiad Michał', a: 'E' }],
            },
            {
              id: 'A2S5', title: 'Zadanie V', points: 5, per: 1, plays: 2,
              instr: 'Proszę słuchać informacji o jarmarku bożonarodzeniowym i wpisywać liczby (jak w przykładzie).',
              example: 'Przykład: W tym roku jarmark odbywa się po raz 15.',
              type: 'open',
              script: [K('Zapraszamy na Jarmark Bożonarodzeniowy na Rynku! W tym roku jarmark odbywa się już po raz piętnasty. Będzie otwarty od dwudziestego ósmego listopada do dwudziestego trzeciego grudnia, codziennie od dziesiątej do dwudziestej pierwszej. Na jarmarku stoi osiemdziesiąt drewnianych domków z prezentami, ozdobami świątecznymi i jedzeniem. Dla dzieci przygotowaliśmy karuzelę – jeden bilet kosztuje osiem złotych. Święty Mikołaj przyjedzie na jarmark szóstego grudnia o godzinie siedemnastej. Zapraszamy całe rodziny!')],
              items: [
                { q: 'Jarmark jest otwarty do', post: 'grudnia.', a: ['23', 'dwudziestego trzeciego'] },
                { q: 'Codziennie jarmark zamyka się o godzinie', post: '.', a: ['21', '21.00', '21:00', 'dwudziestej pierwszej'] },
                { q: 'Na jarmarku jest', post: 'domków.', a: ['80', 'osiemdziesiąt'] },
                { q: 'Bilet na karuzelę kosztuje', post: 'złotych.', a: ['8', 'osiem'] },
                { q: 'Święty Mikołaj przyjedzie 6 grudnia o godzinie', post: '.', a: ['17', '17.00', '17:00', 'siedemnastej'] },
              ],
            },
          ],
        },

        // ================================================================ ЧТЕНИЕ И ГРАММАТИКА (одна часть на A2)
        {
          key: 'C', minutes: 45, max: 30,
          intro: 'На уровне A2 чтение и грамматика — одна часть экзамена: 6 заданий, 45 минут.',
          tasks: [
            {
              id: 'A2C1', title: 'Zadanie I', points: 5, per: 0.5, type: 'gapsel',
              instr: 'Proszę podkreślić poprawną formę.',
              example: 'Przykład: Mieszkam z (rodzina, rodziną, rodziny) → rodziną.',
              text: 'Nazywam się Ewa i mieszkam z [rodziną] w małym domu pod Lublinem. Nasz dom ma dwa {1}: na dole jest kuchnia i duży salon, a na górze są trzy sypialnie. Mój mąż Paweł pracuje w {2}, a ja jestem nauczycielką. Mamy dwoje {3}: syna Kubę i córkę Zosię. Kuba ma dziesięć lat i bardzo lubi grać w {4}. Zosia jest młodsza od {5} o trzy lata. W weekendy często odwiedzają nas moi {6}. Mama zawsze przynosi {7} ciasto, a tata pomaga Pawłowi w ogrodzie. Latem jemy obiad na {8}. Bardzo lubię nasz dom, bo jest {9} i spokojny. W przyszłym roku chcemy {10} nowy garaż.',
              gaps: [
                { o: ['piętra', 'piętrach', 'piętrem'], a: 'piętra' }, { o: ['banku', 'bank', 'bankiem'], a: 'banku' },
                { o: ['dzieci', 'dzieciom', 'dziećmi'], a: 'dzieci' }, { o: ['piłka', 'piłkę', 'piłką'], a: 'piłkę' },
                { o: ['brat', 'bratem', 'brata'], a: 'brata' }, { o: ['rodzice', 'rodziców', 'rodzicami'], a: 'rodzice' },
                { o: ['pyszne', 'pysznym', 'pysznego'], a: 'pyszne' }, { o: ['taras', 'tarasie', 'tarasem'], a: 'tarasie' },
                { o: ['ciepłym', 'ciepła', 'ciepły'], a: 'ciepły' }, { o: ['zbudowaliśmy', 'zbudować', 'zbuduje'], a: 'zbudować' },
              ],
            },
            {
              id: 'A2C2', title: 'Zadanie II', points: 5, per: 0.5, type: 'gapbank',
              instr: 'Proszę uzupełnić tekst wyrazami z ramki.',
              example: 'Przykład: Bolała go głowa i gardło.',
              bank: ['gorączkę', 'przychodni', 'tabletki', 'łóżku', 'apteki', 'szefa', 'herbatę', 'wody', 'lepiej', 'zdrowy'],
              text: 'W poniedziałek rano Marek źle się czuł. Bolała go [głowa] i gardło. Zmierzył temperaturę i okazało się, że ma {1}. Zadzwonił do {2} i umówił się na wizytę. Lekarka zbadała go i powiedziała, że to grypa. Dała mu receptę na {3} i powiedziała, że musi leżeć w {4} przez pięć dni. Po wizycie Marek poszedł do {5}. Potem zadzwonił do {6} i powiedział, że nie przyjdzie do pracy. Jego żona zrobiła mu gorącą {7} z cytryną i miodem. Marek dużo spał i pił dużo {8}. Po trzech dniach czuł się już {9}, a w sobotę był już {10}.',
              gaps: [{ a: 'gorączkę' }, { a: 'przychodni' }, { a: 'tabletki' }, { a: 'łóżku' }, { a: 'apteki' }, { a: 'szefa' }, { a: 'herbatę' }, { a: 'wody' }, { a: 'lepiej' }, { a: 'zdrowy' }],
            },
            {
              id: 'A2C3', title: 'Zadanie III', points: 5, per: 1, type: 'mc',
              instr: 'Proszę przeczytać napisy i podkreślić poprawną odpowiedź.',
              example: 'Przykład: «Apteka czynna całą dobę» — Ten napis oznacza, że apteka b) jest otwarta także w nocy.',
              items: [
                mc('«Uwaga! Świeżo malowane». Ten napis oznacza, że', ['nie można dotykać ściany.', 'trzeba pomalować ścianę.', 'można tu kupić farbę.'], 0),
                mc('«Wizyty tylko po wcześniejszej rejestracji». Ten napis można przeczytać', ['w kinie.', 'w przychodni.', 'na plaży.'], 1),
                mc('«Zamknięte z powodu remontu». Ten napis oznacza, że', ['sklep jest nowy.', 'sklep jest otwarty krótko.', 'sklep teraz nie działa.'], 2),
                mc('«Wesołych Świąt i szczęśliwego Nowego Roku!». Ten napis można zobaczyć', ['w lipcu.', 'w grudniu.', 'w maju.'], 1),
                mc('«Nie karmić zwierząt». Ten napis można przeczytać', ['w restauracji.', 'w banku.', 'w zoo.'], 2),
              ],
            },
            {
              id: 'A2C4', title: 'Zadanie IV', points: 5, per: 1, type: 'mc',
              instr: 'Proszę przeczytać teksty i zaznaczyć poprawną odpowiedź.',
              example: 'Przykład: «W niedzielę apteka czynna od 10.00 do 14.00.» W niedzielę apteka jest otwarta b) cztery godziny.',
              items: [
                mc('W sobotę rano mieszkańcy', ['nie będą mieli wody.', 'muszą zapłacić za wodę.', 'mają spotkanie z administracją.'], 0, { text: 'Drodzy sąsiedzi! W sobotę 14 czerwca od 9.00 do 12.00 nie będzie wody w całym bloku. Przepraszamy. Administracja.' }),
                mc('Ania', ['musi zostać w domu.', 'nie może pływać przez siedem dni.', 'ma wysoką temperaturę.'], 1, { text: 'Ania ma katar i kaszel, ale nie ma gorączki. Lekarz mówi, że może chodzić do szkoły, ale przez tydzień nie może chodzić na basen.' }),
                mc('Jutro w górach', ['będzie ciepło i słonecznie.', 'nie będzie śniegu.', 'będzie bardzo zimno.'], 2, { text: 'Jutro w górach będzie mróz, nawet minus piętnaście stopni, i dużo śniegu. Kierowcy powinni jechać bardzo ostrożnie.' }),
                mc('Goście', ['powinni odpowiedzieć do końca maja.', 'muszą przyjść do restauracji o 15.00.', 'mają przynieść obiad.'], 0, { text: 'Zapraszamy na wesele Kasi i Tomka! Ślub w kościele o 15.00, potem obiad i zabawa w restauracji «Pod Lipą». Prosimy o odpowiedź do końca maja.' }),
                mc('To mieszkanie', ['ma windę.', 'jest blisko przystanku.', 'ma dwa pokoje.'], 1, { text: 'Sprzedam mieszkanie: 3 pokoje, kuchnia, łazienka, balkon. Czwarte piętro, blok bez windy. Blisko szkoła i przystanek tramwajowy.' }),
              ],
            },
            {
              id: 'A2C5', title: 'Zadanie V', points: 5, per: 0.5, type: 'open',
              instr: 'Proszę na podstawie tekstu wypełnić formularz rejestracji w przychodni.',
              example: 'Przykład: 0. imię i nazwisko — Olga Kowalczyk.',
              text: 'Dzień dobry, nazywam się Olga Kowalczyk. Mam 34 lata. Urodziłam się w Kijowie, ale od pięciu lat mieszkam w Krakowie, na ulicy Długiej 12. Jestem mężatką, mój mąż jest Polakiem. Mamy jednego syna, Adama, który ma 3 lata. Pracuję jako księgowa w biurze podróży. Nie palę papierosów. Mam alergię na koty i na orzechy. Dwa razy w tygodniu chodzę na jogę. Chcę się zapisać do lekarza rodzinnego, bo od tygodnia boli mnie głowa. Najlepiej mogę przyjść w piątek po południu.',
              items: [
                { q: 'miejsce urodzenia:', a: ['Kijów', 'w Kijowie'] },
                { q: 'miasto, w którym mieszka:', a: ['Kraków', 'w Krakowie'] },
                { q: 'adres (ulica i numer):', a: ['Długa 12', 'ulica Długa 12', 'ul. Długa 12', 'na ulicy Długiej 12', 'ulica Długa, 12'] },
                { q: 'stan cywilny:', a: ['mężatka', 'zamężna', 'ma męża', 'jest mężatką'] },
                { q: 'liczba dzieci:', a: ['1', 'jedno', 'jeden', 'jedno dziecko', 'jeden syn', 'syn'] },
                { q: 'zawód:', a: ['księgowa', 'jest księgową', 'księgowa w biurze podróży'] },
                { q: 'miejsce pracy:', a: ['biuro podróży', 'w biurze podróży'] },
                { q: 'alergia:', a: ['koty i orzechy', 'na koty i na orzechy', 'na koty i orzechy', 'koty, orzechy', 'koty i na orzechy'] },
                { q: 'sport:', a: ['joga', 'jogę', 'chodzi na jogę', 'joga dwa razy w tygodniu'] },
                { q: 'dogodny termin wizyty:', a: ['piątek po południu', 'w piątek po południu', 'piątek'] },
              ],
            },
            {
              id: 'A2C6', title: 'Zadanie VI', points: 5, per: 1, type: 'letters',
              instr: 'Proszę połączyć opisy sytuacji (1–5) z podpisami (A–G). Uwaga! Jeden podpis jest niepotrzebny.',
              example: 'Przykład: 0. «Rodzina siedzi przy stole z białym obrusem, na stole jest dwanaście potraw, za oknem pada śnieg.» → D.',
              options: [['A', 'Sto lat, dziadku!'], ['B', 'Zima w mieście – korki i śnieg.'], ['C', 'Uwaga, upał!'], ['D', 'Wigilia w rodzinnym domu (przykład).'], ['E', 'Przeprowadzka do nowego mieszkania.'], ['F', 'Wizyta u dentysty.'], ['G', 'Lany poniedziałek.']],
              items: [
                { q: 'Starszy pan siedzi przed tortem z osiemdziesięcioma świeczkami, a wnuki śpiewają.', a: 'A' },
                { q: 'Dwoje młodych ludzi niesie po schodach pudła i lampę, przed blokiem stoi samochód.', a: 'E' },
                { q: 'Termometr pokazuje 36 stopni, ludzie piją wodę i siedzą w cieniu.', a: 'C' },
                { q: 'Dzieci oblewają się wodą z butelek, wszyscy są mokrzy i się śmieją.', a: 'G' },
                { q: 'Samochody stoją na ulicy, wszędzie jest biało, kierowca odśnieża auto.', a: 'B' },
              ],
            },
          ],
        },

        // ================================================================ ПИСЬМО
        {
          key: 'P', minutes: 45, max: 20, kind: 'writing',
          intro: 'Выберите ОДИН комплект (zestaw) и выполните оба задания из него — a и b.',
          sets: [
            { id: 'I', a: { prompt: 'Pani / Pana koleżanka ma urodziny. Proszę napisać do niej krótkie życzenia.', words: 20 },
              b: { prompt: 'Proszę opisać swoje mieszkanie lub dom (np. gdzie jest, ile ma pokoi, jakie są w nim meble, co Pani / Pan lubi w nim najbardziej).', words: 80 } },
            { id: 'II', a: { prompt: 'Jest Pani chora / Pan chory i nie może przyjść na spotkanie z kolegą. Proszę napisać do niego SMS.', words: 15 },
              b: { prompt: 'Proszę opisać, jak Pani / Pan i Pani / Pana rodzina spędzacie święta (np. Boże Narodzenie, Nowy Rok albo ważne święto w Pani / Pana kraju): gdzie, z kim, co jecie, co robicie.', words: 90 } },
          ],
          criteria: [
            ['task', 'Wykonanie zadania', 6, 'Оба текста написаны, все пункты раскрыты, объём примерно соблюдён'],
            ['rich', 'Bogactwo językowe', 7, 'Разнообразные слова и конструкции уровня A2, связки (i, ale, bo, potem)'],
            ['correct', 'Poprawność językowa', 7, 'Мало ошибок в окончаниях, формах глаголов, польских буквах'],
          ],
        },

        // ================================================================ ГОВОРЕНИЕ
        {
          key: 'M', minutes: 10, max: 40, kind: 'speaking',
          intro: 'Около 5 минут на подготовку, затем три задания в разговоре с экзаменатором. Фотографии в приложении нет — сцена описана словами: представьте её и опишите по-польски.',
          warmup: ['Dzień dobry. Jak się Pani / Pan nazywa?', 'Gdzie Pani / Pan mieszka? W mieszkaniu czy w domu?', 'Z kim Pani / Pan mieszka?', 'Proszę opowiedzieć o swojej rodzinie.', 'Jaką porę roku Pani / Pan lubi najbardziej? Dlaczego?', 'Jak Pani / Pan spędza święta?'],
          tasks: [
            { id: 'A2M1', title: 'Zadanie 1 — przedstawienie siebie i innych', prompt: 'Proszę odpowiadać na pytania egzaminatora o sobie i swojej rodzinie: gdzie Pani / Pan mieszka, z kim, jak wygląda Pani / Pana dom, co robicie razem w weekendy. Pytania egzaminatora — powyżej.', seconds: 90 },
            { id: 'A2M2', title: 'Zadanie 2 — monolog', prompt: 'Proszę opisać sytuację z ilustracji: kto jest na zdjęciu, gdzie są te osoby, jak wyglądają, co robią, jaka jest pogoda i pora roku.', seconds: 90,
              scene: 'Зимний день в парке, идёт снег. Мама и двое детей — мальчик лет восьми и девочка поменьше — лепят снеговика. Девочка надевает снеговику красный шарф, мальчик ставит ему морковку вместо носа. Дети в шапках и перчатках, все смеются. На заднем плане папа фотографирует их на телефон, за ними деревья в снегу.' },
            { id: 'A2M3', title: 'Zadanie 3 — sytuacja komunikacyjna', prompt: 'Źle się Pani / Pan czuje. Proszę zadzwonić do przychodni, powiedzieć, co Panią / Pana boli, i umówić się na wizytę u lekarza.', seconds: 90, role: 'сотрудницы регистратуры',
              // реплики «регистратуры» — написаны для тренировки
              dialog: ['Przychodnia «Zdrowie», dzień dobry. W czym mogę pomóc?', 'Rozumiem. A co Panią / Pana boli?', 'Czy ma Pani / Pan gorączkę?', 'Mamy wolny termin jutro o dziesiątej albo w czwartek o szesnastej. Który termin Pani / Panu pasuje?', 'Dobrze. Proszę podać imię, nazwisko i numer telefonu.', 'Dziękuję. Proszę przyjść dziesięć minut wcześniej i zabrać dokument ze zdjęciem. Do widzenia!'] },
          ],
          criteria: [
            ['t1', 'Zadanie 1 (przedstawienie siebie i innych)', 4, 'Ответы на все вопросы о себе, семье и доме'],
            ['t2', 'Zadanie 2 (monolog)', 10, 'Описаны люди, место, одежда, действия, погода и время года; есть предположения'],
            ['t3', 'Zadanie 3 (sytuacja komunikacyjna)', 10, 'Сказано, что болит, выбран и подтверждён срок визита, даны данные; вежливые формы'],
            ['lex', 'Słownictwo', 6, 'Достаточно слов для всех тем'],
            ['gram', 'Struktury gramatyczne', 6, 'Правильные формы глаголов и падежей'],
            ['phon', 'Wymowa', 4, 'Понятное произношение'],
          ],
        },
      ],
    };

  // =====================================================================
    // Тренировочный экзамен A2 № 3 — задания написаны для приложения (не материалы Komisji).
    // Темы: работа и учёба, свободное время и культура, путешествия и отпуск, учреждения (почта, банк, urząd).
    const own3 = {
      id: 'own-a2-3',
      level: 'A2',
      source: 'own',
      title: 'Egzamin próbny A2 nr 3',
      subtitle: 'Тренировочный экзамен приложения в формате государственного экзамена A2 — задания написаны для тренировки, это не материалы Komisji',
      parts: [
        // ================================================================ СЛУШАНИЕ
        {
          key: 'S', minutes: 25, max: 30,
          intro: 'Записи нет: нажмите «Озвучить задание» — браузер прочитает текст двумя голосами. Каждое задание можно прослушать два раза, как на экзамене. Отвечайте во время прослушивания.',
          tasks: [
            {
              id: 'A2S1', title: 'Zadanie I', points: 10, per: 1, plays: 2,
              instr: 'Proszę słuchać i zaznaczać poprawne odpowiedzi. Kto to mówi? (1–4) Gdzie oni to mówią? (5–10)',
              example: 'Przykład: «Proszę zapiąć pasy, za chwilę lądujemy.» → 0. c) pilot.',
              type: 'mc',
              script: [K('Przykład.'), M('Proszę zapiąć pasy, za chwilę lądujemy.'), K('Numer jeden.'), M('Proszę szeroko otworzyć usta. Ten ząb boli?'), K('Numer dwa.'), K('Dzień dobry, w czym mogę pomóc? Szuka pan czegoś konkretnego?'), K('Numer trzy.'), M('Proszę wyłączyć telefony. Zaczynamy test, macie czterdzieści pięć minut.'), K('Numer cztery.'), K('Krótko z tyłu, a z przodu trochę dłużej?'), K('Numer pięć.'), K('Chciałabym wysłać ten list priorytetem.'), K('Numer sześć.'), M('Poproszę dwa bilety normalne na seans o osiemnastej.'), K('Numer siedem.'), K('Chciałabym założyć konto i zamówić kartę.'), K('Numer osiem.'), M('Pociąg do Gdańska odjedzie z peronu trzeciego.'), K('Numer dziewięć.'), K('Proszę paszport i kartę pokładową.'), K('Numer dziesięć.'), M('Za piętnaście minut zamykamy. Prosimy kończyć zwiedzanie.')],
              items: [
                mc('Kto to mówi?', ['dentysta', 'kelner', 'kierowca'], 0), mc('Kto to mówi?', ['lekarka', 'sprzedawczyni', 'nauczycielka'], 1),
                mc('Kto to mówi?', ['policjant', 'fryzjer', 'nauczyciel'], 2), mc('Kto to mówi?', ['fryzjerka', 'pielęgniarka', 'listonoszka'], 0),
                mc('Gdzie oni to mówią?', ['w banku', 'na poczcie', 'w kinie'], 1), mc('Gdzie oni to mówią?', ['w kinie', 'w aptece', 'w szkole'], 0),
                mc('Gdzie oni to mówią?', ['w hotelu', 'na dworcu', 'w banku'], 2), mc('Gdzie oni to mówią?', ['na dworcu', 'na lotnisku', 'w tramwaju'], 0),
                mc('Gdzie oni to mówią?', ['na poczcie', 'na lotnisku', 'w muzeum'], 1), mc('Gdzie oni to mówią?', ['w teatrze', 'w bibliotece', 'w muzeum'], 2),
              ],
            },
            {
              id: 'A2S2', title: 'Zadanie II', points: 5, per: 1, plays: 2, labels: ['P', 'F'],
              instr: 'Proszę słuchać informacji radiowej i zaznaczać, czy zdania są prawdziwe – P, czy fałszywe – F.',
              example: 'Przykład: «Dni otwarte organizuje Uniwersytet Gdański.» → P.',
              type: 'tf',
              script: [K('Uniwersytet Gdański zaprasza na dni otwarte. W sobotę i w niedzielę, dwudziestego i dwudziestego pierwszego kwietnia, od dziesiątej do szesnastej, przyszli studenci mogą zobaczyć sale, laboratoria i bibliotekę. Wykładowcy opowiedzą o kierunkach studiów, a studenci pokażą, jak wygląda życie w akademiku. W niedzielę o dwunastej w auli głównej będzie koncert uniwersyteckiego chóru. Wstęp jest bezpłatny, ale na warsztaty z języków obcych trzeba się zapisać przez internet. Do uniwersytetu można dojechać autobusem numer sto dwadzieścia albo tramwajem numer osiem.')],
              items: [
                { q: 'Dni otwarte trwają dwa dni.', a: true },
                { q: 'Goście mogą przychodzić na uniwersytet do godziny dwudziestej.', a: false },
                { q: 'Koncert chóru będzie w sobotę.', a: false },
                { q: 'Za wejście nie trzeba płacić.', a: true },
                { q: 'Na warsztaty językowe można przyjść bez zapisu.', a: false },
              ],
            },
            {
              id: 'A2S3', title: 'Zadanie III', points: 5, per: 1, plays: 2,
              instr: 'Kasia i Tomek rozmawiają o wakacjach swoich znajomych. Proszę słuchać i dopasować osoby do planów (A–H). Uwaga! Dwa plany są niepotrzebne.',
              example: 'Przykład: 0. Tomek → A (chodzenie po górach).',
              type: 'letters',
              options: [['A', 'chodzenie po górach (przykład)'], ['B', 'kurs języka obcego'], ['C', 'praca w kawiarni'], ['D', 'wycieczka rowerowa nad jeziora'], ['E', 'wyjazd do Włoch'], ['F', 'żeglowanie'], ['G', 'nauka do egzaminu'], ['H', 'festiwal muzyczny']],
              script: [K('Tomek, wiesz już, co robisz w wakacje?'), M('Tak! Jadę z kolegami w góry. Będziemy chodzić po Tatrach. A ty?'), K('Ja w lipcu mam kurs hiszpańskiego w Walencji. Bardzo się cieszę! A co robią inni?'), M('Ania pracuje całe lato w kawiarni nad morzem, bo chce zarobić na nowy komputer. Michał chciał jechać rowerem nad jeziora, ale w końcu jedzie z rodzicami do Włoch.'), K('A Ola? Ona zawsze pływa na żaglówce.'), M('W tym roku nie. Ola będzie się uczyć, bo we wrześniu zdaje egzamin na prawo jazdy. A Paweł jedzie na festiwal muzyczny do Gdyni.'), K('Super. To wszyscy mają jakiś plan!')],
              items: [{ q: 'Kasia', a: 'B' }, { q: 'Ania', a: 'C' }, { q: 'Michał', a: 'E' }, { q: 'Ola', a: 'G' }, { q: 'Paweł', a: 'H' }],
            },
            {
              id: 'A2S4', title: 'Zadanie IV', points: 5, per: 1, plays: 2,
              instr: 'Proszę słuchać wiadomości nagranych na poczcie głosowej pana Roberta i połączyć osoby z informacjami. Uwaga! Jedna informacja jest niepotrzebna.',
              example: 'Przykład: 0. Adam z siłowni → F (mówi, że karnet kończy się w poniedziałek).',
              type: 'letters',
              options: [['A', 'zaprasza na przyjęcie.'], ['B', 'prosi, żeby przynieść zdjęcie do urzędu.'], ['C', 'chce kupić bilety na koncert.'], ['D', 'mówi, że paczka czeka na odbiór.'], ['E', 'mówi, że nowa karta jest już gotowa.'], ['F', 'mówi, że karnet kończy się w poniedziałek. (przykład)'], ['G', 'informuje, że spotkanie w pracy zaczyna się później.']],
              script: [K('Tu poczta głosowa Roberta Nowaka. Proszę zostawić wiadomość po sygnale.'), M('Panie Robercie, tu Adam z siłowni. Pana karnet kończy się w poniedziałek. Zapraszamy po nowy!'), K('Dzień dobry, tu urząd pocztowy przy ulicy Długiej. Mamy dla pana paczkę z Niemiec. Można ją odebrać do piątku, od ósmej do dwudziestej.'), M('Robert, tu Janek. Jutro zebranie zaczyna się nie o dziewiątej, ale o dziesiątej. Przynieś, proszę, laptop.'), K('Dzień dobry, mówi Ewa Wiśniewska z banku Polonia. Pana nowa karta jest już gotowa. Proszę przyjść z dowodem osobistym.'), K('Cześć, braciszku, tu Marta! W sobotę mam urodziny. Robię kolację o siódmej. Przyjdziesz? Oddzwoń!'), M('Dzień dobry, Kowalczyk z urzędu miasta. We wniosku brakuje jednego zdjęcia. Proszę je przynieść w tym tygodniu. Dziękuję.')],
              items: [{ q: 'Urząd pocztowy', a: 'D' }, { q: 'Janek', a: 'G' }, { q: 'Ewa Wiśniewska', a: 'E' }, { q: 'Marta', a: 'A' }, { q: 'Pan Kowalczyk', a: 'B' }],
            },
            {
              id: 'A2S5', title: 'Zadanie V', points: 5, per: 1, plays: 2,
              instr: 'Proszę słuchać informacji o nowym sezonie w teatrze i wpisywać liczby (jak w przykładzie).',
              example: 'Przykład: W tym roku teatr przygotował 8 premier.',
              type: 'open',
              script: [M('Teatr Muzyczny w Lublinie zaprasza na nowy sezon. W tym roku przygotowaliśmy osiem premier. Pierwsza premiera, musical „Zakochani w Lublinie”, odbędzie się w piątek, dwunastego października, o godzinie dziewiętnastej. Bilety kosztują od czterdziestu do stu dwudziestu złotych. Studenci i emeryci mają trzydzieści procent zniżki. Kasa teatru jest czynna od wtorku do niedzieli, od jedenastej do dziewiętnastej. W tym sezonie na scenie zobaczymy ponad dwustu artystów. Teatr działa od tysiąc dziewięćset czterdziestego piątego roku.')],
              items: [
                { pre: 'Pierwsza premiera jest w piątek,', post: 'października.', a: ['12', 'dwunastego'] },
                { pre: 'Najtańszy bilet kosztuje', post: 'złotych.', a: ['40', 'czterdzieści'] },
                { pre: 'Studenci i emeryci mają', post: 'procent zniżki.', a: ['30', 'trzydzieści'] },
                { pre: 'Kasa teatru jest czynna do godziny', post: 'wieczorem.', a: ['19', '19.00', '19:00', 'dziewiętnastej'] },
                { pre: 'Teatr działa od', post: 'roku.', a: ['1945'] },
              ],
            },
          ],
        },

        // ================================================================ ЧТЕНИЕ И ГРАММАТИКА
        {
          key: 'C', minutes: 45, max: 30,
          intro: 'На уровне A2 чтение и грамматика — одна часть экзамена: 6 заданий, 45 минут.',
          tasks: [
            {
              id: 'A2C1', title: 'Zadanie I', points: 5, per: 0.5, type: 'gapsel',
              instr: 'Proszę podkreślić poprawną formę.',
              example: 'Przykład: Marta (studiuje, studiować, studiujesz) informatykę → studiuje.',
              text: 'Marta ma dwadzieścia dwa lata i [studiuje] informatykę we Wrocławiu. Od września pracuje też w {1} uniwersyteckiej. Pracuje tam trzy razy w {2}, zawsze po południu. Lubi tę pracę, bo ma dużo kontaktu ze {3}. Pomaga im znaleźć książki i uczy ich, jak korzystać z {4} katalogu. W zeszłym miesiącu Marta {5} dodatkowe pieniądze, bo pracowała też w soboty. Kupiła za nie nowy {6}. Koledzy z roku często pytają: „Jak ty to wszystko {7}?”. Marta odpowiada, że trzeba dobrze planować czas. Po studiach chce {8} jako programistka w dużej firmie. Na razie jednak jest bardzo {9} ze swojej pracy w bibliotece. Jej szef mówi, że Marta jest jedną z {10} pracownic.',
              gaps: [
                { o: ['bibliotece', 'biblioteka', 'biblioteką'], a: 'bibliotece', r: 'a2-06-loc' },
                { o: ['tydzień', 'tygodniu', 'tygodnia'], a: 'tygodniu', r: 'a2-03-freq' },
                { o: ['studentami', 'studenci', 'studentów'], a: 'studentami' },
                { o: ['internetowy', 'internetowego', 'internetowym'], a: 'internetowego' },
                { o: ['zarobiła', 'zarabia', 'zarobi'], a: 'zarobiła', r: 'a2-09-past' },
                { o: ['laptop', 'laptopa', 'laptopem'], a: 'laptop', r: 'a2-04-acc' },
                { o: ['robisz', 'robię', 'robią'], a: 'robisz', r: 'a2-01-conj' },
                { o: ['pracować', 'pracuje', 'pracowała'], a: 'pracować', r: 'a2-16-pracowac' },
                { o: ['zadowolona', 'zadowolony', 'zadowoloną'], a: 'zadowolona', r: 'a2-02-adj' },
                { o: ['najlepszych', 'najlepsze', 'najlepszymi'], a: 'najlepszych', r: 'a2-19-stopien' },
              ],
            },
            {
              id: 'A2C2', title: 'Zadanie II', points: 5, per: 0.5, type: 'gapbank',
              instr: 'Proszę uzupełnić pocztówkę wyrazami z ramki.',
              example: 'Przykład: Ewa pisze do Basi z Sopotu.',
              bank: ['plaży', 'pogoda', 'pociągiem', 'pokój', 'rybę', 'zimna', 'wieczorem', 'zdjęć', 'tydzień', 'morze'],
              text: 'Cześć Basiu! Pozdrawiam Cię z [Sopotu]! Przyjechałam tu {1} z Warszawy w poniedziałek. Podróż trwała tylko trzy godziny. Mieszkam w małym hotelu. Mój {2} jest jasny i ma balkon z widokiem na {3}. Od rana jest piękna {4}, cały czas świeci słońce. Codziennie rano chodzę na długi spacer po {5}. Woda jest jeszcze trochę {6}, ale i tak pływam. Zawsze {7} chodzę z koleżanką do restauracji na molo. Wczoraj jadłam smaczną {8} z frytkami. Zrobiłam już sto {9}! Zostaję tu jeszcze {10}, a potem wracam do domu. Ściskam, Ewa',
              gaps: [{ a: 'pociągiem', r: 'a2-08-transport' }, { a: 'pokój' }, { a: 'morze' }, { a: 'pogoda', r: 'a2-14-pogoda' }, { a: 'plaży' }, { a: 'zimna' }, { a: 'wieczorem' }, { a: 'rybę', r: 'a2-04-acc' }, { a: 'zdjęć', r: 'a2-04-qty' }, { a: 'tydzień' }],
            },
            {
              id: 'A2C3', title: 'Zadanie III', points: 5, per: 1, type: 'mc',
              instr: 'Proszę przeczytać napisy i podkreślić poprawną odpowiedź.',
              example: 'Przykład: «Cisza! Czytelnia» — Ten napis można przeczytać b) w bibliotece.',
              items: [
                mc('«Kasa nieczynna. Bilety można kupić w automacie». Ten napis oznacza, że', ['bilety kupuje się w automacie.', 'kasa jest otwarta.', 'biletów już nie ma.'], 0),
                mc('«Prosimy nie dotykać eksponatów». Ten napis można przeczytać', ['w banku.', 'w muzeum.', 'na poczcie.'], 1),
                mc('«Wydawanie paczek — okienko 3». Ten napis można przeczytać', ['w kinie.', 'w restauracji.', 'na poczcie.'], 2),
                mc('«Rezerwacja stolików pod numerem 22 345 67 89». Ten napis oznacza, że', ['stolik trzeba kupić.', 'można zadzwonić i zarezerwować stolik.', 'restauracja jest zamknięta.'], 1),
                mc('«Wstęp tylko dla pracowników». Ten napis oznacza, że', ['klienci nie mogą tu wejść.', 'każdy może tu wejść.', 'tu pracuje tylko jedna osoba.'], 0),
              ],
            },
            {
              id: 'A2C4', title: 'Zadanie IV', points: 5, per: 1, type: 'mc',
              instr: 'Proszę przeczytać teksty i zaznaczyć poprawną odpowiedź.',
              example: 'Przykład: «Biblioteka miejska jest dziś zamknięta. Zapraszamy jutro od 9.00.» Dzisiaj b) nie można wypożyczyć książek w bibliotece.',
              items: [
                mc('Klienci zapłacą mniej, jeśli', ['zarezerwują wycieczkę w kwietniu.', 'pojadą do Grecji na dwa tygodnie.', 'zarezerwują wycieczkę w marcu.'], 2, { text: 'Biuro podróży «Słońce» zaprasza! Tydzień w Grecji — 2500 zł. Przy rezerwacji do końca marca 10% taniej. Biuro jest otwarte od poniedziałku do soboty.' }),
                mc('Studenci mogą', ['przyjść do sekretariatu po południu.', 'wysłać dokumenty przez internet.', 'przyjść do sekretariatu tylko w poniedziałek.'], 1, { text: 'Uwaga, studenci! Od poniedziałku sekretariat jest czynny tylko rano, od 8.00 do 12.00. Dokumenty można też wysłać mailem.' }),
                mc('Kandydat', ['musi mówić po angielsku.', 'musi pracować od poniedziałku do piątku.', 'musi mieć doświadczenie.'], 0, { text: 'Szukamy kelnera lub kelnerki do kawiarni w centrum. Praca w weekendy. Doświadczenie nie jest konieczne, ale ważna jest znajomość języka angielskiego.' }),
                mc('Trzeciego maja klienci banku', ['mogą przyjść do oddziału.', 'nie mogą korzystać z bankomatów.', 'mogą płacić rachunki przez internet.'], 2, { text: 'Bank Plus informuje: w piątek, 3 maja, wszystkie oddziały są nieczynne. Bankomaty działają normalnie, a przez internet można płacić 24 godziny na dobę.' }),
                mc('W środę', ['dwie osoby mogą obejrzeć film za cenę jednego biletu.', 'bilety na premiery są tańsze.', 'kino jest zamknięte.'], 0, { text: 'Kino «Muza» w każdą środę: dwa bilety w cenie jednego! Oferta dotyczy wszystkich seansów oprócz premier.' }),
              ],
            },
            {
              id: 'A2C5', title: 'Zadanie V', points: 5, per: 0.5, type: 'open',
              instr: 'Proszę na podstawie tekstu wypełnić formularz zgłoszeniowy na kurs fotografii.',
              example: 'Przykład: 0. imię i nazwisko — Daniel Kowalski.',
              text: 'Dzień dobry! Nazywam się Daniel Kowalski. Mam dwadzieścia osiem lat. Urodziłem się w Rzeszowie, ale od pięciu lat mieszkam w Gdańsku. Z zawodu jestem pielęgniarzem i pracuję w szpitalu miejskim. Mój numer telefonu to 600 214 377. Interesuję się fotografią, bo dużo podróżuję. Mam już dobry aparat, ale chcę robić lepsze zdjęcia. Najbardziej lubię fotografować ludzi i stare miasta. Pracuję na zmiany, dlatego mogę przychodzić na zajęcia tylko we wtorki i w czwartki wieczorem. O kursie dowiedziałem się od koleżanki z pracy. Mówię po angielsku i trochę po niemiecku.',
              items: [
                { pre: 'miejsce urodzenia:', a: ['Rzeszów', 'w Rzeszowie'] },
                { pre: 'miejsce zamieszkania:', a: ['Gdańsk', 'w Gdańsku'] },
                { pre: 'wiek:', a: ['28', '28 lat', 'dwadzieścia osiem', 'dwadzieścia osiem lat'] },
                { pre: 'zawód:', a: ['pielęgniarz'] },
                { pre: 'miejsce pracy:', a: ['szpital miejski', 'szpital', 'w szpitalu miejskim', 'w szpitalu'] },
                { pre: 'telefon:', a: ['600 214 377', '600214377'] },
                { pre: 'ulubione tematy zdjęć:', a: ['ludzie i stare miasta', 'ludzie stare miasta', 'ludzi i stare miasta', 'ludzie i miasta'] },
                { pre: 'dni zajęć:', a: ['wtorki i czwartki', 'wtorek i czwartek', 'we wtorki i w czwartki', 'wtorki i czwartki wieczorem', 'we wtorki i w czwartki wieczorem'] },
                { pre: 'informacja o kursie od:', a: ['koleżanki z pracy', 'od koleżanki z pracy', 'koleżanki', 'od koleżanki', 'koleżanka z pracy', 'koleżanka'] },
                { pre: 'języki obce:', a: ['angielski i niemiecki', 'angielski niemiecki', 'angielski i trochę niemiecki', 'angielski i niemiecki trochę'] },
              ],
            },
            {
              id: 'A2C6', title: 'Zadanie VI', points: 5, per: 1, type: 'letters',
              instr: 'Proszę przeczytać opisy obrazków i dopasować do nich podpisy. Uwaga! Jeden podpis jest niepotrzebny.',
              example: 'Przykład: Obrazek 0 (studenci piszą test w sali, nauczyciel patrzy na zegarek) → G.',
              options: [['A', 'Spóźniłem się na pociąg!'], ['B', 'Wreszcie urlop! Jedziemy nad morze.'], ['C', 'W tym muzeum nie można robić zdjęć.'], ['D', 'Pierwszy dzień w nowej pracy.'], ['E', 'Kolejka na poczcie jest bardzo długa.'], ['F', 'Koncert w parku — wstęp wolny.'], ['G', 'Mamy dziś test z historii. (przykład)']],
              items: [
                { q: 'Obrazek 1: Mężczyzna z walizką biegnie po peronie, a pociąg już odjeżdża.', a: 'A' },
                { q: 'Obrazek 2: Rodzina pakuje do samochodu walizki, parasol plażowy i piłkę.', a: 'B' },
                { q: 'Obrazek 3: Młoda kobieta w eleganckim ubraniu wchodzi do biura. Szef podaje jej rękę i pokazuje jej biurko.', a: 'D' },
                { q: 'Obrazek 4: Dziesięć osób z paczkami i listami czeka przy jednym okienku.', a: 'E' },
                { q: 'Obrazek 5: Na trawie siedzi dużo ludzi. Na scenie gra zespół rockowy.', a: 'F' },
              ],
            },
          ],
        },

        // ================================================================ ПИСЬМО
        {
          key: 'P', minutes: 45, max: 20, kind: 'writing',
          intro: 'Выберите ОДИН комплект (zestaw) и выполните оба задания из него — a и b.',
          sets: [
            { id: 'I', a: { prompt: 'Kolega zaprosił Panią / Pana na urodziny w sobotę, ale nie może Pani / Pan przyjść. Proszę napisać do niego SMS: przeprosić i wyjaśnić, dlaczego.', words: 15 },
              b: { prompt: 'Proszę opisać swoją pracę albo szkołę (np. gdzie Pani / Pan pracuje lub się uczy, co Pani / Pan tam robi, co lubi, a czego nie lubi).', words: 80 } },
            { id: 'II', a: { prompt: 'Jest Pani / Pan na wakacjach. Proszę napisać krótką pocztówkę do koleżanki lub kolegi.', words: 20 },
              b: { prompt: 'Proszę opisać swój ulubiony sposób spędzania wolnego czasu (np. co Pani / Pan robi, gdzie, z kim, jak często i dlaczego to lubi).', words: 90 } },
          ],
          criteria: [
            ['task', 'Wykonanie zadania', 6, 'Оба текста написаны, все пункты раскрыты, объём примерно соблюдён'],
            ['rich', 'Bogactwo językowe', 7, 'Разнообразные слова и конструкции уровня A2, связки (i, ale, bo, potem)'],
            ['correct', 'Poprawność językowa', 7, 'Мало ошибок в окончаниях, формах глаголов, польских буквах'],
          ],
        },

        // ================================================================ ГОВОРЕНИЕ
        {
          key: 'M', minutes: 10, max: 40, kind: 'speaking',
          intro: 'Устная часть: около 5 минут на подготовку, затем три задания в разговоре с экзаменатором. Фото в задании 2 описано словами — представьте его и говорите по-польски.',
          warmup: ['Dzień dobry. Jak się Pani / Pan nazywa?', 'Skąd Pani / Pan jest?', 'Czy Pani / Pan pracuje, czy się uczy?', 'Co Pani / Pan robi w wolnym czasie?', 'Gdzie Pani / Pan był(a) na ostatnich wakacjach?', 'Dlaczego uczy się Pani / Pan polskiego?'],
          tasks: [
            { id: 'A2M1', title: 'Zadanie 1 — przedstawienie siebie i innych', prompt: 'Proszę odpowiadać na pytania egzaminatora (na temat Pani / Pana, pracy lub nauki, wolnego czasu i podróży). Pytania egzaminatora — powyżej.', seconds: 90 },
            { id: 'A2M2', title: 'Zadanie 2 — monolog', prompt: 'Na podstawie fotografii proszę opowiedzieć o osobie: jak wygląda, co robi, gdzie jest i jak się czuje.', scene: 'Молодой мужчина лет 25 сидит в поезде у окна. На нём джинсы, синий свитер и наушники. На столике — кофе, ноутбук и путеводитель по Кракову. За окном горы и солнце. Он улыбается и смотрит в окно.', seconds: 90 },
            { id: 'A2M3', title: 'Zadanie 3 — sytuacja komunikacyjna', prompt: 'Jest Pani / Pan na poczcie. Chce Pani / Pan wysłać paczkę do rodziny za granicą. Proszę zapytać o cenę, czas dostawy i o to, jak trzeba zapakować paczkę.', seconds: 90, role: 'работницы почты',
              // реплики работницы почты — написаны для тренировки
              dialog: ['Dzień dobry, w czym mogę pomóc?', 'Dokąd chce Pani / Pan wysłać paczkę?', 'Proszę położyć paczkę na wadze. Waży trzy kilogramy.', 'Zwykła paczka kosztuje 85 złotych, a priorytetowa 120 złotych. Którą Pani / Pan wybiera?', 'Paczka priorytetowa będzie na miejscu za pięć dni, a zwykła — za dziesięć.', 'Trzeba dobrze zakleić karton i napisać adres drukowanymi literami.', 'Czy coś jeszcze?', 'Proszę, to jest potwierdzenie. Do widzenia!'] },
          ],
          criteria: [
            ['t1', 'Zadanie 1 (przedstawienie siebie i innych)', 4, 'Ответы на все вопросы о себе, работе или учёбе, свободном времени'],
            ['t2', 'Zadanie 2 (monolog)', 10, 'Описаны внешность, одежда, место и занятие человека, есть предположения (chyba, myślę, że…)'],
            ['t3', 'Zadanie 3 (sytuacja komunikacyjna)', 10, 'Спросили о цене, сроке доставки и упаковке; вежливые формы (chciałbym / chciałabym, poproszę)'],
            ['lex', 'Słownictwo', 6, 'Достаточно слов для всех тем'],
            ['gram', 'Struktury gramatyczne', 6, 'Правильные формы глаголов и падежей'],
            ['phon', 'Wymowa', 4, 'Понятное произношение'],
          ],
        },
      ],
    };

  const OWN = [own1, own2, own3];

  // exams.js (официальные тесты) есть только в локальной копии — дополняем его список, если он загружен
  window.PL_EXAMS = (window.PL_EXAMS || []).concat(OWN);
})();
