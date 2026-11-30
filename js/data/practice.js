/* Практика: говорение, письмо и генератор грамматических упражнений.
   speaking — задания устной части: photo (описание фото; сцена описана по-русски, у нас нет своих фотографий),
              topic (высказывание на тему), situation (реакция в ситуации). У каждого — образец ответа.
   writing  — задания письменной части: short (40–70 слов) и long (100–160 слов).
              points — пункты задания и признаки (регулярные выражения), по которым приложение ищет их в тексте;
              style — formal / informal / null (не письмо: объявление, мнение).
   grammar  — таблицы форм для генератора упражнений. Все тексты написаны для этого приложения. */
(function () {
  'use strict';

  // ---------------------------------------------------------------- говорение
  const PHRASES = {
    photo: ['Na zdjęciu widzę…', 'Na pierwszym planie… / W tle…', 'Po lewej stronie… / Po prawej stronie…', 'Wygląda na to, że… / Chyba… / Myślę, że…', 'Ci ludzie wyglądają na zadowolonych / zmęczonych.', 'To przypomina mi…'],
    topic: ['Moim zdaniem… / Uważam, że…', 'Z jednej strony…, z drugiej strony…', 'Na przykład…', 'Kiedyś…, a teraz…', 'Najważniejsze jest dla mnie to, że…', 'Podsumowując…'],
    intro: ['Nazywam się… / Mam na imię…', 'Jestem z… / Pochodzę z…', 'Mieszkam w… od… lat.', 'Pracuję jako… / Studiuję…', 'Mam… (męża, żonę, dzieci, brata…)', 'W wolnym czasie lubię…'],
    person: ['Na zdjęciu jest…', 'Ma około… lat.', 'Ma długie / krótkie, jasne / ciemne włosy.', 'Jest ubrany / ubrana w…', 'Myślę, że… / Chyba…', 'Wygląda na miłego / miłą…'],
    situation: ['Przepraszam, że przeszkadzam, ale…', 'Chciałbym / Chciałabym…', 'Czy mógłby Pan / mogłaby Pani…?', 'Czy mogę zapytać, …?', 'Rozumiem, ale…', 'Dziękuję za pomoc / za zrozumienie.'],
  };
  const SPEAKING = [
    {
      id: 'sp-photo-1', kind: 'photo', title: 'Piknik w parku',
      scene: 'Семья на пикнике в парке: родители и дочь сидят на покрывале, на нём фрукты, бутерброды и термос. Справа мальчик играет с собакой. На заднем плане — деревья и озеро, солнечно.',
      questions: ['Kto jest na zdjęciu i co robi?', 'Jaka jest pogoda i pora roku?', 'Czy lubi Pan/Pani spędzać czas na świeżym powietrzu? Dlaczego?'],
      model: 'Na zdjęciu widzę rodzinę na pikniku w parku. Na pierwszym planie siedzą rodzice i córka. Siedzą na kocu, na którym leżą owoce, kanapki i termos. Po prawej stronie chłopiec bawi się z psem. W tle widać drzewa i jezioro. Jest słonecznie i ciepło, więc myślę, że jest późna wiosna albo lato. Ludzie wyglądają na zadowolonych i odprężonych. Ja też lubię spędzać czas na świeżym powietrzu, bo po całym tygodniu w biurze potrzebuję ruchu i spokoju. W weekendy często jeżdżę z przyjaciółmi za miasto.',
    },
    {
      id: 'sp-photo-2', kind: 'photo', title: 'W urzędzie',
      scene: 'Зал ожидания в ведомстве. Несколько человек сидят на стульях с номерками в руках. Мужчина слева смотрит на табло с номерами. На втором плане женщина у окошка подаёт служащей документы. Пожилой мужчина в углу выглядит уставшим.',
      questions: ['Gdzie są ci ludzie i co robią?', 'Jak się czują? Dlaczego Pan/Pani tak myśli?', 'Jakie są Pana/Pani doświadczenia z urzędami w Polsce?'],
      model: 'Zdjęcie przedstawia poczekalnię w urzędzie. Kilka osób siedzi na krzesłach i czeka na swoją kolej. W rękach trzymają numerki. Mężczyzna po lewej stronie patrzy na ekran, na którym wyświetlają się numery. Na drugim planie kobieta stoi przy okienku i podaje urzędniczce dokumenty. Starszy pan w rogu wygląda na zmęczonego, chyba czeka już bardzo długo. Myślę, że ci ludzie są trochę zdenerwowani, bo nikt nie lubi tracić czasu w kolejce. Ja w polskich urzędach byłem kilka razy. Na początku było mi trudno, ale teraz zawsze rezerwuję wizytę przez internet i zabieram kopie wszystkich dokumentów.',
    },
    {
      id: 'sp-photo-3', kind: 'photo', title: 'Wspólne gotowanie',
      scene: 'Молодая пара готовит ужин на кухне. Мужчина режет овощи на доске, женщина мешает что-то в кастрюле на плите. На столе помидоры, перец, хлеб и бутылка вина. Оба смеются.',
      questions: ['Co robią te osoby?', 'Co, Pana/Pani zdaniem, przygotowują i z jakiej okazji?', 'Czy lubi Pan/Pani gotować? Jaka jest Pana/Pani ulubiona potrawa?'],
      model: 'Na zdjęciu jest młoda para w kuchni. Mężczyzna kroi warzywa na desce, a kobieta miesza coś w garnku na kuchence. Na stole leżą pomidory, papryka i chleb, stoi też butelka wina. Oboje się śmieją, więc chyba dobrze się bawią. Myślę, że przygotowują kolację dla gości albo świętują jakąś rocznicę. Może gotują zupę albo sos do makaronu. Ja bardzo lubię gotować, szczególnie w weekendy, kiedy mam więcej czasu. Moja ulubiona potrawa to pierogi z ziemniakami i serem, ale robię je tylko na święta, bo to zajmuje dużo czasu.',
    },
    {
      id: 'sp-photo-4', kind: 'photo', title: 'Na przystanku',
      scene: 'Автобусная остановка в большом городе, идёт дождь. Люди стоят под зонтами. Впереди студентка смотрит в телефон, рядом мужчина в костюме смотрит на часы. На заднем плане улица и длинная пробка.',
      questions: ['Co widać na zdjęciu?', 'Jak, Pana/Pani zdaniem, czują się ci ludzie?', 'Jak Pan/Pani dojeżdża do pracy lub szkoły? Co jest lepsze: samochód czy komunikacja miejska?'],
      model: 'Zdjęcie zrobiono na przystanku autobusowym w dużym mieście. Pada deszcz, dlatego ludzie stoją pod parasolami. Na pierwszym planie studentka patrzy w telefon, może sprawdza, kiedy przyjedzie autobus. Obok stoi mężczyzna w garniturze, który patrzy na zegarek. Wygląda na to, że się spieszy i boi się, że spóźni się do pracy. W tle widać ulicę i długi korek. Myślę, że ci ludzie są zmęczeni i trochę zdenerwowani. Ja do pracy jeżdżę tramwajem. Moim zdaniem komunikacja miejska jest lepsza niż samochód, bo jest tańsza i nie trzeba szukać miejsca do parkowania.',
    },
    {
      id: 'sp-topic-1', kind: 'topic', title: 'Czas wolny',
      questions: ['Jak najczęściej spędza Pan/Pani wolny czas?', 'Czy woli Pan/Pani odpoczywać aktywnie, czy w domu? Dlaczego?', 'Jak zmieniły się Pana/Pani zainteresowania w ostatnich latach?'],
      model: 'W wolnym czasie najczęściej czytam książki i spotykam się z przyjaciółmi. W weekendy, jeśli jest ładna pogoda, jeździmy rowerem za miasto albo chodzimy po górach. Wolę odpoczywać aktywnie, bo w pracy cały dzień siedzę przy komputerze i potrzebuję ruchu. Po wycieczce czuję się zmęczony, ale zadowolony. Oczywiście czasem lubię też zostać w domu, obejrzeć dobry film i nic nie robić. Kiedyś interesowałem się głównie grami komputerowymi. Teraz mam mniej czasu, więc wybieram rzeczy, które dają mi więcej energii, na przykład sport i naukę języków. Od roku uczę się polskiego i to jest moje nowe hobby.',
    },
    {
      id: 'sp-topic-2', kind: 'topic', title: 'Praca i nauka',
      questions: ['Czym się Pan/Pani zajmuje?', 'Co jest dla Pana/Pani najważniejsze w pracy?', 'Czy chciałby Pan / chciałaby Pani w przyszłości zmienić zawód?'],
      model: 'Pracuję jako księgowa w średniej firmie transportowej. Moja praca jest dość spokojna, ale wymaga dokładności i koncentracji. Najważniejsza jest dla mnie dobra atmosfera w zespole. Jeśli ludzie sobie pomagają, nawet trudne zadania są łatwiejsze. Oczywiście ważne są też pieniądze i elastyczne godziny pracy, bo mam małe dziecko. Dwa razy w tygodniu mogę pracować z domu i to bardzo mi pomaga. W przyszłości chciałabym zmienić zawód i zostać nauczycielką matematyki. Lubię tłumaczyć innym trudne rzeczy, a praca z ludźmi daje więcej satysfakcji niż praca z liczbami. Najpierw jednak muszę skończyć studia podyplomowe.',
    },
    {
      id: 'sp-topic-3', kind: 'topic', title: 'Życie w Polsce',
      questions: ['Dlaczego przyjechał Pan / przyjechała Pani do Polski?', 'Co podoba się Panu/Pani w Polsce, a co jest trudne?', 'Czym różni się życie w Polsce od życia w Pana/Pani kraju?'],
      model: 'Przyjechałem do Polski cztery lata temu, bo dostałem tu ofertę pracy. Na początku planowałem zostać tylko rok, ale bardzo mi się tu spodobało. Podoba mi się, że polskie miasta są czyste i bezpieczne, a komunikacja miejska działa dobrze. Lubię też polską kuchnię, zwłaszcza żurek i pierogi. Najtrudniejszy był dla mnie język, szczególnie gramatyka i wymowa. Czasem trudno było też załatwić sprawy w urzędzie. W porównaniu z moim krajem w Polsce ludzie są bardziej punktualni i lepiej planują czas. U nas życie jest trochę wolniejsze, a rodziny częściej spotykają się w tygodniu, nie tylko w święta.',
    },
    {
      id: 'sp-topic-4', kind: 'topic', title: 'Zdrowie i sport',
      questions: ['Co robi Pan/Pani, żeby być zdrowym/zdrową?', 'Czy uprawia Pan/Pani jakiś sport?', 'Co, Pana/Pani zdaniem, Polacy robią dla zdrowia?'],
      model: 'Staram się dbać o zdrowie, chociaż nie zawsze mi się to udaje. Codziennie rano jem zdrowe śniadanie i piję dużo wody. Do pracy chodzę pieszo, bo to zajmuje mi tylko dwadzieścia minut. Dwa razy w tygodniu chodzę na basen, a w weekendy biegam w parku. Sport pomaga mi zapomnieć o stresie i lepiej spać. Niestety, czasem za dużo pracuję i wtedy jem byle co. Mam wrażenie, że Polacy coraz bardziej dbają o zdrowie. W parkach widzę dużo osób, które biegają albo jeżdżą na rowerze. Popularne są też siłownie i zdrowe jedzenie, ale wiele osób nadal pali papierosy.',
    },
    {
      id: 'sp-topic-5', kind: 'topic', title: 'Mieszkanie',
      questions: ['Gdzie i z kim Pan/Pani mieszka?', 'Jak wygląda Pana/Pani mieszkanie?', 'Gdzie wolałby Pan / wolałaby Pani mieszkać: w mieście czy na wsi? Dlaczego?'],
      model: 'Mieszkam z żoną i synem w dwupokojowym mieszkaniu na trzecim piętrze w bloku. Mieszkanie nie jest duże, ale jest jasne i wygodne. Mamy salon, sypialnię, małą kuchnię, łazienkę i balkon, na którym latem jemy śniadania. Najbardziej lubię salon, bo jest tam duże okno z widokiem na park. Wynajmujemy to mieszkanie od trzech lat. W przyszłości chcielibyśmy kupić własny dom. Wolałbym mieszkać na wsi albo w małym mieście niedaleko dużego miasta. Na wsi jest ciszej, powietrze jest czystsze i dzieci mogą bezpiecznie bawić się na dworze. Minusem jest dojazd do pracy, ale coraz częściej pracuję zdalnie.',
    },
    {
      id: 'sp-topic-6', kind: 'topic', title: 'Technologia',
      questions: ['Do czego używa Pan/Pani internetu i telefonu?', 'Jakie są plusy i minusy nowych technologii?', 'Czy dzieci powinny mieć własny smartfon? Dlaczego?'],
      model: 'Internetu używam codziennie: w pracy, do kontaktu z rodziną i do nauki polskiego. Przez telefon płacę rachunki, kupuję bilety i sprawdzam wiadomości. Nie wyobrażam sobie już życia bez smartfona. Nowe technologie mają wiele plusów. Dzięki nim możemy szybko znaleźć informacje i rozmawiać z ludźmi z całego świata. Ale są też minusy. Spędzamy za dużo czasu przed ekranem, mniej się ruszamy i rzadziej spotykamy się na żywo. Moim zdaniem małe dzieci nie powinny mieć własnego smartfona. Starsze dzieci mogą mieć telefon, ale rodzice powinni ustalić jasne zasady, na przykład żadnego telefonu przy stole i przed snem.',
    },
    {
      id: 'sp-sit-1', kind: 'situation', title: 'Reklamacja w sklepie',
      task: 'Kupił Pan / Kupiła Pani w sklepie buty. Po tygodniu odkleiła się podeszwa. Proszę porozmawiać ze sprzedawcą: wyjaśnić problem i poprosić o wymianę lub zwrot pieniędzy.',
      model: 'Dzień dobry. Tydzień temu kupiłem u Państwa te buty. Niestety, po kilku dniach odkleiła się podeszwa, chociaż nosiłem je tylko w mieście. Mam ze sobą paragon. Chciałbym złożyć reklamację. Czy mogą Państwo wymienić buty na nowe? Jeśli nie ma już mojego rozmiaru, wolałbym zwrot pieniędzy. Rozumiem, że muszą Państwo wysłać buty do producenta. Ile czasu trwa rozpatrzenie reklamacji? Czy mogę dostać potwierdzenie na piśmie? Dziękuję za pomoc.',
    },
    {
      id: 'sp-sit-2', kind: 'situation', title: 'U lekarza',
      task: 'Jest Pan/Pani u lekarza. Od trzech dni boli Pana/Panią gardło i ma Pan/Pani gorączkę. Proszę opisać objawy, odpowiedzieć na pytania lekarza i zapytać o zwolnienie lekarskie.',
      model: 'Dzień dobry, panie doktorze. Od trzech dni bardzo boli mnie gardło. Wczoraj wieczorem miałem gorączkę, prawie trzydzieści dziewięć stopni. Mam też katar i jestem bardzo zmęczony. Brałem tabletki przeciwbólowe i piłem herbatę z cytryną, ale nie jest lepiej. Nie, na nic nie jestem uczulony. Czy to może być angina? Czy muszę brać antybiotyk? Pracuję w biurze i nie chciałbym zarazić kolegów. Czy mógłby pan wystawić mi zwolnienie lekarskie na kilka dni? Dziękuję bardzo. Do widzenia.',
    },
    {
      id: 'sp-sit-3', kind: 'situation', title: 'Głośny sąsiad',
      task: 'Pana/Pani sąsiad często słucha głośnej muzyki późno w nocy. Proszę porozmawiać z nim: wyjaśnić problem i zaproponować rozwiązanie.',
      model: 'Dobry wieczór. Przepraszam, że przeszkadzam. Mieszkam piętro niżej, pod Panem. Chciałem porozmawiać o muzyce. Ostatnio często słucha Pan głośnej muzyki po dwudziestej drugiej. Ja wstaję o szóstej do pracy i trudno mi zasnąć. Rozumiem, że lubi Pan muzykę i w weekend to nie jest problem. Ale czy mógłby Pan w tygodniu ściszać muzykę po dwudziestej drugiej? Może mógłby Pan używać słuchawek? Byłbym bardzo wdzięczny. Jeśli kiedyś będzie Pan miał problem z moim mieszkaniem, proszę śmiało powiedzieć. Dziękuję za zrozumienie.',
    },
    {
      id: 'sp-sit-4', kind: 'situation', title: 'Zmiana rezerwacji',
      task: 'Zarezerwował Pan / Zarezerwowała Pani stolik w restauracji na sobotę, ale nie może Pan/Pani przyjść. Proszę zadzwonić do restauracji i zmienić rezerwację.',
      model: 'Dzień dobry, nazywam się Anna Kowalska. W zeszłym tygodniu zarezerwowałam u Państwa stolik dla czterech osób na sobotę na godzinę dziewiętnastą. Niestety, w sobotę nie mogę przyjść, bo muszę wyjechać służbowo. Czy mogłabym zmienić rezerwację na niedzielę? Najlepiej na tę samą godzinę. Ach, o dziewiętnastej nie ma wolnych miejsc? A o osiemnastej? Świetnie, w takim razie poproszę na osiemnastą. Czy mogę jeszcze zapytać, czy mają Państwo dania wegetariańskie? Jedna z osób nie je mięsa. Dziękuję bardzo, do usłyszenia.',
    },
    {
      id: 'sp-sit-5', kind: 'situation', title: 'Odwołany pociąg',
      task: 'Pana/Pani pociąg został odwołany. Proszę porozmawiać z pracownikiem w kasie: dowiedzieć się, jak dojechać do celu, i zapytać o zwrot pieniędzy za bilet.',
      model: 'Dzień dobry. Miałem jechać pociągiem do Krakowa o czternastej dziesięć, ale na tablicy jest informacja, że pociąg został odwołany. Co się stało? Rozumiem. Czy jest jakiś inny pociąg do Krakowa dzisiaj? O szesnastej? Czy mogę jechać nim z moim biletem, czy muszę kupić nowy? A jeśli zdecyduję się jechać autobusem, czy mogę dostać zwrot pieniędzy za bilet? Co muszę zrobić, żeby go dostać? Czy trzeba wypełnić jakiś formularz? Dziękuję za informację. Do widzenia.',
    },
    // ---------------- уровень A2 (устная часть экзамена A2: о себе, человек с фотографии, ситуация)
    {id: "sp-a2-intro-1",level: "A2",kind: "intro",title: "O sobie i rodzinie",questions: ["Jak się Pan/Pani nazywa i skąd Pan/Pani jest?","Gdzie Pan/Pani mieszka i z kim?","Czym się Pan/Pani zajmuje?","Co lubi Pan/Pani robić w wolnym czasie?"],model: "Nazywam się Irina Kowal. Jestem z Ukrainy, z Charkowa. Od trzech lat mieszkam w Polsce, w Łodzi. Mieszkam z mężem i córką. Mąż jest kierowcą, a córka chodzi do szkoły podstawowej. Pracuję w sklepie jako sprzedawczyni. Lubię moją pracę, bo rozmawiam z ludźmi i mogę ćwiczyć polski. W wolnym czasie czytam książki i spaceruję z psem w parku. W weekendy często gotuję dla rodziny albo jeździmy do znajomych za miasto."},
    {id: "sp-a2-intro-2",level: "A2",kind: "intro",title: "Praca i zainteresowania",questions: ["Gdzie Pan/Pani pracuje albo studiuje?","Jak wygląda Pana/Pani zwykły dzień?","Czym się Pan/Pani interesuje?"],model: "Pracuję jako informatyk w dużej firmie w Krakowie. Codziennie wstaję o siódmej, jem śniadanie i jadę do pracy tramwajem. Pracuję od dziewiątej do piątej. W pracy piszę programy i dużo rozmawiam z kolegami. Po pracy chodzę na siłownię albo gotuję kolację. Interesuję się muzyką i sportem. Gram na gitarze i lubię oglądać mecze piłki nożnej. W soboty uczę się polskiego, bo chcę zdać egzamin."},
    {id: "sp-a2-person-1",level: "A2",kind: "person",title: "Kobieta w parku",scene: "Молодая женщина лет 25 сидит на скамейке в парке. У неё длинные тёмные волосы, она в джинсах и красном свитере. В руках книга и стаканчик кофе, рядом стоит велосипед. Она улыбается.",questions: ["Jak wygląda ta osoba?","W co jest ubrana?","Co robi i jaka, Pana/Pani zdaniem, jest?"],model: "Na zdjęciu jest młoda kobieta. Ma chyba dwadzieścia pięć lat. Ma długie, ciemne włosy i ładny uśmiech. Jest ubrana w niebieskie dżinsy i czerwony sweter. Siedzi na ławce w parku i czyta książkę. Obok stoi jej rower, więc chyba lubi sport. W ręce ma kubek z kawą. Myślę, że jest studentką. Wygląda na spokojną i miłą osobę. Może czeka na koleżankę albo po prostu odpoczywa po zajęciach."},
    {id: "sp-a2-person-2",level: "A2",kind: "person",title: "Dziadek w kuchni",scene: "Пожилой мужчина около 70 лет на кухне. Невысокий, седой, в очках, в клетчатой рубашке и фартуке. Он печёт пирог: на столе мука, яйца и яблоки. Рядом стоит маленькая девочка и смеётся.",questions: ["Kim, Pana/Pani zdaniem, jest ten pan?","Jak wygląda i w co jest ubrany?","Co robi? Jaki ma charakter?"],model: "Na zdjęciu jest starszy pan. Ma około siedemdziesięciu lat. Nie jest wysoki, ma siwe włosy i nosi okulary. Jest ubrany w koszulę w kratę i fartuch. Jest w kuchni i piecze ciasto, chyba szarlotkę, bo na stole leżą jabłka, mąka i jajka. Obok stoi mała dziewczynka. Myślę, że to jego wnuczka. Ona się śmieje, a dziadek też jest wesoły. Wygląda na sympatycznego i cierpliwego człowieka. Na pewno lubi gotować dla rodziny."},
    {id: "sp-a2-sit-1",level: "A2",kind: "situation",title: "Zaproszenie do kina",task: "Proszę zaprosić koleżankę lub kolegę do kina, zaproponować film, datę, godzinę i miejsce spotkania.",model: "Cześć, Kasiu! Co robisz w sobotę wieczorem? Może pójdziemy razem do kina? W kinie «Muza» grają nową polską komedię. Podobno jest bardzo śmieszna. Seans zaczyna się o dziewiętnastej. Możemy spotkać się o wpół do siódmej przed kinem, żeby kupić bilety. A po filmie możemy iść na pizzę. Nie możesz w sobotę? To może w niedzielę? Jest też seans o osiemnastej. Super, to do zobaczenia w niedzielę!"},
    {id: "sp-a2-sit-2",level: "A2",kind: "situation",title: "W sklepie z ubraniami",task: "Jest Pan/Pani w sklepie. Chce Pan/Pani kupić kurtkę. Proszę zapytać o rozmiar, kolor i cenę i poprosić o możliwość przymierzenia.",model: "Dzień dobry. Szukam zimowej kurtki. Czy ma pani tę kurtkę w rozmiarze M? A w innym kolorze? Wolę czarną albo granatową. Ile kosztuje? Trzysta złotych? Czy mogę ją przymierzyć? Gdzie jest przymierzalnia? Dziękuję. Jest trochę za duża. Czy jest mniejszy rozmiar? Ta jest dobra, biorę ją. Czy mogę zapłacić kartą? Dziękuję, do widzenia."},
    {id: "sp-a2-sit-3",level: "A2",kind: "situation",title: "Rezerwacja w hotelu",task: "Dzwoni Pan/Pani do hotelu. Chce Pan/Pani zarezerwować pokój dla dwóch osób na weekend. Proszę zapytać o cenę, śniadanie i parking.",model: "Dzień dobry. Chciałbym zarezerwować pokój dwuosobowy na weekend, od piątku do niedzieli. Czy mają Państwo wolne pokoje? Ile kosztuje jedna noc? Czy śniadanie jest w cenie? To dobrze. A czy przy hotelu jest parking? Przyjedziemy samochodem. Czy parking jest płatny? Rozumiem. W takim razie poproszę ten pokój. Nazywam się Piotr Nowak, mój numer telefonu to 601 234 567. Dziękuję bardzo, do widzenia."},
  ];
  // время подготовки и ответа, секунды
  const SPEAK_TIME = { photo: { prep: 60, talk: 90 }, topic: { prep: 60, talk: 120 }, situation: { prep: 60, talk: 90 }, intro: { prep: 60, talk: 90 }, person: { prep: 60, talk: 90 } };

  // ---------------------------------------------------------------- письмо
  const FORMAL = { greet: /^\s*(szanown|dzień dobry)/i, close: /(z poważaniem|z wyrazami szacunku|łączę (wyrazy szacunku|pozdrowienia)|pozdrawiam serdecznie|z pozdrowieniami)/i };
  const INFORMAL = { greet: /^\s*(cześć|hej|drog[ia]|kochan[ya]|witaj|pani|panie)/i, close: /(pozdrawiam|ściskam|buziaki|do zobaczenia|całuję|trzymaj się|do usłyszenia)/i };
  const WRITING = [
    {
      id: 'w-short-1', kind: 'short', style: 'informal', title: 'Zaproszenie na urodziny', min: 40, max: 70,
      prompt: 'Organizuje Pan/Pani przyjęcie urodzinowe. Proszę napisać zaproszenie do kolegi lub koleżanki.',
      points: [
        { l: 'kiedy i gdzie będzie przyjęcie', re: /(sobot|niedziel|piąt|czwart|środ|wtor|poniedział|godzin|\d{1,2}[.:]\d{2}|u mnie|w domu|w ogrodzie|w restauracji|w klubie|w kawiarni)/i },
        { l: 'co jest planowane', re: /(grill|tańc|tort|kolacj|muzyk|karaoke|gr[yę]|film|zabaw|ognisk)/i },
        { l: 'co gość powinien zabrać lub o czym pamiętać', re: /(weź|zabierz|przynieś|pamiętaj|strój|kostium|kurtk|prezent|nie zapomnij)/i },
        { l: 'do kiedy trzeba potwierdzić przybycie', re: /(daj (mi )?znać|potwierdź|odpisz|napisz|zadzwoń)[^.!?]{0,40}(do|przed)/i },
      ],
      model: 'Cześć Kasiu!\n\nW sobotę 14 czerwca kończę trzydzieści lat i z tej okazji organizuję przyjęcie w moim ogrodzie. Zaczynamy o osiemnastej. Planujemy grilla, dużo muzyki i tańce do rana! Weź ze sobą ciepłą kurtkę, bo wieczorem może być zimno. Daj mi znać do środy, czy przyjdziesz.\n\nDo zobaczenia!\nMarta',
    },
    {
      id: 'w-short-2', kind: 'short', style: null, title: 'Ogłoszenie: sprzedam rower', min: 40, max: 70,
      prompt: 'Chce Pan/Pani sprzedać rower. Proszę napisać ogłoszenie.',
      points: [
        { l: 'co Pan/Pani sprzedaje i w jakim jest stanie', re: /(stan|używan|now[yea]|sprawn|zadban|opon)/i },
        { l: 'dlaczego Pan/Pani sprzedaje', re: /(bo |ponieważ|dlatego|przeprowadz|wyjeżdż|kupił|nie używam|nie jeżdżę)/i },
        { l: 'jaka jest cena', re: /(\d+\s*(zł|złotych)|cena)/i },
        { l: 'jak się skontaktować', re: /(tel|\d{3}[ -]?\d{3}[ -]?\d{3}|e-?mail|@|dzwonić|kontakt|pisać)/i },
      ],
      model: 'Sprzedam rower miejski\n\nSprzedam damski rower miejski w bardzo dobrym stanie. Ma trzy lata, nowe opony i wygodny koszyk. Sprzedaję go, ponieważ przeprowadzam się za granicę. Cena: 600 zł (do negocjacji). Można go obejrzeć na Mokotowie w Warszawie. Proszę dzwonić wieczorem pod numer 601 234 567 lub pisać na adres ewa.nowak@poczta.pl.',
    },
    {
      id: 'w-short-3', kind: 'short', style: 'informal', title: 'Prośba do sąsiadki', min: 40, max: 70,
      prompt: 'Wyjeżdża Pan/Pani na tydzień. Proszę napisać krótką wiadomość do sąsiadki.',
      points: [
        { l: 'poinformować o wyjeździe', re: /(wyjeżdż|wyjazd|nie będzie mnie|urlop|tydzień)/i },
        { l: 'poprosić o pomoc (kwiaty, poczta…)', re: /(czy (mogłab|mógłb)|prosić|prośb|podla|odbier|poczt|kwiat)/i },
        { l: 'napisać, gdzie będą klucze', re: /klucz/i },
        { l: 'podziękować', re: /(dziękuj|dzięki|wdzięczn)/i },
      ],
      model: 'Pani Zofio,\n\nod poniedziałku do niedzieli nie będzie mnie w domu, bo wyjeżdżam na urlop nad morze. Czy mogłaby Pani w tym czasie podlewać moje kwiaty i odbierać pocztę? Klucze zostawię u Pani w niedzielę wieczorem. Gdyby coś się stało, proszę dzwonić: 601 234 567. Bardzo dziękuję za pomoc!\n\nPozdrawiam serdecznie\nTomek z mieszkania nr 12',
    },
    {
      id: 'w-short-4', kind: 'short', style: 'informal', title: 'Gratulacje dla koleżanki', min: 40, max: 70,
      prompt: 'Pana/Pani koleżanka z pracy zdała egzamin na prawo jazdy. Proszę napisać do niej krótką wiadomość.',
      points: [
        { l: 'pogratulować', re: /(gratul|brawo|super|świetn)/i },
        { l: 'napisać, co Pan/Pani o tym myśli', re: /(wiedział|byłam pewn|byłem pewn|zasłuż|jestem dumn|cieszę|wiem)/i },
        { l: 'zaproponować wspólne świętowanie', re: /(może|chodźmy|zapraszam|świętow|uczcić|kaw|kolacj|tort)/i },
      ],
      model: 'Cześć Aniu!\n\nWłaśnie się dowiedziałam, że zdałaś egzamin na prawo jazdy. Gratuluję! Wiem, jak dużo się uczyłaś i jak bardzo się stresowałaś, więc naprawdę na to zasłużyłaś. Teraz będziesz mogła jeździć do pracy samochodem. Może pójdziemy w piątek po pracy na kawę i ciastko, żeby to uczcić? Ja stawiam!\n\nŚciskam\nOla',
    },
    {
      id: 'w-long-1', kind: 'long', style: 'formal', title: 'Reklamacja ekspresu do kawy', min: 100, max: 160,
      prompt: 'Kupił Pan / Kupiła Pani przez internet ekspres do kawy. Po dwóch tygodniach urządzenie przestało działać. Proszę napisać e-mail do sklepu.',
      points: [
        { l: 'co, kiedy i gdzie Pan/Pani kupił(a)', re: /(kupił|zamówi|zakup)/i },
        { l: 'na czym polega problem', re: /(przesta|nie działa|zepsu|usterk|wad[ay]|problem)/i },
        { l: 'czego Pan/Pani oczekuje', re: /(wymian|zwrot|napraw|oczekuję|proszę o)/i },
        { l: 'w jakim terminie prosi Pan/Pani o odpowiedź', re: /(w ciągu|do dnia|do końca|w terminie|\d+ dni)/i },
      ],
      model: 'Szanowni Państwo,\n\n3 marca kupiłem w Państwa sklepie internetowym ekspres do kawy (numer zamówienia 45812). Urządzenie zostało dostarczone po dwóch dniach i na początku działało bez problemu. Niestety, po dwóch tygodniach ekspres przestał działać: włącza się, ale nie podgrzewa wody, a na ekranie pojawia się czerwona lampka. Korzystałem z urządzenia zgodnie z instrukcją.\n\nW związku z tym składam reklamację. Proszę o wymianę ekspresu na nowy, a jeśli nie będzie to możliwe – o zwrot pieniędzy. Do e-maila dołączam zdjęcie paragonu i krótki film, na którym widać problem.\n\nProszę o odpowiedź w ciągu czternastu dni. Jestem dostępny pod numerem telefonu 601 234 567.\n\nZ poważaniem\nPiotr Nowicki',
    },
    {
      id: 'w-long-2', kind: 'long', style: 'informal', title: 'E-mail o wakacjach', min: 100, max: 160,
      prompt: 'Wrócił Pan / Wróciła Pani z wakacji. Proszę napisać e-mail do przyjaciela lub przyjaciółki.',
      points: [
        { l: 'gdzie i z kim Pan/Pani był(a)', re: /(byłam|byłem|byliśmy|byłyśmy|pojecha|spędzi|wyjecha)/i },
        { l: 'co ciekawego się wydarzyło', re: /(zdarzył|wydarzył|przygod|nagle|pewnego dnia|najciekawsz)/i },
        { l: 'co się podobało, a co nie', re: /(podobał|zachwyc|rozczarow|minus|plus|niestety)/i },
        { l: 'czy poleca Pan/Pani to miejsce i dlaczego', re: /(polecam|warto|nie polecam|musisz|powinieneś|powinnaś)/i },
      ],
      model: 'Cześć Kasiu!\n\nWłaśnie wróciłam z wakacji, więc piszę obiecany e-mail! Razem z Tomkiem spędziliśmy dwa tygodnie na Mazurach. Wynajęliśmy mały domek nad jeziorem i codziennie pływaliśmy kajakiem.\n\nNajciekawsze było to, co wydarzyło się trzeciego dnia. W czasie wycieczki zaczęła się burza i musieliśmy schować się w starej stodole. Tam poznaliśmy miłą parę z Niemiec, z którą potem często jeździliśmy na rowerach.\n\nBardzo podobała mi się przyroda i cisza – wieczorem słychać było tylko ptaki. Minusem były komary, było ich naprawdę dużo! Mimo to polecam Ci to miejsce, bo można tam świetnie odpocząć od miasta. Tylko weź dobry krem na komary!\n\nA jak Twoje wakacje? Napisz koniecznie!\n\nŚciskam\nMarta',
    },
    {
      id: 'w-long-3', kind: 'long', style: null, title: 'Opinia: praca z domu', min: 100, max: 160,
      prompt: 'Na forum internetowym toczy się dyskusja: «Czy praca z domu jest lepsza niż praca w biurze?». Proszę napisać swoją opinię.',
      points: [
        { l: 'przedstawić swoje zdanie', re: /(moim zdaniem|uważam|myślę|według mnie|jestem zdania)/i },
        { l: 'podać argumenty za i przeciw', re: /(z jednej strony|z drugiej strony|zalet|wad[ay]|plus|minus)/i },
        { l: 'podać przykład z własnego doświadczenia', re: /(na przykład|kiedy pracowa|przez rok|w mojej|mój |moja )/i },
        { l: 'podsumować', re: /(podsumowując|reasumując|w sumie|ogólnie|najlepsz|dlatego uważam)/i },
      ],
      model: 'Moim zdaniem praca z domu ma więcej zalet niż wad, ale nie jest dobra dla każdego.\n\nZ jednej strony, pracując zdalnie, oszczędzamy czas i pieniądze, bo nie musimy codziennie dojeżdżać do biura. Łatwiej też połączyć pracę z życiem rodzinnym. Z drugiej strony, w domu trudno się skoncentrować, a wielu osobom brakuje kontaktu z kolegami.\n\nNa przykład ja przez rok pracowałam tylko zdalnie. Na początku byłam zachwycona, ale po kilku miesiącach czułam się samotna i pracowałam do późna, bo nie umiałam oddzielić pracy od odpoczynku.\n\nPodsumowując, uważam, że najlepszy jest model hybrydowy: dwa lub trzy dni w domu, a pozostałe w biurze. Dzięki temu mamy i wygodę, i kontakt z ludźmi.',
    },
    {
      id: 'w-long-4', kind: 'long', style: 'formal', title: 'List do administracji: winda', min: 100, max: 160,
      prompt: 'W Pana/Pani bloku od dwóch tygodni nie działa winda. Proszę napisać list do administracji budynku.',
      points: [
        { l: 'opisać problem', re: /(wind|nie działa|zepsu|awari)/i },
        { l: 'wyjaśnić, dlaczego jest to trudne dla mieszkańców', re: /(starsz|dziec|wózk|zakup|piętr|schod|chor)/i },
        { l: 'zaproponować rozwiązanie', re: /(propon|sugeruj|można by|powinn|prosimy o|proszę o)/i },
        { l: 'poprosić o odpowiedź', re: /(odpowied|informacj|kontakt)/i },
      ],
      model: 'Szanowni Państwo,\n\npiszę w imieniu mieszkańców bloku przy ulicy Słonecznej 8. Od dwóch tygodni nie działa u nas winda. Zgłaszaliśmy awarię już dwa razy, ale nikt jej jeszcze nie naprawił.\n\nTa sytuacja jest dla nas bardzo trudna. Budynek ma dziesięć pięter, a mieszka w nim wiele starszych osób, które nie mogą same wyjść z domu. Rodzice z małymi dziećmi muszą nosić wózki po schodach, a codzienne zakupy stały się prawdziwym problemem.\n\nProponujemy, żeby administracja jak najszybciej wezwała serwis i podała nam termin naprawy. Prosimy również o informację, czy w przyszłości można podpisać umowę z firmą, która będzie regularnie sprawdzać windę.\n\nProszę o odpowiedź w ciągu tygodnia.\n\nZ poważaniem\nJan Wiśniewski, mieszkanie nr 34',
    },
    // ---------------- уровень A2 (письменная часть экзамена A2)
    {
      id: 'w-a2-1', level: 'A2', kind: 'short', style: 'informal', title: 'Życzenia urodzinowe', min: 15, max: 30,
      prompt: 'Pana/Pani kolega ma urodziny. Proszę napisać do niego życzenia.',
      points: [
        { l: 'z jakiej okazji', re: /(urodzin|imienin|okazji)/i },
        { l: 'czego Pan/Pani życzy', re: /(życzę|wszystkiego|zdrowia|szczęścia|sukcesów|najlepszego)/i },
      ],
      model: 'Drogi Tomku!\n\nZ okazji urodzin życzę Ci dużo zdrowia, szczęścia i sukcesów w pracy. Wszystkiego najlepszego!\n\nŚciskam\nAnia',
    },
    {
      id: 'w-a2-2', level: 'A2', kind: 'short', style: null, title: 'SMS: spotkajmy się', min: 8, max: 20,
      prompt: 'Chce Pan/Pani spotkać się z koleżanką. Proszę napisać do niej SMS: kiedy i gdzie się spotkacie.',
      points: [
        { l: 'kiedy', re: /(jutro|dziś|dzisiaj|w (poniedziałek|wtorek|środę|czwartek|piątek|sobotę|niedzielę)|o \d|wieczorem|rano|po pracy)/i },
        { l: 'gdzie', re: /(przed|w|na|obok|pod) (kinem|kawiarni|parku|dworcu|domu|centrum|rynku|restauracji|pomnikiem)/i },
      ],
      model: 'Cześć Ola! Może spotkamy się jutro o 18 przed kinem? Daj znać. Marta',
    },
    {
      id: 'w-a2-3', level: 'A2', kind: 'short', style: 'informal', title: 'Kartka z wakacji', min: 25, max: 50,
      prompt: 'Jest Pan/Pani na wakacjach. Proszę napisać kartkę do kolegi lub koleżanki: gdzie Pan/Pani jest, jaka jest pogoda, co Pan/Pani robi.',
      points: [
        { l: 'gdzie Pan/Pani jest', re: /(jestem|jesteśmy|pozdrawiam (cię|was) z)/i },
        { l: 'jaka jest pogoda', re: /(pogoda|słońce|ciepło|zimno|pada|deszcz|upał|świeci)/i },
        { l: 'co Pan/Pani robi', re: /(pływ|zwiedza|spaceruj|leż|odpoczywa|chodz|jeżdż|opala)/i },
      ],
      model: 'Cześć Kasiu!\n\nPozdrawiam Cię z Gdańska! Jestem tu z rodziną od poniedziałku. Pogoda jest piękna, codziennie świeci słońce. Rano leżymy na plaży i pływamy w morzu, a wieczorem spacerujemy po Starym Mieście.\n\nŚciskam\nOla',
    },
    {
      id: 'w-a2-4', level: 'A2', kind: 'long', style: null, title: 'Opis osoby z rodziny', min: 70, max: 100,
      prompt: 'Proszę opisać osobę ze swojej rodziny (np. siostrę, ojca lub brata): wygląd, charakter, pracę i zainteresowania.',
      points: [
        { l: 'wygląd', re: /(włosy|oczy|wysok|nisk|szczupł|nosi|okulary)/i },
        { l: 'charakter', re: /(mił[ya]|wesoł|spokojn|sympatyczn|pracowit|cierpliw|nerwow|charakter)/i },
        { l: 'praca', re: /(pracuje|studiuje|emeryt)/i },
        { l: 'zainteresowania', re: /(lubi|interesuje się|w wolnym czasie|hobby)/i },
      ],
      model: 'Chcę opisać moją starszą siostrę. Ma na imię Natalia i ma trzydzieści dwa lata. Jest wysoka i szczupła, ma długie, jasne włosy i niebieskie oczy. Zawsze nosi wygodne ubrania i rzadko się maluje. Natalia jest bardzo miła i cierpliwa, ale czasem trochę nerwowa. Pracuje jako lekarka w szpitalu w Poznaniu. Jej praca jest trudna, ale ona ją lubi. W wolnym czasie Natalia biega w parku i czyta kryminały. Interesuje się też fotografią. Bardzo ją kocham i często do niej dzwonię.',
    },
    {
      id: 'w-a2-5', level: 'A2', kind: 'long', style: null, title: 'Moje ostatnie wakacje', min: 80, max: 110,
      prompt: 'Proszę opisać swoje ostatnie wakacje: gdzie Pan/Pani był(a), z kim, co Pan/Pani robił(a), gdzie Pan/Pani mieszkał(a), jaka była pogoda.',
      points: [
        { l: 'gdzie i z kim', re: /(byłam|byłem|byliśmy|pojecha)/i },
        { l: 'co Pan/Pani robił(a)', re: /(zwiedza|pływa|chodzi|jeździ|odpoczywa|spacerowa)/i },
        { l: 'gdzie Pan/Pani mieszkał(a)', re: /(hotel|pensjonat|namiot|mieszkaliśmy|mieszkałam|mieszkałem)/i },
        { l: 'jaka była pogoda', re: /(pogoda|słońce|ciepło|zimno|padał|deszcz)/i },
      ],
      model: 'W sierpniu byłam na wakacjach w górach, w Zakopanem. Pojechałam tam z mężem i dziećmi pociągiem. Mieszkaliśmy w małym pensjonacie niedaleko centrum. Pokój był wygodny, a śniadania bardzo smaczne. Codziennie chodziliśmy po górach. Raz weszliśmy na Gubałówkę, a potem jedliśmy oscypki i pierogi. Wieczorem spacerowaliśmy po Krupówkach. Pogoda była dobra: przez pierwszy tydzień było ciepło i świeciło słońce, ale potem dwa dni padał deszcz. Wtedy byliśmy w muzeum i w kawiarni. Wakacje były bardzo udane i chcemy tam wrócić w przyszłym roku.',
    },
    {
      id: 'w-a2-6', level: 'A2', kind: 'long', style: 'informal', title: 'E-mail o nowym mieszkaniu', min: 70, max: 100,
      prompt: 'Przeprowadził się Pan / Przeprowadziła się Pani do nowego mieszkania. Proszę napisać e-mail do kolegi: gdzie jest mieszkanie, jak wygląda, co się Panu/Pani podoba, i zaprosić go do siebie.',
      points: [
        { l: 'gdzie jest mieszkanie', re: /(w centrum|na ulicy|niedaleko|blisko|piętrze|w bloku)/i },
        { l: 'jak wygląda', re: /(pok[oó]j|kuchni|łazienk|balkon)/i },
        { l: 'co się podoba', re: /(podoba mi się|lubię|najbardziej)/i },
        { l: 'zaproszenie', re: /(zapraszam|przyjdź|odwiedź|wpadnij)/i },
      ],
      model: 'Cześć Marku!\n\nMam dobrą wiadomość: w zeszłym tygodniu przeprowadziłem się do nowego mieszkania! Jest na trzecim piętrze w nowym bloku, niedaleko centrum. Mieszkanie ma dwa pokoje, dużą kuchnię, łazienkę i mały balkon. Jest jasne i ciche. Najbardziej podoba mi się balkon, bo jest z niego ładny widok na park. Do pracy mam tylko dziesięć minut pieszo, więc nie muszę jeździć autobusem. Zapraszam Cię w sobotę na kolację! Przyjdź o siódmej.\n\nPozdrawiam\nPaweł',
    },
  ];
  const WRITE_PHRASES = {
    formal: ['Szanowni Państwo, / Szanowna Pani, / Szanowny Panie,', 'Piszę do Państwa w sprawie…', 'Zwracam się z prośbą o…', 'W związku z tym…', 'Proszę o odpowiedź w ciągu…', 'Z poważaniem / Z wyrazami szacunku'],
    informal: ['Cześć…! / Droga Kasiu! / Drogi Tomku!', 'Dziękuję za wiadomość! / Dawno do Ciebie nie pisałam.', 'Wyobraź sobie, że…', 'Daj mi znać, czy…', 'Do zobaczenia! / Pozdrawiam / Ściskam'],
    none: ['Moim zdaniem… / Uważam, że…', 'Z jednej strony…, z drugiej strony…', 'Na przykład…', 'Poza tym… / Co więcej…', 'Podsumowując…'],
  };

  // ---------------------------------------------------------------- грамматика: таблицы форм
  // существительное: им. п. | род. дат. вин. твор. предл. | род (m+ — одушевлённый м.р.) | теги для шаблонов
  const N = (nom, forms, g, tags) => {
    const [gen, dat, acc, ins, loc] = forms.split(' ');
    return { nom, gen, dat, acc, ins, loc, g: g.replace('+', ''), anim: g.endsWith('+'), tags: tags.split(' ') };
  };
  const NOUNS = [
    // люди
    N('brat', 'brata bratu brata bratem bracie', 'm+', 'person'),
    N('ojciec', 'ojca ojcu ojca ojcem ojcu', 'm+', 'person'),
    N('syn', 'syna synowi syna synem synu', 'm+', 'person'),
    N('kolega', 'kolegi koledze kolegę kolegą koledze', 'm+', 'person'),
    N('sąsiad', 'sąsiada sąsiadowi sąsiada sąsiadem sąsiedzie', 'm+', 'person'),
    N('przyjaciel', 'przyjaciela przyjacielowi przyjaciela przyjacielem przyjacielu', 'm+', 'person'),
    N('dziadek', 'dziadka dziadkowi dziadka dziadkiem dziadku', 'm+', 'person'),
    N('lekarz', 'lekarza lekarzowi lekarza lekarzem lekarzu', 'm+', 'person'),
    N('siostra', 'siostry siostrze siostrę siostrą siostrze', 'f', 'person'),
    N('mama', 'mamy mamie mamę mamą mamie', 'f', 'person'),
    N('babcia', 'babci babci babcię babcią babci', 'f', 'person'),
    N('córka', 'córki córce córkę córką córce', 'f', 'person'),
    N('koleżanka', 'koleżanki koleżance koleżankę koleżanką koleżance', 'f', 'person'),
    N('przyjaciółka', 'przyjaciółki przyjaciółce przyjaciółkę przyjaciółką przyjaciółce', 'f', 'person'),
    N('sąsiadka', 'sąsiadki sąsiadce sąsiadkę sąsiadką sąsiadce', 'f', 'person'),
    // животные
    N('pies', 'psa psu psa psem psie', 'm+', 'animal gift seek'),
    N('kot', 'kota kotu kota kotem kocie', 'm+', 'animal gift seek'),
    // места (w / do)
    N('sklep', 'sklepu sklepowi sklep sklepem sklepie', 'm', 'placeW'),
    N('park', 'parku parkowi park parkiem parku', 'm', 'placeW'),
    N('teatr', 'teatru teatrowi teatr teatrem teatrze', 'm', 'placeW'),
    N('dom', 'domu domowi dom domem domu', 'm', 'placeW'),
    N('szpital', 'szpitala szpitalowi szpital szpitalem szpitalu', 'm', 'placeW'),
    N('urząd', 'urzędu urzędowi urząd urzędem urzędzie', 'm', 'placeW'),
    N('kino', 'kina kinu kino kinem kinie', 'n', 'placeW'),
    N('biuro', 'biura biuru biuro biurem biurze', 'n', 'placeW'),
    N('muzeum', 'muzeum muzeum muzeum muzeum muzeum', 'n', 'placeW'),
    N('apteka', 'apteki aptece aptekę apteką aptece', 'f', 'placeW seek'),
    N('szkoła', 'szkoły szkole szkołę szkołą szkole', 'f', 'placeW'),
    N('biblioteka', 'biblioteki bibliotece bibliotekę biblioteką bibliotece', 'f', 'placeW'),
    N('restauracja', 'restauracji restauracji restaurację restauracją restauracji', 'f', 'placeW'),
    N('kawiarnia', 'kawiarni kawiarni kawiarnię kawiarnią kawiarni', 'f', 'placeW'),
    // места (na)
    N('poczta', 'poczty poczcie pocztę pocztą poczcie', 'f', 'placeNa seek'),
    N('dworzec', 'dworca dworcowi dworzec dworcem dworcu', 'm', 'placeNa'),
    N('przystanek', 'przystanku przystankowi przystanek przystankiem przystanku', 'm', 'placeNa seek'),
    // еда и напитки
    N('kawa', 'kawy kawie kawę kawą kawie', 'f', 'food'),
    N('herbata', 'herbaty herbacie herbatę herbatą herbacie', 'f', 'food'),
    N('zupa', 'zupy zupie zupę zupą zupie', 'f', 'food'),
    N('czekolada', 'czekolady czekoladzie czekoladę czekoladą czekoladzie', 'f', 'food'),
    N('chleb', 'chleba chlebowi chleb chlebem chlebie', 'm', 'food have'),
    N('ser', 'sera serowi ser serem serze', 'm', 'food'),
    N('mleko', 'mleka mleku mleko mlekiem mleku', 'n', 'food addon have'),
    N('cukier', 'cukru cukrowi cukier cukrem cukrze', 'm', 'addon have'),
    N('cytryna', 'cytryny cytrynie cytrynę cytryną cytrynie', 'f', 'addon'),
    N('miód', 'miodu miodowi miód miodem miodzie', 'm', 'addon'),
    // интересы
    N('muzyka', 'muzyki muzyce muzykę muzyką muzyce', 'f', 'abstract listen'),
    N('historia', 'historii historii historię historią historii', 'f', 'abstract'),
    N('sport', 'sportu sportowi sport sportem sporcie', 'm', 'abstract'),
    N('polityka', 'polityki polityce politykę polityką polityce', 'f', 'abstract'),
    N('radio', 'radia radiu radio radiem radiu', 'n', 'listen'),
    // вещи и транспорт
    N('telefon', 'telefonu telefonowi telefon telefonem telefonie', 'm', 'gift have seek'),
    N('komputer', 'komputera komputerowi komputer komputerem komputerze', 'm', 'gift have'),
    N('książka', 'książki książce książkę książką książce', 'f', 'gift'),
    N('klucz', 'klucza kluczowi klucz kluczem kluczu', 'm', 'have seek'),
    N('parasol', 'parasola parasolowi parasol parasolem parasolu', 'm', 'have seek'),
    N('czas', 'czasu czasowi czas czasem czasie', 'm', 'have'),
    N('rower', 'roweru rowerowi rower rowerem rowerze', 'm', 'gift have ride'),
    N('samochód', 'samochodu samochodowi samochód samochodem samochodzie', 'm', 'have ride'),
    N('autobus', 'autobusu autobusowi autobus autobusem autobusie', 'm', 'ride wait'),
    N('tramwaj', 'tramwaju tramwajowi tramwaj tramwajem tramwaju', 'm', 'ride wait'),
    N('pociąg', 'pociągu pociągowi pociąg pociągiem pociągu', 'm', 'ride wait'),
    N('taksówka', 'taksówki taksówce taksówkę taksówką taksówce', 'f', 'ride wait'),
    N('metro', 'metra metru metro metrem metrze', 'n', 'ride'),
    // профессии
    N('nauczyciel', 'nauczyciela nauczycielowi nauczyciela nauczycielem nauczycielu', 'm+', 'profM'),
    N('kierowca', 'kierowcy kierowcy kierowcę kierowcą kierowcy', 'm+', 'profM'),
    N('inżynier', 'inżyniera inżynierowi inżyniera inżynierem inżynierze', 'm+', 'profM'),
    N('informatyk', 'informatyka informatykowi informatyka informatykiem informatyku', 'm+', 'profM'),
    N('kucharz', 'kucharza kucharzowi kucharza kucharzem kucharzu', 'm+', 'profM'),
    N('dziennikarz', 'dziennikarza dziennikarzowi dziennikarza dziennikarzem dziennikarzu', 'm+', 'profM'),
    N('nauczycielka', 'nauczycielki nauczycielce nauczycielkę nauczycielką nauczycielce', 'f', 'profF'),
    N('lekarka', 'lekarki lekarce lekarkę lekarką lekarce', 'f', 'profF'),
    N('pielęgniarka', 'pielęgniarki pielęgniarce pielęgniarkę pielęgniarką pielęgniarce', 'f', 'profF'),
    N('fryzjerka', 'fryzjerki fryzjerce fryzjerkę fryzjerką fryzjerce', 'f', 'profF'),
    N('księgowa', 'księgowej księgowej księgową księgową księgowej', 'f', 'profF'),
  ];
  NOUNS.find((n) => n.nom === 'lekarz').tags.push('profM');
  // шаблоны: c — падеж, tags — какие существительные подходят по смыслу, r — правило, why — объяснение
  const CASE_FRAMES = [
    { t: 'Idę do ___.', c: 'gen', tags: ['placeW'], r: 'gen-prep', why: 'do + dopełniacz' },
    { t: 'Kupiłem prezent dla ___.', c: 'gen', tags: ['person'], r: 'gen-prep', why: 'dla + dopełniacz' },
    { t: 'Mieszkam niedaleko ___.', c: 'gen', tags: ['placeW', 'placeNa'], r: 'gen-prep', why: 'niedaleko + dopełniacz' },
    { t: 'Nie wyobrażam sobie dnia bez ___.', c: 'gen', tags: ['food', 'abstract'], r: 'gen-prep', why: 'bez + dopełniacz' },
    { t: 'Niestety, dzisiaj nie mam ___.', c: 'gen', tags: ['have'], r: 'gen-neg', why: 'после отрицания: mam (что?) → nie mam (чего?) + dopełniacz' },
    { t: 'Od rana szukam ___.', c: 'gen', tags: ['seek'], r: 'gen-verb', why: 'szukać (чего?) + dopełniacz' },
    { t: 'Wieczorem często słucham ___.', c: 'gen', tags: ['listen'], r: 'gen-verb', why: 'słuchać (чего?) + dopełniacz' },
    { t: 'Dziękuję ___ za pomoc.', c: 'dat', tags: ['person'], r: 'dat-use', why: 'dziękować (кому?) + celownik' },
    { t: 'W soboty zawsze pomagam ___.', c: 'dat', tags: ['person'], r: 'dat-use', why: 'pomagać (кому?) + celownik' },
    { t: 'Na święta kupiłam ___ nowy telefon.', c: 'dat', tags: ['person'], r: 'dat-use', why: 'kupić (кому?) + celownik' },
    { t: 'Na urodziny dostałem ___.', c: 'acc', tags: ['gift'], why: 'dostać (что?) + biernik' },
    { t: 'Bardzo lubię ___.', c: 'acc', tags: ['food', 'abstract'], why: 'lubić (что?) + biernik' },
    { t: 'Na zdjęciu widzę ___.', c: 'acc', tags: ['person', 'animal'], why: 'widzieć (кого?) + biernik' },
    { t: 'Czekam na ___ już dwadzieścia minut.', c: 'acc', tags: ['wait', 'person'], r: 'acc-prep', why: 'czekać na + biernik' },
    { t: 'Idę na spacer z ___.', c: 'ins', tags: ['person', 'animal'], r: 'ins-z', why: 'z (вместе с кем?) + narzędnik' },
    { t: 'Piję herbatę z ___.', c: 'ins', tags: ['addon'], r: 'ins-z', why: 'z (с чем?) + narzędnik' },
    { t: 'Od dziecka interesuję się ___.', c: 'ins', tags: ['abstract'], r: 'ins-verb', why: 'interesować się (чем?) + narzędnik' },
    { t: 'Spotkajmy się przed ___.', c: 'ins', tags: ['placeW', 'placeNa'], r: 'ins-place', why: 'przed + narzędnik' },
    { t: 'Do pracy zwykle jeżdżę ___.', c: 'ins', tags: ['ride'], r: 'ins-transport', why: 'на чём едем — narzędnik без предлога' },
    { t: 'Mój brat jest ___.', c: 'ins', tags: ['profM'], r: 'ins-prof', why: 'być + narzędnik (профессия)' },
    { t: 'Moja siostra jest ___.', c: 'ins', tags: ['profF'], r: 'ins-prof', why: 'być + narzędnik (профессия)' },
    { t: 'Jestem teraz w ___.', c: 'loc', tags: ['placeW'], r: 'loc-prep', why: 'w (где?) + miejscownik' },
    { t: 'Czekam na ciebie na ___.', c: 'loc', tags: ['placeNa'], r: 'loc-prep', why: 'na (где?) + miejscownik' },
    { t: 'Przy kolacji często rozmawiamy o ___.', c: 'loc', tags: ['abstract', 'person'], r: 'loc-prep', why: 'o (о ком? о чём?) + miejscownik' },
  ];

  // числительные: ед.ч. | им.п. мн.ч. | род.п. мн.ч. | род | тег
  const P = (sg, pl, gpl, g, tag) => ({ sg, pl, gpl, g, tag });
  const NUM_NOUNS = [
    P('książka', 'książki', 'książek', 'f', 'buy'), P('bilet', 'bilety', 'biletów', 'm', 'buy'), P('jabłko', 'jabłka', 'jabłek', 'n', 'buy'),
    P('pomidor', 'pomidory', 'pomidorów', 'm', 'buy'), P('bułka', 'bułki', 'bułek', 'f', 'buy'), P('gazeta', 'gazety', 'gazet', 'f', 'buy'),
    P('lampa', 'lampy', 'lamp', 'f', 'buy'), P('krzesło', 'krzesła', 'krzeseł', 'n', 'buy'),
    P('kot', 'koty', 'kotów', 'm', 'own'), P('pies', 'psy', 'psów', 'm', 'own'), P('samochód', 'samochody', 'samochodów', 'm', 'own'),
    P('okno', 'okna', 'okien', 'n', 'own'), P('pokój', 'pokoje', 'pokoi', 'm', 'own'),
    P('miesiąc', 'miesiące', 'miesięcy', 'm', 'time'), P('tydzień', 'tygodnie', 'tygodni', 'm', 'time'), P('dzień', 'dni', 'dni', 'm', 'time'),
  ];
  const NUM_FRAMES = { buy: 'Wczoraj kupiłam {n} ___.', own: 'W naszym domu mamy {n} ___.', time: 'Byłem na urlopie {n} ___.' };
  // 2–4 (и составные 22–24): мн.ч. им.п.; 5+: род.п. мн.ч.
  const NUMBERS = [
    { n: 2, m: 'dwa', f: 'dwie' }, { n: 3, m: 'trzy' }, { n: 4, m: 'cztery' }, { n: 22, m: 'dwadzieścia dwa', f: 'dwadzieścia dwie' }, { n: 23, m: 'dwadzieścia trzy' }, { n: 24, m: 'dwadzieścia cztery' },
    { n: 5, m: 'pięć' }, { n: 6, m: 'sześć' }, { n: 7, m: 'siedem' }, { n: 8, m: 'osiem' }, { n: 10, m: 'dziesięć' }, { n: 12, m: 'dwanaście' }, { n: 20, m: 'dwadzieścia' },
  ];

  // прошедшее время: он | она | они (м.-личн.) | они (не м.-личн.); irr — с чередованием или нерегулярное
  const V = (inf, forms, post, irr, pre) => { const [m, f, mo, nmo] = forms.split(' '); return { inf, m, f, mo, nmo, post, irr: !!irr, pre: pre || '' }; };
  const VERBS = [
    V('robić', 'robił robiła robili robiły', 'zakupy'), V('pisać', 'pisał pisała pisali pisały', 'list do babci'),
    V('czytać', 'czytał czytała czytali czytały', 'gazetę'), V('pracować', 'pracował pracowała pracowali pracowały', 'do późna'),
    V('spać', 'spał spała spali spały', 'u znajomych'), V('mówić', 'mówił mówiła mówili mówiły', 'tylko o pracy'),
    V('oglądać', 'oglądał oglądała oglądali oglądały', 'mecz w telewizji'), V('mieć', 'miał miała mieli miały', 'dużo pracy', true),
    V('być', 'był była byli były', 'w kinie'), V('iść', 'szedł szła szli szły', 'do domu pieszo', true),
    V('jeść', 'jadł jadła jedli jadły', 'kolację w restauracji', true), V('móc', 'mógł mogła mogli mogły', 'przyjść na spotkanie', true, 'nie '),
    V('wziąć', 'wziął wzięła wzięli wzięły', 'parasol', true), V('przyjść', 'przyszedł przyszła przyszli przyszły', 'późno do domu', true),
    V('pomóc', 'pomógł pomogła pomogli pomogły', 'sąsiadce', true), V('chcieć', 'chciał chciała chcieli chciały', 'iść na spacer', true),
    V('zrozumieć', 'zrozumiał zrozumiała zrozumieli zrozumiały', 'zadania', true, 'nie '), V('widzieć', 'widział widziała widzieli widziały', 'nowy film', true),
  ];
  const SUBJECTS = [{ s: 'Tomek', k: 'm', label: 'он (м.р.)' }, { s: 'Anna', k: 'f', label: 'она (ж.р.)' }, { s: 'moi rodzice', k: 'mo', label: 'они — мужско-личная форма (есть мужчина)' }, { s: 'moje koleżanki', k: 'nmo', label: 'они — не мужско-личная форма (только женщины)' }];

  // вид глагола: прошедшее время м.р. ndk / dk; long: false — пара не подходит к шаблонам о длительности
  const ASPECT = [
    { ndk: 'czytał', dk: 'przeczytał', obj: 'gazetę' }, { ndk: 'pisał', dk: 'napisał', obj: 'list' }, { ndk: 'robił', dk: 'zrobił', obj: 'zakupy' },
    { ndk: 'kupował', dk: 'kupił', obj: 'chleb', long: false }, { ndk: 'oglądał', dk: 'obejrzał', obj: 'film' }, { ndk: 'gotował', dk: 'ugotował', obj: 'obiad' },
    { ndk: 'sprzątał', dk: 'posprzątał', obj: 'mieszkanie' }, { ndk: 'jadł', dk: 'zjadł', obj: 'śniadanie', long: false }, { ndk: 'pił', dk: 'wypił', obj: 'kawę', long: false },
  ];
  const ASPECT_FRAMES = [
    { t: 'Codziennie rano Tomek ___ {obj}.', a: 'ndk', why: '«codziennie» — повторяющееся действие → ndk' },
    { t: 'Tomek często ___ {obj}.', a: 'ndk', why: '«często» — регулярное действие → ndk' },
    { t: 'Przez całe popołudnie Tomek ___ {obj}.', a: 'ndk', long: true, why: '«przez całe popołudnie» — процесс, длительность → ndk' },
    { t: 'Kiedy Tomek ___ {obj}, zadzwonił telefon.', a: 'ndk', long: true, why: 'фон, на который «наложилось» событие (zadzwonił) → ndk' },
    { t: 'Tomek w końcu ___ {obj} i był zadowolony.', a: 'dk', why: '«w końcu» — результат достигнут → dk' },
    { t: 'Tomek szybko ___ {obj} i wyszedł z domu.', a: 'dk', why: 'законченное действие, за которым следует другое → dk' },
    { t: 'Wczoraj Tomek ___ {obj} w dziesięć minut.', a: 'dk', why: '«w dziesięć minut» — за сколько сделано, результат → dk' },
  ];

  // степени сравнения: прилагательное → сравнительная форма (м.р.); irr — супплетивные формы
  const ADJ = {
    dobry: { c: 'lepszy', irr: true }, zły: { c: 'gorszy', irr: true }, duży: { c: 'większy', irr: true }, mały: { c: 'mniejszy', irr: true },
    wysoki: { c: 'wyższy' }, długi: { c: 'dłuższy' }, krótki: { c: 'krótszy' }, szybki: { c: 'szybszy' }, tani: { c: 'tańszy' }, drogi: { c: 'droższy' },
    ładny: { c: 'ładniejszy' }, łatwy: { c: 'łatwiejszy' }, trudny: { c: 'trudniejszy' }, ciekawy: { c: 'ciekawszy' }, nowy: { c: 'nowszy' },
    stary: { c: 'starszy' }, ciepły: { c: 'cieplejszy' }, zimny: { c: 'zimniejszy' }, wygodny: { c: 'wygodniejszy' },
  };
  const COMP_NOUNS = [
    { n: 'samochód', g: 'm', adj: 'szybki drogi tani nowy stary wygodny duży mały' }, { n: 'dom', g: 'm', adj: 'duży mały stary nowy drogi tani ciepły' },
    { n: 'film', g: 'm', adj: 'ciekawy długi krótki dobry zły' }, { n: 'telefon', g: 'm', adj: 'drogi tani nowy stary dobry' },
    { n: 'pokój', g: 'm', adj: 'duży mały ciepły zimny ładny' }, { n: 'książka', g: 'f', adj: 'ciekawy długi krótki trudny łatwy dobry' },
    { n: 'kurtka', g: 'f', adj: 'ciepły drogi tani ładny długi krótki' }, { n: 'lekcja', g: 'f', adj: 'trudny łatwy ciekawy długi krótki' },
    { n: 'droga', g: 'f', adj: 'długi krótki szybki' }, { n: 'mieszkanie', g: 'n', adj: 'duży mały drogi tani ładny ciepły wygodny nowy' },
    { n: 'krzesło', g: 'n', adj: 'wygodny wysoki nowy stary' }, { n: 'miasto', g: 'n', adj: 'duży mały stary ładny drogi tani' },
  ];

  // ---------------------------------------------------------------- тест уровня
  // 24 вопроса: по 8 на уровни A1, A2, B1. skill: G — грамматика, V — слова, C — чтение (text), S — аудирование (say — озвучивается).
  // Правильный ответ всегда первый в списке, при показе варианты перемешиваются.
  const Q = (level, skill, q, o, extra) => Object.assign({ level, skill, q, o }, extra || {});
  const PLACEMENT = [
    Q('A1', 'G', 'Jak ___ na imię?', ['masz', 'jesteś', 'mówisz']),
    Q('A1', 'G', 'Ja ___ z Ukrainy.', ['jestem', 'jest', 'są']),
    Q('A1', 'G', 'To jest moja ___.', ['siostra', 'brat', 'ojciec']),
    Q('A1', 'G', 'Mam małego ___.', ['kota', 'kot', 'kotem']),
    Q('A1', 'G', 'Mieszkam w ___.', ['Krakowie', 'Kraków', 'Krakowa']),
    Q('A1', 'V', 'Co to jest «poniedziałek»?', ['dzień tygodnia', 'miesiąc', 'pora roku']),
    Q('A1', 'V', 'Ile to jest: dwadzieścia pięć?', ['25', '52', '15']),
    Q('A1', 'S', 'Что заказывает человек?', ['кофе с молоком', 'чай с лимоном', 'стакан воды'], { say: 'Poproszę kawę z mlekiem.' }),
    Q('A2', 'G', 'Wczoraj (ja, m.) ___ do kina.', ['poszedłem', 'idę', 'pójdę']),
    Q('A2', 'G', 'Jutro ___ pracować w domu.', ['będę', 'byłem', 'jestem']),
    Q('A2', 'G', 'Niestety, nie mam ___.', ['czasu', 'czas', 'czasem']),
    Q('A2', 'G', 'Jeżdżę do pracy ___.', ['autobusem', 'autobus', 'autobusie']),
    Q('A2', 'G', 'Kupiłam prezent dla ___.', ['mamy', 'mamie', 'mamą']),
    Q('A2', 'G', 'Ten film jest ___ niż tamten.', ['ciekawszy', 'ciekawy', 'najciekawszy']),
    Q('A2', 'C', 'Kiedy sklep jest zamknięty?', ['w niedzielę', 'w sobotę o 10.00', 'w piątek o 17.00'], { text: 'Sklep jest czynny od poniedziałku do piątku w godzinach 9–18, w soboty 9–14. W niedziele nieczynne.' }),
    Q('A2', 'S', 'В котором часу отправляется поезд?', ['16:20', '14:20', '16:02'], { say: 'Pociąg do Gdańska odjedzie z peronu trzeciego o godzinie szesnastej dwadzieścia.' }),
    Q('B1', 'G', 'Gdybym miał więcej czasu, ___ więcej czytał.', ['bym', 'będę', 'by']),
    Q('B1', 'G', 'Ta książka została ___ przez znanego autora.', ['napisana', 'napisał', 'pisząc']),
    Q('B1', 'G', 'Szukam mieszkania, ___ byłoby blisko centrum.', ['które', 'który', 'którego']),
    Q('B1', 'G', 'Przez całe popołudnie ___ list, ale go nie skończyłem.', ['pisałem', 'napisałem', 'napiszę']),
    Q('B1', 'G', 'Mimo ___ deszczu poszliśmy na spacer.', ['silnego', 'silny', 'silnym']),
    Q('B1', 'G', 'Kolega zapytał mnie, ___ przyjdę na spotkanie.', ['czy', 'że', 'żeby']),
    Q('B1', 'C', 'Co stało się w zeszłym roku?', ['Więcej osób jeździło pociągami.', 'Bilety na pociąg staniały.', 'Eksperci przewidzieli wzrost liczby pasażerów.'], { text: 'Wbrew obawom ekspertów liczba pasażerów kolei wzrosła w zeszłym roku o osiem procent, choć ceny biletów również poszły w górę.' }),
    Q('B1', 'S', 'Что будет в выходные?', ['вместо поездов поедут автобусы', 'поезда будут бесплатными', 'поезда будут ходить чаще'], { say: 'Z powodu remontu torów pociągi na trasie Kraków – Katowice będą w weekend zastąpione autobusami.' }),
  ];

  // ---------------------------------------------------------------- произношение
  // пары слов, которые различаются одним звуком (оба слова существуют)
  const PRON_PAIRS = [
    { sound: 'y / i', a: ['był', 'был'], b: ['bił', 'бил'], tip: '«y» — твёрдое «ы», «i» — «и» и смягчает согласный перед ним.' },
    { sound: 'y / i', a: ['my', 'мы'], b: ['mi', 'мне'], tip: '«y» — твёрдое «ы», «i» — «и» и смягчает согласный перед ним.' },
    { sound: 'y / i', a: ['pył', 'пыль'], b: ['pił', 'пил'], tip: '«y» — твёрдое «ы», «i» — «и» и смягчает согласный перед ним.' },
    { sound: 'ł / l', a: ['łata', 'заплата'], b: ['lata', 'годы; летает'], tip: '«ł» звучит как английское w (почти «у»), «l» — мягкое «ль».' },
    { sound: 'ł / l', a: ['łoś', 'лось'], b: ['los', 'судьба'], tip: '«ł» звучит как английское w (почти «у»), «l» — мягкое «ль».' },
    { sound: 'sz / ś', a: ['proszę', 'прошу'], b: ['prosię', 'поросёнок'], tip: '«sz» — твёрдое «ш», «ś» (и «si») — мягкое, почти «щ».' },
    { sound: 'sz / ś', a: ['kosz', 'корзина'], b: ['koś', 'коси (императив)'], tip: '«sz» — твёрдое «ш», «ś» (и «si») — мягкое, почти «щ».' },
    { sound: 'cz / ć', a: ['czy', 'ли (вопрос)'], b: ['ci', 'тебе'], tip: '«cz» — твёрдое «ч», «ć» (и «ci») — мягкое «ч».' },
    { sound: 'cz / ć', a: ['rycz', 'реви (императив)'], b: ['ryć', 'рыть'], tip: '«cz» — твёрдое «ч», «ć» (и «ci») — мягкое «ч».' },
    { sound: 'ż / z', a: ['żona', 'жена'], b: ['zona', 'зона'], tip: '«ż» и «rz» — «ж», «z» — «з».' },
    { sound: 'ż / z', a: ['żebra', 'рёбра'], b: ['zebra', 'зебра'], tip: '«ż» и «rz» — «ж», «z» — «з».' },
    { sound: 'ą / o', a: ['kąt', 'угол'], b: ['kot', 'кот'], tip: '«ą» — носовое «о» (перед t, d звучит как «он»), «o» — обычное «о».' },
    { sound: 'ą / a', a: ['wąs', 'ус'], b: ['was', 'вас'], tip: '«ą» — носовое «о», а не «а»: wąs ≈ «вонс».' },
  ];
  // фразы для проверки произношения распознаванием речи
  const PRON_PHRASES = [
    'Dzień dobry, poproszę bilet do Krakowa.', 'Przepraszam, gdzie jest przystanek autobusowy?', 'Czy mogę zapłacić kartą?',
    'Mieszkam w Polsce od dwóch lat.', 'Jutro rano jadę do pracy pociągiem.', 'Chciałbym zarezerwować stolik na sobotę.',
    'Cześć! Co słychać? Wszystko w porządku?', 'W przyszłym tygodniu mam egzamin z języka polskiego.', 'Czy może pan mówić trochę wolniej?',
    'Proszę mi powiedzieć, która jest godzina.', 'Wczoraj wieczorem oglądaliśmy ciekawy film.', 'Chrząszcz brzmi w trzcinie.',
  ];

  window.PL_PRACTICE = {
    placement: PLACEMENT, pronPairs: PRON_PAIRS, pronPhrases: PRON_PHRASES,
    speaking: SPEAKING, speakPhrases: PHRASES, speakTime: SPEAK_TIME,
    writing: WRITING, writePhrases: WRITE_PHRASES, letterStyle: { formal: FORMAL, informal: INFORMAL },
    grammar: { nouns: NOUNS, caseFrames: CASE_FRAMES, numNouns: NUM_NOUNS, numFrames: NUM_FRAMES, numbers: NUMBERS, verbs: VERBS, subjects: SUBJECTS, aspect: ASPECT, aspectFrames: ASPECT_FRAMES, adj: ADJ, compNouns: COMP_NOUNS },
  };
})();
