/* Статьи для чтения (A2+ → B1 → B1+) на темы экзамена.
   level  — уровень текста; after — после скольких пройденных уроков текст рекомендуется;
   lesson — к ДЗ какого урока статья добавляется автоматически;
   gloss  — словарь словоформ этой статьи (формат как в dictionary.js);
   questions — вопросы на понимание (часть «Rozumienie tekstów pisanych»). */
(function () {
  'use strict';
  const X = (r, t) => ({ r, t });
  const ch = (q, o, a, ex) => ({ type: 'choice', q, o, a, part: 'C', r: ex.r, ex: ex.t });
  const tf = (q, isTrue, ex) => ch(q, ['Prawda', 'Fałsz'], isTrue ? 0 : 1, ex);
  const A = [];

  // ===================================================================
  A.push({
    id: 'a01', level: 'A2+', after: 0, lesson: 'l01', topic: 'Rodzina',
    title: 'Trzy pokolenia pod jednym dachem',
    text: `Rodzina Nowaków mieszka w dużym domu pod Lublinem. Pod jednym dachem żyją trzy pokolenia: dziadkowie, rodzice i dwoje dzieci. Pan Adam pracuje jako kierowca, a jego żona Ewa jest nauczycielką w szkole podstawowej. Babcia Zofia ma siedemdziesiąt lat, ale jest bardzo aktywna. Codziennie gotuje obiad i opiekuje się wnukami, kiedy rodzice są w pracy.

– Czasami jest głośno i trudno znaleźć chwilę spokoju – mówi Ewa. – Ale dzięki temu dzieci mają stały kontakt z dziadkami, a my możemy spokojnie pracować.

W Polsce takie rodziny nie są już tak popularne jak kiedyś. Młodzi ludzie coraz częściej wyprowadzają się z domu rodzinnego po studiach i mieszkają sami w dużych miastach. Mimo to wielu Polaków uważa, że rodzina jest najważniejszą wartością w życiu.`,
    gloss: {
      'rodzina': 'семья', 'nowaków': 'Nowakowie|Новаки (семья)|dopełniacz мн.ч.: rodzina Nowaków = семья Новаков',
      'dużym': 'duży|большом|miejscownik м.р.', 'domu': 'dom|доме; дома|miejscownik / dopełniacz', 'lublinem': 'Lublin|Люблин (город)|narzędnik: pod Lublinem = под Люблином',
      'jednym': 'jeden|одной|narzędnik', 'dachem': 'dach|крыша|narzędnik: pod jednym dachem = под одной крышей', 'żyją': 'żyć|живут',
      'pokolenia': 'pokolenie|поколения|мн.ч.', 'dziadkowie': 'dziadkowie|бабушка и дедушка; деды', 'rodzice': 'rodzice|родители',
      'pan': 'pan|господин; пан (вежливо)', 'adam': 'Adam|Адам (имя)', 'jako': 'в качестве, как', 'kierowca': 'водитель', 'żona': 'жена', 'ewa': 'Ewa|Эва (имя)',
      'nauczycielką': 'nauczycielka|учительницей|narzędnik после być', 'szkole': 'szkoła|школе|miejscownik', 'podstawowej': 'podstawowy|начальной|szkoła podstawowa = начальная школа (1–8 класс)',
      'babcia': 'бабушка', 'zofia': 'Zofia|Зофья (имя)', 'siedemdziesiąt': 'семьдесят', 'aktywna': 'aktywny|активная',
      'gotuje': 'gotować|готовит (еду)', 'obiad': 'обед', 'opiekuje': 'opiekować się|заботится, присматривает|opiekuje się wnukami = присматривает за внуками',
      'wnukami': 'wnuk|внуками|narzędnik мн.ч.', 'pracy': 'praca|работе|miejscownik: w pracy = на работе',
      'głośno': 'громко, шумно', 'trudno': 'трудно', 'znaleźć': 'найти', 'chwilę': 'chwila|минутку, момент|biernik', 'spokoju': 'spokój|покоя, тишины|dopełniacz',
      'temu': 'to|этому|dzięki temu = благодаря этому', 'stały': 'постоянный', 'kontakt': 'контакт', 'dziadkami': 'dziadkowie|с бабушкой и дедушкой|narzędnik мн.ч.',
      'spokojnie': 'спокойно', 'rodziny': 'rodzina|семьи|мн.ч.', 'popularne': 'popularny|популярные', 'kiedyś': 'когда-то, раньше',
      'młodzi': 'młody|молодые|мн.ч. мужско-личн.', 'częściej': 'często|чаще|сравнительная степень',
      'wyprowadzają': 'wyprowadzać się|съезжают, переезжают|wyprowadzać się z domu = съезжать от родителей',
      'rodzinnego': 'rodzinny|родительского, семейного|dopełniacz: z domu rodzinnego', 'studiach': 'studia|учёбе в вузе|miejscownik: po studiach = после учёбы',
      'dużych': 'duży|больших|miejscownik мн.ч.', 'miastach': 'miasto|городах|miejscownik мн.ч.', 'uważa': 'uważać|считает',
      'najważniejszą': 'najważniejszy|самой важной|превосходная степень, narzędnik ж.р.', 'wartością': 'wartość|ценностью|narzędnik', 'życiu': 'życie|жизни|miejscownik',
    },
    questions: [
      tf('W domu Nowaków mieszkają trzy pokolenia.', true, X('read', '«Pod jednym dachem żyją trzy pokolenia» — żyją = mieszkają (синоним).')),
      ch('Kim z zawodu jest Ewa?', ['kierowcą', 'nauczycielką', 'lekarką'], 1, X('read', '«jego żona Ewa jest nauczycielką». Kierowcą jest Adam — ловушка.')),
      tf('Babcia Zofia rzadko gotuje.', false, X('read', '«Codziennie gotuje obiad» — codziennie ≠ rzadko.')),
      ch('Jaki minus mieszkania razem widzi Ewa?', ['brak pieniędzy', 'hałas i brak spokoju', 'mało miejsca'], 1, X('read', '«jest głośno i trudno znaleźć chwilę spokoju» — głośno = hałas.')),
      tf('Według tekstu takie rodziny są dziś bardzo popularne.', false, X('read', '«takie rodziny nie są już tak popularne jak kiedyś» — обратите внимание на «nie… już».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a02', level: 'A2+', after: 2, lesson: 'l03', topic: 'Praca',
    title: 'Praca z domu — wygoda czy pułapka?',
    text: `Od kilku lat coraz więcej Polaków pracuje zdalnie. Najczęściej są to informatycy, księgowi i specjaliści od marketingu. Praca z domu ma wiele zalet. Nie trzeba codziennie dojeżdżać do biura, więc można zaoszczędzić czas i pieniądze. Wiele osób mówi też, że w domu łatwiej się skoncentrować.

Są jednak także minusy. Marta, graficzka z Poznania, pracuje zdalnie od trzech lat. – Na początku byłam zachwycona – opowiada. – Później zaczęło mi brakować ludzi. Czasem przez cały dzień z nikim nie rozmawiałam. Teraz dwa razy w tygodniu chodzę do biura, żeby spotkać się z zespołem.

Eksperci radzą, żeby w domu mieć osobne miejsce do pracy i stałe godziny. Inaczej trudno oddzielić życie zawodowe od prywatnego.`,
    gloss: {
      'wygoda': 'удобство', 'pułapka': 'ловушка', 'praca': 'работа', 'domu': 'dom|дома|dopełniacz: z domu = из дома',
      'zdalnie': 'удалённо', 'najczęściej': 'często|чаще всего|превосходная степень', 'informatycy': 'informatyk|айтишники, программисты',
      'księgowi': 'księgowy|бухгалтеры', 'specjaliści': 'specjalista|специалисты', 'marketingu': 'marketing|маркетингу|dopełniacz: specjalista od marketingu',
      'zalet': 'zaleta|преимуществ|dopełniacz мн.ч.: wiele zalet', 'dojeżdżać': 'ездить (на работу), добираться', 'biura': 'biuro|офиса|dopełniacz: do biura',
      'zaoszczędzić': 'сэкономить', 'czas': 'время', 'pieniądze': 'деньги', 'łatwiej': 'łatwo|легче|сравнительная степень', 'skoncentrować': 'skoncentrować się|сосредоточиться',
      'minusy': 'minus|минусы', 'marta': 'Marta|Марта (имя)', 'graficzka': 'дизайнер-график (женщина)', 'poznania': 'Poznań|Познани|dopełniacz: z Poznania = из Познани',
      'początku': 'początek|начале|miejscownik: na początku = вначале', 'zachwycona': 'zachwycony|в восторге|ж.р.', 'opowiada': 'opowiadać|рассказывает',
      'zaczęło': 'zacząć|начало|прош. ср.р.: zaczęło mi brakować = мне стало не хватать', 'brakować': 'не хватать|не хватать|komu? czego?',
      'cały': 'целый, весь', 'nikim': 'nikt|никем|z nikim nie rozmawiałam = ни с кем не разговаривала', 'rozmawiałam': 'rozmawiać|(я) разговаривала',
      'chodzę': 'chodzić|хожу (регулярно)', 'spotkać': 'spotkać się|встретиться', 'zespołem': 'zespół|командой, коллективом|narzędnik',
      'eksperci': 'ekspert|эксперты', 'radzą': 'radzić|советуют', 'osobne': 'osobny|отдельное', 'miejsce': 'место', 'pracy': 'praca|работы|dopełniacz: do pracy',
      'stałe': 'stały|постоянные', 'godziny': 'godzina|часы', 'inaczej': 'иначе', 'oddzielić': 'отделить', 'życie': 'жизнь',
      'zawodowe': 'zawodowy|профессиональную, рабочую', 'prywatnego': 'prywatny|личной|dopełniacz: od (życia) prywatnego',
    },
    questions: [
      ch('Kto najczęściej pracuje zdalnie?', ['lekarze i nauczyciele', 'informatycy, księgowi i specjaliści od marketingu', 'kierowcy'], 1, X('read', '«Najczęściej są to informatycy, księgowi i specjaliści od marketingu».')),
      tf('Pracując z domu, można zaoszczędzić pieniądze.', true, X('read', '«można zaoszczędzić czas i pieniądze».')),
      tf('Marta od początku czuła się samotna.', false, X('read', '«Na początku byłam zachwycona» — одиночество пришло позже (później).')),
      ch('Ile razy w tygodniu Marta chodzi teraz do biura?', ['raz', 'dwa razy', 'codziennie'], 1, X('read', '«Teraz dwa razy w tygodniu chodzę do biura».')),
      ch('Co radzą eksperci?', ['pracować w łóżku', 'mieć osobne miejsce do pracy i stałe godziny', 'pracować tylko wieczorem'], 1, X('read', '«Eksperci radzą, żeby w domu mieć osobne miejsce do pracy i stałe godziny».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a03', level: 'B1', after: 4, lesson: 'l04', topic: 'Mieszkanie',
    title: 'Jak wynająć mieszkanie i nie dać się oszukać',
    text: `Wynajem mieszkania w dużym mieście to dla wielu osób prawdziwe wyzwanie. Ceny są wysokie, a dobrych ofert szybko ubywa. Niestety, w internecie pojawiają się też fałszywe ogłoszenia.

Jak się chronić? Po pierwsze, nigdy nie płać kaucji, zanim zobaczysz mieszkanie na własne oczy. Po drugie, poproś właściciela o dokument, który potwierdza, że mieszkanie naprawdę do niego należy. Po trzecie, zawsze podpisuj umowę najmu na piśmie. W umowie powinny się znaleźć: wysokość czynszu, opłaty za media, termin wypowiedzenia oraz informacja o kaucji.

Warto też zrobić zdjęcia mieszkania w dniu przeprowadzki. Jeśli coś jest zniszczone, zapisz to w protokole. Dzięki temu po zakończeniu umowy właściciel nie będzie mógł zatrzymać kaucji za szkody, których nie zrobiłeś.`,
    gloss: {
      'wynająć': 'снять (жильё)', 'mieszkanie': 'квартира', 'dać': 'dać się|позволить|nie dać się oszukać = не дать себя обмануть', 'oszukać': 'обмануть',
      'wynajem': 'аренда, съём', 'mieszkania': 'mieszkanie|квартиры|dopełniacz', 'dużym': 'duży|большом|miejscownik', 'mieście': 'miasto|городе|miejscownik',
      'prawdziwe': 'prawdziwy|настоящее', 'wyzwanie': 'вызов, испытание', 'ceny': 'cena|цены', 'wysokie': 'wysoki|высокие',
      'dobrych': 'dobry|хороших|dopełniacz мн.ч.', 'ofert': 'oferta|предложений|dopełniacz мн.ч.', 'szybko': 'быстро',
      'ubywa': 'ubywać|убывает|ofert szybko ubywa = предложений быстро становится меньше', 'internecie': 'internet|интернете|miejscownik',
      'pojawiają': 'pojawiać się|появляются', 'fałszywe': 'fałszywy|фальшивые, поддельные', 'ogłoszenia': 'ogłoszenie|объявления',
      'chronić': 'chronić się|защищаться', 'pierwsze': 'pierwszy|во-первых|po pierwsze = во-первых', 'płać': 'płacić|не плати|императив: nie płać',
      'kaucji': 'kaucja|залога|dopełniacz (после отрицания)', 'zanim': 'прежде чем', 'zobaczysz': 'zobaczyć|увидишь|будущее dk',
      'własne': 'własny|собственные|na własne oczy = своими глазами', 'oczy': 'oko|глаза', 'drugie': 'drugi|во-вторых|po drugie',
      'poproś': 'poprosić|попроси|императив: poproś kogoś o coś', 'właściciela': 'właściciel|владельца|biernik', 'dokument': 'документ',
      'potwierdza': 'potwierdzać|подтверждает', 'należy': 'należeć|принадлежит|należeć do kogoś = принадлежать кому-то',
      'trzecie': 'trzeci|в-третьих|po trzecie', 'podpisuj': 'podpisywać|подписывай|императив ndk', 'umowę': 'umowa|договор|biernik',
      'najmu': 'najem|аренды|umowa najmu = договор аренды', 'piśmie': 'pismo|письменной форме|na piśmie = письменно',
      'umowie': 'umowa|договоре|miejscownik', 'powinny': 'powinien|должны|мн.ч.', 'znaleźć': 'znaleźć się|оказаться, находиться|powinny się znaleźć = должны быть указаны',
      'wysokość': 'размер, высота|размер (суммы)|wysokość czynszu = размер квартплаты', 'czynszu': 'czynsz|квартплаты|dopełniacz',
      'opłaty': 'opłata|оплата, платежи', 'media': 'коммунальные услуги', 'termin': 'срок', 'wypowiedzenia': 'wypowiedzenie|расторжения (договора)|termin wypowiedzenia = срок уведомления',
      'informacja': 'информация', 'zrobić': 'сделать', 'zdjęcia': 'zdjęcie|фотографии', 'przeprowadzki': 'przeprowadzka|переезда|dopełniacz',
      'zniszczone': 'zniszczony|испорчено, повреждено', 'zapisz': 'zapisać|запиши|императив', 'protokole': 'protokół|акте, протоколе|miejscownik',
      'temu': 'to|этому|dzięki temu = благодаря этому', 'zakończeniu': 'zakończenie|окончании|miejscownik: po zakończeniu umowy', 'umowy': 'umowa|договора|dopełniacz',
      'właściciel': 'владелец', 'zatrzymać': 'удержать, оставить себе', 'szkody': 'szkoda|ущерб, повреждения', 'zrobiłeś': 'zrobić|(ты) сделал',
    },
    questions: [
      tf('W internecie są tylko prawdziwe ogłoszenia.', false, X('read', '«w internecie pojawiają się też fałszywe ogłoszenia».')),
      ch('Kiedy można zapłacić kaucję?', ['od razu po telefonie', 'po obejrzeniu mieszkania', 'po miesiącu mieszkania'], 1, X('read', '«nigdy nie płać kaucji, zanim zobaczysz mieszkanie na własne oczy» — zanim = прежде чем.')),
      ch('O jaki dokument trzeba poprosić właściciela?', ['o dowód osobisty', 'o dokument, że mieszkanie należy do niego', 'o zaświadczenie o zarobkach'], 1, X('read', '«poproś właściciela o dokument, który potwierdza, że mieszkanie naprawdę do niego należy».')),
      tf('Umowę najmu można zawrzeć tylko ustnie.', false, X('read', '«zawsze podpisuj umowę najmu na piśmie» — na piśmie = письменно, ustnie = устно.')),
      ch('Po co robić zdjęcia w dniu przeprowadzki?', ['żeby pokazać znajomym', 'żeby właściciel nie zatrzymał kaucji za cudze szkody', 'żeby sprzedać meble'], 1, X('read', 'Последнее предложение: благодаря фото владелец «nie będzie mógł zatrzymać kaucji za szkody, których nie zrobiłeś».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a04', level: 'B1', after: 5, lesson: 'l05', topic: 'Święta i tradycje',
    title: 'Wigilia — najważniejszy wieczór roku',
    text: `Dla większości Polaków najważniejszym dniem świąt Bożego Narodzenia jest Wigilia, czyli 24 grudnia. Tego dnia cała rodzina spotyka się przy stole, kiedy na niebie pojawi się pierwsza gwiazdka. Przed kolacją wszyscy dzielą się opłatkiem i składają sobie życzenia.

Tradycyjnie na stole powinno być dwanaście potraw. Nie je się mięsa, dlatego najpopularniejsze są ryby, zwłaszcza karp, a także barszcz z uszkami, pierogi z kapustą i grzybami oraz kutia. Wiele rodzin zostawia też jedno wolne miejsce przy stole dla niespodziewanego gościa.

Po kolacji dzieci otwierają prezenty spod choinki, a dorośli śpiewają kolędy. Niektórzy idą o północy do kościoła na pasterkę. Choć zwyczaje powoli się zmieniają, Wigilia wciąż jest dla Polaków czasem spędzanym przede wszystkim z najbliższymi.`,
    gloss: {
      'wigilia': 'Сочельник (24 декабря)', 'najważniejszy': 'самый важный', 'wieczór': 'вечер', 'roku': 'rok|года|dopełniacz',
      'większości': 'większość|большинства|dopełniacz: dla większości', 'najważniejszym': 'najważniejszy|самым важным|narzędnik',
      'dniem': 'dzień|днём|narzędnik', 'świąt': 'święta|праздников|dopełniacz мн.ч.', 'bożego': 'Boże Narodzenie|Рождества|Boże Narodzenie = Рождество',
      'narodzenia': 'Boże Narodzenie|Рождества|dopełniacz', 'grudnia': 'grudzień|декабря|dopełniacz в дате', 'tego': 'ten|этого|tego dnia = в этот день',
      'rodzina': 'семья', 'spotyka': 'spotykać się|встречается, собирается', 'stole': 'stół|столом|miejscownik: przy stole = за столом',
      'niebie': 'niebo|небе|miejscownik', 'pojawi': 'pojawić się|появится|будущее dk', 'pierwsza': 'pierwszy|первая', 'gwiazdka': 'звёздочка',
      'kolacją': 'kolacja|ужином|narzędnik: przed kolacją = перед ужином', 'dzielą': 'dzielić się|делятся', 'opłatkiem': 'opłatek|облаткой|narzędnik: dzielić się opłatkiem',
      'składają': 'składać|приносят|składać życzenia = поздравлять', 'życzenia': 'życzenie|пожелания, поздравления',
      'tradycyjnie': 'традиционно', 'powinno': 'powinien|должно', 'potraw': 'potrawa|блюд|dopełniacz мн.ч.: dwanaście potraw',
      'je': 'jeść|ест|nie je się mięsa = мясо не едят (безличн.)', 'mięsa': 'mięso|мяса|dopełniacz (после отрицания)',
      'najpopularniejsze': 'najpopularniejszy|самые популярные', 'ryby': 'ryba|рыба, рыбы', 'zwłaszcza': 'особенно', 'karp': 'карп',
      'barszcz': 'борщ (свекольный суп)', 'uszkami': 'uszka|«ушками» (маленькие пельмени с грибами)|narzędnik',
      'pierogi': 'pierogi|вареники', 'kapustą': 'kapusta|капустой|narzędnik', 'grzybami': 'grzyb|грибами|narzędnik мн.ч.',
      'kutia': 'кутья (сладкое блюдо из пшеницы, мака, мёда)', 'rodzin': 'rodzina|семей|dopełniacz мн.ч.', 'zostawia': 'zostawiać|оставляет',
      'wolne': 'wolny|свободное', 'miejsce': 'место', 'niespodziewanego': 'niespodziewany|неожиданного|dopełniacz', 'gościa': 'gość|гостя|dopełniacz',
      'kolacji': 'kolacja|ужина|dopełniacz: po kolacji = после ужина', 'otwierają': 'otwierać|открывают', 'prezenty': 'prezent|подарки',
      'choinki': 'choinka|ёлки|dopełniacz: spod choinki = из-под ёлки', 'dorośli': 'dorosły|взрослые', 'śpiewają': 'śpiewać|поют',
      'kolędy': 'kolęda|рождественские песни (колядки)', 'niektórzy': 'niektóry|некоторые (люди)', 'idą': 'iść|идут',
      'północy': 'północ|полночь|dopełniacz: o północy = в полночь', 'kościoła': 'kościół|костёла, церкви|dopełniacz',
      'pasterkę': 'pasterka|рождественскую полуночную мессу|biernik', 'zwyczaje': 'zwyczaj|обычаи', 'powoli': 'медленно, постепенно',
      'zmieniają': 'zmieniać się|меняются', 'wciąż': 'всё ещё, по-прежнему', 'czasem': 'czas|временем|narzędnik: jest czasem spędzanym… = является временем, проводимым…',
      'spędzanym': 'spędzać|проводимым|причастие, narzędnik', 'najbliższymi': 'najbliżsi|самыми близкими|narzędnik мн.ч.',
    },
    questions: [
      ch('Kiedy zaczyna się kolacja wigilijna?', ['o północy', 'kiedy pojawi się pierwsza gwiazdka', 'po pasterce'], 1, X('read', '«cała rodzina spotyka się przy stole, kiedy na niebie pojawi się pierwsza gwiazdka». В полночь — pasterka, а не ужин.')),
      ch('Ile potraw tradycyjnie powinno być na stole?', ['siedem', 'dwanaście', 'dwadzieścia cztery'], 1, X('read', '«powinno być dwanaście potraw». 24 — это дата (24 grudnia), ловушка.')),
      tf('W Wigilię tradycyjnie je się mięso.', false, X('read', '«Nie je się mięsa» — безличная форма: мясо не едят.')),
      tf('Wolne miejsce przy stole jest dla niespodziewanego gościa.', true, X('read', '«zostawia też jedno wolne miejsce przy stole dla niespodziewanego gościa».')),
      ch('Co to jest pasterka?', ['kolacja wigilijna', 'msza w kościele o północy', 'prezent pod choinką'], 1, X('read', '«idą o północy do kościoła na pasterkę» — значение выводится из контекста.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a05', level: 'B1', after: 8, lesson: 'l09', topic: 'Podróże i transport',
    title: 'Po Polsce pociągiem',
    text: `Coraz więcej turystów odkrywa, że po Polsce można wygodnie podróżować pociągiem. Szybkie pociągi łączą największe miasta, a podróż z Warszawy do Krakowa trwa niewiele ponad dwie godziny. To często szybciej niż samochodem, bo nie trzeba stać w korkach ani szukać parkingu.

Bilety najlepiej kupować przez internet lub w aplikacji. Im wcześniej się je kupi, tym są tańsze. Studenci mają prawo do zniżki, a małe dzieci często podróżują bezpłatnie. Trzeba jednak pamiętać, że w okresie wakacji i świąt miejsca szybko się kończą.

Pasażerowie najczęściej narzekają na opóźnienia, zwłaszcza zimą. Mimo to kolej pozostaje jednym z najbardziej ekologicznych środków transportu. Jeden pociąg może przewieźć kilkaset osób i produkuje znacznie mniej spalin niż samochody.`,
    gloss: {
      'turystów': 'turysta|туристов|dopełniacz мн.ч.', 'odkrywa': 'odkrywać|открывает (для себя)', 'wygodnie': 'удобно',
      'podróżować': 'путешествовать, ездить', 'pociągiem': 'pociąg|поездом|narzędnik', 'szybkie': 'szybki|быстрые', 'pociągi': 'pociąg|поезда',
      'łączą': 'łączyć|соединяют', 'największe': 'największy|самые большие', 'miasta': 'miasto|города', 'podróż': 'поездка, путешествие',
      'warszawy': 'Warszawa|Варшавы|dopełniacz: z Warszawy', 'krakowa': 'Kraków|Кракова|dopełniacz: do Krakowa', 'trwa': 'trwać|длится',
      'niewiele': 'немного|ненамного|niewiele ponad = чуть больше', 'godziny': 'godzina|часа|2–4 godziny', 'szybciej': 'szybko|быстрее|сравнительная степень',
      'samochodem': 'samochód|на машине|narzędnik', 'stać': 'стоять', 'korkach': 'korek|пробках|miejscownik мн.ч.', 'szukać': 'искать',
      'parkingu': 'parking|парковки|dopełniacz (szukać czego?)', 'bilety': 'bilet|билеты', 'najlepiej': 'dobrze|лучше всего|превосходная степень',
      'kupować': 'покупать', 'internet': 'интернет', 'aplikacji': 'aplikacja|приложении|miejscownik', 'im': 'im|чем|im wcześniej…, tym… = чем раньше…, тем…',
      'wcześniej': 'wcześnie|раньше', 'je': 'one|их|biernik мн.ч. (bilety)', 'kupi': 'kupić|купит|im wcześniej się je kupi = чем раньше их купить',
      'tym': 'tym|тем|im…, tym…', 'tańsze': 'tani|дешевле|сравнительная степень, мн.ч.', 'studenci': 'student|студенты',
      'prawo': 'право', 'zniżki': 'zniżka|скидку|dopełniacz: prawo do zniżki', 'małe': 'mały|маленькие', 'podróżują': 'podróżować|ездят',
      'bezpłatnie': 'бесплатно', 'pamiętać': 'помнить', 'okresie': 'okres|период|miejscownik', 'wakacji': 'wakacje|каникул, отпусков|dopełniacz',
      'świąt': 'święta|праздников|dopełniacz', 'miejsca': 'miejsce|места', 'kończą': 'kończyć się|заканчиваются',
      'pasażerowie': 'pasażer|пассажиры', 'najczęściej': 'często|чаще всего', 'narzekają': 'narzekać|жалуются|narzekać na coś',
      'opóźnienia': 'opóźnienie|опоздания, задержки', 'zwłaszcza': 'особенно', 'kolej': 'железная дорога', 'pozostaje': 'pozostawać|остаётся',
      'jednym': 'jeden|одним|narzędnik: jednym z… = одним из…', 'najbardziej': 'bardzo|наиболее', 'ekologicznych': 'ekologiczny|экологичных|dopełniacz мн.ч.',
      'środków': 'środek|средств|dopełniacz мн.ч.: środek transportu = вид транспорта', 'transportu': 'transport|транспорта',
      'pociąg': 'поезд', 'przewieźć': 'перевезти', 'kilkaset': 'несколько сотен', 'produkuje': 'produkować|производит',
      'znacznie': 'значительно', 'spalin': 'spaliny|выхлопных газов|dopełniacz', 'samochody': 'samochód|автомобили',
    },
    questions: [
      ch('Ile trwa podróż pociągiem z Warszawy do Krakowa?', ['około godziny', 'trochę ponad dwie godziny', 'pięć godzin'], 1, X('read', '«trwa niewiele ponad dwie godziny» — niewiele ponad = чуть больше.')),
      tf('Bilety kupione wcześniej są tańsze.', true, X('read', '«Im wcześniej się je kupi, tym są tańsze».')),
      ch('Dlaczego pociąg bywa szybszy niż samochód?', ['bo jest tańszy', 'bo nie trzeba stać w korkach ani szukać parkingu', 'bo ma więcej miejsc'], 1, X('read', '«bo nie trzeba stać w korkach ani szukać parkingu» — причина после «bo».')),
      ch('Na co najczęściej narzekają pasażerowie?', ['na ceny', 'na opóźnienia', 'na aplikację'], 1, X('read', '«Pasażerowie najczęściej narzekają na opóźnienia».')),
      tf('Według tekstu pociąg jest mniej ekologiczny niż samochód.', false, X('read', '«kolej pozostaje jednym z najbardziej ekologicznych środków transportu… produkuje znacznie mniej spalin».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a06', level: 'B1', after: 10, lesson: 'l10', topic: 'Zdrowie',
    title: 'Lekarz rodzinny, nocna pomoc czy SOR?',
    text: `W Polsce osoby, które mają ubezpieczenie zdrowotne, mogą bezpłatnie korzystać z publicznej służby zdrowia. Pierwszym krokiem jest zawsze lekarz rodzinny. To on bada pacjenta, wystawia recepty i zwolnienia lekarskie, a w razie potrzeby daje skierowanie do specjalisty.

Wielu pacjentów nie wie jednak, gdzie szukać pomocy wieczorem lub w weekend. Wtedy działa nocna i świąteczna opieka zdrowotna. Można tam pójść na przykład z wysoką gorączką albo silnym bólem ucha.

SOR, czyli szpitalny oddział ratunkowy, jest przeznaczony dla osób w stanie zagrożenia życia: po wypadku, z silnym bólem w klatce piersiowej albo z trudnościami w oddychaniu. Lekarze apelują, żeby nie przychodzić tam z przeziębieniem, bo przez to inni pacjenci muszą dłużej czekać. W nagłych sytuacjach trzeba dzwonić pod numer alarmowy 112.`,
    gloss: {
      'lekarz': 'врач', 'rodzinny': 'семейный', 'nocna': 'nocny|ночная', 'pomoc': 'помощь', 'sor': 'SOR|приёмный покой, «скорая» в больнице|szpitalny oddział ratunkowy',
      'ubezpieczenie': 'страховка', 'zdrowotne': 'zdrowotny|медицинское|ubezpieczenie zdrowotne = медстраховка', 'bezpłatnie': 'бесплатно',
      'korzystać': 'пользоваться|пользоваться|korzystać z czegoś', 'publicznej': 'publiczny|государственной, публичной|dopełniacz ж.р.',
      'służby': 'służba|службы|służba zdrowia = здравоохранение', 'zdrowia': 'zdrowie|здоровья|dopełniacz', 'pierwszym': 'pierwszy|первым|narzędnik',
      'krokiem': 'krok|шагом|narzędnik', 'bada': 'badać|осматривает, обследует', 'pacjenta': 'pacjent|пациента|biernik',
      'wystawia': 'wystawiać|выписывает', 'recepty': 'recepta|рецепты', 'zwolnienia': 'zwolnienie|больничные (листы)', 'lekarskie': 'lekarski|врачебные|zwolnienie lekarskie = больничный',
      'razie': 'raz|случае|w razie potrzeby = в случае необходимости', 'potrzeby': 'potrzeba|необходимости|dopełniacz', 'daje': 'dawać|даёт',
      'skierowanie': 'направление', 'specjalisty': 'specjalista|специалисту|dopełniacz: do specjalisty', 'pacjentów': 'pacjent|пациентов|dopełniacz мн.ч.',
      'szukać': 'искать', 'pomocy': 'pomoc|помощи|dopełniacz', 'weekend': 'выходные', 'działa': 'działać|работает, действует',
      'świąteczna': 'świąteczny|праздничная', 'opieka': 'забота, помощь|помощь|opieka zdrowotna = медицинская помощь', 'zdrowotna': 'zdrowotny|медицинская',
      'pójść': 'пойти', 'przykład': 'пример|пример|na przykład = например', 'wysoką': 'wysoki|высокой|narzędnik ж.р.', 'gorączką': 'gorączka|температурой, жаром|narzędnik: z gorączką',
      'silnym': 'silny|сильной|narzędnik', 'bólem': 'ból|болью|narzędnik', 'ucha': 'ucho|уха|dopełniacz', 'szpitalny': 'больничный',
      'oddział': 'отделение', 'ratunkowy': 'спасательный, неотложный', 'przeznaczony': 'предназначен', 'stanie': 'stan|состоянии|miejscownik',
      'zagrożenia': 'zagrożenie|угрозы|stan zagrożenia życia = угроза жизни', 'życia': 'życie|жизни|dopełniacz', 'wypadku': 'wypadek|аварии, несчастного случая|miejscownik',
      'klatce': 'klatka|клетке|w klatce piersiowej = в грудной клетке', 'piersiowej': 'piersiowy|грудной', 'trudnościami': 'trudność|трудностями|narzędnik мн.ч.',
      'oddychaniu': 'oddychanie|дыхании|miejscownik', 'lekarze': 'lekarz|врачи', 'apelują': 'apelować|призывают', 'przychodzić': 'приходить',
      'przeziębieniem': 'przeziębienie|простудой|narzędnik', 'inni': 'inny|другие|мужско-личн.', 'pacjenci': 'pacjent|пациенты',
      'dłużej': 'długo|дольше', 'czekać': 'ждать', 'nagłych': 'nagły|внезапных, экстренных|miejscownik мн.ч.', 'sytuacjach': 'sytuacja|ситуациях|miejscownik мн.ч.',
      'dzwonić': 'звонить', 'numer': 'номер', 'alarmowy': 'экстренный, аварийный',
    },
    questions: [
      ch('Do kogo trzeba iść najpierw?', ['do specjalisty', 'do lekarza rodzinnego', 'na SOR'], 1, X('read', '«Pierwszym krokiem jest zawsze lekarz rodzinny».')),
      tf('Lekarz rodzinny może wystawić zwolnienie lekarskie.', true, X('read', '«wystawia recepty i zwolnienia lekarskie».')),
      ch('Gdzie iść w niedzielę z wysoką gorączką?', ['na nocną i świąteczną opiekę zdrowotną', 'na SOR', 'do apteki po skierowanie'], 0, X('read', '«w weekend… działa nocna i świąteczna opieka zdrowotna… z wysoką gorączką». SOR — только при угрозе жизни.')),
      tf('Z przeziębieniem warto iść na SOR.', false, X('read', '«Lekarze apelują, żeby nie przychodzić tam z przeziębieniem».')),
      ch('Jaki numer jest numerem alarmowym?', ['997', '112', '999'], 1, X('read', '«trzeba dzwonić pod numer alarmowy 112».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a07', level: 'B1+', after: 14, lesson: 'l15', topic: 'Edukacja i technologia',
    title: 'Smartfon w szkole — zakazać czy pozwolić?',
    text: `Czy uczniowie powinni korzystać ze smartfonów w szkole? To pytanie od lat wywołuje gorące dyskusje wśród rodziców i nauczycieli. W niektórych krajach telefony w szkołach są już całkowicie zakazane, a w Polsce coraz więcej szkół wprowadza własne regulaminy.

Zwolennicy zakazu podkreślają, że telefony rozpraszają uczniów i utrudniają koncentrację. Zauważają też, że dzieci na przerwach zamiast rozmawiać, wpatrują się w ekrany. Przeciwnicy odpowiadają, że smartfon może być przydatnym narzędziem do nauki, na przykład do szukania informacji czy nauki języków. Ich zdaniem szkoła powinna uczyć mądrego korzystania z technologii, a nie udawać, że jej nie ma.

Wielu ekspertów proponuje rozwiązanie pośrednie: telefony w szafkach podczas lekcji, ale z możliwością użycia ich na zajęciach, jeśli nauczyciel uzna to za potrzebne.`,
    gloss: {
      'smartfon': 'смартфон', 'szkole': 'szkoła|школе|miejscownik', 'zakazać': 'запретить', 'pozwolić': 'разрешить',
      'uczniowie': 'uczeń|ученики', 'powinni': 'powinien|должны|мн.ч. мужско-личн.', 'korzystać': 'пользоваться|пользоваться|korzystać z czegoś',
      'smartfonów': 'smartfon|смартфонов|dopełniacz мн.ч.', 'pytanie': 'вопрос', 'wywołuje': 'wywoływać|вызывает', 'gorące': 'gorący|горячие',
      'dyskusje': 'dyskusja|дискуссии', 'rodziców': 'rodzice|родителей|dopełniacz', 'nauczycieli': 'nauczyciel|учителей|dopełniacz мн.ч.',
      'niektórych': 'niektóry|некоторых|miejscownik мн.ч.', 'krajach': 'kraj|странах|miejscownik мн.ч.', 'telefony': 'telefon|телефоны',
      'szkołach': 'szkoła|школах|miejscownik мн.ч.', 'całkowicie': 'полностью', 'zakazane': 'zakazany|запрещены', 'szkół': 'szkoła|школ|dopełniacz мн.ч.',
      'wprowadza': 'wprowadzać|вводит', 'własne': 'własny|собственные', 'regulaminy': 'regulamin|правила, регламенты',
      'zwolennicy': 'zwolennik|сторонники', 'zakazu': 'zakaz|запрета|dopełniacz', 'podkreślają': 'podkreślać|подчёркивают',
      'rozpraszają': 'rozpraszać|отвлекают', 'uczniów': 'uczeń|учеников|biernik мужско-личн. = dopełniacz', 'utrudniają': 'utrudniać|затрудняют',
      'koncentrację': 'koncentracja|концентрацию|biernik', 'zauważają': 'zauważać|замечают', 'przerwach': 'przerwa|переменах|miejscownik мн.ч.',
      'rozmawiać': 'разговаривать', 'wpatrują': 'wpatrywać się|всматриваются, «залипают»|wpatrywać się w coś', 'ekrany': 'ekran|экраны',
      'przeciwnicy': 'przeciwnik|противники', 'odpowiadają': 'odpowiadać|отвечают', 'przydatnym': 'przydatny|полезным|narzędnik',
      'narzędziem': 'narzędzie|инструментом|narzędnik', 'nauki': 'nauka|учёбы|dopełniacz', 'przykład': 'przykład|пример|na przykład = например',
      'szukania': 'szukanie|поиска|dopełniacz', 'informacji': 'informacja|информации|dopełniacz', 'języków': 'język|языков|dopełniacz мн.ч.',
      'zdaniem': 'zdanie|мнению|ich zdaniem = по их мнению', 'szkoła': 'школа', 'powinna': 'powinien|должна', 'uczyć': 'учить',
      'mądrego': 'mądry|разумного|dopełniacz', 'korzystania': 'korzystanie|использования|dopełniacz', 'technologii': 'technologia|технологий|dopełniacz',
      'udawać': 'притворяться, делать вид', 'jej': 'ona|её|dopełniacz: że jej nie ma = что её нет', 'ekspertów': 'ekspert|экспертов|dopełniacz мн.ч.',
      'proponuje': 'proponować|предлагает', 'rozwiązanie': 'решение', 'pośrednie': 'pośredni|промежуточное, компромиссное',
      'szafkach': 'szafka|шкафчиках|miejscownik мн.ч.', 'lekcji': 'lekcja|уроков|dopełniacz мн.ч.: podczas lekcji', 'możliwością': 'możliwość|возможностью|narzędnik',
      'użycia': 'użycie|использования|dopełniacz', 'ich': 'one|их|dopełniacz (telefony)', 'zajęciach': 'zajęcia|занятиях|miejscownik',
      'nauczyciel': 'учитель', 'uzna': 'uznać|сочтёт|uzna to za potrzebne = сочтёт это нужным', 'potrzebne': 'potrzebny|нужным',
    },
    questions: [
      ch('O czym jest tekst?', ['o cenach smartfonów', 'o korzystaniu z telefonów w szkole', 'o nowych aplikacjach'], 1, X('read', 'Тема задана первым предложением-вопросом: «Czy uczniowie powinni korzystać ze smartfonów w szkole?».')),
      tf('W Polsce wszystkie szkoły mają ten sam zakaz.', false, X('read', '«coraz więcej szkół wprowadza własne regulaminy» — у каждой школы свои правила.')),
      ch('Jaki argument mają zwolennicy zakazu?', ['telefony są drogie', 'telefony rozpraszają uczniów', 'telefony są niebezpieczne'], 1, X('read', '«Zwolennicy zakazu podkreślają, że telefony rozpraszają uczniów». Zwolennik = сторонник.')),
      ch('Co myślą przeciwnicy zakazu?', ['że szkoła powinna uczyć mądrego korzystania z technologii', 'że telefony są nudne', 'że nauczyciele nie znają technologii'], 0, X('read', '«Ich zdaniem szkoła powinna uczyć mądrego korzystania z technologii». Przeciwnik = противник.')),
      ch('Jakie rozwiązanie proponują eksperci?', ['całkowity zakaz', 'pełną swobodę', 'telefony w szafkach, ale użycie na lekcji, gdy nauczyciel uzna to za potrzebne'], 2, X('read', '«rozwiązanie pośrednie» = компромисс: ни полный запрет, ни полная свобода.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a08', level: 'B1+', after: 16, lesson: 'l17', topic: 'Czas wolny i sport',
    title: 'Biegam, więc jestem',
    text: `Jeszcze dwadzieścia lat temu biegacz w parku budził zdziwienie. Dziś w każdym większym mieście w weekend można spotkać setki osób w sportowych butach. Bieganie stało się w Polsce jednym z najpopularniejszych sposobów spędzania wolnego czasu.

Dlaczego? Przede wszystkim jest tanie i nie wymaga specjalnych umiejętności. Wystarczą wygodne buty i odrobina motywacji. Biegając regularnie, poprawiamy kondycję, obniżamy poziom stresu i lepiej śpimy. Coraz popularniejsze są też amatorskie biegi uliczne, w których bierze udział nawet kilkadziesiąt tysięcy osób.

Lekarze ostrzegają jednak, żeby nie przesadzać. Początkujący biegacze często chcą zbyt szybko osiągnąć dobre wyniki i nabawiają się kontuzji. Zaczynając przygodę z bieganiem, warto łączyć marsz z truchtem i stopniowo wydłużać dystans. Najważniejsze jest, żeby ruch sprawiał przyjemność, a nie stał się kolejnym obowiązkiem.`,
    gloss: {
      'biegam': 'biegać|бегаю', 'jestem': 'być|существую, есть|«Biegam, więc jestem» — игра с «Мыслю, следовательно, существую»',
      'temu': 'temu|назад|dwadzieścia lat temu = двадцать лет назад', 'biegacz': 'бегун', 'parku': 'park|парке|miejscownik',
      'budził': 'budzić|вызывал (будил)|budzić zdziwienie = вызывать удивление', 'zdziwienie': 'удивление', 'każdym': 'każdy|каждом|miejscownik',
      'większym': 'większy|большем, крупном|miejscownik', 'mieście': 'miasto|городе|miejscownik', 'weekend': 'выходные', 'spotkać': 'встретить',
      'setki': 'setka|сотни', 'sportowych': 'sportowy|спортивных|miejscownik мн.ч.', 'butach': 'but|обуви, ботинках|miejscownik мн.ч.: w butach',
      'bieganie': 'бег (занятие)|бег|отглагольное существительное от biegać', 'stało': 'stać się|стало|bieganie stało się = бег стал',
      'jednym': 'jeden|одним|jednym z… = одним из…', 'najpopularniejszych': 'najpopularniejszy|самых популярных|dopełniacz мн.ч.',
      'sposobów': 'sposób|способов|dopełniacz мн.ч.', 'spędzania': 'spędzanie|проведения|dopełniacz', 'wolnego': 'wolny|свободного', 'czasu': 'czas|времени|dopełniacz',
      'tanie': 'tani|дешёвое', 'wymaga': 'wymagać|требует|wymagać czegoś (+ dopełniacz)', 'specjalnych': 'specjalny|специальных|dopełniacz мн.ч.',
      'umiejętności': 'umiejętność|навыков, умений|dopełniacz мн.ч.', 'wystarczą': 'wystarczyć|достаточно (будет)', 'wygodne': 'wygodny|удобные',
      'buty': 'but|обувь, ботинки', 'odrobina': 'чуточка, немного', 'motywacji': 'motywacja|мотивации|dopełniacz',
      'biegając': 'biegać|бегая|деепричастие -ąc', 'regularnie': 'регулярно', 'poprawiamy': 'poprawiać|улучшаем', 'kondycję': 'kondycja|физическую форму|biernik',
      'obniżamy': 'obniżać|снижаем', 'poziom': 'уровень', 'stresu': 'stres|стресса|dopełniacz', 'lepiej': 'dobrze|лучше', 'śpimy': 'spać|спим',
      'popularniejsze': 'popularny|популярнее|сравнительная степень', 'amatorskie': 'amatorski|любительские', 'biegi': 'bieg|забеги',
      'uliczne': 'uliczny|уличные', 'bierze': 'brać|берёт|brać udział = принимать участие', 'udział': 'участие',
      'kilkadziesiąt': 'несколько десятков', 'tysięcy': 'tysiąc|тысяч|dopełniacz мн.ч.', 'lekarze': 'lekarz|врачи',
      'ostrzegają': 'ostrzegać|предупреждают', 'przesadzać': 'перебарщивать, преувеличивать', 'początkujący': 'начинающие',
      'biegacze': 'biegacz|бегуны', 'osiągnąć': 'достичь', 'dobre': 'dobry|хорошие', 'wyniki': 'wynik|результаты',
      'nabawiają': 'nabawić się|получают, «зарабатывают» (болезнь, травму)', 'kontuzji': 'kontuzja|травм|dopełniacz: nabawić się kontuzji',
      'zaczynając': 'zaczynać|начиная|деепричастие -ąc', 'przygodę': 'przygoda|приключение|biernik', 'bieganiem': 'bieganie|бегом|narzędnik',
      'łączyć': 'совмещать, соединять', 'marsz': 'марш, ходьба', 'truchtem': 'trucht|лёгкой трусцой|narzędnik',
      'stopniowo': 'постепенно', 'wydłużać': 'удлинять, увеличивать', 'dystans': 'дистанция', 'najważniejsze': 'najważniejszy|самое важное',
      'ruch': 'движение', 'sprawiał': 'sprawiać|доставлял|форма на -ł после żeby; sprawiać przyjemność = доставлять удовольствие',
      'przyjemność': 'удовольствие', 'stał': 'stać się|стал|после żeby: żeby nie stał się = чтобы не стал', 'kolejnym': 'kolejny|очередной|narzędnik',
      'obowiązkiem': 'obowiązek|обязанностью|narzędnik',
    },
    questions: [
      tf('Dwadzieścia lat temu bieganie w parku było czymś zwyczajnym.', false, X('read', '«biegacz w parku budził zdziwienie» — вызывал удивление, значит было необычным.')),
      ch('Dlaczego bieganie jest tak popularne?', ['bo jest tanie i nie wymaga specjalnych umiejętności', 'bo jest modne w telewizji', 'bo lekarze każą biegać'], 0, X('read', '«Przede wszystkim jest tanie i nie wymaga specjalnych umiejętności».')),
      ch('Którego efektu biegania NIE ma w tekście?', ['lepszy sen', 'mniej stresu', 'lepsza pamięć'], 2, X('read', 'В тексте: kondycja, poziom stresu, lepiej śpimy. Про память ничего нет — проверяйте каждое слово варианта.')),
      ch('Jaki błąd popełniają początkujący biegacze?', ['biegają za wolno', 'chcą za szybko osiągnąć dobre wyniki', 'nie kupują butów'], 1, X('read', '«chcą zbyt szybko osiągnąć dobre wyniki» — zbyt = za (слишком).')),
      ch('Co warto robić na początku?', ['biegać codziennie maraton', 'łączyć marsz z truchtem', 'biegać tylko zimą'], 1, X('read', '«warto łączyć marsz z truchtem i stopniowo wydłużać dystans».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a09', level: 'A2+', after: 1, lesson: 'l02', topic: 'Zakupy i jedzenie',
    title: 'Sobota na targu',
    text: `W każdą sobotę rano pani Krystyna idzie na targ. Mówi, że tam warzywa i owoce są świeższe i smaczniejsze niż w supermarkecie. Kupuje zwykle kilogram ziemniaków, pęczek marchewki, dwie główki sałaty i trochę truskawek, jeśli jest sezon.

– Lubię rozmawiać ze sprzedawcami. Znam ich od lat i wiem, że sprzedają produkty z własnych gospodarstw – opowiada. – Czasem pani przy stoisku z serami daje mi spróbować nowego twarogu.

Na targu nie zawsze można płacić kartą, dlatego warto mieć przy sobie gotówkę. Ceny są podobne jak w sklepie, ale pod koniec dnia sprzedawcy często dają rabat. Pani Krystyna wraca do domu z pełną torbą i dobrym humorem.`,
    gloss: {
      'sobota': 'суббота', 'targu': 'targ|рынке|miejscownik: na targu = на рынке', 'każdą': 'każdy|каждую|biernik ж.р.: w każdą sobotę = каждую субботу',
      'sobotę': 'sobota|субботу|biernik: w sobotę = в субботу', 'pani': 'pani|госпожа; пани (вежливо о женщине)', 'krystyna': 'Krystyna|Кристина (имя)',
      'idzie': 'iść|идёт', 'targ': 'рынок', 'warzywa': 'warzywo|овощи', 'owoce': 'owoc|фрукты',
      'świeższe': 'świeży|свежее|сравнительная степень, мн.ч.', 'smaczniejsze': 'smaczny|вкуснее|сравнительная степень, мн.ч.',
      'supermarkecie': 'supermarket|супермаркете|miejscownik', 'kupuje': 'kupować|покупает', 'zwykle': 'обычно', 'kilogram': 'килограмм|килограмм|kilogram + dopełniacz',
      'ziemniaków': 'ziemniak|картошки|dopełniacz мн.ч. после kilogram', 'pęczek': 'пучок', 'marchewki': 'marchewka|морковки|dopełniacz',
      'główki': 'główka|кочана|dwie główki sałaty = два кочана салата', 'sałaty': 'sałata|салата|dopełniacz', 'trochę': 'немного|немного|+ dopełniacz',
      'truskawek': 'truskawka|клубники|dopełniacz мн.ч.', 'sezon': 'сезон', 'lubię': 'lubić|люблю', 'rozmawiać': 'разговаривать',
      'sprzedawcami': 'sprzedawca|продавцами|narzędnik мн.ч.: rozmawiać z kimś', 'znam': 'znać|знаю (кого-то)', 'wiem': 'wiedzieć|знаю (что-то)',
      'sprzedają': 'sprzedawać|продают', 'produkty': 'produkt|продукты', 'własnych': 'własny|собственных|dopełniacz мн.ч.',
      'gospodarstw': 'gospodarstwo|хозяйств, ферм|dopełniacz мн.ч.', 'opowiada': 'opowiadać|рассказывает',
      'stoisku': 'stoisko|прилавке|miejscownik: przy stoisku = у прилавка', 'serami': 'ser|сырами|narzędnik мн.ч.', 'daje': 'dawać|даёт',
      'spróbować': 'попробовать|попробовать|+ dopełniacz', 'nowego': 'nowy|нового|dopełniacz', 'twarogu': 'twaróg|творога|dopełniacz',
      'płacić': 'платить', 'kartą': 'karta|картой|narzędnik: płacić kartą', 'mieć': 'mieć|иметь|mieć przy sobie = иметь при себе',
      'gotówkę': 'gotówka|наличные|biernik', 'ceny': 'cena|цены', 'podobne': 'podobny|похожие', 'sklepie': 'sklep|магазине|miejscownik',
      'koniec': 'конец|конец|pod koniec dnia = под конец дня', 'sprzedawcy': 'sprzedawca|продавцы', 'dają': 'dawać|дают', 'rabat': 'скидка',
      'wraca': 'wracać|возвращается', 'domu': 'dom|дом|dopełniacz: do domu = домой', 'pełną': 'pełny|полной|narzędnik ж.р.',
      'torbą': 'torba|сумкой|narzędnik', 'dobrym': 'dobry|хорошим|narzędnik', 'humorem': 'humor|настроением|narzędnik: z dobrym humorem = в хорошем настроении',
    },
    questions: [
      tf('Pani Krystyna chodzi na targ w niedzielę.', false, X('read', '«W każdą sobotę rano» — sobota (суббота), а не niedziela (воскресенье).')),
      ch('Dlaczego pani Krystyna woli targ niż supermarket?', ['bo jest taniej', 'bo warzywa i owoce są świeższe i smaczniejsze', 'bo jest bliżej domu'], 1, X('read', '«tam warzywa i owoce są świeższe i smaczniejsze niż w supermarkecie». Цены, наоборот, «podobne».')),
      ch('Co kupuje tylko wtedy, gdy jest sezon?', ['ziemniaki', 'sałatę', 'truskawki'], 2, X('read', '«trochę truskawek, jeśli jest sezon» — условие относится только к клубнике.')),
      tf('Na targu zawsze można zapłacić kartą.', false, X('read', '«Na targu nie zawsze można płacić kartą» — nie zawsze = не всегда.')),
      ch('Kiedy sprzedawcy często dają rabat?', ['rano', 'pod koniec dnia', 'w niedzielę'], 1, X('read', '«pod koniec dnia sprzedawcy często dają rabat».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a10', level: 'A2+', after: 6, lesson: 'l07', topic: 'Praca',
    title: 'Pierwszy dzień w nowej pracy',
    text: `Kiedy Tomek zaczynał pracę w dużej firmie logistycznej, bardzo się denerwował. W nocy prawie nie spał, a rano trzy razy sprawdzał, czy zabrał wszystkie dokumenty. Do biura przyjechał pół godziny za wcześnie.

Na szczęście wszyscy byli bardzo mili. Kierowniczka oprowadziła go po firmie i przedstawiła zespołowi. Potem przez dwie godziny uczył się obsługiwać nowy program. Kiedy w końcu zrozumiał, jak działa system, poczuł ogromną ulgę.

Najtrudniejszy moment przyszedł po obiedzie. Tomek miał zadzwonić do klienta, który od tygodnia czekał na przesyłkę. Klient był zdenerwowany i mówił bardzo szybko. Tomek spokojnie go wysłuchał, przeprosił i obiecał, że wyjaśni sprawę do jutra. Wieczorem wrócił do domu zmęczony, ale dumny z siebie.`,
    gloss: {
      'nowej': 'nowy|новой|miejscownik ж.р.', 'pracy': 'praca|работе|miejscownik: w pracy', 'tomek': 'Tomek|Томек (уменьш. от Tomasz)',
      'zaczynał': 'zaczynać|начинал|ndk: процесс начала', 'pracę': 'praca|работу|biernik', 'dużej': 'duży|большой|miejscownik ж.р.',
      'firmie': 'firma|фирме, компании|miejscownik', 'logistycznej': 'logistyczny|логистической|miejscownik ж.р.',
      'denerwował': 'denerwować się|нервничал|ndk, прош. вр.', 'nocy': 'noc|ночь|miejscownik: w nocy = ночью', 'spał': 'spać|спал',
      'sprawdzał': 'sprawdzać|проверял|ndk: повторяющееся действие (trzy razy)', 'zabrał': 'zabrać|взял (с собой)|dk',
      'wszystkie': 'wszystek|все|мн.ч. (не о мужчинах)', 'dokumenty': 'dokument|документы', 'biura': 'biuro|офиса|dopełniacz: do biura',
      'przyjechał': 'przyjechać|приехал|dk', 'pół': 'половина|пол-|pół godziny = полчаса', 'godziny': 'godzina|часа|dopełniacz',
      'wcześnie': 'рано|рано|za wcześnie = слишком рано', 'szczęście': 'szczęście|счастье|na szczęście = к счастью', 'mili': 'miły|милые|мн.ч. мужско-личн.',
      'kierowniczka': 'руководительница', 'oprowadziła': 'oprowadzić|провела (показала)|oprowadzić kogoś po firmie = провести экскурсию по фирме',
      'przedstawiła': 'przedstawić|представила|przedstawić kogoś komuś', 'zespołowi': 'zespół|коллективу|celownik',
      'uczył': 'uczyć się|учился|ndk: процесс (przez dwie godziny)', 'obsługiwać': 'обслуживать, работать с (программой)', 'nowy': 'новый',
      'program': 'программа', 'końcu': 'koniec|конце|w końcu = наконец', 'zrozumiał': 'zrozumieć|понял|dk: результат',
      'działa': 'działać|работает, действует', 'system': 'система', 'poczuł': 'poczuć|почувствовал|dk', 'ogromną': 'ogromny|огромное|biernik ж.р.',
      'ulgę': 'ulga|облегчение|biernik', 'najtrudniejszy': 'najtrudniejszy|самый трудный|превосходная степень', 'moment': 'момент',
      'przyszedł': 'przyjść|пришёл, наступил|dk', 'obiedzie': 'obiad|обеда|miejscownik: po obiedzie = после обеда',
      'miał': 'mieć|должен был|miał zadzwonić = должен был позвонить', 'zadzwonić': 'позвонить', 'klienta': 'klient|клиенту|dopełniacz: zadzwonić do klienta',
      'tygodnia': 'tydzień|недели|dopełniacz: od tygodnia = уже неделю', 'czekał': 'czekać|ждал', 'przesyłkę': 'przesyłka|посылку, отправление|biernik: czekać na coś',
      'klient': 'клиент', 'zdenerwowany': 'раздражённый, взволнованный', 'mówił': 'mówić|говорил', 'spokojnie': 'спокойно',
      'wysłuchał': 'wysłuchać|выслушал|dk', 'przeprosił': 'przeprosić|извинился|dk', 'obiecał': 'obiecać|пообещал|dk',
      'wyjaśni': 'wyjaśnić|выяснит, объяснит|будущее dk', 'sprawę': 'sprawa|дело, вопрос|biernik', 'jutra': 'jutro|завтра|dopełniacz: do jutra = до завтра',
      'wrócił': 'wrócić|вернулся|dk', 'domu': 'dom|дом|dopełniacz: do domu = домой', 'zmęczony': 'уставший', 'dumny': 'гордый|гордый|dumny z siebie = доволен собой',
    },
    questions: [
      ch('Jak czuł się Tomek przed pierwszym dniem pracy?', ['był spokojny', 'bardzo się denerwował', 'był zły'], 1, X('read', '«bardzo się denerwował… W nocy prawie nie spał».')),
      tf('Tomek spóźnił się do pracy.', false, X('read', '«przyjechał pół godziny za wcześnie» — za wcześnie = слишком рано, а не опоздал.')),
      ch('Co Tomek robił przez dwie godziny?', ['rozmawiał z klientami', 'uczył się obsługiwać nowy program', 'jadł obiad'], 1, X('read', '«przez dwie godziny uczył się obsługiwać nowy program».')),
      ch('Dlaczego klient był zdenerwowany?', ['bo Tomek był niemiły', 'bo od tygodnia czekał na przesyłkę', 'bo program nie działał'], 1, X('read', '«klienta, który od tygodnia czekał na przesyłkę».')),
      tf('Wieczorem Tomek był z siebie zadowolony.', true, X('read', '«zmęczony, ale dumny z siebie» — dumny z siebie ≈ zadowolony z siebie.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a11', level: 'B1', after: 10, lesson: 'l11', topic: 'Technologia',
    title: 'Gdyby nie było internetu…',
    text: `Wyobraź sobie, że jutro rano budzisz się, a internet przestał działać. Jak wyglądałby twój dzień? Zapytaliśmy o to kilku mieszkańców Gdańska.

– Pewnie bym się zgubiła – śmieje się Agnieszka, studentka. – Nie znam miasta bez nawigacji w telefonie. Musiałabym kupić papierową mapę albo pytać ludzi o drogę.

Pan Henryk, emeryt, nie widzi problemu. – Gdyby nie było internetu, czytałbym gazety tak jak kiedyś i dzwoniłbym do wnuków na telefon stacjonarny. Może nawet częściej byśmy się widywali.

Najbardziej zmartwiony jest Michał, który prowadzi sklep internetowy. – Gdybym nie miał internetu, straciłbym wszystkich klientów w jeden dzień. Musiałbym otworzyć prawdziwy sklep i zacząć wszystko od nowa.`,
    gloss: {
      'internetu': 'internet|интернета|dopełniacz (после отрицания: nie było internetu)', 'wyobraź': 'wyobrazić sobie|представь себе|императив',
      'budzisz': 'budzić się|просыпаешься', 'internet': 'интернет', 'przestał': 'przestać|перестал|przestał działać = перестал работать',
      'działać': 'работать, действовать', 'wyglądałby': 'wyglądać|выглядел бы|сослагательное наклонение', 'twój': 'твой',
      'zapytaliśmy': 'zapytać|(мы) спросили|zapytać kogoś o coś', 'mieszkańców': 'mieszkaniec|жителей|biernik мужско-личн. = dopełniacz',
      'gdańska': 'Gdańsk|Гданьска|dopełniacz', 'pewnie': 'наверное', 'bym': 'by|бы|ja bym = я бы (подвижное окончание)',
      'zgubiła': 'zgubić się|заблудилась|bym się zgubiła = я бы заблудилась', 'śmieje': 'śmiać się|смеётся', 'agnieszka': 'Agnieszka|Агнешка (имя)',
      'studentka': 'студентка', 'znam': 'znać|знаю', 'miasta': 'miasto|города|dopełniacz (после отрицания)', 'nawigacji': 'nawigacja|навигации|dopełniacz: bez nawigacji',
      'telefonie': 'telefon|телефоне|miejscownik', 'musiałabym': 'musieć|мне пришлось бы|сослагательное, ж.р.', 'kupić': 'купить',
      'papierową': 'papierowy|бумажную|biernik ж.р.', 'mapę': 'mapa|карту|biernik', 'pytać': 'спрашивать', 'drogę': 'droga|дорогу|biernik: pytać o drogę = спрашивать дорогу',
      'pan': 'pan|господин; пан', 'henryk': 'Henryk|Хенрик (имя)', 'emeryt': 'пенсионер', 'widzi': 'widzieć|видит', 'problemu': 'problem|проблемы|dopełniacz (после отрицания)',
      'było': 'być|было|nie było internetu = не было интернета', 'czytałbym': 'czytać|читал бы|сослагательное, м.р.', 'gazety': 'gazeta|газеты',
      'kiedyś': 'когда-то, раньше', 'dzwoniłbym': 'dzwonić|звонил бы|сослагательное', 'wnuków': 'wnuk|внукам|dopełniacz: do wnuków',
      'telefon': 'телефон', 'stacjonarny': 'стационарный|домашний (телефон)', 'częściej': 'często|чаще', 'byśmy': 'by|бы (мы)|byśmy się widywali = мы бы виделись',
      'widywali': 'widywać się|виделись (регулярно)', 'najbardziej': 'bardzo|больше всего', 'zmartwiony': 'обеспокоенный, огорчённый',
      'michał': 'Michał|Михал (имя)', 'prowadzi': 'prowadzić|ведёт, управляет|prowadzić sklep = держать магазин', 'sklep': 'магазин',
      'internetowy': 'интернетовый|интернет-|sklep internetowy = интернет-магазин', 'gdybym': 'gdyby|если бы я', 'miał': 'mieć|имел|nie miał = не имел бы (после gdybym)',
      'straciłbym': 'stracić|потерял бы|сослагательное', 'wszystkich': 'wszyscy|всех|biernik мужско-личн.', 'klientów': 'klient|клиентов',
      'musiałbym': 'musieć|мне пришлось бы|сослагательное, м.р.', 'otworzyć': 'открыть', 'prawdziwy': 'настоящий', 'zacząć': 'начать',
      'nowa': 'nowy|нового|od nowa = заново',
    },
    questions: [
      ch('Kogo zapytano o życie bez internetu?', ['mieszkańców Gdańska', 'turystów', 'polityków'], 0, X('read', '«Zapytaliśmy o to kilku mieszkańców Gdańska».')),
      ch('Jaki problem miałaby Agnieszka?', ['nie mogłaby studiować', 'zgubiłaby się w mieście', 'nie miałaby pieniędzy'], 1, X('read', '«Pewnie bym się zgubiła… Nie znam miasta bez nawigacji».')),
      tf('Pan Henryk bardzo boi się życia bez internetu.', false, X('read', '«Pan Henryk… nie widzi problemu».')),
      ch('Co robiłby pan Henryk bez internetu?', ['grałby w gry', 'czytałby gazety i dzwonił do wnuków', 'pisałby listy'], 1, X('read', '«czytałbym gazety tak jak kiedyś i dzwoniłbym do wnuków».')),
      ch('Dlaczego Michał jest najbardziej zmartwiony?', ['bo prowadzi sklep internetowy', 'bo jest studentem', 'bo nie ma telefonu'], 0, X('read', '«Michał, który prowadzi sklep internetowy… straciłbym wszystkich klientów».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a12', level: 'B1', after: 11, lesson: 'l12', topic: 'Podróże',
    title: 'Morze czy góry?',
    text: `Co roku latem Polacy zadają sobie to samo pytanie: jechać nad morze czy w góry? Obie opcje mają swoich fanów.

Bałtyk przyciąga przede wszystkim rodziny z dziećmi. Plaże są szerokie i piaszczyste, a woda – choć zimniejsza niż w Chorwacji czy we Włoszech – w upalne dni daje przyjemne ochłodzenie. Minusem są tłumy i ceny, które w lipcu i sierpniu są najwyższe w roku. Poza tym pogoda nad morzem bywa kapryśna.

Góry częściej wybierają osoby aktywne. Tatry są najwyższymi górami w Polsce, ale szlaki bywają tam bardzo zatłoczone. Spokojniej jest w Bieszczadach, gdzie można spędzić cały dzień na szlaku i nie spotkać prawie nikogo. Wieczorem warto spróbować regionalnej kuchni, na przykład oscypka – wędzonego sera z owczego mleka.`,
    gloss: {
      'morze': 'море|море|nad morze = на море (куда)', 'góry': 'góra|горы|w góry = в горы (куда)', 'zadają': 'zadawać|задают|zadawać pytanie = задавать вопрос',
      'samo': 'sam|то же самое|to samo = то же самое', 'pytanie': 'вопрос', 'jechać': 'ехать', 'obie': 'oba|обе', 'opcje': 'opcja|варианты',
      'swoich': 'swój|своих|biernik мн.ч.', 'fanów': 'fan|поклонников|biernik мужско-личн.', 'bałtyk': 'Балтийское море',
      'przyciąga': 'przyciągać|привлекает', 'rodziny': 'rodzina|семьи', 'dziećmi': 'dziecko|детьми|narzędnik мн.ч. (исключение)',
      'plaże': 'plaża|пляжи', 'szerokie': 'szeroki|широкие', 'piaszczyste': 'piaszczysty|песчаные', 'woda': 'вода',
      'zimniejsza': 'zimny|холоднее|сравнительная степень, ж.р.', 'chorwacji': 'Chorwacja|Хорватии|miejscownik',
      'włoszech': 'Włochy|Италии|miejscownik: we Włoszech', 'upalne': 'upalny|жаркие', 'dni': 'dzień|дни', 'daje': 'dawać|даёт',
      'przyjemne': 'przyjemny|приятное', 'ochłodzenie': 'охлаждение, прохлада', 'minusem': 'minus|минусом|narzędnik: minusem są… = минус в том, что…',
      'tłumy': 'tłum|толпы', 'ceny': 'cena|цены', 'lipcu': 'lipiec|июле|miejscownik', 'sierpniu': 'sierpień|августе|miejscownik',
      'najwyższe': 'najwyższy|самые высокие|превосходная степень', 'poza': 'кроме|кроме|poza tym = кроме того', 'pogoda': 'погода',
      'morzem': 'morze|морем|narzędnik: nad morzem = на море (где)', 'bywa': 'bywać|бывает', 'kapryśna': 'kapryśny|капризная, переменчивая',
      'częściej': 'często|чаще', 'wybierają': 'wybierać|выбирают', 'aktywne': 'aktywny|активные', 'tatry': 'Tatry|Татры (горы)',
      'najwyższymi': 'najwyższy|самыми высокими|narzędnik мн.ч.', 'górami': 'góra|горами|narzędnik мн.ч.', 'szlaki': 'szlak|тропы, маршруты',
      'bywają': 'bywać|бывают', 'zatłoczone': 'zatłoczony|переполненные', 'spokojniej': 'spokojnie|спокойнее|сравнительная степень наречия',
      'bieszczadach': 'Bieszczady|Бещадах (горы)|miejscownik', 'spędzić': 'провести (время)', 'szlaku': 'szlak|тропе|miejscownik',
      'spotkać': 'встретить', 'nikogo': 'nikt|никого|nie spotkać nikogo = никого не встретить', 'spróbować': 'попробовать|попробовать|+ dopełniacz',
      'regionalnej': 'regionalny|региональной|dopełniacz ж.р.', 'kuchni': 'kuchnia|кухни|dopełniacz', 'przykład': 'przykład|пример|na przykład = например',
      'oscypka': 'oscypek|осцыпка (копчёный овечий сыр)|dopełniacz', 'wędzonego': 'wędzony|копчёного|dopełniacz', 'sera': 'ser|сыра|dopełniacz',
      'owczego': 'owczy|овечьего|dopełniacz', 'mleka': 'mleko|молока|dopełniacz',
    },
    questions: [
      ch('Kogo przede wszystkim przyciąga Bałtyk?', ['rodziny z dziećmi', 'sportowców', 'emerytów'], 0, X('read', '«Bałtyk przyciąga przede wszystkim rodziny z dziećmi».')),
      tf('Woda w Bałtyku jest cieplejsza niż w Chorwacji.', false, X('read', '«zimniejsza niż w Chorwacji czy we Włoszech» — zimniejsza = холоднее.')),
      ch('Kiedy ceny nad morzem są najwyższe?', ['w maju', 'w lipcu i sierpniu', 'zimą'], 1, X('read', '«ceny, które w lipcu i sierpniu są najwyższe w roku».')),
      ch('Gdzie w górach jest spokojniej?', ['w Tatrach', 'w Bieszczadach', 'nad morzem'], 1, X('read', '«Spokojniej jest w Bieszczadach». В Татрах тропы «bardzo zatłoczone».')),
      ch('Co to jest oscypek?', ['zupa', 'wędzony ser z owczego mleka', 'rodzaj chleba'], 1, X('read', 'Объяснение дано через тире: «oscypka – wędzonego sera z owczego mleka».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a13', level: 'B1', after: 12, lesson: 'l13', topic: 'Polska',
    title: 'Polska w liczbach',
    text: `Polska ma ponad 37 milionów mieszkańców. Kraj dzieli się na szesnaście województw. Największym miastem jest Warszawa, w której mieszka prawie dwa miliony osób. Na drugim miejscu jest Kraków.

Najdłuższą rzeką jest Wisła. Ma ponad tysiąc kilometrów i płynie przez wiele dużych miast, między innymi przez Kraków, Warszawę i Toruń, aż do Morza Bałtyckiego. Najwyższym szczytem są Rysy w Tatrach – mają prawie dwa i pół tysiąca metrów wysokości.

Polska to także kraj jezior. Najwięcej jest ich na Mazurach, gdzie co roku przyjeżdżają tysiące żeglarzy. Około jednej trzeciej powierzchni kraju zajmują lasy. Ciekawostka: w Puszczy Białowieskiej wciąż żyją żubry – największe ssaki lądowe w Europie.`,
    gloss: {
      'liczbach': 'liczba|цифрах|miejscownik мн.ч.: w liczbach = в цифрах', 'milionów': 'milion|миллионов|dopełniacz мн.ч. (после 5+)',
      'mieszkańców': 'mieszkaniec|жителей|dopełniacz мн.ч.', 'kraj': 'страна', 'dzieli': 'dzielić się|делится|dzielić się na… = делиться на…',
      'szesnaście': 'шестнадцать', 'województw': 'województwo|воеводств (областей)|dopełniacz мн.ч.', 'największym': 'największy|самым большим|narzędnik',
      'miastem': 'miasto|городом|narzędnik', 'warszawa': 'Варшава', 'której': 'który|которой|miejscownik ж.р.: w której = в которой',
      'miliony': 'milion|миллиона|2–4 miliony', 'drugim': 'drugi|втором|miejscownik', 'miejscu': 'miejsce|месте|miejscownik: na drugim miejscu',
      'kraków': 'Краков', 'najdłuższą': 'najdłuższy|самой длинной|narzędnik ж.р.', 'rzeką': 'rzeka|рекой|narzędnik', 'wisła': 'Висла (река)',
      'kilometrów': 'kilometr|километров|dopełniacz мн.ч.', 'płynie': 'płynąć|течёт', 'dużych': 'duży|больших|dopełniacz мн.ч.',
      'miast': 'miasto|городов|dopełniacz мн.ч. (wiele miast)', 'innymi': 'inny|прочим|między innymi = в том числе',
      'warszawę': 'Warszawa|Варшаву|biernik: przez Warszawę', 'toruń': 'Торунь', 'aż': 'вплоть, аж|вплоть|aż do = вплоть до',
      'morza': 'morze|моря|dopełniacz', 'bałtyckiego': 'bałtycki|Балтийского|Morze Bałtyckie = Балтийское море',
      'najwyższym': 'najwyższy|самой высокой|narzędnik', 'szczytem': 'szczyt|вершиной|narzędnik', 'rysy': 'Rysy|Рысы (гора)',
      'tatrach': 'Tatry|Татрах|miejscownik', 'pół': 'половина|пол-|dwa i pół = два с половиной', 'tysiąca': 'tysiąc|тысячи|dopełniacz',
      'metrów': 'metr|метров|dopełniacz мн.ч.', 'wysokości': 'wysokość|высоты|dopełniacz: metrów wysokości = метров высотой',
      'jezior': 'jezioro|озёр|dopełniacz мн.ч.', 'najwięcej': 'dużo|больше всего', 'mazurach': 'Mazury|Мазурах (озёрный край)|miejscownik',
      'przyjeżdżają': 'przyjeżdżać|приезжают', 'tysiące': 'tysiąc|тысячи', 'żeglarzy': 'żeglarz|яхтсменов|dopełniacz мн.ч.',
      'jednej': 'jeden|одной|dopełniacz ж.р.', 'trzeciej': 'trzeci|третьей|jedna trzecia = одна треть', 'powierzchni': 'powierzchnia|площади|dopełniacz',
      'kraju': 'kraj|страны|dopełniacz', 'zajmują': 'zajmować|занимают', 'lasy': 'las|леса', 'ciekawostka': 'интересный факт',
      'puszczy': 'puszcza|пуще (древнем лесу)|miejscownik', 'białowieskiej': 'białowieski|Беловежской|Puszcza Białowieska = Беловежская пуща',
      'wciąż': 'всё ещё', 'żyją': 'żyć|живут', 'żubry': 'żubr|зубры', 'największe': 'największy|самые крупные',
      'ssaki': 'ssak|млекопитающие', 'lądowe': 'lądowy|наземные', 'europie': 'Europa|Европе|miejscownik',
    },
    questions: [
      ch('Ile województw ma Polska?', ['dwanaście', 'szesnaście', 'dwadzieścia'], 1, X('read', '«Kraj dzieli się na szesnaście województw».')),
      ch('Które miasto jest drugie pod względem wielkości?', ['Gdańsk', 'Kraków', 'Toruń'], 1, X('read', '«Na drugim miejscu jest Kraków».')),
      tf('Wisła ma mniej niż tysiąc kilometrów.', false, X('read', '«Ma ponad tysiąc kilometrów» — ponad = более.')),
      ch('Gdzie w Polsce jest najwięcej jezior?', ['w Tatrach', 'na Mazurach', 'w Puszczy Białowieskiej'], 1, X('read', '«Najwięcej jest ich na Mazurach» — ich = jezior.')),
      ch('Co to są żubry?', ['ptaki', 'największe ssaki lądowe w Europie', 'drzewa w puszczy'], 1, X('read', 'Объяснение после тире: «żubry – największe ssaki lądowe w Europie».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a14', level: 'B1+', after: 15, lesson: 'l16', topic: 'Media',
    title: 'Czy media społecznościowe nas zmieniają?',
    text: `Według najnowszego badania przeprowadzonego przez jedną z polskich uczelni przeciętny nastolatek spędza w mediach społecznościowych ponad trzy godziny dziennie. Wyniki zostały opublikowane w zeszłym miesiącu i wywołały szeroką dyskusję.

Badacze zwracają uwagę, że młodzi ludzie coraz częściej porównują się z innymi. Oglądając idealne zdjęcia znajomych i influencerów, czują się mniej atrakcyjni i mniej szczęśliwi. Zauważono także, że osoby korzystające z telefonu późnym wieczorem gorzej śpią.

Media społecznościowe mają jednak również zalety. Dzięki nim można utrzymywać kontakt z rodziną mieszkającą za granicą, znaleźć ludzi o podobnych zainteresowaniach czy szybko dowiedzieć się o ważnych wydarzeniach. Autorzy raportu podkreślają, że problemem nie jest sama technologia, ale sposób, w jaki z niej korzystamy.`,
    gloss: {
      'media': 'medium|медиа, СМИ', 'społecznościowe': 'społecznościowy|социальные|media społecznościowe = соцсети', 'zmieniają': 'zmieniać|меняют',
      'najnowszego': 'najnowszy|новейшего|dopełniacz', 'badania': 'badanie|исследования|dopełniacz: według badania',
      'przeprowadzonego': 'przeprowadzony|проведённого|страдательное причастие, dopełniacz', 'jedną': 'jeden|одну|biernik ж.р.: jedną z = одну из',
      'polskich': 'polski|польских|dopełniacz мн.ч.', 'uczelni': 'uczelnia|вузов|dopełniacz мн.ч.', 'przeciętny': 'средний, типичный',
      'nastolatek': 'подросток', 'spędza': 'spędzać|проводит', 'mediach': 'media|соцсетях|miejscownik', 'społecznościowych': 'społecznościowy|социальных|miejscownik мн.ч.',
      'godziny': 'godzina|часа|2–4 godziny', 'dziennie': 'в день, ежедневно', 'wyniki': 'wynik|результаты',
      'zostały': 'zostać|были|страдательный залог: zostały opublikowane = были опубликованы', 'opublikowane': 'opublikowany|опубликованы|страдательное причастие',
      'zeszłym': 'zeszły|прошлом|miejscownik', 'miesiącu': 'miesiąc|месяце|miejscownik', 'wywołały': 'wywołać|вызвали',
      'szeroką': 'szeroki|широкую|biernik ж.р.', 'dyskusję': 'dyskusja|дискуссию|biernik', 'badacze': 'badacz|исследователи',
      'zwracają': 'zwracać|обращают|zwracać uwagę = обращать внимание', 'uwagę': 'uwaga|внимание|biernik', 'młodzi': 'młody|молодые|мужско-личн.',
      'porównują': 'porównywać się|сравнивают себя', 'innymi': 'inny|другими|narzędnik мн.ч.', 'oglądając': 'oglądać|просматривая|деепричастие -ąc',
      'idealne': 'idealny|идеальные', 'zdjęcia': 'zdjęcie|фото', 'znajomych': 'znajomy|знакомых|dopełniacz мн.ч.',
      'influencerów': 'influencer|инфлюенсеров|dopełniacz мн.ч.', 'czują': 'czuć się|чувствуют себя', 'atrakcyjni': 'atrakcyjny|привлекательными|мн.ч. мужско-личн.',
      'szczęśliwi': 'szczęśliwy|счастливыми|мн.ч. мужско-личн.', 'zauważono': 'zauważyć|было замечено|безличная форма на -no',
      'korzystające': 'korzystać|пользующиеся|действительное причастие -ący', 'telefonu': 'telefon|телефона|dopełniacz: korzystać z telefonu',
      'późnym': 'późny|поздним|narzędnik: późnym wieczorem = поздно вечером', 'gorzej': 'źle|хуже', 'śpią': 'spać|спят',
      'również': 'также', 'zalety': 'zaleta|преимущества', 'nim': 'one|ним|celownik мн.ч.: dzięki nim = благодаря им', 'utrzymywać': 'поддерживать',
      'kontakt': 'контакт', 'rodziną': 'rodzina|семьёй|narzędnik', 'mieszkającą': 'mieszkać|живущей|действительное причастие, narzędnik ж.р.',
      'granicą': 'granica|границей|za granicą = за границей', 'znaleźć': 'найти', 'podobnych': 'podobny|похожих|miejscownik мн.ч.',
      'zainteresowaniach': 'zainteresowanie|интересах|ludzie o podobnych zainteresowaniach = люди с похожими интересами',
      'dowiedzieć': 'dowiedzieć się|узнать', 'ważnych': 'ważny|важных|miejscownik мн.ч.', 'wydarzeniach': 'wydarzenie|событиях|miejscownik мн.ч.',
      'autorzy': 'autor|авторы', 'raportu': 'raport|отчёта, доклада|dopełniacz', 'podkreślają': 'podkreślać|подчёркивают',
      'problemem': 'problem|проблемой|narzędnik', 'sama': 'sam|сама по себе', 'technologia': 'технология', 'sposób': 'способ',
      'jaki': 'какой|каким|w jaki = которым, каким образом', 'niej': 'ona|неё|z niej korzystamy = пользуемся ею', 'korzystamy': 'korzystać|пользуемся',
    },
    questions: [
      ch('Ile czasu dziennie nastolatek spędza w mediach społecznościowych?', ['ponad godzinę', 'ponad trzy godziny', 'ponad pięć godzin'], 1, X('read', '«ponad trzy godziny dziennie».')),
      tf('Wyniki badania nie zostały jeszcze opublikowane.', false, X('read', '«Wyniki zostały opublikowane w zeszłym miesiącu» — страдательный залог с zostać.')),
      ch('Jaki negatywny efekt opisują badacze?', ['młodzi czują się mniej szczęśliwi', 'młodzi więcej czytają', 'młodzi częściej uprawiają sport'], 0, X('read', '«czują się mniej atrakcyjni i mniej szczęśliwi».')),
      ch('Którą zaletę mediów społecznościowych wymieniono?', ['kontakt z rodziną za granicą', 'lepszy sen', 'wyższe oceny w szkole'], 0, X('read', '«można utrzymywać kontakt z rodziną mieszkającą za granicą». Сон, наоборот, хуже.')),
      ch('Co według autorów raportu jest problemem?', ['sama technologia', 'sposób, w jaki korzystamy z technologii', 'ceny telefonów'], 1, X('read', '«problemem nie jest sama technologia, ale sposób, w jaki z niej korzystamy» — конструкция «nie… ale…».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a15', level: 'B1', after: 17, lesson: 'l18', topic: 'Urzędy',
    title: 'Jak załatwić sprawę w urzędzie',
    text: `Dla wielu cudzoziemców wizyta w polskim urzędzie to duży stres. Formularze są długie, przepisy skomplikowane, a urzędnicy nie zawsze mówią po angielsku. Jak się przygotować?

Przede wszystkim warto sprawdzić na stronie internetowej urzędu, jakie dokumenty są potrzebne i czy trzeba wcześniej zarezerwować wizytę. W wielu urzędach można też wypełnić wniosek online, co oszczędza dużo czasu.

Na wizytę najlepiej zabrać oryginały i kopie wszystkich dokumentów. Jeśli czegoś nie rozumiesz, nie bój się zapytać. Urzędnik powinien wyjaśnić, co trzeba zrobić. Możesz powiedzieć: «Przepraszam, czy mógłby pan mówić wolniej?» albo «Czy może mi pani wytłumaczyć, co znaczy to słowo?».

Pamiętaj też, żeby zawsze prosić o potwierdzenie złożenia dokumentów. To ważny dowód, że sprawa jest w toku.`,
    gloss: {
      'załatwić': 'уладить, решить (дело)', 'sprawę': 'sprawa|дело, вопрос|biernik', 'urzędzie': 'urząd|учреждении, ведомстве|miejscownik',
      'cudzoziemców': 'cudzoziemiec|иностранцев|dopełniacz мн.ч.', 'wizyta': 'визит', 'polskim': 'polski|польском|miejscownik', 'duży': 'большой',
      'stres': 'стресс', 'formularze': 'formularz|бланки, формы', 'długie': 'długi|длинные', 'przepisy': 'przepis|правила, предписания',
      'skomplikowane': 'skomplikowany|сложные', 'urzędnicy': 'urzędnik|чиновники, служащие', 'angielsku': 'angielski|по-английски|po angielsku',
      'przygotować': 'przygotować się|подготовиться', 'sprawdzić': 'проверить', 'stronie': 'strona|сайте, странице|miejscownik: na stronie internetowej',
      'internetowej': 'internetowy|интернет-|strona internetowa = сайт', 'urzędu': 'urząd|учреждения|dopełniacz', 'jakie': 'jaki|какие',
      'dokumenty': 'dokument|документы', 'potrzebne': 'potrzebny|нужны', 'wcześniej': 'wcześnie|заранее, раньше', 'zarezerwować': 'забронировать, записаться',
      'wizytę': 'wizyta|визит, приём|biernik', 'urzędach': 'urząd|учреждениях|miejscownik мн.ч.', 'wypełnić': 'заполнить', 'wniosek': 'заявление',
      'online': 'онлайн', 'oszczędza': 'oszczędzać|экономит', 'czasu': 'czas|времени|dopełniacz: dużo czasu', 'najlepiej': 'dobrze|лучше всего',
      'zabrać': 'взять с собой', 'oryginały': 'oryginał|оригиналы', 'kopie': 'kopia|копии', 'wszystkich': 'wszystek|всех|dopełniacz мн.ч.',
      'dokumentów': 'dokument|документов|dopełniacz мн.ч.', 'czegoś': 'coś|чего-то|dopełniacz (после отрицания)', 'rozumiesz': 'rozumieć|понимаешь',
      'bój': 'bać się|не бойся|императив: nie bój się', 'zapytać': 'спросить', 'urzędnik': 'служащий, чиновник', 'powinien': 'powinien|должен',
      'wyjaśnić': 'объяснить', 'zrobić': 'сделать', 'możesz': 'móc|можешь', 'powiedzieć': 'сказать', 'przepraszam': 'przepraszać|извините',
      'mógłby': 'móc|не могли бы|вежливо: czy mógłby pan…?', 'pan': 'pan|вы (к мужчине)', 'mówić': 'говорить', 'wolniej': 'wolno|медленнее|сравнительная степень',
      'pani': 'pani|вы (к женщине)', 'wytłumaczyć': 'объяснить', 'znaczy': 'znaczyć|значит', 'słowo': 'слово', 'pamiętaj': 'pamiętać|помни|императив',
      'prosić': 'просить|просить|prosić o coś', 'potwierdzenie': 'подтверждение', 'złożenia': 'złożenie|подачи|dopełniacz: złożenie dokumentów = подача документов',
      'ważny': 'важный', 'dowód': 'доказательство; удостоверение|доказательство', 'sprawa': 'дело', 'toku': 'tok|ходе|w toku = в процессе рассмотрения',
    },
    questions: [
      ch('Dlaczego wizyta w urzędzie bywa stresująca dla cudzoziemców?', ['bo urzędy są daleko', 'bo formularze są długie, a przepisy skomplikowane', 'bo wizyty są płatne'], 1, X('read', '«Formularze są długie, przepisy skomplikowane, a urzędnicy nie zawsze mówią po angielsku».')),
      ch('Co warto sprawdzić przed wizytą?', ['jakie dokumenty są potrzebne', 'godziny pracy sklepów', 'prognozę pogody'], 0, X('read', '«warto sprawdzić… jakie dokumenty są potrzebne i czy trzeba wcześniej zarezerwować wizytę».')),
      tf('Wniosek zawsze trzeba wypełnić w urzędzie na papierze.', false, X('read', '«W wielu urzędach można też wypełnić wniosek online».')),
      ch('Co najlepiej zabrać na wizytę?', ['tylko kopie', 'oryginały i kopie wszystkich dokumentów', 'tylko paszport'], 1, X('read', '«najlepiej zabrać oryginały i kopie wszystkich dokumentów».')),
      ch('Po co prosić o potwierdzenie złożenia dokumentów?', ['żeby mieć dowód, że sprawa jest w toku', 'żeby szybciej wyjść', 'żeby nie płacić'], 0, X('read', '«To ważny dowód, że sprawa jest w toku».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a16', level: 'B1+', after: 19, lesson: 'l20', topic: 'Ekologia',
    title: 'Zero waste w polskiej kuchni',
    text: `Szacuje się, że przeciętny Europejczyk wyrzuca rocznie kilkadziesiąt kilogramów jedzenia. Coraz więcej Polaków chce to zmienić i próbuje żyć zgodnie z zasadą zero waste, czyli «zero odpadów».

Jak zacząć? Eksperci radzą, żeby przed zakupami zawsze sprawdzić, co jest w lodówce, i zrobić listę. Dzięki temu nie kupujemy rzeczy, których nie potrzebujemy. Warto też zabierać do sklepu własną torbę i pojemniki, a warzywa kupować na wagę, bez plastikowych opakowań.

Resztki jedzenia nie muszą od razu trafiać do kosza. Z czerstwego chleba można zrobić grzanki, z warzyw – zupę, a obierki wrzucić do kompostownika. W wielu miastach działają też jadłodzielnie, czyli miejsca, gdzie można zostawić jedzenie, którego nie zjemy, dla innych osób.

Kto raz spróbuje, często przekonuje się, że takie życie jest nie tylko bardziej ekologiczne, ale też tańsze.`,
    gloss: {
      'zero': 'ноль', 'waste': '(англ.) отходы|отходы|zero waste = «ноль отходов»', 'polskiej': 'polski|польской|miejscownik ж.р.', 'kuchni': 'kuchnia|кухне|miejscownik',
      'szacuje': 'szacować|оценивается|szacuje się, że… = по оценкам…', 'przeciętny': 'средний, типичный', 'europejczyk': 'европеец',
      'wyrzuca': 'wyrzucać|выбрасывает', 'rocznie': 'в год, ежегодно', 'kilkadziesiąt': 'несколько десятков', 'kilogramów': 'kilogram|килограммов|dopełniacz мн.ч.',
      'jedzenia': 'jedzenie|еды|dopełniacz', 'zmienić': 'изменить', 'próbuje': 'próbować|пытается', 'żyć': 'жить',
      'zgodnie': 'согласно|в соответствии|zgodnie z zasadą = в соответствии с принципом', 'zasadą': 'zasada|принципом|narzędnik', 'odpadów': 'odpady|отходов|dopełniacz',
      'zacząć': 'начать', 'eksperci': 'ekspert|эксперты', 'radzą': 'radzić|советуют', 'zakupami': 'zakupy|покупками|narzędnik: przed zakupami = перед покупками',
      'sprawdzić': 'проверить', 'lodówce': 'lodówka|холодильнике|miejscownik', 'zrobić': 'сделать', 'listę': 'lista|список|biernik',
      'temu': 'to|этому|dzięki temu = благодаря этому', 'kupujemy': 'kupować|покупаем', 'rzeczy': 'rzecz|вещей|dopełniacz мн.ч. (после отрицания)',
      'potrzebujemy': 'potrzebować|нуждаемся|potrzebować + dopełniacz', 'zabierać': 'брать с собой', 'sklepu': 'sklep|магазина|dopełniacz: do sklepu',
      'własną': 'własny|собственную|biernik ж.р.', 'torbę': 'torba|сумку|biernik', 'pojemniki': 'pojemnik|контейнеры', 'warzywa': 'warzywo|овощи',
      'kupować': 'покупать', 'wagę': 'waga|вес|na wagę = на развес', 'plastikowych': 'plastikowy|пластиковых|dopełniacz мн.ч.',
      'opakowań': 'opakowanie|упаковок|dopełniacz мн.ч.', 'resztki': 'resztka|остатки', 'razu': 'raz|сразу|od razu = сразу',
      'trafiać': 'попадать', 'kosza': 'kosz|мусорного ведра|dopełniacz: do kosza', 'czerstwego': 'czerstwy|чёрствого|dopełniacz',
      'chleba': 'chleb|хлеба|dopełniacz', 'grzanki': 'grzanka|гренки', 'warzyw': 'warzywo|овощей|dopełniacz мн.ч.', 'zupę': 'zupa|суп|biernik',
      'obierki': 'очистки', 'wrzucić': 'бросить', 'kompostownika': 'kompostownik|компостера|dopełniacz', 'miastach': 'miasto|городах|miejscownik мн.ч.',
      'działają': 'działać|действуют, работают', 'jadłodzielnie': 'jadłodzielnia|фудшеринг-пункты (холодильники для обмена едой)',
      'miejsca': 'miejsce|места', 'zostawić': 'оставить', 'jedzenie': 'еда', 'którego': 'który|которую|dopełniacz (после отрицания)',
      'zjemy': 'zjeść|съедим|будущее dk', 'innych': 'inny|других|dopełniacz мн.ч.', 'spróbuje': 'spróbować|попробует|будущее dk',
      'przekonuje': 'przekonywać się|убеждается', 'życie': 'жизнь', 'bardziej': 'bardzo|более', 'ekologiczne': 'ekologiczny|экологичная',
      'tańsze': 'tani|дешевле|сравнительная степень',
    },
    questions: [
      ch('Co oznacza zero waste?', ['zero odpadów', 'zero zakupów', 'zero plastiku w sklepach'], 0, X('read', 'Перевод дан в тексте после «czyli»: «czyli zero odpadów».')),
      ch('Co radzą eksperci przed zakupami?', ['kupić jak najwięcej', 'sprawdzić lodówkę i zrobić listę', 'iść do sklepu głodnym'], 1, X('read', '«przed zakupami zawsze sprawdzić, co jest w lodówce, i zrobić listę».')),
      tf('Warzywa najlepiej kupować w plastikowych opakowaniach.', false, X('read', '«warzywa kupować na wagę, bez plastikowych opakowań».')),
      ch('Co można zrobić z czerstwego chleba?', ['zupę', 'grzanki', 'kompost'], 1, X('read', '«Z czerstwego chleba można zrobić grzanki, z warzyw – zupę». Не перепутайте пары.')),
      ch('Co to jest jadłodzielnia?', ['restauracja', 'miejsce, gdzie można zostawić jedzenie dla innych', 'sklep z warzywami'], 1, X('read', 'Объяснение после «czyli»: «miejsca, gdzie można zostawić jedzenie… dla innych osób».')),
    ],
  });

  window.PL_ARTICLES = A;
})();
