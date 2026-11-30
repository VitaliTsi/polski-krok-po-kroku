/* Статьи для чтения (A2+ → B1 → B1+) на темы экзамена.
   level  — уровень текста; after — после скольких пройденных уроков текст рекомендуется;
   lesson — к ДЗ какого урока статья добавляется автоматически;
   gloss  — словарь словоформ этой статьи (формат как в dictionary.js);
   headline — заголовок другими словами (для задания «подберите заголовки», как Zadanie IV на экзамене);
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
    headline: 'Dom, w którym nikt nie jest sam', // перефраз заголовка для задания «подберите заголовок»
    text: `Rodzina Nowaków mieszka w dużym domu pod Lublinem. Pod jednym dachem żyją trzy pokolenia: dziadkowie, rodzice i dwoje dzieci. Pan Adam pracuje jako kierowca, a jego żona Ewa jest nauczycielką w szkole podstawowej. Babcia Zofia ma siedemdziesiąt lat, ale jest bardzo aktywna. Codziennie gotuje obiad i opiekuje się wnukami, kiedy rodzice są w pracy.

– Czasami jest głośno i trudno znaleźć chwilę spokoju – mówi Ewa. – Ale dzięki temu dzieci mają stały kontakt z dziadkami, a my możemy spokojnie pracować.

Wnuki, dziewięcioletnia Zuzia i dwunastoletni Kuba, uwielbiają spędzać czas z dziadkami. Dziadek Józef uczy Kubę grać w szachy, a babcia w każdą niedzielę piecze szarlotkę, czyli ciasto z jabłkami. Po szkole dzieci odrabiają z nią lekcje, bo rodzice wracają z pracy dopiero o szóstej.

Nie zawsze jednak wszystko jest idealne. Rodzice i dziadkowie czasem mają inne zdanie o wychowaniu dzieci. – Babcia pozwala im jeść słodycze przed obiadem, a dziadek ogląda z nimi telewizję do późna – mówi pan Adam. – Wtedy siadamy razem przy kolacji i spokojnie rozmawiamy. Zwykle szybko znajdujemy rozwiązanie.

Nowakowie mają już plany na przyszły rok. Chcą razem założyć w ogrodzie mały warzywnik. Dziadek będzie odpowiadał za pomidory, a dzieci za truskawki. – Najważniejsze, że jesteśmy razem – dodaje babcia Zofia.

W Polsce takie rodziny nie są już tak popularne jak kiedyś. Młodzi ludzie coraz częściej wyprowadzają się z domu rodzinnego po studiach i mieszkają sami w dużych miastach. Mimo to wielu Polaków uważa, że rodzina jest najważniejszą wartością w życiu.`,
    gloss: {
      'razem': 'вместе',
      'wnuki': 'wnuk|внуки', 'dziewięcioletnia': 'dziewięcioletni|девятилетняя', 'zuzia': 'Zuzia|Зузя (уменьш. от Zuzanna)', 'dwunastoletni': 'двенадцатилетний',
      'kuba': 'Kuba|Куба (уменьш. от Jakub)', 'kubę': 'Kuba|Кубу|biernik', 'uwielbiają': 'uwielbiać|обожают', 'spędzać': 'проводить (время)', 'dziadek': 'дедушка', 'józef': 'Józef|Юзеф (имя)',
      'uczy': 'uczyć|учит|uczyć kogoś + инфинитив', 'grać': 'grać|играть|grać w szachy = играть в шахматы', 'szachy': 'шахматы', 'niedzielę': 'niedziela|воскресенье|biernik: w każdą niedzielę = каждое воскресенье',
      'piecze': 'piec|печёт', 'szarlotkę': 'szarlotka|шарлотку, яблочный пирог|biernik', 'ciasto': 'пирог; тесто', 'jabłkami': 'jabłko|яблоками|narzędnik мн.ч.',
      'odrabiają': 'odrabiać|делают (уроки)|odrabiać lekcje = делать домашнее задание', 'lekcje': 'lekcja|уроки', 'wracają': 'wracać|возвращаются', 'dopiero': 'только (не раньше чем)', 'szóstej': 'szósta|шести (часов)|o szóstej = в шесть',
      'idealne': 'idealny|идеальное', 'inne': 'inny|другое', 'zdanie': 'zdanie|мнение|мнение; предложение', 'wychowaniu': 'wychowanie|воспитании|miejscownik', 'pozwala': 'pozwalać|разрешает|pozwalać komuś + инфинитив',
      'jeść': 'есть (еду)', 'słodycze': 'сладости', 'obiadem': 'obiad|обедом|narzędnik: przed obiadem = перед обедом', 'ogląda': 'oglądać|смотрит', 'telewizję': 'telewizja|телевизор|biernik: oglądać telewizję',
      'późna': 'późno|поздна|do późna = допоздна', 'siadamy': 'siadać|садимся', 'kolacji': 'kolacja|ужине|miejscownik: przy kolacji = за ужином', 'rozmawiamy': 'rozmawiać|разговариваем', 'zwykle': 'обычно',
      'znajdujemy': 'znajdować|находим', 'rozwiązanie': 'решение', 'nowakowie': 'Nowakowie|Новаки (семья)', 'plany': 'plan|планы', 'przyszły': 'przyszły|следующий (будущий)|przyszły rok = следующий год',
      'założyć': 'założyć|разбить (огород)|устроить, основать', 'ogrodzie': 'ogród|саду|miejscownik', 'mały': 'маленький', 'warzywnik': 'огород (грядки с овощами)', 'odpowiadał': 'odpowiadać|отвечать|będzie odpowiadał za… = будет отвечать за…',
      'pomidory': 'pomidor|помидоры', 'truskawki': 'truskawka|клубнику|biernik мн.ч.', 'najważniejsze': 'najważniejszy|самое главное', 'jesteśmy': 'być|(мы) есть|jesteśmy razem = мы вместе', 'dodaje': 'dodawać|добавляет',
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
      ch('Czego dziadek Józef uczy Kubę?', ['gotować', 'grać w szachy', 'piec ciasto'], 1, X('read', '«Dziadek Józef uczy Kubę grać w szachy». Ciasto piecze babcia — ловушка.')),
      tf('Rodzice i dziadkowie zawsze mają takie samo zdanie o wychowaniu dzieci.', false, X('read', '«Rodzice i dziadkowie czasem mają inne zdanie o wychowaniu dzieci» — inne zdanie = другое мнение.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a02', level: 'A2+', after: 2, lesson: 'l03', topic: 'Praca',
    title: 'Praca z domu — wygoda czy pułapka?',
    headline: 'Biuro w salonie', // перефраз заголовка для задания «подберите заголовок»
    text: `Od kilku lat coraz więcej Polaków pracuje zdalnie. Najczęściej są to informatycy, księgowi i specjaliści od marketingu. Praca z domu ma wiele zalet. Nie trzeba codziennie dojeżdżać do biura, więc można zaoszczędzić czas i pieniądze. Wiele osób mówi też, że w domu łatwiej się skoncentrować.

Są jednak także minusy. Marta, graficzka z Poznania, pracuje zdalnie od trzech lat. – Na początku byłam zachwycona – opowiada. – Później zaczęło mi brakować ludzi. Czasem przez cały dzień z nikim nie rozmawiałam. Teraz dwa razy w tygodniu chodzę do biura, żeby spotkać się z zespołem.

Pracodawcy mają na ten temat różne opinie. Niektóre firmy pozwalają pracownikom pracować z domu codziennie, inne tylko raz lub dwa razy w tygodniu. Po pandemii wiele firm wybrało model hybrydowy, czyli połączenie pracy w biurze i w domu. Część szefów boi się, że w domu ludzie pracują mniej. Badania pokazują jednak coś innego: osoby pracujące zdalnie często pracują dłużej niż w biurze, bo trudno im skończyć pracę o stałej godzinie.

Eksperci radzą, żeby w domu mieć osobne miejsce do pracy i stałe godziny. Inaczej trudno oddzielić życie zawodowe od prywatnego.

Ważne są też przerwy. Warto co godzinę wstać od komputera, otworzyć okno albo zrobić herbatę. Po pracy lepiej wyłączyć komputer i nie odpowiadać na e-maile wieczorem. Pomaga również ubranie się tak jak do pracy, a nie siedzenie cały dzień w piżamie. Marta ma swój sposób: rano, zanim zacznie pracę, idzie na krótki spacer wokół domu. – To moja droga do biura – śmieje się. – Kiedy wracam, jestem gotowa do pracy.`,
    gloss: {
      'pracodawcy': 'pracodawca|работодатели', 'temat': 'temat|тема|na ten temat = на эту тему', 'różne': 'różny|разные', 'opinie': 'opinia|мнения', 'niektóre': 'niektóry|некоторые',
      'firmy': 'firma|фирмы, компании', 'pozwalają': 'pozwalać|разрешают|pozwalać komuś + инфинитив', 'pracownikom': 'pracownik|работникам|celownik мн.ч.', 'inne': 'inny|другие',
      'pandemii': 'pandemia|пандемии|miejscownik: po pandemii = после пандемии', 'firm': 'firma|фирм|dopełniacz мн.ч.', 'wybrało': 'wybrać|выбрало|wiele firm wybrało = многие фирмы выбрали',
      'model': 'модель', 'hybrydowy': 'гибридный', 'połączenie': 'сочетание, соединение', 'biurze': 'biuro|офисе|miejscownik', 'część': 'часть', 'szefów': 'szef|начальников|dopełniacz мн.ч.',
      'boi': 'bać się|боится', 'pracują': 'pracować|работают', 'badania': 'badanie|исследования', 'pokazują': 'pokazywać|показывают', 'innego': 'inny|другое|dopełniacz: coś innego = кое-что другое',
      'pracujące': 'pracować|работающие|действительное причастие', 'dłużej': 'długo|дольше', 'skończyć': 'закончить', 'pracę': 'praca|работу|biernik', 'stałej': 'stały|определённый, постоянный|miejscownik: o stałej godzinie',
      'godzinie': 'godzina|час|miejscownik: o godzinie = в час', 'ważne': 'ważny|важны', 'przerwy': 'przerwa|перерывы', 'godzinę': 'godzina|час|co godzinę = каждый час', 'wstać': 'встать',
      'komputera': 'komputer|компьютера|dopełniacz: od komputera', 'otworzyć': 'открыть', 'okno': 'окно', 'zrobić': 'zrobić|сделать|zrobić herbatę = заварить чай', 'herbatę': 'herbata|чай|biernik',
      'lepiej': 'dobrze|лучше', 'wyłączyć': 'выключить', 'komputer': 'компьютер', 'odpowiadać': 'odpowiadać|отвечать|odpowiadać na coś', 'e-maile': 'e-mail|электронные письма',
      'pomaga': 'pomagać|помогает', 'również': 'также', 'ubranie': 'ubrać się|одевание|ubranie się = (то, что) одеваешься', 'siedzenie': 'сидение', 'piżamie': 'piżama|пижаме|miejscownik',
      'sposób': 'способ', 'zanim': 'прежде чем', 'zacznie': 'zacząć|начнёт|будущее dk', 'idzie': 'iść|идёт', 'krótki': 'krótki|короткую (прогулку)|короткий', 'spacer': 'spacer|прогулку (прогулка)|iść na spacer = пойти гулять',
      'wokół': 'wokół|вокруг|+ dopełniacz', 'droga': 'дорога, путь', 'śmieje': 'śmiać się|смеётся', 'wracam': 'wracać|возвращаюсь', 'gotowa': 'gotowy|готова|ж.р.',
      'wygoda': 'удобство', 'pułapka': 'ловушка', 'praca': 'работа', 'domu': 'dom|дома; доме|dopełniacz: z domu = из дома; miejscownik: w domu = дома',
      'zdalnie': 'удалённо', 'najczęściej': 'często|чаще всего|превосходная степень', 'informatycy': 'informatyk|айтишники, программисты',
      'księgowi': 'księgowy|бухгалтеры', 'specjaliści': 'specjalista|специалисты', 'marketingu': 'marketing|маркетингу|dopełniacz: specjalista od marketingu',
      'zalet': 'zaleta|преимуществ|dopełniacz мн.ч.: wiele zalet', 'dojeżdżać': 'ездить (на работу), добираться', 'biura': 'biuro|офиса|dopełniacz: do biura',
      'zaoszczędzić': 'сэкономить', 'czas': 'время', 'pieniądze': 'деньги', 'łatwiej': 'łatwo|легче|сравнительная степень', 'skoncentrować': 'skoncentrować się|сосредоточиться',
      'minusy': 'minus|минусы', 'marta': 'Marta|Марта (имя)', 'graficzka': 'дизайнер-график (женщина)', 'poznania': 'Poznań|Познани|dopełniacz: z Poznania = из Познани',
      'początku': 'początek|начале|miejscownik: na początku = вначале', 'zachwycona': 'zachwycony|в восторге|ж.р.', 'opowiada': 'opowiadać|рассказывает',
      'zaczęło': 'zacząć|начало|прош. ср.р.: zaczęło mi brakować = мне стало не хватать', 'brakować': 'brakować|не хватать|komu? czego?',
      'cały': 'целый, весь', 'nikim': 'nikt|никем|z nikim nie rozmawiałam = ни с кем не разговаривала', 'rozmawiałam': 'rozmawiać|(я) разговаривала',
      'chodzę': 'chodzić|хожу (регулярно)', 'spotkać': 'spotkać się|встретиться', 'zespołem': 'zespół|командой, коллективом|narzędnik',
      'eksperci': 'ekspert|эксперты', 'radzą': 'radzić|советуют', 'osobne': 'osobny|отдельное', 'miejsce': 'место', 'pracy': 'praca|работы; работе|dopełniacz: do pracy; miejscownik: po pracy, w pracy',
      'stałe': 'stały|постоянные', 'godziny': 'godzina|часы', 'inaczej': 'иначе', 'oddzielić': 'отделить', 'życie': 'жизнь',
      'zawodowe': 'zawodowy|профессиональную, рабочую', 'prywatnego': 'prywatny|личной|dopełniacz: od (życia) prywatnego',
    },
    questions: [
      ch('Kto najczęściej pracuje zdalnie?', ['lekarze i nauczyciele', 'informatycy, księgowi i specjaliści od marketingu', 'kierowcy'], 1, X('read', '«Najczęściej są to informatycy, księgowi i specjaliści od marketingu».')),
      tf('Pracując z domu, można zaoszczędzić pieniądze.', true, X('read', '«można zaoszczędzić czas i pieniądze».')),
      tf('Marta od początku czuła się samotna.', false, X('read', '«Na początku byłam zachwycona» — одиночество пришло позже (później).')),
      ch('Ile razy w tygodniu Marta chodzi teraz do biura?', ['raz', 'dwa razy', 'codziennie'], 1, X('read', '«Teraz dwa razy w tygodniu chodzę do biura».')),
      ch('Co radzą eksperci?', ['pracować w łóżku', 'mieć osobne miejsce do pracy i stałe godziny', 'pracować tylko wieczorem'], 1, X('read', '«Eksperci radzą, żeby w domu mieć osobne miejsce do pracy i stałe godziny».')),
      tf('Wszystkie firmy pozwalają pracownikom pracować z domu codziennie.', false, X('read', '«Niektóre firmy pozwalają… codziennie, inne tylko raz lub dwa razy w tygodniu» — niektóre ≠ wszystkie.')),
      ch('Co robi Marta rano, zanim zacznie pracę?', ['jedzie do biura', 'idzie na krótki spacer', 'odpowiada na e-maile'], 1, X('read', '«rano, zanim zacznie pracę, idzie na krótki spacer wokół domu».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a03', level: 'B1', after: 4, lesson: 'l04', topic: 'Mieszkanie',
    title: 'Jak wynająć mieszkanie i nie dać się oszukać',
    headline: 'Zanim wpłacisz pieniądze za lokal', // перефраз заголовка для задания «подберите заголовок»
    text: `Wynajem mieszkania w dużym mieście to dla wielu osób prawdziwe wyzwanie. Ceny są wysokie, a dobrych ofert szybko ubywa. Niestety, w internecie pojawiają się też fałszywe ogłoszenia.

Jak się chronić? Po pierwsze, nigdy nie płać kaucji, zanim zobaczysz mieszkanie na własne oczy. Po drugie, poproś właściciela o dokument, który potwierdza, że mieszkanie naprawdę do niego należy. Po trzecie, zawsze podpisuj umowę najmu na piśmie. W umowie powinny się znaleźć: wysokość czynszu, opłaty za media, termin wypowiedzenia oraz informacja o kaucji.

Wielu najemców popełnia ten sam błąd: podpisuje umowę, nie czytając jej dokładnie. Tymczasem w umowie mogą się znaleźć nieprzyjemne niespodzianki, na przykład zakaz przyjmowania gości na noc albo wysokie kary za wcześniejsze wypowiedzenie. Jeśli jakiś punkt jest niejasny, poproś o wyjaśnienie albo o zmianę zapisu. Uczciwy właściciel nie będzie miał z tym problemu.

Przed podpisaniem umowy dobrze jest porozmawiać z sąsiadami. To oni najlepiej wiedzą, czy w budynku jest cicho, jak często zdarzają się awarie i dlaczego poprzedni najemcy się wyprowadzili. Możesz też zapytać, czy właściciel szybko reaguje, kiedy coś się zepsuje. Dzięki takiej rozmowie dowiesz się, jak naprawdę wygląda życie w bloku.

Warto też zrobić zdjęcia mieszkania w dniu przeprowadzki. Jeśli coś jest zniszczone, zapisz to w protokole. Dzięki temu po zakończeniu umowy właściciel nie będzie mógł zatrzymać kaucji za szkody, których nie zrobiłeś.

Pamiętaj również, że najemca ma swoje prawa. Właściciel nie może wchodzić do mieszkania bez uprzedzenia, nawet jeśli ma własne klucze. Nie może też nagle podnieść czynszu bez zmiany umowy ani wyłączyć prądu czy wody, żeby zmusić lokatora do wyprowadzki. W razie problemów warto zwrócić się o pomoc do miejskiego rzecznika konsumentów albo do organizacji, które bezpłatnie pomagają najemcom. Warto też przechowywać wszystkie dokumenty, rachunki i potwierdzenia przelewów aż do końca najmu.`,
    gloss: {
      'przechowywać': 'хранить', 'wszystkie': 'wszystek|все', 'rachunki': 'rachunek|счета, квитанции', 'potwierdzenia': 'potwierdzenie|подтверждения', 'przelewów': 'przelew|переводов (банковских)|dopełniacz мн.ч.', 'końca': 'koniec|конца|dopełniacz: do końca',
      'najemców': 'najemca|арендаторов, съёмщиков|dopełniacz мн.ч.', 'popełnia': 'popełniać|совершает|popełniać błąd = совершать ошибку', 'sam': 'ten sam|тот же самый|ten sam błąd = та же ошибка', 'błąd': 'ошибка',
      'podpisuje': 'podpisywać|подписывает', 'czytając': 'czytać|читая|деепричастие -ąc: nie czytając = не читая', 'dokładnie': 'внимательно, точно', 'tymczasem': 'между тем',
      'nieprzyjemne': 'nieprzyjemny|неприятные', 'niespodzianki': 'niespodzianka|сюрпризы', 'przykład': 'przykład|пример|na przykład = например', 'zakaz': 'запрет',
      'przyjmowania': 'przyjmowanie|приёма|dopełniacz: zakaz przyjmowania gości', 'gości': 'gość|гостей|dopełniacz мн.ч.', 'noc': 'noc|ночь|na noc = на ночь', 'kary': 'kara|штрафы',
      'wcześniejsze': 'wcześniejszy|досрочное|biernik', 'wypowiedzenie': 'расторжение (договора)', 'jakiś': 'какой-то, какой-нибудь', 'punkt': 'пункт', 'niejasny': 'неясный',
      'wyjaśnienie': 'объяснение', 'zmianę': 'zmiana|изменение|biernik: prosić o zmianę', 'zapisu': 'zapis|формулировки, записи|dopełniacz', 'uczciwy': 'честный',
      'miał': 'mieć|иметь|nie będzie miał z tym problemu = у него не будет с этим проблем', 'problemu': 'problem|проблемы|dopełniacz (после отрицания)', 'podpisaniem': 'podpisanie|подписанием|narzędnik: przed podpisaniem',
      'porozmawiać': 'поговорить', 'sąsiadami': 'sąsiad|соседями|narzędnik мн.ч.', 'najlepiej': 'dobrze|лучше всего', 'wiedzą': 'wiedzieć|знают', 'budynku': 'budynek|здании|miejscownik', 'cicho': 'тихо',
      'zdarzają': 'zdarzać się|случаются', 'awarie': 'awaria|аварии, поломки', 'poprzedni': 'poprzedni|прежние, предыдущие', 'najemcy': 'najemca|арендаторы', 'wyprowadzili': 'wyprowadzić się|съехали',
      'możesz': 'móc|можешь', 'zapytać': 'спросить', 'reaguje': 'reagować|реагирует', 'zepsuje': 'zepsuć się|сломается|будущее dk', 'takiej': 'taki|такому|celownik ж.р.: dzięki takiej rozmowie',
      'rozmowie': 'rozmowa|разговору|celownik', 'dowiesz': 'dowiedzieć się|узнаешь|будущее dk', 'wygląda': 'wyglądać|выглядит', 'życie': 'жизнь', 'bloku': 'blok|многоэтажке|miejscownik',
      'pamiętaj': 'pamiętać|помни|императив', 'również': 'также', 'najemca': 'арендатор, съёмщик', 'swoje': 'swój|свои', 'prawa': 'prawo|права', 'wchodzić': 'входить',
      'uprzedzenia': 'uprzedzenie|предупреждения|dopełniacz: bez uprzedzenia', 'klucze': 'klucz|ключи', 'nagle': 'внезапно', 'podnieść': 'podnieść|поднять|podnieść czynsz = повысить квартплату',
      'zmiany': 'zmiana|изменения|dopełniacz: bez zmiany', 'wyłączyć': 'выключить, отключить', 'prądu': 'prąd|электричества|dopełniacz (после отрицания)', 'wody': 'woda|воды|dopełniacz',
      'zmusić': 'заставить', 'lokatora': 'lokator|жильца|biernik', 'wyprowadzki': 'wyprowadzka|выезда|dopełniacz: do wyprowadzki', 'razie': 'raz|случае|w razie problemów = в случае проблем',
      'problemów': 'problem|проблем|dopełniacz мн.ч.', 'zwrócić': 'zwrócić się|обратиться|zwrócić się do kogoś o coś', 'pomoc': 'помощь', 'miejskiego': 'miejski|городского|dopełniacz',
      'rzecznika': 'rzecznik|уполномоченного|rzecznik konsumentów = уполномоченный по правам потребителей', 'konsumentów': 'konsument|потребителей|dopełniacz мн.ч.', 'organizacji': 'organizacja|организаций|dopełniacz мн.ч.',
      'bezpłatnie': 'бесплатно', 'pomagają': 'pomagać|помогают', 'najemcom': 'najemca|арендаторам|celownik мн.ч.',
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
      'wysokość': 'wysokość|размер (суммы) (размер, высота)|wysokość czynszu = размер квартплаты', 'czynszu': 'czynsz|квартплаты|dopełniacz',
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
      ch('Po co robić zdjęcia w dniu przeprowadzki?', ['żeby pokazać znajomym', 'żeby właściciel nie zatrzymał kaucji za cudze szkody', 'żeby sprzedać meble'], 1, X('read', 'Благодаря фото владелец «nie będzie mógł zatrzymać kaucji za szkody, których nie zrobiłeś».')),
      ch('Jaki błąd popełnia wielu najemców?', ['nie płaci czynszu', 'podpisuje umowę, nie czytając jej dokładnie', 'nie robi zdjęć mieszkania'], 1, X('read', '«Wielu najemców popełnia ten sam błąd: podpisuje umowę, nie czytając jej dokładnie» — объяснение после двоеточия.')),
      ch('Po co rozmawiać z sąsiadami?', ['żeby dowiedzieć się, jak naprawdę wygląda życie w bloku', 'żeby pożyczyć klucze', 'żeby obniżyć czynsz'], 0, X('read', '«Dzięki takiej rozmowie dowiesz się, jak naprawdę wygląda życie w bloku».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a04', level: 'B1', after: 5, lesson: 'l05', topic: 'Święta i tradycje',
    title: 'Wigilia — najważniejszy wieczór roku',
    headline: 'Najważniejsza kolacja w roku', // перефраз заголовка для задания «подберите заголовок»
    text: `Dla większości Polaków najważniejszym dniem świąt Bożego Narodzenia jest Wigilia, czyli 24 grudnia. Tego dnia cała rodzina spotyka się przy stole, kiedy na niebie pojawi się pierwsza gwiazdka. Przed kolacją wszyscy dzielą się opłatkiem i składają sobie życzenia.

Tradycyjnie na stole powinno być dwanaście potraw. Nie je się mięsa, dlatego najpopularniejsze są ryby, zwłaszcza karp, a także barszcz z uszkami, pierogi z kapustą i grzybami oraz kutia. Wiele rodzin zostawia też jedno wolne miejsce przy stole dla niespodziewanego gościa.

Choinkę ubiera się zwykle w Wigilię rano albo kilka dni wcześniej. Kiedyś wieszano na niej jabłka, orzechy i ozdoby z papieru, które dzieci robiły same. Dziś najczęściej są to szklane bombki i kolorowe lampki, a na czubku umieszcza się gwiazdę. W wielu domach wraca jednak moda na ozdoby robione ręcznie.

Kto przynosi prezenty? To zależy od regionu. W większości domów robi to Święty Mikołaj, ale na Pomorzu i w Wielkopolsce dzieci czekają na Gwiazdora, a w Małopolsce i na Śląsku – na Aniołka albo Dzieciątko. Prezenty leżą pod choinką, a najmłodsi często muszą najpierw zaśpiewać kolędę albo powiedzieć wierszyk.

Po kolacji dzieci otwierają prezenty spod choinki, a dorośli śpiewają kolędy. Niektórzy idą o północy do kościoła na pasterkę. Choć zwyczaje powoli się zmieniają, Wigilia wciąż jest dla Polaków czasem spędzanym przede wszystkim z najbliższymi.

Święta trwają jednak dłużej. 25 i 26 grudnia to dni wolne od pracy, kiedy odwiedza się dalszą rodzinę i przyjaciół. Wtedy na stół wracają dania mięsne: pieczona kaczka, bigos czy pasztet, a na deser makowiec i sernik. Wiele osób żartuje, że po świętach trzeba przejść na dietę. Coraz więcej Polaków wyjeżdża też na święta w góry albo za granicę, ale większość nadal wybiera tradycyjną Wigilię w domu. Dla wielu najważniejsze jest bowiem to, żeby w ten wyjątkowy wieczór usiąść przy jednym stole z całą rodziną.`,
    gloss: {
      'bowiem': 'ведь, поскольку', 'wyjątkowy': 'особенный, исключительный', 'usiąść': 'сесть', 'jednym': 'jeden|одним|miejscownik: przy jednym stole', 'całą': 'cały|всей|narzędnik ж.р.', 'rodziną': 'rodzina|семьёй|narzędnik',
      'choinkę': 'choinka|ёлку|biernik', 'ubiera': 'ubierać|наряжает|choinkę ubiera się = ёлку наряжают (безличн.)', 'zwykle': 'обычно', 'wigilię': 'Wigilia|Сочельник|biernik: w Wigilię = в Сочельник',
      'dni': 'dzień|дней; дни|dopełniacz / мн.ч.', 'wcześniej': 'wcześnie|раньше', 'kiedyś': 'когда-то, раньше', 'wieszano': 'wieszać|вешали|безличная форма на -no', 'jabłka': 'jabłko|яблоки',
      'orzechy': 'orzech|орехи', 'ozdoby': 'ozdoba|украшения', 'papieru': 'papier|бумаги|dopełniacz', 'robiły': 'robić|делали|мн.ч. не мужско-личн.', 'same': 'sam|сами',
      'najczęściej': 'często|чаще всего', 'szklane': 'szklany|стеклянные', 'bombki': 'bombka|ёлочные шары', 'kolorowe': 'kolorowy|разноцветные', 'lampki': 'lampka|огоньки, гирлянда',
      'czubku': 'czubek|верхушке|miejscownik', 'umieszcza': 'umieszczać|помещает|umieszcza się = помещают (безличн.)', 'gwiazdę': 'gwiazda|звезду|biernik', 'domach': 'dom|домах|miejscownik мн.ч.',
      'wraca': 'wracać|возвращается', 'moda': 'мода', 'robione': 'robiony|сделанные|страдательное причастие', 'ręcznie': 'вручную', 'przynosi': 'przynosić|приносит',
      'zależy': 'zależeć|зависит|zależeć od czegoś', 'regionu': 'region|региона|dopełniacz', 'domów': 'dom|домов|dopełniacz мн.ч.', 'robi': 'robić|делает', 'święty': 'święty|Святой (святой)|Święty Mikołaj = Дед Мороз, Санта',
      'mikołaj': 'Mikołaj|Николай|Święty Mikołaj = Святой Николай (Санта)', 'pomorzu': 'Pomorze|Поморье (север Польши)|miejscownik', 'wielkopolsce': 'Wielkopolska|Великопольше|miejscownik',
      'czekają': 'czekać|ждут|czekać na kogoś', 'gwiazdora': 'Gwiazdor|Гвяздора (дарителя подарков)|biernik', 'małopolsce': 'Małopolska|Малопольше|miejscownik', 'śląsku': 'Śląsk|Силезии|miejscownik: na Śląsku',
      'aniołka': 'Aniołek|Ангелочка|biernik', 'dzieciątko': 'Dzieciątko|Младенца (Иисуса)|biernik', 'leżą': 'leżeć|лежат', 'choinką': 'choinka|ёлкой|narzędnik: pod choinką = под ёлкой',
      'najmłodsi': 'najmłodszy|самые младшие', 'najpierw': 'сначала', 'zaśpiewać': 'спеть', 'kolędę': 'kolęda|колядку|biernik', 'powiedzieć': 'powiedzieć|рассказать (сказать)|powiedzieć wierszyk = рассказать стишок',
      'wierszyk': 'стишок', 'święta': 'праздники', 'trwają': 'trwać|длятся', 'dłużej': 'długo|дольше', 'pracy': 'praca|работы|dopełniacz: wolne od pracy = нерабочие',
      'odwiedza': 'odwiedzać|навещает|odwiedza się = навещают (безличн.)', 'dalszą': 'dalszy|дальнюю|biernik ж.р.', 'rodzinę': 'rodzina|родню, семью|biernik', 'przyjaciół': 'przyjaciel|друзей|biernik мн.ч.',
      'stół': 'stół|стол|biernik: na stół', 'wracają': 'wracać|возвращаются', 'dania': 'danie|блюда', 'mięsne': 'mięsny|мясные', 'pieczona': 'pieczony|запечённая', 'kaczka': 'утка',
      'bigos': 'бигос (тушёная капуста с мясом)', 'pasztet': 'паштет', 'deser': 'десерт', 'makowiec': 'маковый рулет', 'sernik': 'сырник (польский чизкейк)', 'żartuje': 'żartować|шутит',
      'świętach': 'święta|праздников|miejscownik: po świętach = после праздников', 'przejść': 'przejść|перейти|przejść na dietę = сесть на диету', 'dietę': 'dieta|диету|biernik', 'wyjeżdża': 'wyjeżdżać|уезжает',
      'góry': 'góra|горы|w góry = в горы (куда)', 'granicę': 'granica|границу|za granicę = за границу (куда)', 'większość': 'большинство', 'nadal': 'по-прежнему', 'wybiera': 'wybierać|выбирает',
      'tradycyjną': 'tradycyjny|традиционный|biernik ж.р.', 'domu': 'dom|доме|miejscownik: w domu = дома',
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
      ch('Co je się 25 i 26 grudnia?', ['tylko ryby', 'również dania mięsne', 'tylko ciasta'], 1, X('read', '«Wtedy na stół wracają dania mięsne» — wracają = возвращаются: в Сочельник мяса не было.')),
      ch('Na kogo czekają dzieci na Pomorzu i w Wielkopolsce?', ['na Świętego Mikołaja', 'na Gwiazdora', 'na Aniołka'], 1, X('read', '«na Pomorzu i w Wielkopolsce dzieci czekają na Gwiazdora». Aniołek — w Małopolsce i na Śląsku.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a05', level: 'B1', after: 8, lesson: 'l09', topic: 'Podróże i transport',
    title: 'Po Polsce pociągiem',
    headline: 'Szybciej niż autem', // перефраз заголовка для задания «подберите заголовок»
    text: `Coraz więcej turystów odkrywa, że po Polsce można wygodnie podróżować pociągiem. Szybkie pociągi łączą największe miasta, a podróż z Warszawy do Krakowa trwa niewiele ponad dwie godziny. To często szybciej niż samochodem, bo nie trzeba stać w korkach ani szukać parkingu.

Bilety najlepiej kupować przez internet lub w aplikacji. Im wcześniej się je kupi, tym są tańsze. Studenci mają prawo do zniżki, a małe dzieci często podróżują bezpłatnie. Trzeba jednak pamiętać, że w okresie wakacji i świąt miejsca szybko się kończą.

Podróż pociągiem to także czas, który można dobrze wykorzystać. W czasie jazdy wiele osób czyta książki, ogląda filmy albo pracuje na laptopie. W nowoczesnych składach jest bezpłatne wifi i gniazdka przy każdym fotelu, a na dłuższych trasach – wagon restauracyjny, gdzie można zjeść ciepły posiłek lub napić się kawy. Rodziny z dziećmi mogą kupić miejsca w specjalnym przedziale, a rowerzyści – przewieźć rower.

W ostatnich latach wyremontowano też wiele dworców, na przykład w Łodzi i w Katowicach. Są tam wygodne poczekalnie, sklepy, kawiarnie i przechowalnie bagażu. Przed wyjazdem warto jednak sprawdzić rozkład jazdy w aplikacji przewoźnika, bo zdarzają się zmiany peronów i godzin odjazdu. Na stację lepiej przyjść kilka minut wcześniej: na mniejszych stacjach pociągi zatrzymują się tylko na chwilę.

Pasażerowie najczęściej narzekają na opóźnienia, zwłaszcza zimą. Mimo to kolej pozostaje jednym z najbardziej ekologicznych środków transportu. Jeden pociąg może przewieźć kilkaset osób i produkuje znacznie mniej spalin niż samochody.

Dla wielu podróżnych kolej to po prostu najwygodniejszy sposób, żeby poznać Polskę: wsiada się w centrum jednego miasta, a wysiada w centrum drugiego, bez stresu i bez szukania drogi. A widoki za oknem – lasy, pola, rzeki i małe wioski – to dodatkowa nagroda za wybór kolei. Coraz częściej pociąg wybierają też firmy, które wysyłają pracowników w podróże służbowe.`,
    gloss: {
      'widoki': 'widok|виды, пейзажи', 'oknem': 'okno|окном|narzędnik: za oknem', 'lasy': 'las|леса', 'pola': 'pole|поля', 'rzeki': 'rzeka|реки', 'wioski': 'wioska|деревни', 'dodatkowa': 'dodatkowy|дополнительная',
      'nagroda': 'награда', 'wybór': 'выбор', 'kolei': 'kolej|железной дороги|dopełniacz', 'firmy': 'firma|фирмы, компании', 'wysyłają': 'wysyłać|отправляют', 'pracowników': 'pracownik|сотрудников|biernik мн.ч.',
      'podróże': 'podróż|поездки|biernik мн.ч.', 'służbowe': 'służbowy|служебные|podróż służbowa = командировка',
      'wykorzystać': 'использовать', 'czasie': 'czas|время|miejscownik: w czasie = во время', 'czas': 'время', 'jazdy': 'jazda|поездки|dopełniacz: w czasie jazdy; rozkład jazdy = расписание',
      'czyta': 'czytać|читает', 'książki': 'książka|книги', 'ogląda': 'oglądać|смотрит', 'filmy': 'film|фильмы', 'laptopie': 'laptop|ноутбуке|miejscownik', 'nowoczesnych': 'nowoczesny|современных|miejscownik мн.ч.',
      'składach': 'skład|составах (поездах)|miejscownik мн.ч.', 'bezpłatne': 'bezpłatny|бесплатный', 'wifi': 'вайфай', 'gniazdka': 'gniazdko|розетки', 'każdym': 'każdy|каждом|miejscownik',
      'fotelu': 'fotel|кресле|miejscownik', 'dłuższych': 'dłuższy|более длинных|miejscownik мн.ч.', 'trasach': 'trasa|маршрутах|miejscownik мн.ч.', 'wagon': 'вагон', 'restauracyjny': 'restauracyjny|ресторанный|wagon restauracyjny = вагон-ресторан',
      'zjeść': 'съесть, поесть', 'ciepły': 'ciepły|горячую (еду)|тёплый', 'posiłek': 'еда, приём пищи', 'napić': 'napić się|выпить|napić się kawy', 'kawy': 'kawa|кофе|dopełniacz',
      'rodziny': 'rodzina|семьи', 'dziećmi': 'dziecko|детьми|narzędnik мн.ч.', 'kupić': 'купить', 'specjalnym': 'specjalny|специальном|miejscownik', 'przedziale': 'przedział|купе|miejscownik',
      'rowerzyści': 'rowerzysta|велосипедисты', 'rower': 'велосипед', 'ostatnich': 'ostatni|последних|miejscownik мн.ч.', 'latach': 'rok|годы|miejscownik мн.ч.: w ostatnich latach = в последние годы',
      'wyremontowano': 'wyremontować|отремонтировали|безличная форма на -no', 'dworców': 'dworzec|вокзалов|dopełniacz мн.ч.', 'przykład': 'przykład|пример|na przykład = например', 'łodzi': 'Łódź|Лодзи|miejscownik',
      'katowicach': 'Katowice|Катовице|miejscownik', 'wygodne': 'wygodny|удобные', 'poczekalnie': 'poczekalnia|залы ожидания', 'sklepy': 'sklep|магазины', 'kawiarnie': 'kawiarnia|кафе',
      'przechowalnie': 'przechowalnia|камеры хранения', 'bagażu': 'bagaż|багажа|dopełniacz', 'wyjazdem': 'wyjazd|отъездом|narzędnik: przed wyjazdem', 'sprawdzić': 'проверить',
      'rozkład': 'rozkład|расписание|rozkład jazdy = расписание поездов', 'przewoźnika': 'przewoźnik|перевозчика|dopełniacz', 'zdarzają': 'zdarzać się|случаются', 'zmiany': 'zmiana|изменения',
      'peronów': 'peron|платформ|dopełniacz мн.ч.', 'godzin': 'godzina|времени, часов|dopełniacz мн.ч.', 'odjazdu': 'odjazd|отправления|dopełniacz', 'stację': 'stacja|станцию|biernik',
      'lepiej': 'dobrze|лучше', 'przyjść': 'прийти', 'minut': 'minuta|минут|dopełniacz мн.ч.', 'mniejszych': 'mniejszy|небольших|miejscownik мн.ч.', 'stacjach': 'stacja|станциях|miejscownik мн.ч.',
      'zatrzymują': 'zatrzymywać się|останавливаются', 'chwilę': 'chwila|минутку|na chwilę = ненадолго', 'podróżnych': 'podróżny|путешественников|dopełniacz мн.ч.', 'prostu': 'prosty|просто|po prostu = просто',
      'najwygodniejszy': 'najwygodniejszy|самый удобный', 'sposób': 'способ', 'poznać': 'poznać|узнать (страну)|узнать, познакомиться', 'polskę': 'Polska|Польшу|biernik',
      'wsiada': 'wsiadać|садится (в транспорт)|wsiada się = садишься (безличн.)', 'centrum': 'centrum|центре (центр)|в ед.ч. не склоняется', 'jednego': 'jeden|одного|dopełniacz', 'wysiada': 'wysiadać|выходит (из транспорта)',
      'drugiego': 'drugi|другого|dopełniacz', 'stresu': 'stres|стресса|dopełniacz', 'szukania': 'szukanie|поиска|dopełniacz', 'drogi': 'droga|дороги|dopełniacz',
      'turystów': 'turysta|туристов|dopełniacz мн.ч.', 'odkrywa': 'odkrywać|открывает (для себя)', 'wygodnie': 'удобно',
      'podróżować': 'путешествовать, ездить', 'pociągiem': 'pociąg|поездом|narzędnik', 'szybkie': 'szybki|быстрые', 'pociągi': 'pociąg|поезда',
      'łączą': 'łączyć|соединяют', 'największe': 'największy|самые большие', 'miasta': 'miasto|города', 'podróż': 'поездка, путешествие',
      'warszawy': 'Warszawa|Варшавы|dopełniacz: z Warszawy', 'krakowa': 'Kraków|Кракова|dopełniacz: do Krakowa', 'trwa': 'trwać|длится',
      'niewiele': 'niewiele|ненамного (немного)|niewiele ponad = чуть больше', 'godziny': 'godzina|часа|2–4 godziny', 'szybciej': 'szybko|быстрее|сравнительная степень',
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
      ch('Co można robić w czasie jazdy pociągiem?', ['tylko spać', 'czytać, oglądać filmy albo pracować', 'prowadzić samochód'], 1, X('read', '«W czasie jazdy wiele osób czyta książki, ogląda filmy albo pracuje na laptopie».')),
      tf('Na mniejszych stacjach pociągi stoją bardzo długo.', false, X('read', '«na mniejszych stacjach pociągi zatrzymują się tylko na chwilę» — na chwilę = ненадолго.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a06', level: 'B1', after: 10, lesson: 'l10', topic: 'Zdrowie',
    title: 'Lekarz rodzinny, nocna pomoc czy SOR?',
    headline: 'Gdzie szukać pomocy, gdy boli', // перефраз заголовка для задания «подберите заголовок»
    text: `W Polsce osoby, które mają ubezpieczenie zdrowotne, mogą bezpłatnie korzystać z publicznej służby zdrowia. Pierwszym krokiem jest zawsze lekarz rodzinny. To on bada pacjenta, wystawia recepty i zwolnienia lekarskie, a w razie potrzeby daje skierowanie do specjalisty.

Do lekarza rodzinnego można zapisać się przez telefon, przez internet albo osobiście w przychodni. Na pierwszą wizytę trzeba zabrać dowód osobisty albo inny dokument tożsamości. Coraz częściej wizyta nie wymaga nawet wyjścia z domu. W czasie teleporady lekarz rozmawia z pacjentem przez telefon i, jeśli to konieczne, wystawia e-receptę. Pacjent dostaje wtedy SMS z czterocyfrowym kodem. W aptece wystarczy podać ten kod i numer PESEL, żeby odebrać lek.

Z mniejszymi problemami, takimi jak katar czy lekki ból gardła, warto najpierw pójść do apteki. Wiele leków na przeziębienie można kupić bez recepty. Farmaceuta doradzi, czy wystarczy syrop, tabletki albo krople, i powie, jak je stosować. Jeśli jednak objawy nie mijają po kilku dniach, trzeba umówić się na wizytę u lekarza.

Wielu pacjentów nie wie jednak, gdzie szukać pomocy wieczorem lub w weekend. Wtedy działa nocna i świąteczna opieka zdrowotna. Można tam pójść na przykład z wysoką gorączką albo silnym bólem ucha.

SOR, czyli szpitalny oddział ratunkowy, jest przeznaczony dla osób w stanie zagrożenia życia: po wypadku, z silnym bólem w klatce piersiowej albo z trudnościami w oddychaniu. Lekarze apelują, żeby nie przychodzić tam z przeziębieniem, bo przez to inni pacjenci muszą dłużej czekać. W nagłych sytuacjach trzeba dzwonić pod numer alarmowy 112.

Warto też pamiętać, że numer 112 jest bezpłatny i działa w całej Unii Europejskiej. Dzwoniąc, trzeba spokojnie podać adres, opisać, co się stało, i nie rozłączać się, dopóki dyspozytor na to nie pozwoli. Dyspozytor może też przez telefon wyjaśnić, jak udzielić pierwszej pomocy, zanim przyjedzie karetka. W Polsce działa również numer 999 – to bezpośredni numer pogotowia ratunkowego.`,
    gloss: {
      'wyjaśnić': 'объяснить', 'udzielić': 'udzielić|оказать|udzielić pierwszej pomocy = оказать первую помощь', 'pierwszej': 'pierwszy|первой|dopełniacz ж.р.', 'zanim': 'прежде чем, до того как',
      'przyjedzie': 'przyjechać|приедет', 'karetka': 'машина скорой помощи', 'również': 'также', 'bezpośredni': 'прямой', 'pogotowia': 'pogotowie|скорой помощи|dopełniacz', 'ratunkowego': 'ratunkowy|неотложной|pogotowie ratunkowe = скорая помощь',
      'zapisać': 'zapisać się|записаться', 'telefon': 'телефон', 'internet': 'интернет', 'osobiście': 'лично', 'przychodni': 'przychodnia|поликлинике|miejscownik', 'pierwszą': 'pierwszy|первый|biernik ж.р.',
      'wizytę': 'wizyta|приём, визит|biernik', 'zabrać': 'взять с собой', 'dowód': 'dowód|удостоверение|dowód osobisty = удостоверение личности (ID)', 'osobisty': 'личный', 'inny': 'другой', 'dokument': 'документ',
      'tożsamości': 'tożsamość|личности|dokument tożsamości = удостоверение личности', 'wizyta': 'приём, визит', 'wymaga': 'wymagać|требует|+ dopełniacz', 'wyjścia': 'wyjście|выхода|dopełniacz',
      'domu': 'dom|дома|dopełniacz: z domu', 'czasie': 'czas|время|miejscownik: w czasie = во время', 'teleporady': 'teleporada|телеконсультации|dopełniacz', 'rozmawia': 'rozmawiać|разговаривает',
      'pacjentem': 'pacjent|пациентом|narzędnik', 'konieczne': 'konieczny|необходимо', 'e-receptę': 'e-recepta|электронный рецепт|biernik', 'pacjent': 'пациент', 'dostaje': 'dostawać|получает',
      'sms': 'SMS|СМС', 'czterocyfrowym': 'czterocyfrowy|четырёхзначным|narzędnik', 'kodem': 'kod|кодом|narzędnik', 'aptece': 'apteka|аптеке|miejscownik', 'wystarczy': 'wystarczyć|достаточно',
      'podać': 'назвать, сообщить', 'kod': 'код', 'pesel': 'PESEL|ПЕСЕЛЬ (личный идентификационный номер)', 'odebrać': 'получить, забрать', 'lek': 'лекарство',
      'mniejszymi': 'mniejszy|меньшими|narzędnik мн.ч.', 'problemami': 'problem|проблемами|narzędnik мн.ч.', 'takimi': 'taki|такими|takimi jak = такими как', 'katar': 'насморк', 'lekki': 'лёгкий',
      'ból': 'боль', 'gardła': 'gardło|горла|dopełniacz', 'najpierw': 'сначала', 'apteki': 'apteka|аптеки|dopełniacz: do apteki = в аптеку', 'leków': 'lek|лекарств|dopełniacz мн.ч.',
      'przeziębienie': 'przeziębienie|простуду (простуда)|biernik: leki na przeziębienie', 'kupić': 'купить', 'farmaceuta': 'фармацевт', 'doradzi': 'doradzić|посоветует|будущее dk', 'syrop': 'сироп',
      'tabletki': 'tabletka|таблетки', 'krople': 'kropla|капли', 'powie': 'powiedzieć|скажет|будущее dk', 'je': 'one|их|biernik мн.ч. (лекарства)', 'stosować': 'применять, принимать (лекарство)',
      'objawy': 'objaw|симптомы', 'mijają': 'mijać|проходят', 'dniach': 'dzień|днях|miejscownik мн.ч.: po kilku dniach = через несколько дней', 'umówić': 'umówić się|записаться, договориться|umówić się na wizytę',
      'lekarza': 'lekarz|врача|dopełniacz: u lekarza, do lekarza', 'pamiętać': 'помнить', 'bezpłatny': 'бесплатный', 'całej': 'cały|всём|miejscownik ж.р.', 'unii': 'Unia|Союзе|miejscownik: w Unii Europejskiej',
      'europejskiej': 'europejski|Европейском|miejscownik ж.р.', 'dzwoniąc': 'dzwonić|звоня|деепричастие -ąc', 'spokojnie': 'спокойно', 'adres': 'адрес', 'opisać': 'описать',
      'stało': 'stać się|случилось|co się stało = что случилось', 'rozłączać': 'rozłączać się|отключаться, класть трубку', 'dopóki': 'dopóki|пока|dopóki… nie = пока не', 'dyspozytor': 'диспетчер',
      'pozwoli': 'pozwolić|разрешит|будущее dk',
      'lekarz': 'врач', 'rodzinny': 'семейный', 'nocna': 'nocny|ночная', 'pomoc': 'помощь', 'sor': 'SOR|приёмный покой, «скорая» в больнице|szpitalny oddział ratunkowy',
      'ubezpieczenie': 'страховка', 'zdrowotne': 'zdrowotny|медицинское|ubezpieczenie zdrowotne = медстраховка', 'bezpłatnie': 'бесплатно',
      'korzystać': 'korzystać|пользоваться|korzystać z czegoś', 'publicznej': 'publiczny|государственной, публичной|dopełniacz ж.р.',
      'służby': 'służba|службы|służba zdrowia = здравоохранение', 'zdrowia': 'zdrowie|здоровья|dopełniacz', 'pierwszym': 'pierwszy|первым|narzędnik',
      'krokiem': 'krok|шагом|narzędnik', 'bada': 'badać|осматривает, обследует', 'pacjenta': 'pacjent|пациента|biernik',
      'wystawia': 'wystawiać|выписывает', 'recepty': 'recepta|рецепты; рецепта|мн.ч.; dopełniacz: bez recepty = без рецепта', 'zwolnienia': 'zwolnienie|больничные (листы)', 'lekarskie': 'lekarski|врачебные|zwolnienie lekarskie = больничный',
      'razie': 'raz|случае|w razie potrzeby = в случае необходимости', 'potrzeby': 'potrzeba|необходимости|dopełniacz', 'daje': 'dawać|даёт',
      'skierowanie': 'направление', 'specjalisty': 'specjalista|специалисту|dopełniacz: do specjalisty', 'pacjentów': 'pacjent|пациентов|dopełniacz мн.ч.',
      'szukać': 'искать', 'pomocy': 'pomoc|помощи|dopełniacz', 'weekend': 'выходные', 'działa': 'działać|работает, действует',
      'świąteczna': 'świąteczny|праздничная', 'opieka': 'opieka|помощь (забота, помощь)|opieka zdrowotna = медицинская помощь', 'zdrowotna': 'zdrowotny|медицинская',
      'pójść': 'пойти', 'przykład': 'przykład|пример|na przykład = например', 'wysoką': 'wysoki|высокой|narzędnik ж.р.', 'gorączką': 'gorączka|температурой, жаром|narzędnik: z gorączką',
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
      ch('Co pacjent dostaje razem z e-receptą?', ['papierową receptę', 'SMS z kodem', 'skierowanie do szpitala'], 1, X('read', '«Pacjent dostaje wtedy SMS z czterocyfrowym kodem».')),
      tf('Teleporada to wizyta lekarza w domu pacjenta.', false, X('read', '«W czasie teleporady lekarz rozmawia z pacjentem przez telefon» — tele- = на расстоянии.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a07', level: 'B1+', after: 14, lesson: 'l15', topic: 'Edukacja i technologia',
    title: 'Smartfon w szkole — zakazać czy pozwolić?',
    headline: 'Telefon do szafki?', // перефраз заголовка для задания «подберите заголовок»
    text: `Czy uczniowie powinni korzystać ze smartfonów w szkole? To pytanie od lat wywołuje gorące dyskusje wśród rodziców i nauczycieli. W niektórych krajach telefony w szkołach są już całkowicie zakazane, a w Polsce coraz więcej szkół wprowadza własne regulaminy.

Zwolennicy zakazu podkreślają, że telefony rozpraszają uczniów i utrudniają koncentrację. Zauważają też, że dzieci na przerwach zamiast rozmawiać, wpatrują się w ekrany. Przeciwnicy odpowiadają, że smartfon może być przydatnym narzędziem do nauki, na przykład do szukania informacji czy nauki języków. Ich zdaniem szkoła powinna uczyć mądrego korzystania z technologii, a nie udawać, że jej nie ma.

Jedna z warszawskich szkół wprowadziła zakaz używania telefonów na przerwach pół roku temu. Nauczyciele od razu zauważyli różnicę. – Uczniowie znowu ze sobą rozmawiają, grają w gry planszowe, a nawet częściej wychodzą na boisko – mówi dyrektorka szkoły. Na początku uczniowie narzekali, ale po kilku tygodniach większość przyzwyczaiła się do nowych zasad. Według dyrekcji poprawiły się też oceny, chociaż na wnioski jest jeszcze za wcześnie. Nie wszyscy byli jednak zadowoleni. Część rodziców protestowała, bo bała się, że w nagłej sytuacji nie będzie mogła skontaktować się z dzieckiem.

Wielu ekspertów proponuje rozwiązanie pośrednie: telefony w szafkach podczas lekcji, ale z możliwością użycia ich na zajęciach, jeśli nauczyciel uzna to za potrzebne.

Psycholodzy zwracają uwagę na jeszcze jedną rzecz: dzieci uczą się, obserwując dorosłych. Jeśli rodzice przy obiedzie przeglądają wiadomości, trudno oczekiwać, że dziecko odłoży telefon. Dlatego proponują, żeby w domu wprowadzić proste zasady, takie same dla wszystkich: żadnych ekranów przy stole i na godzinę przed snem. Ważne, żeby rodzice nie tylko zakazywali, ale też tłumaczyli, dlaczego te zasady są potrzebne. Dzieci łatwiej akceptują zasady, które rozumieją.

Jedno jest pewne: technologia zmienia się szybciej niż szkolne regulaminy, więc dyskusja o smartfonach na pewno szybko się nie skończy. Być może za kilka lat będziemy rozmawiać już nie o telefonach, ale o okularach z dostępem do internetu albo o sztucznej inteligencji, która odrobi za ucznia pracę domową.`,
    gloss: {
      'łatwiej': 'łatwo|легче', 'akceptują': 'akceptować|принимают', 'rozumieją': 'rozumieć|понимают',
      'jedna': 'jeden|одна|jedna z = одна из', 'warszawskich': 'warszawski|варшавских|dopełniacz мн.ч.', 'wprowadziła': 'wprowadzić|ввела', 'zakaz': 'запрет', 'używania': 'używanie|использования|dopełniacz',
      'telefonów': 'telefon|телефонов|dopełniacz мн.ч.', 'pół': 'pół|пол- (половина)|pół roku temu = полгода назад', 'nauczyciele': 'nauczyciel|учителя', 'razu': 'raz|сразу|od razu = сразу',
      'zauważyli': 'zauważyć|заметили', 'różnicę': 'różnica|разницу|biernik', 'znowu': 'снова', 'sobą': 'siebie|собой|ze sobą = друг с другом', 'rozmawiają': 'rozmawiać|разговаривают',
      'grają': 'grać|играют|grać w gry = играть в игры', 'gry': 'gra|игры', 'planszowe': 'planszowy|настольные|gry planszowe = настольные игры', 'wychodzą': 'wychodzić|выходят',
      'boisko': 'boisko|спортплощадку (спортплощадка)|biernik: wychodzić na boisko', 'dyrektorka': 'директор (женщина)', 'szkoły': 'szkoła|школы|dopełniacz', 'początku': 'początek|начале|na początku = вначале',
      'narzekali': 'narzekać|жаловались', 'tygodniach': 'tydzień|неделях|miejscownik мн.ч.: po kilku tygodniach = через несколько недель', 'większość': 'большинство',
      'przyzwyczaiła': 'przyzwyczaić się|привыкла|przyzwyczaić się do czegoś', 'nowych': 'nowy|новым|dopełniacz мн.ч.', 'zasad': 'zasada|правил|dopełniacz мн.ч.', 'dyrekcji': 'dyrekcja|дирекции|dopełniacz',
      'poprawiły': 'poprawić się|улучшились', 'oceny': 'ocena|оценки', 'wnioski': 'wniosek|выводы', 'wcześnie': 'wcześnie|рано|za wcześnie = слишком рано', 'zadowoleni': 'zadowolony|довольны|мн.ч. мужско-личн.',
      'część': 'часть', 'protestowała': 'protestować|протестовала|część rodziców protestowała = часть родителей протестовала', 'bała': 'bać się|боялась', 'nagłej': 'nagły|внезапной, экстренной|miejscownik ж.р.',
      'sytuacji': 'sytuacja|ситуации|miejscownik', 'mogła': 'móc|могла', 'skontaktować': 'skontaktować się|связаться', 'dzieckiem': 'dziecko|ребёнком|narzędnik', 'psycholodzy': 'psycholog|психологи',
      'zwracają': 'zwracać|обращают|zwracać uwagę = обращать внимание', 'uwagę': 'uwaga|внимание|biernik', 'jedną': 'jeden|одну|biernik ж.р.', 'rzecz': 'вещь', 'uczą': 'uczyć się|учатся',
      'obserwując': 'obserwować|наблюдая|деепричастие -ąc', 'dorosłych': 'dorosły|взрослых|biernik мн.ч.', 'rodzice': 'rodzice|родители', 'obiedzie': 'obiad|обеде|miejscownik: przy obiedzie = за обедом',
      'przeglądają': 'przeglądać|просматривают', 'wiadomości': 'wiadomość|новости, сообщения', 'oczekiwać': 'ожидать', 'dziecko': 'ребёнок', 'odłoży': 'odłożyć|отложит|будущее dk', 'telefon': 'телефон',
      'proponują': 'proponować|предлагают', 'domu': 'dom|доме|miejscownik: w domu = дома', 'wprowadzić': 'ввести', 'proste': 'prosty|простые', 'zasady': 'zasada|правила', 'same': 'sam|самые|takie same = одинаковые',
      'żadnych': 'żaden|никаких|dopełniacz мн.ч.', 'ekranów': 'ekran|экранов|dopełniacz мн.ч.', 'stole': 'stół|столом|miejscownik: przy stole = за столом', 'godzinę': 'godzina|час|na godzinę przed = за час до',
      'snem': 'sen|сном|narzędnik: przed snem = перед сном', 'ważne': 'ważny|важно', 'zakazywali': 'zakazywać|запрещали|форма на -li после żeby', 'tłumaczyli': 'tłumaczyć|объясняли|форма на -li после żeby',
      'jedno': 'jeden|одно|jedno jest pewne = одно ясно', 'pewne': 'pewny|несомненно, точно', 'zmienia': 'zmieniać się|меняется', 'szybciej': 'szybko|быстрее', 'szkolne': 'szkolny|школьные',
      'dyskusja': 'дискуссия', 'smartfonach': 'smartfon|смартфонах|miejscownik мн.ч.', 'pewno': 'pewny|наверняка|na pewno = наверняка', 'skończy': 'skończyć się|закончится|будущее dk',
      'będziemy': 'być|будем', 'telefonach': 'telefon|телефонах|miejscownik мн.ч.', 'okularach': 'okulary|очках|miejscownik', 'dostępem': 'dostęp|доступом|narzędnik', 'internetu': 'internet|интернету|dopełniacz: dostęp do internetu',
      'sztucznej': 'sztuczny|искусственном|miejscownik ж.р.', 'inteligencji': 'inteligencja|интеллекте|sztuczna inteligencja = искусственный интеллект', 'odrobi': 'odrobić|сделает|odrobić pracę domową = сделать домашнее задание',
      'ucznia': 'uczeń|ученика|dopełniacz: za ucznia = за ученика', 'pracę': 'praca|работу|biernik', 'domową': 'domowy|домашнюю|praca domowa = домашнее задание',
      'smartfon': 'смартфон', 'szkole': 'szkoła|школе|miejscownik', 'zakazać': 'запретить', 'pozwolić': 'разрешить',
      'uczniowie': 'uczeń|ученики', 'powinni': 'powinien|должны|мн.ч. мужско-личн.', 'korzystać': 'korzystać|пользоваться|korzystać z czegoś',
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
      ch('Co zauważyli nauczyciele po wprowadzeniu zakazu?', ['uczniowie więcej ze sobą rozmawiają', 'uczniowie częściej się spóźniają', 'uczniowie mniej czytają'], 0, X('read', '«Uczniowie znowu ze sobą rozmawiają, grają w gry planszowe…».')),
      ch('Jaką zasadę proponują psycholodzy dla rodzin?', ['telefon tylko w weekend', 'żadnych ekranów przy stole i na godzinę przed snem', 'zakaz telefonów tylko dla dzieci'], 1, X('read', '«żadnych ekranów przy stole i na godzinę przed snem» — zasady «takie same dla wszystkich», также для взрослых.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a08', level: 'B1+', after: 16, lesson: 'l17', topic: 'Czas wolny i sport',
    title: 'Biegam, więc jestem',
    headline: 'Moda na ruch', // перефраз заголовка для задания «подберите заголовок»
    text: `Jeszcze dwadzieścia lat temu biegacz w parku budził zdziwienie. Dziś w każdym większym mieście w weekend można spotkać setki osób w sportowych butach. Bieganie stało się w Polsce jednym z najpopularniejszych sposobów spędzania wolnego czasu.

Dlaczego? Przede wszystkim jest tanie i nie wymaga specjalnych umiejętności. Wystarczą wygodne buty i odrobina motywacji. Biegając regularnie, poprawiamy kondycję, obniżamy poziom stresu i lepiej śpimy. Coraz popularniejsze są też amatorskie biegi uliczne, w których bierze udział nawet kilkadziesiąt tysięcy osób.

Pani Ewa z Poznania zaczęła biegać dopiero po czterdziestce. – Lekarz powiedział mi, że muszę schudnąć i więcej się ruszać – wspomina. – Na początku nie potrafiłam przebiec nawet kilometra. Po pół roku biegałam już pięć kilometrów bez przerwy, a po roku wystartowałam w pierwszym półmaratonie. Nie byłam szybka, ale kiedy przekroczyłam linię mety, płakałam ze szczęścia. Mąż i dzieci najpierw się ze mnie śmiali, a teraz biegają razem ze mną.

Lekarze ostrzegają jednak, żeby nie przesadzać. Początkujący biegacze często chcą zbyt szybko osiągnąć dobre wyniki i nabawiają się kontuzji. Zaczynając przygodę z bieganiem, warto łączyć marsz z truchtem i stopniowo wydłużać dystans. Najważniejsze jest, żeby ruch sprawiał przyjemność, a nie stał się kolejnym obowiązkiem.

Wiele osób łatwiej znajduje motywację w grupie. W prawie każdym mieście działają kluby biegowe, które organizują wspólne treningi, często bezpłatne. Prowadzą je doświadczeni trenerzy, którzy pomagają przygotować plan i pokazują, jak prawidłowo się rozgrzać. Spotykają się tam ludzie w różnym wieku i o różnych zawodach: studenci, informatycy, emeryci. Taki wspólny trening to też dobra okazja, żeby poznać nowych ludzi. Popularne są też biegi charytatywne. Uczestnicy płacą opłatę startową, a pieniądze trafiają na przykład do chorych dzieci albo do schroniska dla zwierząt.

Pani Ewa biega dziś trzy razy w tygodniu. – Nie liczę już kilometrów ani minut – mówi. – Najważniejsza jest regularność, a nie wynik. Bieganie dało mi nie tylko lepszą kondycję, ale też nowych przyjaciół. W przyszłym roku chcę przebiec maraton. Może nie będę pierwsza, ale na pewno dobiegnę do mety.`,
    gloss: {
      'razem': 'вместе', 'mną': 'ja|мной|narzędnik: ze mną = со мной', 'taki': 'такой', 'wspólny': 'совместный', 'trening': 'тренировка', 'dobra': 'dobry|хорошая|ж.р.', 'okazja': 'возможность, повод',
      'poznać': 'познакомиться с, узнать', 'przyszłym': 'przyszły|следующем|miejscownik: w przyszłym roku = в следующем году', 'chcę': 'chcieć|хочу', 'maraton': 'марафон', 'będę': 'być|буду',
      'pierwsza': 'pierwszy|первой|ж.р.', 'pewno': 'pewny|наверняка|na pewno = наверняка', 'dobiegnę': 'dobiec|добегу|будущее dk',
      'pani': 'pani|госпожа; пани (вежливо о женщине)', 'ewa': 'Ewa|Эва (имя)', 'poznania': 'Poznań|Познани|dopełniacz: z Poznania = из Познани', 'zaczęła': 'zacząć|начала', 'biegać': 'бегать',
      'dopiero': 'только, лишь', 'czterdziestce': 'czterdziestka|сорока (годах)|po czterdziestce = после сорока', 'lekarz': 'врач', 'powiedział': 'powiedzieć|сказал', 'muszę': 'musieć|должна, мне надо',
      'schudnąć': 'похудеть', 'ruszać': 'ruszać się|двигаться', 'wspomina': 'wspominać|вспоминает', 'początku': 'początek|начале|na początku = вначале', 'potrafiłam': 'potrafić|(я) могла, умела',
      'przebiec': 'пробежать', 'kilometra': 'kilometr|километра|dopełniacz (после отрицания)', 'pół': 'pół|пол- (половина)|po pół roku = через полгода', 'biegałam': 'biegać|(я) бегала',
      'kilometrów': 'kilometr|километров|dopełniacz мн.ч.', 'przerwy': 'przerwa|перерыва|bez przerwy = без перерыва', 'wystartowałam': 'wystartować|(я) стартовала, участвовала',
      'pierwszym': 'pierwszy|первом|miejscownik', 'półmaratonie': 'półmaraton|полумарафоне|miejscownik', 'szybka': 'szybki|быстрой|ж.р.', 'przekroczyłam': 'przekroczyć|(я) пересекла',
      'linię': 'linia|линию|biernik', 'mety': 'meta|финиша|dopełniacz: linia mety = финишная черта', 'płakałam': 'płakać|(я) плакала', 'szczęścia': 'szczęście|счастья|dopełniacz: ze szczęścia = от счастья',
      'mąż': 'муж', 'najpierw': 'сначала', 'śmiali': 'śmiać się|смеялись|śmiać się z kogoś = смеяться над кем-то', 'biegają': 'biegać|бегают', 'łatwiej': 'łatwo|легче', 'znajduje': 'znajdować|находит',
      'motywację': 'motywacja|мотивацию|biernik', 'grupie': 'grupa|группе|miejscownik', 'działają': 'działać|действуют, работают', 'kluby': 'klub|клубы', 'biegowe': 'biegowy|беговые',
      'organizują': 'organizować|организуют', 'wspólne': 'wspólny|совместные', 'treningi': 'trening|тренировки', 'bezpłatne': 'bezpłatny|бесплатные', 'prowadzą': 'prowadzić|ведут, проводят',
      'je': 'one|их|biernik мн.ч. (тренировки)', 'doświadczeni': 'doświadczony|опытные', 'trenerzy': 'trener|тренеры', 'pomagają': 'pomagać|помогают', 'przygotować': 'подготовить', 'plan': 'план',
      'pokazują': 'pokazywać|показывают', 'prawidłowo': 'правильно', 'rozgrzać': 'rozgrzać się|разогреться, сделать разминку', 'spotykają': 'spotykać się|встречаются', 'różnym': 'różny|разном|miejscownik',
      'wieku': 'wiek|возрасте|miejscownik: w różnym wieku', 'różnych': 'różny|разных|miejscownik мн.ч.', 'zawodach': 'zawód|профессиях|miejscownik мн.ч.', 'studenci': 'student|студенты',
      'informatycy': 'informatyk|айтишники', 'emeryci': 'emeryt|пенсионеры', 'popularne': 'popularny|популярны', 'charytatywne': 'charytatywny|благотворительные', 'uczestnicy': 'uczestnik|участники',
      'płacą': 'płacić|платят', 'opłatę': 'opłata|взнос, плату|biernik', 'startową': 'startowy|стартовый|opłata startowa = стартовый взнос', 'pieniądze': 'деньги', 'trafiają': 'trafiać|попадают, идут',
      'przykład': 'przykład|пример|na przykład = например', 'chorych': 'chory|больных|dopełniacz мн.ч.', 'schroniska': 'schronisko|приюта|dopełniacz', 'zwierząt': 'zwierzę|животных|dopełniacz мн.ч.',
      'biega': 'biegać|бегает', 'liczę': 'liczyć|считаю', 'minut': 'minuta|минут|dopełniacz мн.ч.', 'najważniejsza': 'najważniejszy|самая важная', 'regularność': 'регулярность', 'wynik': 'результат',
      'dało': 'dać|дало', 'lepszą': 'lepszy|лучшую|biernik ж.р.', 'nowych': 'nowy|новых|biernik мн.ч. мужско-личн.', 'przyjaciół': 'przyjaciel|друзей|biernik мн.ч.',
      'biegam': 'biegać|бегаю', 'jestem': 'być|существую, есть|«Biegam, więc jestem» — игра с «Мыслю, следовательно, существую»',
      'temu': 'temu|назад|dwadzieścia lat temu = двадцать лет назад', 'biegacz': 'бегун', 'parku': 'park|парке|miejscownik',
      'budził': 'budzić|вызывал (будил)|budzić zdziwienie = вызывать удивление', 'zdziwienie': 'удивление', 'każdym': 'każdy|каждом|miejscownik',
      'większym': 'większy|большем, крупном|miejscownik', 'mieście': 'miasto|городе|miejscownik', 'weekend': 'выходные', 'spotkać': 'встретить',
      'setki': 'setka|сотни', 'sportowych': 'sportowy|спортивных|miejscownik мн.ч.', 'butach': 'but|обуви, ботинках|miejscownik мн.ч.: w butach',
      'bieganie': 'bieganie|бег (бег (занятие))|отглагольное существительное от biegać', 'stało': 'stać się|стало|bieganie stało się = бег стал',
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
      ch('Dlaczego pani Ewa zaczęła biegać?', ['bo chciała wygrać maraton', 'bo lekarz powiedział, że musi schudnąć', 'bo namówił ją mąż'], 1, X('read', '«Lekarz powiedział mi, że muszę schudnąć i więcej się ruszać». Муж, наоборот, сначала смеялся.')),
      ch('Gdzie trafiają pieniądze z biegów charytatywnych?', ['do zwycięzców biegu', 'na przykład do chorych dzieci albo do schroniska dla zwierząt', 'do klubów biegowych'], 1, X('read', '«pieniądze trafiają na przykład do chorych dzieci albo do schroniska dla zwierząt». Charytatywny = благотворительный.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a09', level: 'A2+', after: 1, lesson: 'l02', topic: 'Zakupy i jedzenie',
    title: 'Sobota na targu',
    headline: 'Zakupy jak dawniej', // перефраз заголовка для задания «подберите заголовок»
    text: `W każdą sobotę rano pani Krystyna idzie na targ. Mówi, że tam warzywa i owoce są świeższe i smaczniejsze niż w supermarkecie. Kupuje zwykle kilogram ziemniaków, pęczek marchewki, dwie główki sałaty i trochę truskawek, jeśli jest sezon.

Targ w jej dzielnicy jest czynny od wtorku do soboty, od siódmej do czternastej. Sprzedawcy przyjeżdżają bardzo wcześnie, często jeszcze przed szóstą, żeby rozłożyć towar. Najwięcej ludzi przychodzi w sobotę, bo wtedy wszyscy mają wolne. Oprócz warzyw i owoców można tu kupić jajka, miód, ryby i kwiaty. Są też stoiska z ubraniami, butami i zabawkami dla dzieci.

– Lubię rozmawiać ze sprzedawcami. Znam ich od lat i wiem, że sprzedają produkty z własnych gospodarstw – opowiada. – Czasem pani przy stoisku z serami daje mi spróbować nowego twarogu.

Pani Krystyna zawsze robi w domu listę zakupów, ale rzadko trzyma się planu. – Idę po ziemniaki, a wracam z czereśniami i grzybami, bo wyglądały tak pięknie! – śmieje się. W sezonie kupuje też ogórki i koperek, bo latem robi z wnuczką ogórki kiszone na zimę.

Na targu nie zawsze można płacić kartą, dlatego warto mieć przy sobie gotówkę. Ceny są podobne jak w sklepie, ale pod koniec dnia sprzedawcy często dają rabat. Pani Krystyna wraca do domu z pełną torbą i dobrym humorem.

Po drodze wstępuje jeszcze do piekarni po świeży chleb. W domu robi kawę, siada w kuchni i planuje obiad na cały weekend. Na obiad będzie oczywiście zupa z młodych warzyw. – Najsmaczniejsza w całym tygodniu – dodaje z uśmiechem.`,
    gloss: {
      'oczywiście': 'конечно', 'zupa': 'суп', 'młodych': 'młody|молодых|dopełniacz мн.ч.', 'najsmaczniejsza': 'najsmaczniejszy|самый вкусный|ж.р. (zupa)', 'całym': 'cały|всей|miejscownik',
      'dodaje': 'dodawać|добавляет', 'uśmiechem': 'uśmiech|улыбкой|narzędnik: z uśmiechem = с улыбкой',
      'dzielnicy': 'dzielnica|районе|miejscownik', 'czynny': 'открыт, работает', 'wtorku': 'wtorek|вторника|dopełniacz: od wtorku', 'soboty': 'sobota|субботы|dopełniacz: do soboty',
      'siódmej': 'siódma|семи (часов)|od siódmej = с семи', 'czternastej': 'czternasta|четырнадцати (часов)|do czternastej = до 14:00', 'przyjeżdżają': 'przyjeżdżać|приезжают', 'wcześnie': 'рано',
      'szóstą': 'szósta|шестью (часами)|przed szóstą = до шести', 'rozłożyć': 'разложить', 'towar': 'товар', 'najwięcej': 'dużo|больше всего', 'przychodzi': 'przychodzić|приходит',
      'wolne': 'wolny|выходной|mieć wolne = иметь выходной', 'oprócz': 'oprócz|кроме|+ dopełniacz', 'warzyw': 'warzywo|овощей|dopełniacz мн.ч.', 'owoców': 'owoc|фруктов|dopełniacz мн.ч.', 'kupić': 'купить',
      'jajka': 'jajko|яйца', 'miód': 'мёд', 'ryby': 'ryba|рыбу', 'kwiaty': 'kwiat|цветы', 'stoiska': 'stoisko|прилавки', 'ubraniami': 'ubranie|одеждой|narzędnik мн.ч.', 'butami': 'but|обувью|narzędnik мн.ч.',
      'zabawkami': 'zabawka|игрушками|narzędnik мн.ч.', 'robi': 'robić|делает|robić listę = составлять список', 'listę': 'lista|список|biernik', 'zakupów': 'zakupy|покупок|dopełniacz',
      'trzyma': 'trzymać się|придерживается|trzymać się planu', 'planu': 'plan|плана|dopełniacz', 'idę': 'iść|иду|iść po coś = идти за чем-то', 'ziemniaki': 'ziemniak|картошку|biernik мн.ч.',
      'wracam': 'wracać|возвращаюсь', 'czereśniami': 'czereśnia|черешней|narzędnik мн.ч.', 'grzybami': 'grzyb|грибами|narzędnik мн.ч.', 'wyglądały': 'wyglądać|выглядели', 'pięknie': 'красиво',
      'śmieje': 'śmiać się|смеётся', 'sezonie': 'sezon|сезон|miejscownik: w sezonie = в сезон', 'ogórki': 'ogórek|огурцы', 'koperek': 'укроп', 'wnuczką': 'wnuczka|внучкой|narzędnik',
      'kiszone': 'kiszony|квашеные|ogórki kiszone = квашеные огурцы', 'zimę': 'zima|зиму|biernik: na zimę = на зиму', 'drodze': 'droga|дороге|miejscownik: po drodze = по пути',
      'wstępuje': 'wstępować|заходит|wstępować do… = заходить в…', 'piekarni': 'piekarnia|пекарню|dopełniacz: do piekarni', 'świeży': 'свежий', 'chleb': 'хлеб', 'kawę': 'kawa|кофе|biernik',
      'siada': 'siadać|садится', 'kuchni': 'kuchnia|кухне|miejscownik', 'planuje': 'planować|планирует', 'obiad': 'обед', 'weekend': 'выходные',
      'sobota': 'суббота', 'targu': 'targ|рынке|miejscownik: na targu = на рынке', 'każdą': 'każdy|каждую|biernik ж.р.: w każdą sobotę = каждую субботу',
      'sobotę': 'sobota|субботу|biernik: w sobotę = в субботу', 'pani': 'pani|госпожа; пани (вежливо о женщине)', 'krystyna': 'Krystyna|Кристина (имя)',
      'idzie': 'iść|идёт', 'targ': 'рынок', 'warzywa': 'warzywo|овощи', 'owoce': 'owoc|фрукты',
      'świeższe': 'świeży|свежее|сравнительная степень, мн.ч.', 'smaczniejsze': 'smaczny|вкуснее|сравнительная степень, мн.ч.',
      'supermarkecie': 'supermarket|супермаркете|miejscownik', 'kupuje': 'kupować|покупает', 'zwykle': 'обычно', 'kilogram': 'kilogram|килограмм|kilogram + dopełniacz',
      'ziemniaków': 'ziemniak|картошки|dopełniacz мн.ч. после kilogram', 'pęczek': 'пучок', 'marchewki': 'marchewka|морковки|dopełniacz',
      'główki': 'główka|кочана|dwie główki sałaty = два кочана салата', 'sałaty': 'sałata|салата|dopełniacz', 'trochę': 'trochę|немного|+ dopełniacz',
      'truskawek': 'truskawka|клубники|dopełniacz мн.ч.', 'sezon': 'сезон', 'lubię': 'lubić|люблю', 'rozmawiać': 'разговаривать',
      'sprzedawcami': 'sprzedawca|продавцами|narzędnik мн.ч.: rozmawiać z kimś', 'znam': 'znać|знаю (кого-то)', 'wiem': 'wiedzieć|знаю (что-то)',
      'sprzedają': 'sprzedawać|продают', 'produkty': 'produkt|продукты', 'własnych': 'własny|собственных|dopełniacz мн.ч.',
      'gospodarstw': 'gospodarstwo|хозяйств, ферм|dopełniacz мн.ч.', 'opowiada': 'opowiadać|рассказывает',
      'stoisku': 'stoisko|прилавке|miejscownik: przy stoisku = у прилавка', 'serami': 'ser|сырами|narzędnik мн.ч.', 'daje': 'dawać|даёт',
      'spróbować': 'spróbować|попробовать|+ dopełniacz', 'nowego': 'nowy|нового|dopełniacz', 'twarogu': 'twaróg|творога|dopełniacz',
      'płacić': 'платить', 'kartą': 'karta|картой|narzędnik: płacić kartą', 'mieć': 'mieć|иметь|mieć przy sobie = иметь при себе',
      'gotówkę': 'gotówka|наличные|biernik', 'ceny': 'cena|цены', 'podobne': 'podobny|похожие', 'sklepie': 'sklep|магазине|miejscownik',
      'koniec': 'koniec|конец|pod koniec dnia = под конец дня', 'sprzedawcy': 'sprzedawca|продавцы', 'dają': 'dawać|дают', 'rabat': 'скидка',
      'wraca': 'wracać|возвращается', 'domu': 'dom|дом; доме|dopełniacz: do domu = домой; miejscownik: w domu = дома', 'pełną': 'pełny|полной|narzędnik ж.р.',
      'torbą': 'torba|сумкой|narzędnik', 'dobrym': 'dobry|хорошим|narzędnik', 'humorem': 'humor|настроением|narzędnik: z dobrym humorem = в хорошем настроении',
    },
    questions: [
      tf('Pani Krystyna chodzi na targ w niedzielę.', false, X('read', '«W każdą sobotę rano» — sobota (суббота), а не niedziela (воскресенье).')),
      ch('Dlaczego pani Krystyna woli targ niż supermarket?', ['bo jest taniej', 'bo warzywa i owoce są świeższe i smaczniejsze', 'bo jest bliżej domu'], 1, X('read', '«tam warzywa i owoce są świeższe i smaczniejsze niż w supermarkecie». Цены, наоборот, «podobne».')),
      ch('Co kupuje tylko wtedy, gdy jest sezon?', ['ziemniaki', 'sałatę', 'truskawki'], 2, X('read', '«trochę truskawek, jeśli jest sezon» — условие относится только к клубнике.')),
      tf('Na targu zawsze można zapłacić kartą.', false, X('read', '«Na targu nie zawsze można płacić kartą» — nie zawsze = не всегда.')),
      ch('Kiedy sprzedawcy często dają rabat?', ['rano', 'pod koniec dnia', 'w niedzielę'], 1, X('read', '«pod koniec dnia sprzedawcy często dają rabat».')),
      ch('Kiedy na targu jest najwięcej ludzi?', ['we wtorek', 'w sobotę', 'w niedzielę'], 1, X('read', '«Najwięcej ludzi przychodzi w sobotę». В воскресенье рынок закрыт: «od wtorku do soboty».')),
      tf('Pani Krystyna kupuje tylko to, co ma na liście.', false, X('read', '«rzadko trzyma się planu… wracam z czereśniami i grzybami» — покупает и то, чего нет в списке.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a10', level: 'A2+', after: 6, lesson: 'l07', topic: 'Praca',
    title: 'Pierwszy dzień w nowej pracy',
    headline: 'Stres przed startem', // перефраз заголовка для задания «подберите заголовок»
    text: `Kiedy Tomek zaczynał pracę w dużej firmie logistycznej, bardzo się denerwował. W nocy prawie nie spał, a rano trzy razy sprawdzał, czy zabrał wszystkie dokumenty. Do biura przyjechał pół godziny za wcześnie.

Na szczęście wszyscy byli bardzo mili. Kierowniczka oprowadziła go po firmie i przedstawiła zespołowi. Potem przez dwie godziny uczył się obsługiwać nowy program. Kiedy w końcu zrozumiał, jak działa system, poczuł ogromną ulgę.

Najtrudniejszy moment przyszedł po obiedzie. Tomek miał zadzwonić do klienta, który od tygodnia czekał na przesyłkę. Klient był zdenerwowany i mówił bardzo szybko. Tomek spokojnie go wysłuchał, przeprosił i obiecał, że wyjaśni sprawę do jutra. Wieczorem wrócił do domu zmęczony, ale dumny z siebie.

Następnego dnia Tomek przyszedł do pracy już spokojniejszy. Kierowniczka poprosiła go, żeby przygotował krótką prezentację o nowym kliencie firmy. Pracował nad nią cały dzień i trochę się bał, ale wszystko poszło dobrze. Prezentację pokazał na spotkaniu całemu zespołowi. Potem usłyszał, że kierowniczka jest bardzo zadowolona.

Po tygodniu Tomek znał już wszystkich kolegów z zespołu i wiedział, gdzie jest najlepsza kawa w biurze. W piątek cały zespół poszedł razem na pizzę, żeby lepiej się poznać. – Najważniejsza rada dla nowych pracowników? – zastanawia się Tomek. – Pytać, kiedy czegoś się nie wie. Nikt nie oczekuje, że od pierwszego dnia będziesz wszystko umieć.

Dziś Tomek pracuje w firmie już od roku. Kiedy przychodzi nowa osoba, to on oprowadza ją po biurze i pokazuje, jak działa system. – Pamiętam, jak bardzo się denerwowałem pierwszego dnia – mówi. – Dlatego staram się, żeby nowi koledzy czuli się u nas dobrze.`,
    gloss: {
      'razem': 'вместе', 'roku': 'rok|года|od roku = уже год', 'przychodzi': 'przychodzić|приходит', 'nowa': 'nowy|новая', 'osoba': 'человек',
      'oprowadza': 'oprowadzać|проводит (показывает)|oprowadzać kogoś po biurze', 'pokazuje': 'pokazywać|показывает', 'pamiętam': 'pamiętać|помню', 'denerwowałem': 'denerwować się|(я) нервничал',
      'staram': 'starać się|стараюсь', 'nowi': 'nowy|новые|мн.ч. мужско-личн.', 'koledzy': 'kolega|коллеги', 'czuli': 'czuć się|чувствовали себя|форма на -li после żeby',
      'następnego': 'następny|следующего|następnego dnia = на следующий день', 'spokojniejszy': 'spokojny|спокойнее|сравнительная степень', 'poprosiła': 'poprosić|попросила|poprosić kogoś o coś',
      'przygotował': 'przygotować|подготовил|форма на -ł после żeby', 'krótką': 'krótki|короткую|biernik ж.р.', 'prezentację': 'prezentacja|презентацию|biernik', 'nowym': 'nowy|новом|miejscownik',
      'kliencie': 'klient|клиенте|miejscownik', 'firmy': 'firma|фирмы|dopełniacz', 'pracował': 'pracować|работал', 'trochę': 'немного', 'bał': 'bać się|боялся',
      'poszło': 'pójść|прошло|wszystko poszło dobrze = всё прошло хорошо', 'pokazał': 'pokazać|показал', 'spotkaniu': 'spotkanie|встрече, совещании|miejscownik', 'całemu': 'cały|всему|celownik',
      'usłyszał': 'usłyszeć|услышал', 'zadowolona': 'zadowolony|довольна', 'znał': 'znać|знал', 'wszystkich': 'wszyscy|всех|biernik мужско-личн.', 'kolegów': 'kolega|коллег|biernik мн.ч.',
      'zespołu': 'zespół|команды, коллектива|dopełniacz', 'wiedział': 'wiedzieć|знал', 'najlepsza': 'najlepszy|лучший|ж.р. (kawa)', 'kawa': 'кофе', 'biurze': 'biuro|офисе|miejscownik',
      'piątek': 'piątek|пятницу (пятница)|w piątek = в пятницу', 'zespół': 'команда, коллектив', 'poszedł': 'pójść|пошёл', 'pizzę': 'pizza|пиццу|biernik: iść na pizzę', 'lepiej': 'dobrze|лучше',
      'poznać': 'poznać się|познакомиться', 'najważniejsza': 'najważniejszy|самый важный|ж.р. (rada)', 'rada': 'совет', 'nowych': 'nowy|новых|dopełniacz мн.ч.', 'pracowników': 'pracownik|сотрудников|dopełniacz мн.ч.',
      'zastanawia': 'zastanawiać się|задумывается', 'pytać': 'спрашивать', 'czegoś': 'coś|чего-то|dopełniacz', 'wie': 'wiedzieć|знает|czegoś się nie wie = чего-то не знаешь (безличн.)',
      'oczekuje': 'oczekiwać|ожидает', 'pierwszego': 'pierwszy|первого|dopełniacz', 'będziesz': 'być|будешь', 'umieć': 'уметь',
      'nowej': 'nowy|новой|miejscownik ж.р.', 'pracy': 'praca|работе; работу|miejscownik: w pracy; dopełniacz: do pracy = на работу', 'tomek': 'Tomek|Томек (уменьш. от Tomasz)',
      'zaczynał': 'zaczynać|начинал|ndk: процесс начала', 'pracę': 'praca|работу|biernik', 'dużej': 'duży|большой|miejscownik ж.р.',
      'firmie': 'firma|фирме, компании|miejscownik', 'logistycznej': 'logistyczny|логистической|miejscownik ж.р.',
      'denerwował': 'denerwować się|нервничал|ndk, прош. вр.', 'nocy': 'noc|ночь|miejscownik: w nocy = ночью', 'spał': 'spać|спал',
      'sprawdzał': 'sprawdzać|проверял|ndk: повторяющееся действие (trzy razy)', 'zabrał': 'zabrać|взял (с собой)|dk',
      'wszystkie': 'wszystek|все|мн.ч. (не о мужчинах)', 'dokumenty': 'dokument|документы', 'biura': 'biuro|офиса|dopełniacz: do biura',
      'przyjechał': 'przyjechać|приехал|dk', 'pół': 'pół|пол- (половина)|pół godziny = полчаса', 'godziny': 'godzina|часа|dopełniacz',
      'wcześnie': 'wcześnie|рано|za wcześnie = слишком рано', 'szczęście': 'szczęście|счастье|na szczęście = к счастью', 'mili': 'miły|милые|мн.ч. мужско-личн.',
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
      'wrócił': 'wrócić|вернулся|dk', 'domu': 'dom|дом|dopełniacz: do domu = домой', 'zmęczony': 'уставший', 'dumny': 'dumny|гордый|dumny z siebie = доволен собой',
    },
    questions: [
      ch('Jak czuł się Tomek przed pierwszym dniem pracy?', ['był spokojny', 'bardzo się denerwował', 'był zły'], 1, X('read', '«bardzo się denerwował… W nocy prawie nie spał».')),
      tf('Tomek spóźnił się do pracy.', false, X('read', '«przyjechał pół godziny za wcześnie» — za wcześnie = слишком рано, а не опоздал.')),
      ch('Co Tomek robił przez dwie godziny?', ['rozmawiał z klientami', 'uczył się obsługiwać nowy program', 'jadł obiad'], 1, X('read', '«przez dwie godziny uczył się obsługiwać nowy program».')),
      ch('Dlaczego klient był zdenerwowany?', ['bo Tomek był niemiły', 'bo od tygodnia czekał na przesyłkę', 'bo program nie działał'], 1, X('read', '«klienta, który od tygodnia czekał na przesyłkę».')),
      tf('Wieczorem Tomek był z siebie zadowolony.', true, X('read', '«zmęczony, ale dumny z siebie» — dumny z siebie ≈ zadowolony z siebie.')),
      ch('Co Tomek przygotował drugiego dnia?', ['raport finansowy', 'krótką prezentację o nowym kliencie', 'list do klienta'], 1, X('read', '«Następnego dnia… poprosiła go, żeby przygotował krótką prezentację o nowym kliencie firmy». Następny dzień = второй день.')),
      ch('Gdzie poszedł zespół w piątek?', ['do kina', 'na pizzę', 'na mecz'], 1, X('read', '«W piątek cały zespół poszedł razem na pizzę, żeby lepiej się poznać».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a11', level: 'B1', after: 10, lesson: 'l11', topic: 'Technologia',
    title: 'Gdyby nie było internetu…',
    headline: 'Świat bez sieci', // перефраз заголовка для задания «подберите заголовок»
    text: `Wyobraź sobie, że jutro rano budzisz się, a internet przestał działać. Jak wyglądałby twój dzień? Zapytaliśmy o to kilku mieszkańców Gdańska.

– Pewnie bym się zgubiła – śmieje się Agnieszka, studentka. – Nie znam miasta bez nawigacji w telefonie. Musiałabym kupić papierową mapę albo pytać ludzi o drogę.

Pan Henryk, emeryt, nie widzi problemu. – Gdyby nie było internetu, czytałbym gazety tak jak kiedyś i dzwoniłbym do wnuków na telefon stacjonarny. Może nawet częściej byśmy się widywali.

Najbardziej zmartwiony jest Michał, który prowadzi sklep internetowy. – Gdybym nie miał internetu, straciłbym wszystkich klientów w jeden dzień. Musiałbym otworzyć prawdziwy sklep i zacząć wszystko od nowa.

Psycholożka Joanna Lis nie jest zaskoczona tymi odpowiedziami. – Internet stał się częścią naszego życia tak jak prąd czy woda. Kiedy nagle tracimy do niego dostęp, wielu z nas czuje niepokój, a nawet strach. Mamy wrażenie, że omija nas coś ważnego – wyjaśnia. – Szczególnie trudne jest to dla młodych ludzi, którzy nie pamiętają świata bez smartfonów. Jej zdaniem warto czasem sprawdzić, jak radzimy sobie bez sieci. Proponuje na przykład jeden dzień w tygodniu bez internetu albo przynajmniej wieczór bez telefonu.

Czy to w ogóle możliwe? Zapytaliśmy naszych rozmówców, czy spróbowaliby takiego eksperymentu. Michał odpowiedział, że niestety nie może sobie na to pozwolić, bo klienci piszą do niego także w weekendy. Pan Henryk tylko się uśmiechnął: – Dla mnie to żaden problem. Przez większość życia nie miałem internetu i jakoś żyłem. Najbardziej zaskoczyła nas Agnieszka. – Właściwie czemu nie? W najbliższą niedzielę zostawię telefon w szufladzie i pojadę z przyjaciółmi rowerem nad morze. Jeśli się uda, zrobię tak co tydzień.

Za miesiąc zapytamy Agnieszkę, jak udał się jej eksperyment. Może okaże się, że życie bez internetu – choćby przez jeden dzień w tygodniu – wcale nie jest takie straszne, jak nam się wydaje.`,
    gloss: {
      'miesiąc': 'miesiąc|месяц|za miesiąc = через месяц', 'zapytamy': 'zapytać|спросим', 'agnieszkę': 'Agnieszka|Агнешку|biernik', 'udał': 'udać się|удался',
      'eksperyment': 'эксперимент', 'okaże': 'okazać się|окажется', 'życie': 'жизнь', 'choćby': 'хотя бы', 'wcale': 'wcale|вовсе|wcale nie = вовсе не', 'straszne': 'straszny|страшное', 'wydaje': 'wydawać się|кажется',
      'psycholożka': 'психолог (женщина)', 'joanna': 'Joanna|Йоанна (имя)', 'lis': 'Lis|Лис (фамилия)', 'zaskoczona': 'zaskoczony|удивлена', 'tymi': 'ten|этими|narzędnik мн.ч.',
      'odpowiedziami': 'odpowiedź|ответами|narzędnik мн.ч.', 'stał': 'stać się|стал', 'częścią': 'część|частью|narzędnik', 'naszego': 'nasz|нашей|dopełniacz', 'życia': 'życie|жизни|dopełniacz',
      'prąd': 'электричество', 'woda': 'вода', 'nagle': 'внезапно', 'tracimy': 'tracić|теряем', 'dostęp': 'доступ', 'czuje': 'czuć|чувствует', 'niepokój': 'беспокойство, тревога', 'strach': 'страх',
      'mamy': 'mieć|имеем|mamy wrażenie = у нас ощущение', 'wrażenie': 'впечатление, ощущение', 'omija': 'omijać|обходит стороной|omija nas coś = нас что-то минует', 'ważnego': 'ważny|важное|dopełniacz: coś ważnego',
      'wyjaśnia': 'wyjaśniać|объясняет', 'szczególnie': 'особенно', 'trudne': 'trudny|трудно', 'młodych': 'młody|молодых|dopełniacz мн.ч.', 'pamiętają': 'pamiętać|помнят', 'świata': 'świat|мира|dopełniacz',
      'smartfonów': 'smartfon|смартфонов|dopełniacz мн.ч.', 'zdaniem': 'zdanie|мнению|jej zdaniem = по её мнению', 'sprawdzić': 'проверить', 'radzimy': 'radzić sobie|справляемся', 'sieci': 'sieć|сети|dopełniacz',
      'proponuje': 'proponować|предлагает', 'przykład': 'przykład|пример|na przykład = например', 'przynajmniej': 'по крайней мере', 'wieczór': 'вечер', 'telefonu': 'telefon|телефона|dopełniacz',
      'ogóle': 'ogół|вообще|w ogóle = вообще', 'możliwe': 'możliwy|возможно', 'naszych': 'nasz|наших|biernik мн.ч. мужско-личн.', 'rozmówców': 'rozmówca|собеседников|biernik мн.ч.',
      'spróbowaliby': 'spróbować|попробовали бы|сослагательное; spróbować czegoś', 'takiego': 'taki|такой|dopełniacz', 'eksperymentu': 'eksperyment|эксперимент|dopełniacz', 'odpowiedział': 'odpowiedzieć|ответил',
      'pozwolić': 'pozwolić sobie|позволить себе', 'klienci': 'klient|клиенты', 'piszą': 'pisać|пишут', 'weekendy': 'weekend|выходные|w weekendy = по выходным', 'uśmiechnął': 'uśmiechnąć się|улыбнулся',
      'żaden': 'żaden|никакая (никакой)|to żaden problem = это не проблема', 'problem': 'проблема', 'większość': 'większość|бо́льшую часть (большинство)|przez większość życia = бо́льшую часть жизни', 'miałem': 'mieć|(я) имел|nie miałem = у меня не было',
      'jakoś': 'как-то', 'żyłem': 'żyć|(я) жил', 'zaskoczyła': 'zaskoczyć|удивила', 'właściwie': 'собственно, вообще-то', 'czemu': 'czemu|почему|czemu nie? = почему бы и нет?',
      'najbliższą': 'najbliższy|ближайшее|biernik ж.р.', 'niedzielę': 'niedziela|воскресенье|biernik: w niedzielę', 'zostawię': 'zostawić|оставлю', 'szufladzie': 'szuflada|ящике (стола)|miejscownik',
      'pojadę': 'pojechać|поеду', 'przyjaciółmi': 'przyjaciel|друзьями|narzędnik мн.ч.', 'rowerem': 'rower|на велосипеде|narzędnik', 'morze': 'morze|море|nad morze = на море (куда)',
      'uda': 'udać się|получится|jeśli się uda = если получится', 'zrobię': 'zrobić|сделаю',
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
      'telefon': 'телефон', 'stacjonarny': 'stacjonarny|домашний (телефон)|стационарный', 'częściej': 'często|чаще', 'byśmy': 'by|бы (мы)|byśmy się widywali = мы бы виделись',
      'widywali': 'widywać się|виделись (регулярно)', 'najbardziej': 'bardzo|больше всего', 'zmartwiony': 'обеспокоенный, огорчённый',
      'michał': 'Michał|Михал (имя)', 'prowadzi': 'prowadzić|ведёт, управляет|prowadzić sklep = держать магазин', 'sklep': 'магазин',
      'internetowy': 'internetowy|интернет- (интернетовый)|sklep internetowy = интернет-магазин', 'gdybym': 'gdyby|если бы я', 'miał': 'mieć|имел|nie miał = не имел бы (после gdybym)',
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
      ch('Co według psycholożki czujemy, gdy nagle tracimy dostęp do internetu?', ['radość', 'niepokój, a nawet strach', 'zmęczenie'], 1, X('read', '«wielu z nas czuje niepokój, a nawet strach».')),
      ch('Co postanowiła zrobić Agnieszka?', ['kupić nowy telefon', 'spędzić niedzielę bez telefonu', 'otworzyć sklep internetowy'], 1, X('read', '«W najbliższą niedzielę zostawię telefon w szufladzie» — то есть проведёт воскресенье без телефона.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a12', level: 'B1', after: 11, lesson: 'l12', topic: 'Podróże',
    title: 'Morze czy góry?',
    headline: 'Plaża czy szlak?', // перефраз заголовка для задания «подберите заголовок»
    text: `Co roku latem Polacy zadają sobie to samo pytanie: jechać nad morze czy w góry? Obie opcje mają swoich fanów.

Bałtyk przyciąga przede wszystkim rodziny z dziećmi. Plaże są szerokie i piaszczyste, a woda – choć zimniejsza niż w Chorwacji czy we Włoszech – w upalne dni daje przyjemne ochłodzenie. Minusem są tłumy i ceny, które w lipcu i sierpniu są najwyższe w roku. Poza tym pogoda nad morzem bywa kapryśna.

Góry częściej wybierają osoby aktywne. Tatry są najwyższymi górami w Polsce, ale szlaki bywają tam bardzo zatłoczone. Spokojniej jest w Bieszczadach, gdzie można spędzić cały dzień na szlaku i nie spotkać prawie nikogo. Wieczorem warto spróbować regionalnej kuchni, na przykład oscypka – wędzonego sera z owczego mleka.

Jest jednak także trzecia możliwość, o której wiele osób zapomina – Mazury. W tym regionie jest ponad dwa tysiące jezior, dlatego Mazury nazywa się często krainą tysiąca jezior. Latem przyjeżdżają tu przede wszystkim żeglarze i kajakarze. Ci, którzy szukają spokoju, mogą wynająć domek nad jeziorem, łowić ryby albo jeździć na rowerze po lasach. Wieczorem można usiąść na pomoście i podziwiać zachód słońca nad wodą. Ceny są zwykle niższe niż nad morzem, a tłumów jest znacznie mniej.

Niezależnie od tego, co wybierzemy, warto zarezerwować nocleg wcześniej. Najlepsze pensjonaty i domki letniskowe w popularnych miejscowościach są zajęte już w marcu albo w kwietniu. Warto też sprawdzić opinie innych gości w internecie, zanim wpłacimy zaliczkę. Ci, którzy mają elastyczny urlop, często wyjeżdżają w czerwcu albo we wrześniu. Wtedy jest taniej i spokojniej, a pogoda bywa równie dobra jak w wakacje. W sierpniu ceny noclegów bywają nawet dwa razy wyższe niż w czerwcu. Doświadczeni turyści radzą też, żeby zawsze mieć ze sobą kurtkę przeciwdeszczową – niezależnie od tego, czy jedziemy nad morze, w góry, czy nad jeziora.`,
    gloss: {
      'dobra': 'dobry|хорошая|ж.р. (pogoda)',
      'trzecia': 'trzeci|третья', 'możliwość': 'возможность', 'której': 'który|которой|miejscownik ж.р.: o której = о которой', 'zapomina': 'zapominać|забывает', 'mazury': 'Mazury|Мазуры (озёрный край)',
      'regionie': 'region|регионе|miejscownik', 'tysiące': 'tysiąc|тысячи|2–4 tysiące', 'jezior': 'jezioro|озёр|dopełniacz мн.ч.', 'nazywa': 'nazywać|называет|nazywa się = называют (безличн.)',
      'krainą': 'kraina|краем, страной|narzędnik', 'tysiąca': 'tysiąc|тысячи|dopełniacz', 'przyjeżdżają': 'przyjeżdżać|приезжают', 'żeglarze': 'żeglarz|яхтсмены', 'kajakarze': 'kajakarz|байдарочники',
      'ci': 'ten|те|ci, którzy = те, кто', 'szukają': 'szukać|ищут|+ dopełniacz', 'spokoju': 'spokój|покоя|dopełniacz', 'wynająć': 'снять, арендовать', 'domek': 'домик',
      'jeziorem': 'jezioro|озером|narzędnik: nad jeziorem = у озера', 'łowić': 'łowić|ловить|łowić ryby = рыбачить', 'ryby': 'ryba|рыбу|мн.ч.', 'jeździć': 'jeździć|кататься (ездить)|jeździć na rowerze',
      'rowerze': 'rower|велосипеде|miejscownik', 'lasach': 'las|лесам|miejscownik мн.ч.: po lasach = по лесам', 'usiąść': 'сесть', 'pomoście': 'pomost|мостках, пирсе|miejscownik', 'podziwiać': 'любоваться',
      'zachód': 'zachód|закат|zachód słońca = закат солнца', 'słońca': 'słońce|солнца|dopełniacz', 'wodą': 'woda|водой|narzędnik: nad wodą', 'zwykle': 'обычно', 'niższe': 'niski|ниже|сравнительная степень',
      'tłumów': 'tłum|толп|dopełniacz мн.ч.', 'znacznie': 'значительно', 'niezależnie': 'niezależnie|независимо|niezależnie od tego = независимо от того', 'wybierzemy': 'wybrać|выберем',
      'zarezerwować': 'забронировать', 'nocleg': 'ночлег, жильё', 'wcześniej': 'wcześnie|заранее', 'najlepsze': 'najlepszy|лучшие', 'pensjonaty': 'pensjonat|пансионаты, гостевые дома',
      'domki': 'domek|домики', 'letniskowe': 'letniskowy|летние, дачные|domek letniskowy = летний домик', 'popularnych': 'popularny|популярных|miejscownik мн.ч.',
      'miejscowościach': 'miejscowość|населённых пунктах, курортах|miejscownik мн.ч.', 'zajęte': 'zajęty|заняты', 'marcu': 'marzec|марте|miejscownik', 'kwietniu': 'kwiecień|апреле|miejscownik',
      'sprawdzić': 'проверить', 'opinie': 'opinia|отзывы', 'innych': 'inny|других|dopełniacz мн.ч.', 'gości': 'gość|гостей|dopełniacz мн.ч.', 'internecie': 'internet|интернете|miejscownik',
      'zanim': 'прежде чем', 'wpłacimy': 'wpłacić|внесём (деньги)', 'zaliczkę': 'zaliczka|предоплату|biernik', 'elastyczny': 'гибкий', 'urlop': 'отпуск', 'wyjeżdżają': 'wyjeżdżać|уезжают',
      'czerwcu': 'czerwiec|июне|miejscownik', 'wrześniu': 'wrzesień|сентябре|miejscownik', 'taniej': 'tanio|дешевле', 'równie': 'так же, столь же', 'wakacje': 'wakacje|каникулы|w wakacje = на каникулах, летом',
      'noclegów': 'nocleg|жилья|dopełniacz мн.ч.', 'wyższe': 'wysoki|выше|сравнительная степень', 'doświadczeni': 'doświadczony|опытные', 'turyści': 'turysta|туристы', 'radzą': 'radzić|советуют',
      'mieć': 'иметь', 'sobą': 'siebie|собой|ze sobą = с собой', 'kurtkę': 'kurtka|куртку|biernik', 'przeciwdeszczową': 'przeciwdeszczowy|непромокаемую|biernik ж.р.', 'jedziemy': 'jechać|едем',
      'jeziora': 'jezioro|озёра|nad jeziora = на озёра (куда)',
      'morze': 'morze|море|nad morze = на море (куда)', 'góry': 'góra|горы|w góry = в горы (куда)', 'zadają': 'zadawać|задают|zadawać pytanie = задавать вопрос',
      'samo': 'sam|то же самое|to samo = то же самое', 'pytanie': 'вопрос', 'jechać': 'ехать', 'obie': 'oba|обе', 'opcje': 'opcja|варианты',
      'swoich': 'swój|своих|biernik мн.ч.', 'fanów': 'fan|поклонников|biernik мужско-личн.', 'bałtyk': 'Балтийское море',
      'przyciąga': 'przyciągać|привлекает', 'rodziny': 'rodzina|семьи', 'dziećmi': 'dziecko|детьми|narzędnik мн.ч. (исключение)',
      'plaże': 'plaża|пляжи', 'szerokie': 'szeroki|широкие', 'piaszczyste': 'piaszczysty|песчаные', 'woda': 'вода',
      'zimniejsza': 'zimny|холоднее|сравнительная степень, ж.р.', 'chorwacji': 'Chorwacja|Хорватии|miejscownik',
      'włoszech': 'Włochy|Италии|miejscownik: we Włoszech', 'upalne': 'upalny|жаркие', 'dni': 'dzień|дни', 'daje': 'dawać|даёт',
      'przyjemne': 'przyjemny|приятное', 'ochłodzenie': 'охлаждение, прохлада', 'minusem': 'minus|минусом|narzędnik: minusem są… = минус в том, что…',
      'tłumy': 'tłum|толпы', 'ceny': 'cena|цены', 'lipcu': 'lipiec|июле|miejscownik', 'sierpniu': 'sierpień|августе|miejscownik',
      'najwyższe': 'najwyższy|самые высокие|превосходная степень', 'poza': 'poza|кроме|poza tym = кроме того', 'pogoda': 'погода',
      'morzem': 'morze|морем|narzędnik: nad morzem = на море (где)', 'bywa': 'bywać|бывает', 'kapryśna': 'kapryśny|капризная, переменчивая',
      'częściej': 'często|чаще', 'wybierają': 'wybierać|выбирают', 'aktywne': 'aktywny|активные', 'tatry': 'Tatry|Татры (горы)',
      'najwyższymi': 'najwyższy|самыми высокими|narzędnik мн.ч.', 'górami': 'góra|горами|narzędnik мн.ч.', 'szlaki': 'szlak|тропы, маршруты',
      'bywają': 'bywać|бывают', 'zatłoczone': 'zatłoczony|переполненные', 'spokojniej': 'spokojnie|спокойнее|сравнительная степень наречия',
      'bieszczadach': 'Bieszczady|Бещадах (горы)|miejscownik', 'spędzić': 'провести (время)', 'szlaku': 'szlak|тропе|miejscownik',
      'spotkać': 'встретить', 'nikogo': 'nikt|никого|nie spotkać nikogo = никого не встретить', 'spróbować': 'spróbować|попробовать|+ dopełniacz',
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
      ch('Dlaczego niektórzy wybierają Mazury?', ['bo są tam najwyższe góry', 'bo jest tam spokojniej i taniej niż nad morzem', 'bo woda jest tam cieplejsza niż w Chorwacji'], 1, X('read', '«Ceny są zwykle niższe niż nad morzem, a tłumów jest znacznie mniej».')),
      ch('Kiedy często wyjeżdżają osoby, które mają elastyczny urlop?', ['w lipcu i sierpniu', 'w czerwcu albo we wrześniu', 'w marcu albo w kwietniu'], 1, X('read', '«Ci, którzy mają elastyczny urlop, często wyjeżdżają w czerwcu albo we wrześniu». Март и апрель — время бронирования, ловушка.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a13', level: 'B1', after: 12, lesson: 'l13', topic: 'Polska',
    title: 'Polska w liczbach',
    headline: 'Kilka faktów o naszym kraju', // перефраз заголовка для задания «подберите заголовок»
    text: `Polska ma ponad 37 milionów mieszkańców. Kraj dzieli się na szesnaście województw. Największym miastem jest Warszawa, w której mieszka prawie dwa miliony osób. Na drugim miejscu jest Kraków.

Polska graniczy z siedmioma państwami: z Niemcami, Czechami, Słowacją, Ukrainą, Białorusią, Litwą i Rosją. Najdłuższą granicę ma z Czechami. Na północy kraj ma dostęp do Morza Bałtyckiego, a na południu leżą góry – Karpaty i Sudety. Najbardziej znane pasma górskie to Tatry i Bieszczady.

Najdłuższą rzeką jest Wisła. Ma ponad tysiąc kilometrów i płynie przez wiele dużych miast, między innymi przez Kraków, Warszawę i Toruń, aż do Morza Bałtyckiego. Najwyższym szczytem są Rysy w Tatrach – mają prawie dwa i pół tysiąca metrów wysokości.

Klimat w Polsce jest umiarkowany. Lato bywa gorące, a temperatura czasem przekracza trzydzieści stopni. Zimą, szczególnie na wschodzie kraju i w górach, może być nawet kilkanaście stopni mrozu. Najwięcej deszczu pada latem, a najmniej – zimą.

Polska to także kraj jezior. Najwięcej jest ich na Mazurach, gdzie co roku przyjeżdżają tysiące żeglarzy. Około jednej trzeciej powierzchni kraju zajmują lasy. Ciekawostka: w Puszczy Białowieskiej wciąż żyją żubry – największe ssaki lądowe w Europie.

Historia Polski liczy ponad tysiąc lat. Za początek państwa uważa się rok 966. Pierwszą stolicą było Gniezno, później przez kilkaset lat był nią Kraków. Dlatego w katedrze na Wawelu w Krakowie są pochowani polscy królowie. Warszawa została stolicą dopiero pod koniec szesnastego wieku.

Na liście światowego dziedzictwa UNESCO znajduje się kilkanaście polskich obiektów, między innymi Stare Miasto w Krakowie, kopalnia soli w Wieliczce i Puszcza Białowieska. Co roku odwiedzają je miliony turystów z całego świata. A ciekawostka na koniec: najpopularniejszym imieniem żeńskim w Polsce jest Anna, a wśród mężczyzn najczęściej spotyka się imię Piotr. Najczęstszym nazwiskiem jest Nowak – w Polsce żyje ponad 200 tysięcy osób o tym nazwisku.`,
    gloss: {
      'klimat': 'климат', 'umiarkowany': 'умеренный', 'lato': 'лето', 'bywa': 'bywać|бывает', 'gorące': 'gorący|жарким', 'temperatura': 'температура', 'przekracza': 'przekraczać|превышает',
      'trzydzieści': 'тридцать', 'stopni': 'stopień|градусов|dopełniacz мн.ч.', 'szczególnie': 'особенно', 'wschodzie': 'wschód|востоке|miejscownik: na wschodzie', 'górach': 'góra|горах|miejscownik мн.ч.',
      'mrozu': 'mróz|мороза|dopełniacz', 'deszczu': 'deszcz|дождя|dopełniacz', 'pada': 'padać|идёт (о дожде, снеге)', 'najmniej': 'mało|меньше всего',
      'graniczy': 'graniczyć|граничит|graniczyć z + narzędnik', 'siedmioma': 'siedem|семью|narzędnik', 'państwami': 'państwo|государствами|narzędnik мн.ч.', 'niemcami': 'Niemcy|Германией|narzędnik',
      'czechami': 'Czechy|Чехией|narzędnik', 'słowacją': 'Słowacja|Словакией|narzędnik', 'ukrainą': 'Ukraina|Украиной|narzędnik', 'białorusią': 'Białoruś|Беларусью|narzędnik', 'litwą': 'Litwa|Литвой|narzędnik',
      'rosją': 'Rosja|Россией|narzędnik', 'granicę': 'granica|границу|biernik', 'północy': 'północ|севере|miejscownik: na północy', 'dostęp': 'dostęp|выход (к морю) (доступ)|dostęp do morza',
      'południu': 'południe|юге|miejscownik: na południu', 'leżą': 'leżeć|лежат, расположены', 'góry': 'góra|горы', 'karpaty': 'Karpaty|Карпаты', 'sudety': 'Sudety|Судеты', 'znane': 'znany|известные',
      'pasma': 'pasmo|хребты|pasmo górskie = горный хребет', 'górskie': 'górski|горные', 'tatry': 'Tatry|Татры', 'bieszczady': 'Bieszczady|Бещады', 'historia': 'история',
      'polski': 'Polska|Польши|dopełniacz: historia Polski; stolica Polski', 'liczy': 'liczyć|насчитывает', 'początek': 'начало', 'państwa': 'państwo|государства|dopełniacz', 'uważa': 'uważać|считает|uważa się = считается',
      'pierwszą': 'pierwszy|первой|narzędnik ж.р.', 'stolicą': 'stolica|столицей|narzędnik', 'gniezno': 'Gniezno|Гнезно (город)', 'kilkaset': 'несколько сотен', 'katedrze': 'katedra|соборе|miejscownik',
      'wawelu': 'Wawel|Вавеле (королевский замок в Кракове)|miejscownik', 'krakowie': 'Kraków|Кракове|miejscownik', 'pochowani': 'pochowany|похоронены|мн.ч. мужско-личн.', 'polscy': 'polski|польские|мн.ч. мужско-личн.',
      'królowie': 'król|короли', 'została': 'zostać|стала|zostać + narzędnik', 'koniec': 'koniec|конец|pod koniec = в конце; na koniec = напоследок', 'szesnastego': 'szesnasty|шестнадцатого|dopełniacz',
      'wieku': 'wiek|века|dopełniacz', 'liście': 'lista|списке|miejscownik', 'światowego': 'światowy|всемирного|dopełniacz', 'dziedzictwa': 'dziedzictwo|наследия|dopełniacz', 'unesco': 'ЮНЕСКО',
      'znajduje': 'znajdować się|находится', 'kilkanaście': 'больше десяти (11–19)', 'polskich': 'polski|польских|dopełniacz мн.ч.', 'obiektów': 'obiekt|объектов|dopełniacz мн.ч.',
      'stare': 'stary|старый|Stare Miasto = Старый город', 'miasto': 'город', 'kopalnia': 'шахта, рудник', 'soli': 'sól|соли|dopełniacz', 'wieliczce': 'Wieliczka|Величке (город)|miejscownik',
      'puszcza': 'пуща (древний лес)', 'białowieska': 'białowieski|Беловежская', 'odwiedzają': 'odwiedzać|посещают', 'je': 'one|их|biernik мн.ч. (объекты)',
      'turystów': 'turysta|туристов|dopełniacz мн.ч.', 'całego': 'cały|всего|dopełniacz', 'świata': 'świat|мира|dopełniacz', 'najpopularniejszym': 'najpopularniejszy|самым популярным|narzędnik',
      'imieniem': 'imię|именем|narzędnik', 'żeńskim': 'żeński|женским|narzędnik', 'anna': 'Анна', 'mężczyzn': 'mężczyzna|мужчин|dopełniacz мн.ч.', 'spotyka': 'spotykać|встречает|spotyka się = встречается',
      'imię': 'имя', 'piotr': 'Piotr|Пётр', 'najczęstszym': 'najczęstszy|самой частой|narzędnik', 'nazwiskiem': 'nazwisko|фамилией|narzędnik', 'nowak': 'Новак (фамилия)', 'żyje': 'żyć|живёт',
      'tysięcy': 'tysiąc|тысяч|dopełniacz мн.ч.', 'nazwisku': 'nazwisko|фамилией|miejscownik: o tym nazwisku = с этой фамилией',
      'liczbach': 'liczba|цифрах|miejscownik мн.ч.: w liczbach = в цифрах', 'milionów': 'milion|миллионов|dopełniacz мн.ч. (после 5+)',
      'mieszkańców': 'mieszkaniec|жителей|dopełniacz мн.ч.', 'kraj': 'страна', 'dzieli': 'dzielić się|делится|dzielić się na… = делиться на…',
      'szesnaście': 'шестнадцать', 'województw': 'województwo|воеводств (областей)|dopełniacz мн.ч.', 'największym': 'największy|самым большим|narzędnik',
      'miastem': 'miasto|городом|narzędnik', 'warszawa': 'Варшава', 'której': 'który|которой|miejscownik ж.р.: w której = в которой',
      'miliony': 'milion|миллиона; миллионы|dwa miliony = два миллиона; miliony turystów = миллионы туристов', 'drugim': 'drugi|втором|miejscownik', 'miejscu': 'miejsce|месте|miejscownik: na drugim miejscu',
      'kraków': 'Краков', 'najdłuższą': 'najdłuższy|самой длинной; самую длинную|narzędnik / biernik ж.р.', 'rzeką': 'rzeka|рекой|narzędnik', 'wisła': 'Висла (река)',
      'kilometrów': 'kilometr|километров|dopełniacz мн.ч.', 'płynie': 'płynąć|течёт', 'dużych': 'duży|больших|dopełniacz мн.ч.',
      'miast': 'miasto|городов|dopełniacz мн.ч. (wiele miast)', 'innymi': 'inny|прочим|między innymi = в том числе',
      'warszawę': 'Warszawa|Варшаву|biernik: przez Warszawę', 'toruń': 'Торунь', 'aż': 'aż|вплоть (вплоть, аж)|aż do = вплоть до',
      'morza': 'morze|моря|dopełniacz', 'bałtyckiego': 'bałtycki|Балтийского|Morze Bałtyckie = Балтийское море',
      'najwyższym': 'najwyższy|самой высокой|narzędnik', 'szczytem': 'szczyt|вершиной|narzędnik', 'rysy': 'Rysy|Рысы (гора)',
      'tatrach': 'Tatry|Татрах|miejscownik', 'pół': 'pół|пол- (половина)|dwa i pół = два с половиной', 'tysiąca': 'tysiąc|тысячи|dopełniacz',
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
      ch('Z iloma państwami graniczy Polska?', ['z pięcioma', 'z siedmioma', 'z dziewięcioma'], 1, X('read', '«Polska graniczy z siedmioma państwami» — после z числительное стоит в narzędnik: z siedmioma.')),
      ch('Które miasto było pierwszą stolicą Polski?', ['Kraków', 'Gniezno', 'Warszawa'], 1, X('read', '«Pierwszą stolicą było Gniezno, później… Kraków». Warszawa — только с конца XVI века.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a14', level: 'B1+', after: 15, lesson: 'l16', topic: 'Media',
    title: 'Czy media społecznościowe nas zmieniają?',
    headline: 'Ile godzin przed ekranem?', // перефраз заголовка для задания «подберите заголовок»
    text: `Według najnowszego badania przeprowadzonego przez jedną z polskich uczelni przeciętny nastolatek spędza w mediach społecznościowych ponad trzy godziny dziennie. Wyniki zostały opublikowane w zeszłym miesiącu i wywołały szeroką dyskusję.

Badacze zwracają uwagę, że młodzi ludzie coraz częściej porównują się z innymi. Oglądając idealne zdjęcia znajomych i influencerów, czują się mniej atrakcyjni i mniej szczęśliwi. Zauważono także, że osoby korzystające z telefonu późnym wieczorem gorzej śpią.

Psycholodzy opisują też zjawisko nazywane FOMO. Ten angielski skrót oznacza lęk, że omija nas coś ważnego. Osoba, która go odczuwa, sprawdza telefon nawet kilkadziesiąt razy dziennie, często bez żadnego powodu. Wystarczy jedno powiadomienie, żeby przerwać naukę, pracę albo rozmowę z przyjaciółmi. Niektórzy budzą się w nocy tylko po to, żeby zobaczyć, czy ktoś skomentował ich zdjęcie. Co ciekawe, wiele z tych osób mówi, że czuje się samotna, chociaż ma setki znajomych w internecie. Prawdziwe spotkania zastępują im wiadomości i polubienia.

Media społecznościowe mają jednak również zalety. Dzięki nim można utrzymywać kontakt z rodziną mieszkającą za granicą, znaleźć ludzi o podobnych zainteresowaniach czy szybko dowiedzieć się o ważnych wydarzeniach. Autorzy raportu podkreślają, że problemem nie jest sama technologia, ale sposób, w jaki z niej korzystamy.

Co więc robić? Specjaliści mówią o tak zwanej higienie cyfrowej. Należą do niej proste nawyki: wyłączanie powiadomień, odkładanie telefonu na godzinę przed snem czy usunięcie aplikacji, które zabierają najwięcej czasu. Inni zostawiają telefon w innym pokoju podczas pracy albo nauki. Pomaga także zwykły budzik zamiast telefonu przy łóżku. Pomocne mogą być również funkcje w samym smartfonie, które pokazują, ile godzin dziennie spędzamy przed ekranem. Wiele osób jest zaskoczonych, kiedy po raz pierwszy zobaczy ten wynik. Niektóre szkoły organizują nawet warsztaty, na których uczniowie uczą się, jak mądrze korzystać z technologii. Rodzice też mogą dawać dobry przykład.

– Nie chodzi o to, żeby całkowicie zrezygnować z mediów społecznościowych – podsumowuje jedna z autorek raportu. – Chodzi o to, żeby to one służyły nam, a nie my im.`,
    gloss: {
      'prawdziwe': 'prawdziwy|настоящие', 'spotkania': 'spotkanie|встречи', 'zastępują': 'zastępować|заменяют', 'wiadomości': 'wiadomość|сообщения', 'polubienia': 'polubienie|лайки',
      'pomaga': 'pomagać|помогает', 'zwykły': 'обычный', 'budzik': 'будильник', 'łóżku': 'łóżko|кровати|miejscownik: przy łóżku',
      'psycholodzy': 'psycholog|психологи', 'opisują': 'opisywać|описывают', 'zjawisko': 'явление', 'nazywane': 'nazywany|называемое|причастие', 'fomo': 'FOMO|страх что-то упустить (синдром упущенной выгоды)',
      'angielski': 'английский', 'skrót': 'сокращение, аббревиатура', 'oznacza': 'oznaczać|означает', 'lęk': 'страх, тревога', 'omija': 'omijać|обходит стороной|omija nas coś = нас что-то минует',
      'ważnego': 'ważny|важное|dopełniacz: coś ważnego', 'osoba': 'человек', 'odczuwa': 'odczuwać|испытывает, ощущает', 'sprawdza': 'sprawdzać|проверяет', 'telefon': 'телефон', 'kilkadziesiąt': 'несколько десятков',
      'żadnego': 'żaden|никакой|dopełniacz: bez żadnego powodu', 'powodu': 'powód|причины|dopełniacz', 'wystarczy': 'wystarczyć|достаточно', 'powiadomienie': 'уведомление', 'przerwać': 'прервать',
      'naukę': 'nauka|учёбу|biernik', 'pracę': 'praca|работу|biernik', 'rozmowę': 'rozmowa|разговор|biernik', 'przyjaciółmi': 'przyjaciel|друзьями|narzędnik мн.ч.', 'niektórzy': 'niektóry|некоторые (люди)',
      'budzą': 'budzić się|просыпаются', 'nocy': 'noc|ночь|w nocy = ночью', 'zobaczyć': 'увидеть', 'skomentował': 'skomentować|прокомментировал', 'zdjęcie': 'фото', 'ciekawe': 'ciekawy|интересно|co ciekawe = что интересно',
      'tych': 'ten|этих|dopełniacz мн.ч.', 'czuje': 'czuć się|чувствует себя', 'samotna': 'samotny|одинокой', 'setki': 'setka|сотни', 'internecie': 'internet|интернете|miejscownik',
      'specjaliści': 'specjalista|специалисты', 'zwanej': 'zwany|называемой|tak zwany = так называемый', 'higienie': 'higiena|гигиене|miejscownik', 'cyfrowej': 'cyfrowy|цифровой|miejscownik ж.р.',
      'należą': 'należeć|относятся|należeć do czegoś', 'proste': 'prosty|простые', 'nawyki': 'nawyk|привычки', 'wyłączanie': 'выключение', 'powiadomień': 'powiadomienie|уведомлений|dopełniacz мн.ч.',
      'odkładanie': 'откладывание', 'godzinę': 'godzina|час|na godzinę przed = за час до', 'snem': 'sen|сном|przed snem = перед сном', 'usunięcie': 'удаление', 'aplikacji': 'aplikacja|приложений|dopełniacz мн.ч.',
      'zabierają': 'zabierać|отнимают', 'najwięcej': 'dużo|больше всего', 'czasu': 'czas|времени|dopełniacz', 'inni': 'inny|другие|мужско-личн.', 'zostawiają': 'zostawiać|оставляют', 'innym': 'inny|другой|miejscownik',
      'pokoju': 'pokój|комнате|miejscownik', 'pracy': 'praca|работы|dopełniacz: podczas pracy', 'nauki': 'nauka|учёбы|dopełniacz', 'pomocne': 'pomocny|полезны', 'funkcje': 'funkcja|функции',
      'samym': 'sam|самом|miejscownik: w samym smartfonie', 'smartfonie': 'smartfon|смартфоне|miejscownik', 'pokazują': 'pokazywać|показывают', 'ile': 'сколько', 'godzin': 'godzina|часов|dopełniacz мн.ч.',
      'spędzamy': 'spędzać|проводим', 'ekranem': 'ekran|экраном|narzędnik: przed ekranem', 'zaskoczonych': 'zaskoczony|удивлены|dopełniacz мн.ч. (wiele osób jest zaskoczonych)', 'raz': 'raz|раз|po raz pierwszy = впервые',
      'zobaczy': 'zobaczyć|увидит', 'wynik': 'результат', 'niektóre': 'niektóry|некоторые', 'szkoły': 'szkoła|школы', 'organizują': 'organizować|организуют', 'warsztaty': 'warsztat|мастер-классы, практикумы',
      'uczniowie': 'uczeń|ученики', 'uczą': 'uczyć się|учатся', 'mądrze': 'разумно', 'korzystać': 'korzystać|пользоваться|korzystać z czegoś', 'technologii': 'technologia|технологий|dopełniacz',
      'rodzice': 'rodzice|родители', 'dawać': 'dawać|подавать (давать)|dawać przykład = подавать пример', 'dobry': 'хороший', 'przykład': 'пример', 'chodzi': 'chodzić|речь идёт|nie chodzi o to = дело не в том',
      'całkowicie': 'полностью', 'zrezygnować': 'zrezygnować|отказаться|zrezygnować z czegoś', 'mediów': 'media|соцсетей|dopełniacz', 'podsumowuje': 'podsumowywać|подводит итог',
      'autorek': 'autorka|авторов (женщин)|dopełniacz мн.ч.', 'służyły': 'służyć|служили|форма на -ły после żeby',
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
      'jaki': 'jaki|каким (какой)|w jaki = которым, каким образом', 'niej': 'ona|неё|z niej korzystamy = пользуемся ею', 'korzystamy': 'korzystać|пользуемся',
    },
    questions: [
      ch('Ile czasu dziennie nastolatek spędza w mediach społecznościowych?', ['ponad godzinę', 'ponad trzy godziny', 'ponad pięć godzin'], 1, X('read', '«ponad trzy godziny dziennie».')),
      tf('Wyniki badania nie zostały jeszcze opublikowane.', false, X('read', '«Wyniki zostały opublikowane w zeszłym miesiącu» — страдательный залог с zostać.')),
      ch('Jaki negatywny efekt opisują badacze?', ['młodzi czują się mniej szczęśliwi', 'młodzi więcej czytają', 'młodzi częściej uprawiają sport'], 0, X('read', '«czują się mniej atrakcyjni i mniej szczęśliwi».')),
      ch('Którą zaletę mediów społecznościowych wymieniono?', ['kontakt z rodziną za granicą', 'lepszy sen', 'wyższe oceny w szkole'], 0, X('read', '«można utrzymywać kontakt z rodziną mieszkającą za granicą». Сон, наоборот, хуже.')),
      ch('Co według autorów raportu jest problemem?', ['sama technologia', 'sposób, w jaki korzystamy z technologii', 'ceny telefonów'], 1, X('read', '«problemem nie jest sama technologia, ale sposób, w jaki z niej korzystamy» — конструкция «nie… ale…».')),
      ch('Co to jest FOMO?', ['nowa aplikacja', 'lęk, że omija nas coś ważnego', 'rodzaj telefonu'], 1, X('read', '«Ten angielski skrót oznacza lęk, że omija nas coś ważnego».')),
      ch('Co należy do higieny cyfrowej?', ['kupowanie nowego telefonu', 'wyłączanie powiadomień', 'sprawdzanie telefonu w nocy'], 1, X('read', '«Należą do niej proste nawyki: wyłączanie powiadomień…» — do niej = do higieny cyfrowej.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a15', level: 'B1', after: 17, lesson: 'l18', topic: 'Urzędy',
    title: 'Jak załatwić sprawę w urzędzie',
    headline: 'Formularze, kolejki i nerwy', // перефраз заголовка для задания «подберите заголовок»
    text: `Dla wielu cudzoziemców wizyta w polskim urzędzie to duży stres. Formularze są długie, przepisy skomplikowane, a urzędnicy nie zawsze mówią po angielsku. Jak się przygotować?

Przede wszystkim warto sprawdzić na stronie internetowej urzędu, jakie dokumenty są potrzebne i czy trzeba wcześniej zarezerwować wizytę. W wielu urzędach można też wypełnić wniosek online, co oszczędza dużo czasu.

W większych miastach działają też punkty informacyjne dla cudzoziemców. Pracownicy takich punktów mówią po angielsku, po ukraińsku i po rosyjsku. Pomagają wypełnić formularze i wyjaśniają, jakie dokumenty trzeba złożyć. Niektóre organizacje pozarządowe oferują nawet bezpłatne konsultacje z prawnikiem. Warto o to zapytać, zanim zapłaci się za drogą pomoc prywatnej firmy.

Na wizytę najlepiej zabrać oryginały i kopie wszystkich dokumentów. Jeśli czegoś nie rozumiesz, nie bój się zapytać. Urzędnik powinien wyjaśnić, co trzeba zrobić. Możesz powiedzieć: «Przepraszam, czy mógłby pan mówić wolniej?» albo «Czy może mi pani wytłumaczyć, co znaczy to słowo?».

Jeśli nie udało się zarezerwować wizyty, można przyjść rano bez rezerwacji. W wielu urzędach codziennie rano wydaje się określoną liczbę numerków. Numerek pokazuje, przy którym okienku i w jakiej kolejności zostaniemy obsłużeni. Kiedy numerki się skończą, trzeba przyjść następnego dnia. Dlatego niektórzy ustawiają się w kolejce już godzinę przed otwarciem. Potrzebna jest też cierpliwość: sprawy cudzoziemców często trwają kilka miesięcy. Jeśli sprawa trwa zbyt długo, można złożyć ponaglenie, czyli pismo z prośbą o szybsze załatwienie sprawy.

Pamiętaj też, żeby zawsze prosić o potwierdzenie złożenia dokumentów. To ważny dowód, że sprawa jest w toku.

Po każdej wizycie dobrze jest zapisać najważniejsze informacje: datę, nazwisko urzędnika, z którym się rozmawiało, i numer sprawy. Dzięki temu łatwiej będzie później sprawdzić, na jakim etapie jest wniosek, albo zapytać o niego przez telefon. Najlepiej trzymać wszystkie dokumenty w jednej teczce. Niektórzy robią też telefonem zdjęcia każdej strony wniosku.`,
    gloss: {
      'trwa': 'trwać|длится', 'długo': 'долго', 'ponaglenie': 'жалоба на затягивание (официальное «поторапливание»)', 'pismo': 'письмо, официальная бумага', 'prośbą': 'prośba|просьбой|narzędnik',
      'szybsze': 'szybszy|более быстрое|biernik ср.р.', 'załatwienie': 'решение, улаживание (дела)',
      'większych': 'większy|больших, крупных|miejscownik мн.ч.', 'miastach': 'miasto|городах|miejscownik мн.ч.', 'działają': 'działać|работают', 'punkty': 'punkt|пункты', 'informacyjne': 'informacyjny|информационные',
      'pracownicy': 'pracownik|сотрудники', 'takich': 'taki|таких|dopełniacz мн.ч.', 'punktów': 'punkt|пунктов|dopełniacz мн.ч.', 'ukraińsku': 'ukraiński|по-украински|po ukraińsku', 'rosyjsku': 'rosyjski|по-русски|po rosyjsku',
      'pomagają': 'pomagać|помогают', 'wyjaśniają': 'wyjaśniać|объясняют', 'złożyć': 'подать (документы)', 'niektóre': 'niektóry|некоторые', 'organizacje': 'organizacja|организации',
      'pozarządowe': 'pozarządowy|неправительственные|organizacja pozarządowa = НКО', 'oferują': 'oferować|предлагают', 'bezpłatne': 'bezpłatny|бесплатные', 'konsultacje': 'konsultacja|консультации',
      'prawnikiem': 'prawnik|юристом|narzędnik', 'zanim': 'прежде чем', 'zapłaci': 'zapłacić|заплатит|zapłaci się = заплатишь (безличн.)', 'drogą': 'drogi|дорогую|biernik ж.р.', 'pomoc': 'помощь',
      'prywatnej': 'prywatny|частной|dopełniacz ж.р.', 'firmy': 'firma|фирмы|dopełniacz', 'udało': 'udać się|удалось|nie udało się = не удалось', 'wizyty': 'wizyta|визит, приём|dopełniacz (после отрицания)',
      'przyjść': 'прийти', 'rezerwacji': 'rezerwacja|записи, брони|dopełniacz: bez rezerwacji', 'wydaje': 'wydawać|выдаёт|wydaje się = выдают (безличн.)', 'określoną': 'określony|определённое|biernik ж.р.',
      'liczbę': 'liczba|количество|biernik', 'numerków': 'numerek|талончиков (в очередь)|dopełniacz мн.ч.', 'numerek': 'талончик (номер в очереди)', 'numerki': 'numerek|талончики', 'pokazuje': 'pokazywać|показывает',
      'którym': 'który|котором|miejscownik', 'okienku': 'okienko|окошке|miejscownik', 'jakiej': 'jaki|каком|miejscownik ж.р.', 'kolejności': 'kolejność|порядке|miejscownik',
      'zostaniemy': 'zostać|будем|zostaniemy obsłużeni = нас обслужат', 'obsłużeni': 'obsłużony|обслужены', 'skończą': 'skończyć się|закончатся', 'następnego': 'następny|следующего|następnego dnia = на следующий день',
      'niektórzy': 'niektóry|некоторые (люди)', 'ustawiają': 'ustawiać się|встают|ustawiać się w kolejce = вставать в очередь', 'kolejce': 'kolejka|очереди|miejscownik', 'godzinę': 'godzina|час|godzinę przed = за час до',
      'otwarciem': 'otwarcie|открытием|narzędnik: przed otwarciem', 'potrzebna': 'potrzebny|нужна', 'cierpliwość': 'терпение', 'sprawy': 'sprawa|дела|мн.ч.; dopełniacz: numer sprawy = номер дела',
      'trwają': 'trwać|длятся', 'miesięcy': 'miesiąc|месяцев|dopełniacz мн.ч.', 'każdej': 'każdy|каждого|miejscownik ж.р.: po każdej wizycie', 'wizycie': 'wizyta|визите|miejscownik', 'zapisać': 'записать',
      'najważniejsze': 'najważniejszy|самые важные', 'informacje': 'informacja|сведения', 'datę': 'data|дату|biernik', 'nazwisko': 'фамилия', 'urzędnika': 'urzędnik|чиновника|dopełniacz',
      'rozmawiało': 'rozmawiać|разговаривали|z którym się rozmawiało = с которым говорил (безличн.)', 'numer': 'номер', 'łatwiej': 'łatwo|легче', 'jakim': 'jaki|каком|miejscownik', 'etapie': 'etap|этапе|miejscownik',
      'telefon': 'телефон', 'trzymać': 'держать, хранить', 'jednej': 'jeden|одной|miejscownik ж.р.', 'teczce': 'teczka|папке|miejscownik', 'robią': 'robić|делают', 'telefonem': 'telefon|телефоном|narzędnik',
      'zdjęcia': 'zdjęcie|фотографии|biernik мн.ч.', 'strony': 'strona|страницы|dopełniacz', 'wniosku': 'wniosek|заявления|dopełniacz', 'wszystkie': 'wszystek|все',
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
      'prosić': 'prosić|просить|prosić o coś', 'potwierdzenie': 'подтверждение', 'złożenia': 'złożenie|подачи|dopełniacz: złożenie dokumentów = подача документов',
      'ważny': 'важный', 'dowód': 'dowód|доказательство|доказательство; удостоверение', 'sprawa': 'дело', 'toku': 'tok|ходе|w toku = в процессе рассмотрения',
    },
    questions: [
      ch('Dlaczego wizyta w urzędzie bywa stresująca dla cudzoziemców?', ['bo urzędy są daleko', 'bo formularze są długie, a przepisy skomplikowane', 'bo wizyty są płatne'], 1, X('read', '«Formularze są długie, przepisy skomplikowane, a urzędnicy nie zawsze mówią po angielsku».')),
      ch('Co warto sprawdzić przed wizytą?', ['jakie dokumenty są potrzebne', 'godziny pracy sklepów', 'prognozę pogody'], 0, X('read', '«warto sprawdzić… jakie dokumenty są potrzebne i czy trzeba wcześniej zarezerwować wizytę».')),
      tf('Wniosek zawsze trzeba wypełnić w urzędzie na papierze.', false, X('read', '«W wielu urzędach można też wypełnić wniosek online».')),
      ch('Co najlepiej zabrać na wizytę?', ['tylko kopie', 'oryginały i kopie wszystkich dokumentów', 'tylko paszport'], 1, X('read', '«najlepiej zabrać oryginały i kopie wszystkich dokumentów».')),
      ch('Po co prosić o potwierdzenie złożenia dokumentów?', ['żeby mieć dowód, że sprawa jest w toku', 'żeby szybciej wyjść', 'żeby nie płacić'], 0, X('read', '«To ważny dowód, że sprawa jest w toku».')),
      ch('Jak pomagają punkty informacyjne dla cudzoziemców?', ['wydają wizy', 'pomagają wypełnić formularze i wyjaśniają, jakie dokumenty złożyć', 'płacą za prawnika'], 1, X('read', '«Pomagają wypełnić formularze i wyjaśniają, jakie dokumenty trzeba złożyć».')),
      ch('Co warto zapisać po wizycie w urzędzie?', ['adres urzędu', 'datę, nazwisko urzędnika i numer sprawy', 'godziny otwarcia'], 1, X('read', '«zapisać najważniejsze informacje: datę, nazwisko urzędnika… i numer sprawy».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a16', level: 'B1+', after: 19, lesson: 'l20', topic: 'Ekologia',
    title: 'Zero waste w polskiej kuchni',
    headline: 'Mniej śmieci w kuchni', // перефраз заголовка для задания «подберите заголовок»
    text: `Szacuje się, że przeciętny Europejczyk wyrzuca rocznie kilkadziesiąt kilogramów jedzenia. Coraz więcej Polaków chce to zmienić i próbuje żyć zgodnie z zasadą zero waste, czyli «zero odpadów».

Jak zacząć? Eksperci radzą, żeby przed zakupami zawsze sprawdzić, co jest w lodówce, i zrobić listę. Dzięki temu nie kupujemy rzeczy, których nie potrzebujemy. Warto też zabierać do sklepu własną torbę i pojemniki, a warzywa kupować na wagę, bez plastikowych opakowań.

Resztki jedzenia nie muszą od razu trafiać do kosza. Z czerstwego chleba można zrobić grzanki, z warzyw – zupę, a obierki wrzucić do kompostownika. W wielu miastach działają też jadłodzielnie, czyli miejsca, gdzie można zostawić jedzenie, którego nie zjemy, dla innych osób.

Zasada zero waste nie dotyczy jednak tylko jedzenia. Jej zwolennicy starają się kupować mniej ubrań, a ubraniami, których już nie noszą, wymieniają się z przyjaciółmi albo oddają je potrzebującym. Popularne są sklepy z używaną odzieżą i internetowe serwisy, na których można sprzedać niepotrzebne rzeczy. Ubrania z drugiej ręki są nie tylko tańsze, ale często też lepszej jakości niż nowe. Zamiast wyrzucać zepsuty czajnik czy rower, wiele osób oddaje je do naprawy. W dużych miastach powstają nawet kawiarnie naprawcze, w których wolontariusze bezpłatnie pomagają naprawić sprzęt, ubrania i meble. – Kiedyś po prostu kupowałam nowe rzeczy. Dziś najpierw sprawdzam, czy da się je naprawić – mówi Kasia, która od roku chodzi do kawiarni naprawczej w Gdańsku.

Ruch zero waste ma też krytyków. Ich zdaniem jedna osoba nie zmieni świata, bo najwięcej odpadów produkują fabryki i duże firmy. Zwolennicy odpowiadają, że wielkie zmiany zaczynają się od małych kroków. Nie trzeba od razu rezygnować ze wszystkiego. Wystarczy na początek pić wodę z kranu zamiast kupować ją w plastikowych butelkach albo nosić ze sobą własny kubek na kawę. W większości polskich miast woda z kranu nadaje się do picia, choć wiele osób wciąż w to nie wierzy. Takie drobne decyzje, powtarzane codziennie przez miliony ludzi, naprawdę mają znaczenie.

Kto raz spróbuje, często przekonuje się, że takie życie jest nie tylko bardziej ekologiczne, ale też tańsze.`,
    gloss: {
      'zasada': 'принцип, правило', 'dotyczy': 'dotyczyć|касается|+ dopełniacz', 'zwolennicy': 'zwolennik|сторонники', 'starają': 'starać się|стараются', 'ubrań': 'ubranie|одежды|dopełniacz мн.ч.',
      'ubraniami': 'ubranie|одеждой|narzędnik мн.ч.', 'noszą': 'nosić|носят', 'wymieniają': 'wymieniać się|обмениваются|wymieniać się czymś z kimś', 'przyjaciółmi': 'przyjaciel|друзьями|narzędnik мн.ч.',
      'oddają': 'oddawać|отдают', 'je': 'one|их|biernik мн.ч.', 'potrzebującym': 'potrzebujący|нуждающимся|celownik мн.ч.', 'popularne': 'popularny|популярны', 'sklepy': 'sklep|магазины',
      'używaną': 'używany|подержанной|narzędnik ж.р.', 'odzieżą': 'odzież|одеждой|narzędnik', 'internetowe': 'internetowy|интернет-', 'serwisy': 'serwis|сервисы, сайты', 'sprzedać': 'продать',
      'niepotrzebne': 'niepotrzebny|ненужные', 'ubrania': 'ubranie|одежда, вещи', 'drugiej': 'drugi|второй|z drugiej ręki = из вторых рук', 'ręki': 'ręka|руки|dopełniacz', 'lepszej': 'lepszy|лучшего|dopełniacz ж.р.',
      'jakości': 'jakość|качества|dopełniacz', 'nowe': 'nowy|новые', 'wyrzucać': 'выбрасывать', 'zepsuty': 'сломанный', 'czajnik': 'чайник', 'rower': 'велосипед', 'oddaje': 'oddawać|отдаёт|oddawać do naprawy = отдавать в ремонт',
      'naprawy': 'naprawa|ремонта|dopełniacz', 'dużych': 'duży|больших|miejscownik мн.ч.', 'powstają': 'powstawać|появляются, создаются', 'kawiarnie': 'kawiarnia|кафе', 'naprawcze': 'naprawczy|ремонтные|kawiarnia naprawcza = repair café',
      'wolontariusze': 'wolontariusz|волонтёры', 'bezpłatnie': 'бесплатно', 'pomagają': 'pomagać|помогают', 'naprawić': 'починить', 'sprzęt': 'техника, оборудование', 'meble': 'mebel|мебель',
      'kiedyś': 'когда-то', 'prostu': 'prosty|просто|po prostu = просто', 'kupowałam': 'kupować|(я) покупала', 'najpierw': 'сначала', 'sprawdzam': 'sprawdzać|проверяю', 'da': 'dać się|можно|da się = можно, получится',
      'kasia': 'Kasia|Кася (уменьш. от Katarzyna)', 'roku': 'rok|года|od roku = уже год', 'chodzi': 'chodzić|ходит', 'kawiarni': 'kawiarnia|кафе|dopełniacz: do kawiarni', 'naprawczej': 'naprawczy|ремонтного|dopełniacz ж.р.',
      'gdańsku': 'Gdańsk|Гданьске|miejscownik', 'ruch': 'движение', 'krytyków': 'krytyk|критиков|biernik мн.ч.', 'zdaniem': 'zdanie|мнению|ich zdaniem = по их мнению', 'zmieni': 'zmienić|изменит',
      'świata': 'świat|мира|dopełniacz (после отрицания)', 'najwięcej': 'dużo|больше всего', 'produkują': 'produkować|производят', 'fabryki': 'fabryka|фабрики, заводы', 'duże': 'duży|большие', 'firmy': 'firma|компании',
      'odpowiadają': 'odpowiadać|отвечают', 'wielkie': 'wielki|большие, великие', 'zmiany': 'zmiana|изменения', 'zaczynają': 'zaczynać się|начинаются', 'małych': 'mały|маленьких|dopełniacz мн.ч.',
      'kroków': 'krok|шагов|dopełniacz мн.ч.', 'rezygnować': 'rezygnować|отказываться|rezygnować z czegoś', 'wszystkiego': 'wszystko|всего|dopełniacz', 'wystarczy': 'wystarczyć|достаточно',
      'początek': 'początek|начало|na początek = для начала', 'pić': 'пить', 'wodę': 'woda|воду|biernik', 'kranu': 'kran|крана|dopełniacz: woda z kranu = водопроводная вода', 'butelkach': 'butelka|бутылках|miejscownik мн.ч.',
      'nosić': 'носить', 'sobą': 'siebie|собой|ze sobą = с собой', 'własny': 'собственный', 'kubek': 'kubek|кружку|кружка', 'kawę': 'kawa|кофе|biernik', 'woda': 'вода', 'większości': 'większość|большинстве|miejscownik',
      'polskich': 'polski|польских|dopełniacz мн.ч.', 'miast': 'miasto|городов|dopełniacz мн.ч.', 'nadaje': 'nadawać się|годится|nadaje się do picia = пригодна для питья', 'picia': 'picie|питья|dopełniacz',
      'wciąż': 'всё ещё', 'wierzy': 'wierzyć|верит|wierzyć w coś', 'drobne': 'drobny|мелкие', 'decyzje': 'decyzja|решения', 'powtarzane': 'powtarzany|повторяемые', 'znaczenie': 'значение',
      'zero': 'ноль', 'waste': 'waste|отходы ((англ.) отходы)|zero waste = «ноль отходов»', 'polskiej': 'polski|польской|miejscownik ж.р.', 'kuchni': 'kuchnia|кухне|miejscownik',
      'szacuje': 'szacować|оценивается|szacuje się, że… = по оценкам…', 'przeciętny': 'средний, типичный', 'europejczyk': 'европеец',
      'wyrzuca': 'wyrzucać|выбрасывает', 'rocznie': 'в год, ежегодно', 'kilkadziesiąt': 'несколько десятков', 'kilogramów': 'kilogram|килограммов|dopełniacz мн.ч.',
      'jedzenia': 'jedzenie|еды|dopełniacz', 'zmienić': 'изменить', 'próbuje': 'próbować|пытается', 'żyć': 'жить',
      'zgodnie': 'zgodnie|в соответствии (согласно)|zgodnie z zasadą = в соответствии с принципом', 'zasadą': 'zasada|принципом|narzędnik', 'odpadów': 'odpady|отходов|dopełniacz',
      'zacząć': 'начать', 'eksperci': 'ekspert|эксперты', 'radzą': 'radzić|советуют', 'zakupami': 'zakupy|покупками|narzędnik: przed zakupami = перед покупками',
      'sprawdzić': 'проверить', 'lodówce': 'lodówka|холодильнике|miejscownik', 'zrobić': 'сделать', 'listę': 'lista|список|biernik',
      'temu': 'to|этому|dzięki temu = благодаря этому', 'kupujemy': 'kupować|покупаем', 'rzeczy': 'rzecz|вещей; вещи|dopełniacz мн.ч. (после отрицания) / biernik мн.ч.',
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
      ch('Co robią zwolennicy zero waste z ubraniami, których już nie noszą?', ['wyrzucają je', 'wymieniają się nimi z przyjaciółmi albo oddają je potrzebującym', 'chowają je w szafie'], 1, X('read', '«ubraniami, których już nie noszą, wymieniają się z przyjaciółmi albo oddają je potrzebującym».')),
      ch('Co mówią krytycy ruchu zero waste?', ['że to za drogie', 'że jedna osoba nie zmieni świata', 'że to niezdrowe'], 1, X('read', '«Ich zdaniem jedna osoba nie zmieni świata». Ich zdaniem = по их мнению (критиков).')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a17', level: 'A2+', after: 5, lesson: 'l06', topic: 'Życie w Polsce',
    title: 'Mój pierwszy rok we Wrocławiu',
    headline: 'Nowe życie, nowy język', // перефраз заголовка для задания «подберите заголовок»
    text: `Olena przyjechała do Polski z Charkowa trzy lata temu. Na początku znała tylko kilka słów po polsku: «dzień dobry», «dziękuję» i «przepraszam». – Pierwszy miesiąc był bardzo trudny – wspomina. – Mieszkałam u koleżanki, szukałam pracy i codziennie uczyłam się nowych słów.

Po dwóch tygodniach znalazła pracę w kawiarni w centrum miasta. Klienci często mówili szybko i Olena nie wszystko rozumiała. – Raz pewien pan zamówił kawę z mlekiem, a ja przyniosłam mu herbatę z cytryną – śmieje się. – Na szczęście był miły i tylko się uśmiechnął.

Wieczorami chodziła na bezpłatny kurs języka polskiego w domu kultury. Nauczycielka, pani Beata, była cierpliwa i zawsze wszystko spokojnie tłumaczyła. Na kursie Olena poznała ludzi z Wietnamu, Kolumbii i Gruzji. Razem odrabiali zadania domowe, a w weekendy zwiedzali miasto. Tak zobaczyła Ostrów Tumski, Rynek i słynne wrocławskie krasnale.

Najtrudniejsza była dla niej gramatyka, szczególnie przypadki. – Długo myliłam biernik z dopełniaczem. Mówiłam «nie mam czas» zamiast «nie mam czasu» – opowiada. Pomogło jej czytanie prostych książek i oglądanie polskich seriali z napisami.

Olena szybko polubiła polską kuchnię. Najbardziej smakują jej pierogi ruskie i żurek, ale do dziś nie przekonała się do flaków. – W niedzielę gotuję barszcz ukraiński dla polskich przyjaciół, a oni uczą mnie piec sernik – opowiada.

Po roku Olena zdała egzamin na poziomie B1. Dzięki temu dostała lepszą pracę – teraz pracuje w biurze firmy turystycznej i rozmawia z klientami po polsku, po ukraińsku i po angielsku. – Kiedyś bałam się zadzwonić do przychodni. Dziś sama pomagam innym cudzoziemcom – mówi z dumą.`,
    gloss: {
      'pracy': 'praca|работы|dopełniacz: szukać pracy = искать работу', 'sama': 'sam|сама', 'innym': 'inny|другим|celownik мн.ч.', 'rynek': 'Rynek|Рынок (главная площадь города)',
      'olena': 'Olena|Олена (имя)', 'przyjechała': 'przyjechać|приехала', 'charkowa': 'Charków|Харькова|dopełniacz: z Charkowa', 'znała': 'znać|знала', 'słów': 'słowo|слов|dopełniacz мн.ч.',
      'polsku': 'polski|по-польски|po polsku', 'trudny': 'трудный', 'mieszkałam': 'mieszkać|(я) жила', 'koleżanki': 'koleżanka|подруги|dopełniacz: u koleżanki = у подруги', 'szukałam': 'szukać|(я) искала|+ dopełniacz',
      'uczyłam': 'uczyć się|(я) учила, училась', 'dwóch': 'dwa|двух|dopełniacz: po dwóch tygodniach = через две недели', 'znalazła': 'znaleźć|нашла', 'mówili': 'mówić|говорили', 'rozumiała': 'rozumieć|понимала',
      'pewien': 'некий, один', 'zamówił': 'zamówić|заказал', 'mlekiem': 'mleko|молоком|narzędnik: kawa z mlekiem', 'przyniosłam': 'przynieść|(я) принесла', 'cytryną': 'cytryna|лимоном|narzędnik',
      'wieczorami': 'по вечерам', 'chodziła': 'chodzić|ходила (регулярно)', 'kurs': 'курс', 'języka': 'język|языка|dopełniacz', 'polskiego': 'polski|польского|dopełniacz', 'kultury': 'kultura|культуры|dom kultury = дом культуры',
      'nauczycielka': 'учительница', 'beata': 'Beata|Беата (имя)', 'cierpliwa': 'cierpliwy|терпеливая', 'tłumaczyła': 'tłumaczyć|объясняла', 'kursie': 'kurs|курсе|miejscownik', 'poznała': 'poznać|познакомилась с',
      'wietnamu': 'Wietnam|Вьетнама|dopełniacz', 'kolumbii': 'Kolumbia|Колумбии|dopełniacz', 'gruzji': 'Gruzja|Грузии|dopełniacz', 'odrabiali': 'odrabiać|делали (задания)', 'zadania': 'zadanie|задания',
      'domowe': 'domowy|домашние', 'zwiedzali': 'zwiedzać|осматривали (город)', 'zobaczyła': 'zobaczyć|увидела', 'ostrów': 'Ostrów Tumski|Тумский остров (старейшая часть Вроцлава)', 'tumski': 'Ostrów Tumski|Тумский (остров)',
      'słynne': 'słynny|знаменитые', 'wrocławskie': 'wrocławski|вроцлавские', 'krasnale': 'krasnal|гномы (бронзовые фигурки — символ Вроцлава)', 'najtrudniejsza': 'najtrudniejszy|самая трудная',
      'gramatyka': 'грамматика', 'przypadki': 'przypadek|падежи', 'myliłam': 'mylić|(я) путала|mylić coś z czymś', 'biernik': 'винительный падеж', 'dopełniaczem': 'dopełniacz|родительным падежом|narzędnik',
      'mówiłam': 'mówić|(я) говорила', 'pomogło': 'pomóc|помогло', 'czytanie': 'чтение', 'prostych': 'prosty|простых|dopełniacz мн.ч.', 'książek': 'książka|книг|dopełniacz мн.ч.', 'oglądanie': 'просмотр',
      'seriali': 'serial|сериалов|dopełniacz мн.ч.', 'napisami': 'napisy|субтитрами|narzędnik', 'polubiła': 'polubić|полюбила', 'polską': 'polski|польскую|biernik ж.р.', 'kuchnię': 'kuchnia|кухню|biernik',
      'smakują': 'smakować|нравятся (на вкус)|smakuje mi = мне вкусно', 'ruskie': 'pierogi ruskie|«русские» (вареники с картошкой и творогом)', 'żurek': 'журек (суп на ржаной закваске)',
      'przekonała': 'przekonać się|(не) привыкла, (не) полюбила|przekonać się do czegoś', 'flaków': 'flaki|рубца (суп из требухи)|dopełniacz', 'gotuję': 'gotować|готовлю', 'ukraiński': 'украинский',
      'piec': 'печь (выпекать)', 'zdała': 'zdać|сдала (экзамен)', 'egzamin': 'экзамен', 'poziomie': 'poziom|уровне|miejscownik', 'b': 'B1|B1 (уровень владения языком)', 'dostała': 'dostać|получила',
      'turystycznej': 'turystyczny|туристической|dopełniacz ж.р.', 'klientami': 'klient|клиентами|narzędnik мн.ч.', 'bałam': 'bać się|(я) боялась', 'pomagam': 'pomagać|помогаю',
      'cudzoziemcom': 'cudzoziemiec|иностранцам|celownik мн.ч.', 'dumą': 'duma|гордостью|narzędnik: z dumą = с гордостью',
    },
    questions: [
      ch('Ile słów po polsku znała Olena na początku?', ['żadnego', 'tylko kilka', 'bardzo dużo'], 1, X('read', '«Na początku znała tylko kilka słów po polsku».')),
      tf('Olena od razu znalazła pracę w biurze.', false, X('read', '«Po dwóch tygodniach znalazła pracę w kawiarni». В офисе она работает только теперь, после экзамена.')),
      ch('Co przyniosła Olena klientowi, który zamówił kawę z mlekiem?', ['kawę bez mleka', 'herbatę z cytryną', 'sok'], 1, X('read', '«zamówił kawę z mlekiem, a ja przyniosłam mu herbatę z cytryną».')),
      tf('Kurs języka polskiego był płatny.', false, X('read', '«chodziła na bezpłatny kurs» — bezpłatny = бесплатный.')),
      ch('Co było dla Oleny najtrudniejsze?', ['wymowa', 'gramatyka, szczególnie przypadki', 'pisanie listów'], 1, X('read', '«Najtrudniejsza była dla niej gramatyka, szczególnie przypadki».')),
      ch('Co pomogło jej w nauce?', ['czytanie prostych książek i seriale z napisami', 'prywatny nauczyciel', 'wyjazd na wakacje'], 0, X('read', '«Pomogło jej czytanie prostych książek i oglądanie polskich seriali z napisami».')),
      ch('Dlaczego Olena dostała lepszą pracę?', ['bo zdała egzamin B1', 'bo długo pracowała w kawiarni', 'bo dobrze zna Wrocław'], 0, X('read', '«zdała egzamin na poziomie B1. Dzięki temu dostała lepszą pracę» — dzięki temu = благодаря этому.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a18', level: 'B1', after: 7, lesson: 'l08', topic: 'Miasto',
    title: 'Miasto przyszłości',
    headline: 'Mniej aut, więcej drzew', // перефраз заголовка для задания «подберите заголовок»
    text: `Jak będzie wyglądać polskie miasto za dwadzieścia lat? Architekci i urbaniści, z którymi rozmawialiśmy, są zgodni: najważniejsze zmiany będą dotyczyć transportu i zieleni.

Według ekspertów w centrach miast będzie znacznie mniej samochodów. Coraz więcej ulic zamieni się w deptaki, a mieszkańcy będą poruszać się głównie pieszo, rowerem albo komunikacją miejską. – Tramwaje i autobusy będą elektryczne, a może nawet autonomiczne, czyli bez kierowcy – mówi profesor Marek Zieliński z Politechniki Warszawskiej. – Bilet kupimy jednym kliknięciem w telefonie albo w ogóle nie będzie potrzebny, bo w wielu miastach komunikacja stanie się bezpłatna.

Ważną rolę odegra też zieleń. Z powodu zmian klimatu lata będą coraz gorętsze, dlatego miasta posadzą więcej drzew i stworzą nowe parki. Na dachach budynków powstaną ogrody, a betonowe place zamienią się w zielone skwery. Drzewa nie tylko dają cień, ale też obniżają temperaturę i oczyszczają powietrze.

Zmieni się także sposób, w jaki mieszkamy i pracujemy. Urbaniści mówią o idei «miasta piętnastominutowego». Wszystko, czego potrzebujemy na co dzień – sklep, szkoła, przychodnia, park – będzie w odległości kwadransa spacerem od domu. Dzięki temu będziemy tracić mniej czasu w korkach i spędzimy więcej czasu z rodziną.

Zmiany widać już dziś. W Warszawie, Krakowie i Wrocławiu powstają nowe ścieżki rowerowe, a w wielu miastach działają rowery miejskie, które można wypożyczyć przez aplikację. Coraz więcej firm pozwala też pracować zdalnie, więc rano na ulicach jest mniej ludzi. Niektóre miasta wprowadzają strefy czystego transportu, do których nie mogą wjeżdżać stare samochody produkujące najwięcej spalin.

Nie wszyscy są jednak optymistami. Krytycy zwracają uwagę, że takie inwestycje będą bardzo drogie, a mieszkania w zielonych dzielnicach staną się jeszcze droższe. – Musimy zadbać o to, żeby miasto przyszłości było miastem dla wszystkich, a nie tylko dla najbogatszych – podkreśla socjolożka Anna Wróbel.

Jedno jest pewne: o tym, jak będą wyglądać nasze miasta, zdecydujemy także my sami.`,
    gloss: {
      'jednym': 'jeden|одним|narzędnik: jednym kliknięciem = одним кликом', 'stanie': 'stać się|станет|будущее dk: stanie się bezpłatna = станет бесплатным',
      'wyglądać': 'выглядеть', 'polskie': 'polski|польский', 'architekci': 'architekt|архитекторы', 'urbaniści': 'urbanista|урбанисты, градостроители', 'którymi': 'który|которыми|narzędnik мн.ч.',
      'rozmawialiśmy': 'rozmawiać|(мы) разговаривали', 'zgodni': 'zgodny|едины во мнении|są zgodni = согласны', 'zieleni': 'zieleń|зелени, зелёных насаждений|dopełniacz', 'centrach': 'centrum|центрах|miejscownik мн.ч.',
      'samochodów': 'samochód|машин|dopełniacz мн.ч.', 'ulic': 'ulica|улиц|dopełniacz мн.ч.', 'zamieni': 'zamienić się|превратится|zamienić się w coś', 'deptaki': 'deptak|пешеходные улицы',
      'mieszkańcy': 'mieszkaniec|жители', 'poruszać': 'poruszać się|передвигаться', 'głównie': 'главным образом', 'komunikacją': 'komunikacja|общественным транспортом|narzędnik', 'miejską': 'miejski|городским|narzędnik ж.р.',
      'tramwaje': 'tramwaj|трамваи', 'autobusy': 'autobus|автобусы', 'elektryczne': 'elektryczny|электрические', 'autonomiczne': 'autonomiczny|автономные, беспилотные', 'kierowcy': 'kierowca|водителя|dopełniacz: bez kierowcy',
      'profesor': 'профессор', 'marek': 'Marek|Марек (имя)', 'zieliński': 'Zieliński|Зелиньский (фамилия)', 'politechniki': 'politechnika|политехнического университета|dopełniacz', 'warszawskiej': 'warszawski|Варшавского|dopełniacz ж.р.',
      'kupimy': 'kupić|купим', 'kliknięciem': 'kliknięcie|кликом|narzędnik', 'potrzebny': 'potrzebny|нужен|нужный', 'komunikacja': 'общественный транспорт', 'bezpłatna': 'bezpłatny|бесплатным',
      'ważną': 'ważny|важную|biernik ж.р.', 'rolę': 'rola|роль|biernik', 'odegra': 'odegrać|сыграет|odegrać rolę = сыграть роль', 'zieleń': 'зелень, зелёные насаждения', 'zmian': 'zmiana|изменений|dopełniacz мн.ч.',
      'klimatu': 'klimat|климата|dopełniacz', 'gorętsze': 'gorący|жарче|сравнительная степень', 'posadzą': 'posadzić|посадят', 'drzew': 'drzewo|деревьев|dopełniacz мн.ч.', 'stworzą': 'stworzyć|создадут', 'parki': 'park|парки',
      'dachach': 'dach|крышах|miejscownik мн.ч.', 'budynków': 'budynek|зданий|dopełniacz мн.ч.', 'powstaną': 'powstać|появятся, возникнут', 'ogrody': 'ogród|сады', 'betonowe': 'betonowy|бетонные',
      'place': 'plac|площади', 'zamienią': 'zamienić się|превратятся', 'zielone': 'zielony|зелёные', 'skwery': 'skwer|скверы', 'drzewa': 'drzewo|деревья', 'cień': 'тень', 'obniżają': 'obniżać|снижают',
      'temperaturę': 'temperatura|температуру|biernik', 'oczyszczają': 'oczyszczać|очищают', 'powietrze': 'воздух', 'mieszkamy': 'mieszkać|живём', 'pracujemy': 'pracować|работаем', 'idei': 'idea|идее|miejscownik',
      'piętnastominutowego': 'piętnastominutowy|пятнадцатиминутного|dopełniacz', 'czego': 'co|чего|wszystko, czego potrzebujemy = всё, что нам нужно', 'odległości': 'odległość|расстоянии|miejscownik',
      'kwadransa': 'kwadrans|четверти часа (15 минут)|dopełniacz', 'spacerem': 'spacer|пешком|narzędnik: spacerem = прогулочным шагом', 'tracić': 'терять', 'spędzimy': 'spędzić|проведём',
      'widać': 'видно', 'warszawie': 'Warszawa|Варшаве|miejscownik', 'krakowie': 'Kraków|Кракове|miejscownik', 'wrocławiu': 'Wrocław|Вроцлаве|miejscownik', 'ścieżki': 'ścieżka|дорожки|ścieżka rowerowa = велодорожка',
      'rowerowe': 'rowerowy|велосипедные', 'rowery': 'rower|велосипеды', 'miejskie': 'miejski|городские', 'wypożyczyć': 'взять напрокат', 'aplikację': 'aplikacja|приложение|biernik', 'firm': 'firma|фирм|dopełniacz мн.ч.',
      'pozwala': 'pozwalać|позволяет', 'ulicach': 'ulica|улицах|miejscownik мн.ч.', 'wprowadzają': 'wprowadzać|вводят', 'strefy': 'strefa|зоны|strefa czystego transportu = зона чистого транспорта',
      'czystego': 'czysty|чистого|dopełniacz', 'wjeżdżać': 'въезжать', 'stare': 'stary|старые', 'produkujące': 'produkować|производящие|действительное причастие', 'spalin': 'spaliny|выхлопных газов|dopełniacz',
      'optymistami': 'optymista|оптимистами|narzędnik мн.ч.', 'krytycy': 'krytyk|критики', 'inwestycje': 'inwestycja|инвестиции, стройки', 'drogie': 'drogi|дорогими', 'zielonych': 'zielony|зелёных|miejscownik мн.ч.',
      'dzielnicach': 'dzielnica|районах|miejscownik мн.ч.', 'staną': 'stać się|станут', 'droższe': 'drogi|дороже|сравнительная степень', 'musimy': 'musieć|(мы) должны', 'zadbać': 'zadbać|позаботиться|zadbać o coś',
      'przyszłości': 'przyszłość|будущего|dopełniacz: miasto przyszłości', 'najbogatszych': 'najbogatszy|самых богатых|dopełniacz мн.ч.', 'podkreśla': 'podkreślać|подчёркивает', 'socjolożka': 'социолог (женщина)',
      'anna': 'Анна', 'wróbel': 'Wróbel|Врубель (фамилия)', 'jedno': 'jeden|одно|jedno jest pewne = одно ясно', 'pewne': 'pewny|несомненно', 'nasze': 'nasz|наши', 'zdecydujemy': 'zdecydować|решим', 'sami': 'sam|сами',
    },
    questions: [
      ch('Czego według ekspertów będzie mniej w centrach miast?', ['drzew', 'samochodów', 'mieszkańców'], 1, X('read', '«w centrach miast będzie znacznie mniej samochodów».')),
      ch('Co to znaczy, że autobus jest autonomiczny?', ['jest elektryczny', 'jeździ bez kierowcy', 'jest bezpłatny'], 1, X('read', 'Объяснение после «czyli»: «autonomiczne, czyli bez kierowcy».')),
      tf('Według profesora bilety na komunikację będą w przyszłości droższe.', false, X('read', '«albo w ogóle nie będzie potrzebny, bo… komunikacja stanie się bezpłatna».')),
      ch('Dlaczego miasta posadzą więcej drzew?', ['bo lata będą coraz gorętsze', 'bo drzewa są tanie', 'bo mieszkańcy lubią owoce'], 0, X('read', '«lata będą coraz gorętsze, dlatego miasta posadzą więcej drzew» — причина стоит перед dlatego.')),
      ch('Co powstanie na dachach budynków?', ['parkingi', 'ogrody', 'boiska'], 1, X('read', '«Na dachach budynków powstaną ogrody».')),
      ch('Co oznacza «miasto piętnastominutowe»?', ['miasto, w którym autobusy jeżdżą co 15 minut', 'miasto, w którym wszystko, czego potrzebujemy, jest 15 minut spacerem od domu', 'miasto, które można przejść w 15 minut'], 1, X('read', '«będzie w odległości kwadransa spacerem od domu» — kwadrans = 15 минут.')),
      ch('Czego obawiają się krytycy?', ['że w mieście będzie za dużo parków', 'że inwestycje będą drogie, a mieszkania jeszcze droższe', 'że nikt nie będzie jeździł rowerem'], 1, X('read', '«takie inwestycje będą bardzo drogie, a mieszkania… staną się jeszcze droższe».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a19', level: 'B1', after: 13, lesson: 'l14', topic: 'Sąsiedzi',
    title: 'Sąsiad — przyjaciel czy wróg?',
    headline: 'Dawniej bliżej, dziś osobno', // перефраз заголовка для задания «подберите заголовок»
    text: `Kiedyś sąsiedzi znali się bardzo dobrze. Pożyczali sobie cukier, opiekowali się nawzajem dziećmi i spotykali się na podwórku. Dziś w dużych blokach wielu mieszkańców nawet nie wie, jak nazywa się osoba, która mieszka za ścianą. Mijamy się na klatce schodowej, mówimy sobie «dzień dobry» i każdy wraca do swoich spraw.

Badania pokazują jednak, że dobre relacje z sąsiadami są dla nas ważne. Czujemy się bezpieczniej, kiedy wiemy, że w razie problemu możemy do kogoś zapukać. Sąsiad podleje kwiaty, kiedy wyjeżdżamy na urlop, odbierze za nas paczkę albo zauważy, że ktoś obcy kręci się koło naszych drzwi.

Niestety, sąsiedzi bywają też źródłem konfliktów. Najczęściej kłócimy się o hałas: głośną muzykę, szczekającego psa albo remont, który trwa od rana do wieczora. Problemem bywa także parkowanie i porządek w piwnicy czy na klatce. Zwykle w godzinach od 22 do 6 obowiązuje cisza nocna, ale nie wszyscy jej przestrzegają.

Jak rozwiązywać takie sytuacje? Prawnicy radzą, żeby najpierw spokojnie porozmawiać. Często sąsiad po prostu nie wie, że nam przeszkadza. Jeśli rozmowa nie pomaga, można zwrócić się do administracji budynku albo do wspólnoty mieszkaniowej. Policję warto wzywać dopiero wtedy, gdy inne sposoby zawiodły.

Warto też pamiętać o prostych zasadach. Jeśli planujemy remont albo imprezę urodzinową, dobrze jest wcześniej uprzedzić sąsiadów, na przykład zostawiając kartkę na drzwiach klatki. Wiele osób przychodzi też z małym prezentem – ciastem albo czekoladą – żeby przeprosić za hałas. Taki gest kosztuje niewiele, a może zapobiec wielu konfliktom.

W wielu miastach powstają też inicjatywy, które pomagają sąsiadom się poznać. Organizuje się pikniki na podwórkach, wspólne sprzątanie zieleni czy wymianę książek na klatce schodowej. – Na początku przyszło kilka osób, a teraz spotykamy się co miesiąc – mówi pani Halina z Łodzi. – Wreszcie wiem, kto mieszka obok mnie, i wiem, że mogę na nich liczyć.`,
    gloss: {
      'sąsiad': 'сосед', 'wróg': 'враг', 'sąsiedzi': 'sąsiad|соседи', 'znali': 'znać się|знали друг друга', 'pożyczali': 'pożyczać|одалживали|pożyczać sobie = одалживать друг другу', 'cukier': 'сахар',
      'opiekowali': 'opiekować się|присматривали|opiekować się nawzajem = присматривать друг за другом', 'nawzajem': 'взаимно, друг (за) друга', 'spotykali': 'spotykać się|встречались', 'podwórku': 'podwórko|дворе|miejscownik',
      'blokach': 'blok|многоэтажках|miejscownik мн.ч.', 'nazywa': 'nazywać się|называется, зовут|jak się nazywa = как зовут', 'osoba': 'человек', 'ścianą': 'ściana|стеной|narzędnik: za ścianą = за стеной',
      'mijamy': 'mijać się|проходим мимо друг друга', 'klatce': 'klatka|лестнице, в подъезде|na klatce (schodowej) = на лестничной клетке', 'schodowej': 'schodowy|лестничной|klatka schodowa = лестничная клетка',
      'mówimy': 'mówić|говорим', 'wraca': 'wracać|возвращается', 'swoich': 'swój|своим|dopełniacz мн.ч.', 'spraw': 'sprawa|делам|dopełniacz мн.ч.: wracać do swoich spraw', 'badania': 'badanie|исследования',
      'pokazują': 'pokazywać|показывают', 'dobre': 'dobry|хорошие', 'relacje': 'relacja|отношения', 'sąsiadami': 'sąsiad|соседями|narzędnik мн.ч.', 'ważne': 'ważny|важны', 'czujemy': 'czuć się|чувствуем себя',
      'bezpieczniej': 'bezpiecznie|безопаснее|сравнительная степень', 'wiemy': 'wiedzieć|знаем', 'razie': 'raz|случае|w razie problemu = в случае проблемы', 'problemu': 'problem|проблемы|dopełniacz',
      'kogoś': 'ktoś|кому-то|dopełniacz: do kogoś = к кому-то', 'zapukać': 'постучать', 'podleje': 'podlać|польёт', 'kwiaty': 'kwiat|цветы', 'wyjeżdżamy': 'wyjeżdżać|уезжаем', 'urlop': 'отпуск',
      'odbierze': 'odebrać|заберёт, получит', 'paczkę': 'paczka|посылку|biernik', 'zauważy': 'zauważyć|заметит', 'obcy': 'чужой, посторонний', 'kręci': 'kręcić się|крутится, ошивается', 'naszych': 'nasz|наших|dopełniacz мн.ч.',
      'drzwi': 'дверь, двери', 'bywają': 'bywać|бывают', 'źródłem': 'źródło|источником|narzędnik', 'konfliktów': 'konflikt|конфликтов|dopełniacz мн.ч.', 'najczęściej': 'często|чаще всего',
      'kłócimy': 'kłócić się|ссоримся|kłócić się o coś = ссориться из-за чего-то', 'hałas': 'шум', 'głośną': 'głośny|громкую|biernik ж.р.', 'muzykę': 'muzyka|музыку|biernik', 'szczekającego': 'szczekać|лающую|причастие, biernik',
      'psa': 'pies|собаку|biernik', 'remont': 'ремонт', 'trwa': 'trwać|длится', 'rana': 'rano|утра|od rana do wieczora = с утра до вечера', 'wieczora': 'wieczór|вечера|dopełniacz', 'problemem': 'problem|проблемой|narzędnik',
      'bywa': 'bywać|бывает', 'parkowanie': 'парковка', 'porządek': 'порядок', 'piwnicy': 'piwnica|подвале|miejscownik', 'zwykle': 'обычно', 'godzinach': 'godzina|часы|miejscownik мн.ч.: w godzinach od… do… = с… до…',
      'obowiązuje': 'obowiązywać|действует (о правиле)', 'cisza': 'cisza|тишина|cisza nocna = ночная тишина (с 22 до 6)', 'nocna': 'nocny|ночная', 'przestrzegają': 'przestrzegać|соблюдают|+ dopełniacz',
      'rozwiązywać': 'решать', 'sytuacje': 'sytuacja|ситуации', 'prawnicy': 'prawnik|юристы', 'radzą': 'radzić|советуют', 'najpierw': 'сначала', 'spokojnie': 'спокойно', 'porozmawiać': 'поговорить',
      'prostu': 'prosty|просто|po prostu = просто', 'przeszkadza': 'przeszkadzać|мешает|komu?', 'rozmowa': 'разговор', 'pomaga': 'pomagać|помогает', 'zwrócić': 'zwrócić się|обратиться|zwrócić się do kogoś',
      'administracji': 'administracja|администрации, управляющей компании|dopełniacz', 'budynku': 'budynek|здания|dopełniacz', 'wspólnoty': 'wspólnota|товарищества|wspólnota mieszkaniowa = ТСЖ',
      'mieszkaniowej': 'mieszkaniowy|жилищного|dopełniacz ж.р.', 'policję': 'policja|полицию|biernik', 'wzywać': 'вызывать', 'dopiero': 'только (не раньше чем)', 'inne': 'inny|другие', 'sposoby': 'sposób|способы',
      'zawiodły': 'zawieść|не помогли, подвели', 'pamiętać': 'помнить', 'prostych': 'prosty|простых|miejscownik мн.ч.', 'zasadach': 'zasada|правилах|miejscownik мн.ч.', 'planujemy': 'planować|планируем',
      'imprezę': 'impreza|вечеринку|biernik', 'urodzinową': 'urodzinowy|на день рождения|biernik ж.р.', 'uprzedzić': 'предупредить', 'sąsiadów': 'sąsiad|соседей|biernik мн.ч.', 'przykład': 'przykład|пример|na przykład = например',
      'zostawiając': 'zostawiać|оставляя|деепричастие -ąc', 'kartkę': 'kartka|записку, листок|biernik', 'drzwiach': 'drzwi|двери|miejscownik', 'klatki': 'klatka|подъезда|dopełniacz', 'osób': 'osoba|человек|dopełniacz мн.ч.',
      'przychodzi': 'przychodzić|приходит', 'małym': 'mały|маленьким|narzędnik', 'prezentem': 'prezent|подарком|narzędnik', 'ciastem': 'ciasto|пирогом|narzędnik', 'czekoladą': 'czekolada|шоколадом|narzędnik',
      'przeprosić': 'przeprosić|извиниться|przeprosić za coś', 'taki': 'такой', 'gest': 'жест', 'kosztuje': 'kosztować|стоит', 'niewiele': 'немного', 'zapobiec': 'zapobiec|предотвратить|+ celownik',
      'konfliktom': 'konflikt|конфликтам|celownik мн.ч.', 'miastach': 'miasto|городах|miejscownik мн.ч.', 'powstają': 'powstawać|появляются', 'inicjatywy': 'inicjatywa|инициативы', 'pomagają': 'pomagać|помогают',
      'sąsiadom': 'sąsiad|соседям|celownik мн.ч.', 'poznać': 'poznać się|познакомиться', 'organizuje': 'organizować|организует|organizuje się = организуют (безличн.)', 'pikniki': 'piknik|пикники',
      'podwórkach': 'podwórko|дворах|miejscownik мн.ч.', 'wspólne': 'wspólny|совместная', 'sprzątanie': 'уборка', 'zieleni': 'zieleń|зелени, газонов|dopełniacz', 'wymianę': 'wymiana|обмен|biernik',
      'książek': 'książka|книг|dopełniacz мн.ч.', 'początku': 'początek|начале|na początku = вначале', 'przyszło': 'przyjść|пришло|przyszło kilka osób = пришло несколько человек', 'spotykamy': 'spotykać się|встречаемся',
      'miesiąc': 'miesiąc|месяц|co miesiąc = каждый месяц', 'pani': 'pani|госпожа, пани', 'halina': 'Halina|Халина (имя)', 'łodzi': 'Łódź|Лодзи|dopełniacz: z Łodzi', 'wreszcie': 'наконец', 'mogę': 'móc|могу',
      'liczyć': 'liczyć|рассчитывать|liczyć na kogoś = рассчитывать на кого-то',
    },
    questions: [
      tf('Dziś w dużych blokach wszyscy sąsiedzi dobrze się znają.', false, X('read', '«wielu mieszkańców nawet nie wie, jak nazywa się osoba, która mieszka za ścianą».')),
      ch('Dlaczego dobre relacje z sąsiadami są ważne?', ['bo czujemy się bezpieczniej', 'bo płacimy mniejszy czynsz', 'bo mamy więcej miejsca'], 0, X('read', '«Czujemy się bezpieczniej, kiedy wiemy, że w razie problemu możemy do kogoś zapukać».')),
      ch('O co sąsiedzi kłócą się najczęściej?', ['o pieniądze', 'o hałas', 'o politykę'], 1, X('read', '«Najczęściej kłócimy się o hałas» — kłócić się o coś = ссориться из-за чего-то.')),
      ch('W jakich godzinach zwykle obowiązuje cisza nocna?', ['od 20 do 8', 'od 22 do 6', 'od 23 do 7'], 1, X('read', '«w godzinach od 22 do 6 obowiązuje cisza nocna».')),
      ch('Co według prawników trzeba zrobić najpierw?', ['zadzwonić na policję', 'spokojnie porozmawiać z sąsiadem', 'napisać skargę do gazety'], 1, X('read', '«Prawnicy radzą, żeby najpierw spokojnie porozmawiać».')),
      tf('Policję warto wzywać od razu, przy pierwszym problemie.', false, X('read', '«Policję warto wzywać dopiero wtedy, gdy inne sposoby zawiodły» — dopiero = только (не раньше).')),
      ch('Jak często spotykają się sąsiedzi pani Haliny?', ['co tydzień', 'co miesiąc', 'raz w roku'], 1, X('read', '«teraz spotykamy się co miesiąc».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a20', level: 'B1', after: 18, lesson: 'l19', topic: 'List do redakcji',
    title: 'Nie zamykajcie naszej biblioteki!',
    headline: 'Mieszkańcy bronią ważnego miejsca', // перефраз заголовка для задания «подберите заголовок»
    text: `Szanowna Redakcjo,

piszę do Państwa, ponieważ jestem bardzo zaniepokojona decyzją władz naszej gminy. W zeszłym tygodniu dowiedziałam się z ogłoszenia, że od września biblioteka przy ulicy Lipowej zostanie zamknięta. Urzędnicy tłumaczą, że budynek wymaga remontu, a gminy nie stać na takie wydatki. Książki mają zostać przeniesione do biblioteki w centrum, która jest oddalona od naszego osiedla o ponad pięć kilometrów.

Moim zdaniem to bardzo zła decyzja. Biblioteka to nie tylko miejsce, gdzie wypożycza się książki. Codziennie przychodzą tu dzieci po szkole, żeby odrobić lekcje albo skorzystać z komputera. Emeryci czytają gazety i spotykają się na zajęciach z obsługi smartfona. Raz w tygodniu odbywa się tu bezpłatny klub dyskusyjny, a w soboty – zajęcia z czytania dla najmłodszych. Dla wielu osób, szczególnie starszych i samotnych, to jedyne miejsce, w którym mogą porozmawiać z innymi ludźmi.

Sama korzystam z tej biblioteki od ponad trzydziestu lat. Kiedy pracowałam w szkole, przyprowadzałam tu swoich uczniów na lekcje. Dziś przychodzę z wnukami, które uwielbiają sobotnie spotkania z książką. Bibliotekarki znają czytelników po imieniu i zawsze pomogą wybrać coś ciekawego. Nie wyobrażam sobie, żeby tego miejsca zabrakło.

Rozumiem, że gmina ma ograniczony budżet. Uważam jednak, że istnieją inne rozwiązania. Remont można przeprowadzić etapami albo zdobyć pieniądze z funduszy unijnych. Mieszkańcy są też gotowi pomóc: w ciągu tygodnia zebraliśmy ponad osiemset podpisów pod petycją w obronie biblioteki, a kilka osób zaproponowało, że bezpłatnie pomaluje ściany.

Zwracam się do Państwa z prośbą o opisanie tej sprawy w gazecie. Być może wtedy władze gminy zmienią zdanie. Zapraszam również dziennikarzy na spotkanie mieszkańców, które odbędzie się w przyszły czwartek o godzinie 18.00 w budynku biblioteki. Liczę na Państwa pomoc i z góry dziękuję za odpowiedź.

Z wyrazami szacunku

Teresa Kowalczyk, emerytowana nauczycielka, mieszkanka osiedla Zielone Wzgórze`,
    gloss: {
      'naszego': 'nasz|нашего|dopełniacz',
      'zamykajcie': 'zamykać|закрывайте|императив мн.ч.: nie zamykajcie = не закрывайте', 'naszej': 'nasz|нашей|dopełniacz ж.р.', 'szanowna': 'szanowny|уважаемая|Szanowna Redakcjo = Уважаемая редакция',
      'redakcjo': 'redakcja|редакция|wołacz (звательный падеж)', 'piszę': 'pisać|пишу', 'państwa': 'Państwo|вам (вежливо, мн.ч.)|piszę do Państwa = пишу вам', 'zaniepokojona': 'zaniepokojony|обеспокоена',
      'decyzją': 'decyzja|решением|narzędnik', 'władz': 'władze|властей|dopełniacz мн.ч.', 'gminy': 'gmina|гмины (муниципалитета)|dopełniacz', 'zeszłym': 'zeszły|прошлой|miejscownik', 'tygodniu': 'tydzień|неделе|miejscownik',
      'dowiedziałam': 'dowiedzieć się|(я) узнала', 'ogłoszenia': 'ogłoszenie|объявления|dopełniacz', 'września': 'wrzesień|сентября|dopełniacz: od września', 'biblioteka': 'библиотека', 'ulicy': 'ulica|улице|miejscownik: przy ulicy',
      'lipowej': 'Lipowa|Липовой (название улицы)|miejscownik', 'zostanie': 'zostać|будет|zostanie zamknięta = будет закрыта', 'zamknięta': 'zamknięty|закрыта', 'urzędnicy': 'urzędnik|чиновники',
      'tłumaczą': 'tłumaczyć|объясняют', 'budynek': 'здание', 'wymaga': 'wymagać|требует|+ dopełniacz', 'remontu': 'remont|ремонта|dopełniacz', 'stać': 'stać|мочь позволить|kogoś nie stać na coś = кто-то не может себе позволить',
      'wydatki': 'wydatek|расходы', 'zostać': 'zostać|быть (быть (в страдательном залоге))|mają zostać przeniesione = должны быть перенесены', 'przeniesione': 'przeniesiony|перенесены', 'biblioteki': 'biblioteka|библиотеки|dopełniacz',
      'centrum': 'centrum|центре|центр', 'oddalona': 'oddalony|удалена', 'osiedla': 'osiedle|микрорайона|dopełniacz', 'kilometrów': 'kilometr|километров|dopełniacz мн.ч.', 'moim': 'mój|моему|moim zdaniem = по-моему',
      'zdaniem': 'zdanie|мнению|moim zdaniem = по моему мнению', 'zła': 'zły|плохое', 'decyzja': 'решение', 'miejsce': 'место', 'wypożycza': 'wypożyczać|берёт (в библиотеке)|wypożycza się = берут (безличн.)',
      'książki': 'książka|книги', 'przychodzą': 'przychodzić|приходят', 'szkole': 'szkoła|школы|miejscownik: po szkole = после школы', 'odrobić': 'odrobić|сделать|odrobić lekcje = сделать уроки', 'lekcje': 'lekcja|уроки',
      'skorzystać': 'skorzystać|воспользоваться|skorzystać z czegoś', 'komputera': 'komputer|компьютера|dopełniacz', 'emeryci': 'emeryt|пенсионеры', 'czytają': 'czytać|читают', 'gazety': 'gazeta|газеты',
      'spotykają': 'spotykać się|встречаются', 'zajęciach': 'zajęcia|занятиях|miejscownik', 'obsługi': 'obsługa|пользованию|dopełniacz: zajęcia z obsługi smartfona', 'smartfona': 'smartfon|смартфона|dopełniacz',
      'odbywa': 'odbywać się|проходит, проводится', 'klub': 'клуб', 'dyskusyjny': 'дискуссионный', 'soboty': 'sobota|субботы|w soboty = по субботам', 'zajęcia': 'занятия', 'czytania': 'czytanie|чтению|dopełniacz',
      'najmłodszych': 'najmłodszy|самых маленьких|dopełniacz мн.ч.', 'szczególnie': 'особенно', 'starszych': 'starszy|пожилых|dopełniacz мн.ч.', 'samotnych': 'samotny|одиноких|dopełniacz мн.ч.', 'jedyne': 'jedyny|единственное',
      'porozmawiać': 'поговорить', 'innymi': 'inny|другими|narzędnik мн.ч.', 'ludźmi': 'ludzie|людьми|narzędnik', 'sama': 'sam|сама', 'korzystam': 'korzystać|пользуюсь', 'tej': 'ten|этой|dopełniacz ж.р.',
      'trzydziestu': 'trzydzieści|тридцати|dopełniacz', 'pracowałam': 'pracować|(я) работала', 'przyprowadzałam': 'przyprowadzać|(я) приводила', 'swoich': 'swój|своих|biernik мн.ч.', 'uczniów': 'uczeń|учеников|biernik мн.ч.',
      'przychodzę': 'przychodzić|прихожу', 'wnukami': 'wnuk|внуками|narzędnik мн.ч.', 'uwielbiają': 'uwielbiać|обожают', 'sobotnie': 'sobotni|субботние', 'spotkania': 'spotkanie|встречи', 'książką': 'książka|книгой|narzędnik',
      'bibliotekarki': 'bibliotekarka|библиотекарши', 'znają': 'znać|знают', 'czytelników': 'czytelnik|читателей|biernik мн.ч.', 'imieniu': 'imię|имени|miejscownik: po imieniu = по имени', 'pomogą': 'pomóc|помогут',
      'wybrać': 'выбрать', 'ciekawego': 'ciekawy|интересное|dopełniacz: coś ciekawego', 'wyobrażam': 'wyobrażać sobie|представляю себе', 'miejsca': 'miejsce|места|dopełniacz', 'zabrakło': 'zabraknąć|не стало|żeby tego miejsca zabrakło = чтобы этого места не стало',
      'rozumiem': 'rozumieć|понимаю', 'gmina': 'гмина (муниципалитет)', 'ograniczony': 'ограниченный', 'budżet': 'бюджет', 'uważam': 'uważać|считаю', 'istnieją': 'istnieć|существуют', 'inne': 'inny|другие',
      'rozwiązania': 'rozwiązanie|решения', 'remont': 'ремонт', 'przeprowadzić': 'провести', 'etapami': 'etap|поэтапно|narzędnik мн.ч.', 'zdobyć': 'добыть, получить', 'pieniądze': 'деньги', 'funduszy': 'fundusz|фондов|dopełniacz мн.ч.',
      'unijnych': 'unijny|Евросоюза, евросоюзных|dopełniacz мн.ч.', 'mieszkańcy': 'mieszkaniec|жители', 'gotowi': 'gotowy|готовы|мн.ч. мужско-личн.', 'pomóc': 'помочь', 'ciągu': 'ciąg|течение|w ciągu tygodnia = в течение недели',
      'tygodnia': 'tydzień|недели|dopełniacz', 'zebraliśmy': 'zebrać|(мы) собрали', 'osiemset': 'восемьсот', 'podpisów': 'podpis|подписей|dopełniacz мн.ч.', 'petycją': 'petycja|петицией|narzędnik: pod petycją',
      'obronie': 'obrona|защиту|miejscownik: w obronie = в защиту', 'osób': 'osoba|человек|dopełniacz мн.ч.', 'zaproponowało': 'zaproponować|предложило|kilka osób zaproponowało = несколько человек предложили',
      'pomaluje': 'pomalować|покрасит', 'ściany': 'ściana|стены', 'zwracam': 'zwracać się|обращаюсь', 'prośbą': 'prośba|просьбой|narzędnik: z prośbą o coś', 'opisanie': 'описание', 'sprawy': 'sprawa|дела, вопроса|dopełniacz',
      'gazecie': 'gazeta|газете|miejscownik', 'wtedy': 'тогда', 'władze': 'власти', 'zmienią': 'zmienić|изменят|zmienić zdanie = передумать', 'zdanie': 'мнение', 'zapraszam': 'zapraszać|приглашаю', 'również': 'также',
      'dziennikarzy': 'dziennikarz|журналистов|biernik мн.ч.', 'spotkanie': 'встреча, собрание', 'mieszkańców': 'mieszkaniec|жителей|dopełniacz мн.ч.', 'odbędzie': 'odbyć się|состоится', 'przyszły': 'следующий',
      'czwartek': 'четверг', 'godzinie': 'godzina|час|o godzinie = в (такой-то) час', 'budynku': 'budynek|здании|miejscownik', 'liczę': 'liczyć|рассчитываю|liczyć na coś', 'pomoc': 'помощь',
      'góry': 'góra|заранее|z góry dziękuję = заранее благодарю', 'dziękuję': 'dziękować|благодарю', 'odpowiedź': 'ответ', 'wyrazami': 'wyraz|выражениями|Z wyrazami szacunku = С уважением',
      'szacunku': 'szacunek|уважения|dopełniacz', 'teresa': 'Teresa|Тереза (имя)', 'kowalczyk': 'Kowalczyk|Ковальчик (фамилия)', 'emerytowana': 'emerytowany|на пенсии, бывшая', 'nauczycielka': 'учительница',
      'mieszkanka': 'жительница', 'zielone': 'zielony|Зелёный|Zielone Wzgórze = Зелёный Холм (название района)', 'wzgórze': 'холм',
    },
    questions: [
      ch('Dlaczego autorka pisze list?', ['chce zamówić książkę', 'jest zaniepokojona decyzją o zamknięciu biblioteki', 'szuka pracy w redakcji'], 1, X('read', 'Цель письма названа в первом предложении: «piszę do Państwa, ponieważ jestem bardzo zaniepokojona decyzją…».')),
      ch('Jak urzędnicy tłumaczą decyzję?', ['biblioteka ma za mało czytelników', 'budynek wymaga remontu, a gminy nie stać na wydatki', 'książki są za stare'], 1, X('read', '«gminy nie stać na takie wydatki» — kogoś nie stać na coś = кто-то не может себе этого позволить.')),
      tf('Biblioteka w centrum jest blisko osiedla autorki.', false, X('read', '«oddalona od naszego osiedla o ponad pięć kilometrów».')),
      ch('Kto przychodzi do biblioteki po szkole?', ['emeryci', 'dzieci', 'dziennikarze'], 1, X('read', '«Codziennie przychodzą tu dzieci po szkole». Emeryci — на занятия со смартфоном.')),
      ch('Jakie rozwiązanie proponuje autorka?', ['zamknąć bibliotekę na rok', 'remont etapami albo pieniądze z funduszy unijnych', 'sprzedać budynek'], 1, X('read', '«Remont można przeprowadzić etapami albo zdobyć pieniądze z funduszy unijnych».')),
      ch('Ile podpisów zebrali mieszkańcy?', ['ponad osiemdziesiąt', 'ponad osiemset', 'ponad osiem tysięcy'], 1, X('read', '«zebraliśmy ponad osiemset podpisów» — osiemdziesiąt = 80, osiemset = 800.')),
      ch('O co autorka prosi redakcję?', ['o opisanie sprawy w gazecie', 'o pieniądze na remont', 'o darmową prenumeratę'], 0, X('read', '«Zwracam się do Państwa z prośbą o opisanie tej sprawy w gazecie» — типичная формула просьбы в официальном письме.')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a21', level: 'B1+', after: 20, lesson: 'l21', topic: 'Kultura',
    title: 'Noc Muzeów — kultura po zmroku',
    headline: 'Zwiedzanie po godzinach', // перефраз заголовка для задания «подберите заголовок»
    text: `Raz w roku, w sobotę w połowie maja, setki polskich muzeów, galerii i instytucji kultury otwierają swoje drzwi dla zwiedzających aż do późnej nocy. Noc Muzeów to jedno z najpopularniejszych wydarzeń kulturalnych w kraju. W samej Warszawie bierze w nim udział ponad dwieście miejsc, a wstęp jest zazwyczaj bezpłatny albo kosztuje symboliczną złotówkę.

Gdyby ktoś zrobił w tę noc zdjęcie w centrum Krakowa czy Wrocławia, zobaczyłby długie kolejki przed wejściami do muzeów. Na pierwszym planie stoją rodziny z dziećmi, studenci i starsze pary. Niektórzy trzymają w rękach mapy z programem, inni robią zdjęcia telefonem. W tle widać oświetlone budynki i tłum ludzi na ulicach. Atmosfera przypomina raczej festyn niż wyjście do muzeum.

Organizatorzy co roku przygotowują coś wyjątkowego. Można zwiedzić miejsca, które na co dzień są zamknięte: gabinety polityków, zaplecza teatrów, stare zajezdnie tramwajowe czy schrony. W muzeach odbywają się koncerty, pokazy filmów, warsztaty dla dzieci i spotkania z aktorami przebranymi za postacie historyczne. W niektórych miastach po ulicach jeżdżą zabytkowe tramwaje i autobusy, którymi można bezpłatnie przejechać między muzeami.

Dla wielu osób to pierwsza okazja, żeby w ogóle odwiedzić muzeum. – Przez cały rok nie mamy czasu, a tu wszystko jest w jednym miejscu i za darmo – mówi pan Krzysztof, który przyszedł z dwiema córkami. – Dzieci są zachwycone, bo mogą wszystkiego dotknąć i spróbować. Dla młodych par to z kolei pomysł na oryginalną randkę.

Pierwsza polska Noc Muzeów odbyła się w Poznaniu w 2003 roku. Od tego czasu impreza z roku na rok przyciąga coraz więcej osób i dziś to prawdziwe święto kultury, w którym w całym kraju bierze udział kilkaset tysięcy ludzi.

Są jednak też minusy. Przed najpopularniejszymi miejscami trzeba czekać w kolejce nawet dwie godziny, a w salach bywa ciasno i głośno. Dlatego doświadczeni zwiedzający radzą, żeby wcześniej przygotować plan, wybrać mniej znane muzea i wyjść z domu zaraz po otwarciu, czyli zwykle około godziny osiemnastej. Warto też zabrać wygodne buty i coś do picia, bo noc bywa długa.`,
    gloss: {
      'noc': 'ночь', 'muzeów': 'muzeum|музеев|dopełniacz мн.ч.', 'kultura': 'культура', 'zmroku': 'zmrok|сумерек|po zmroku = после наступления темноты', 'połowie': 'połowa|середине|w połowie maja = в середине мая',
      'maja': 'maj|мая|dopełniacz', 'setki': 'setka|сотни', 'polskich': 'polski|польских|dopełniacz мн.ч.', 'galerii': 'galeria|галерей|dopełniacz мн.ч.', 'instytucji': 'instytucja|учреждений|dopełniacz мн.ч.',
      'kultury': 'kultura|культуры|dopełniacz', 'otwierają': 'otwierać|открывают', 'swoje': 'swój|свои', 'drzwi': 'дверь, двери', 'zwiedzających': 'zwiedzający|посетителей|dopełniacz мн.ч.',
      'późnej': 'późny|поздней|dopełniacz ж.р.: do późnej nocy', 'nocy': 'noc|ночи|dopełniacz', 'najpopularniejszych': 'najpopularniejszy|самых популярных|dopełniacz мн.ч.', 'wydarzeń': 'wydarzenie|событий|dopełniacz мн.ч.',
      'kulturalnych': 'kulturalny|культурных|dopełniacz мн.ч.', 'kraju': 'kraj|стране|miejscownik', 'samej': 'sam|самой|miejscownik ж.р.: w samej Warszawie = в одной только Варшаве', 'warszawie': 'Warszawa|Варшаве|miejscownik',
      'bierze': 'brać|берёт|brać udział = участвовать', 'nim': 'ono|нём|miejscownik', 'udział': 'участие', 'dwieście': 'двести', 'miejsc': 'miejsce|мест|dopełniacz мн.ч.', 'wstęp': 'вход',
      'zazwyczaj': 'обычно', 'bezpłatny': 'бесплатный', 'kosztuje': 'kosztować|стоит', 'symboliczną': 'symboliczny|символический|biernik ж.р.', 'złotówkę': 'złotówka|злотый (одна монета)|biernik',
      'zrobił': 'zrobić|сделал|gdyby ktoś zrobił = если бы кто-то сделал', 'tę': 'ten|эту|biernik ж.р.: w tę noc = в эту ночь', 'zdjęcie': 'фото', 'centrum': 'centrum|центре|центр', 'krakowa': 'Kraków|Кракова|dopełniacz',
      'wrocławia': 'Wrocław|Вроцлава|dopełniacz', 'zobaczyłby': 'zobaczyć|увидел бы|сослагательное', 'długie': 'długi|длинные', 'kolejki': 'kolejka|очереди', 'wejściami': 'wejście|входами|narzędnik мн.ч.: przed wejściami',
      'pierwszym': 'pierwszy|первом|miejscownik', 'planie': 'plan|плане|na pierwszym planie = на переднем плане', 'stoją': 'stać|стоят', 'rodziny': 'rodzina|семьи', 'dziećmi': 'dziecko|детьми|narzędnik мн.ч.',
      'studenci': 'student|студенты', 'starsze': 'starszy|пожилые', 'pary': 'para|пары', 'niektórzy': 'niektóry|некоторые (люди)', 'trzymają': 'trzymać|держат', 'rękach': 'ręka|руках|miejscownik мн.ч.',
      'mapy': 'mapa|карты', 'programem': 'program|программой|narzędnik', 'inni': 'inny|другие', 'robią': 'robić|делают', 'zdjęcia': 'zdjęcie|фото|biernik мн.ч.', 'telefonem': 'telefon|телефоном|narzędnik',
      'tle': 'tło|фоне|w tle = на заднем плане', 'widać': 'видно', 'oświetlone': 'oświetlony|освещённые', 'budynki': 'budynek|здания', 'tłum': 'толпа', 'ludzi': 'ludzie|людей|dopełniacz', 'ulicach': 'ulica|улицах|miejscownik мн.ч.',
      'atmosfera': 'атмосфера', 'przypomina': 'przypominać|напоминает', 'raczej': 'скорее', 'festyn': 'народное гулянье, праздник', 'wyjście': 'wyjście|поход (выход, поход)|wyjście do muzeum = поход в музей',
      'muzeum': 'музей', 'organizatorzy': 'organizator|организаторы', 'przygotowują': 'przygotowywać|готовят', 'wyjątkowego': 'wyjątkowy|особенное|dopełniacz: coś wyjątkowego', 'zwiedzić': 'осмотреть, посетить',
      'miejsca': 'miejsce|места', 'dzień': 'dzień|день|na co dzień = обычно, в повседневной жизни', 'zamknięte': 'zamknięty|закрыты', 'gabinety': 'gabinet|кабинеты', 'polityków': 'polityk|политиков|dopełniacz мн.ч.',
      'zaplecza': 'zaplecze|закулисье, служебные помещения', 'teatrów': 'teatr|театров|dopełniacz мн.ч.', 'stare': 'stary|старые', 'zajezdnie': 'zajezdnia|депо', 'tramwajowe': 'tramwajowy|трамвайные',
      'schrony': 'schron|бомбоубежища', 'muzeach': 'muzeum|музеях|miejscownik мн.ч.', 'odbywają': 'odbywać się|проходят, проводятся', 'koncerty': 'koncert|концерты', 'pokazy': 'pokaz|показы', 'filmów': 'film|фильмов|dopełniacz мн.ч.',
      'warsztaty': 'warsztat|мастер-классы', 'spotkania': 'spotkanie|встречи', 'aktorami': 'aktor|актёрами|narzędnik мн.ч.', 'przebranymi': 'przebrany|переодетыми|narzędnik мн.ч.: przebrany za kogoś = переодетый в кого-то',
      'postacie': 'postać|персонажи|biernik мн.ч.', 'historyczne': 'historyczny|исторические', 'niektórych': 'niektóry|некоторых|miejscownik мн.ч.', 'miastach': 'miasto|городах|miejscownik мн.ч.',
      'jeżdżą': 'jeździć|ездят', 'zabytkowe': 'zabytkowy|старинные, исторические', 'tramwaje': 'tramwaj|трамваи', 'autobusy': 'autobus|автобусы',
      'którymi': 'który|на которых|narzędnik мн.ч.', 'bezpłatnie': 'бесплатно', 'przejechać': 'проехать', 'muzeami': 'muzeum|музеями|narzędnik мн.ч.', 'osób': 'osoba|людей|dopełniacz мн.ч.', 'pierwsza': 'pierwszy|первая',
      'okazja': 'возможность, случай', 'ogóle': 'ogół|вообще|w ogóle = вообще', 'odwiedzić': 'посетить', 'cały': 'cały|весь|przez cały rok = весь год', 'mamy': 'mieć|имеем|nie mamy czasu = у нас нет времени', 'czasu': 'czas|времени|dopełniacz',
      'jednym': 'jeden|одном|miejscownik', 'miejscu': 'miejsce|месте|miejscownik', 'darmo': 'darmo|даром|za darmo = бесплатно', 'pan': 'pan|господин, пан', 'krzysztof': 'Krzysztof|Кшиштоф (имя)', 'przyszedł': 'przyjść|пришёл',
      'dwiema': 'dwie|двумя|narzędnik ж.р.', 'córkami': 'córka|дочерьми|narzędnik мн.ч.', 'zachwycone': 'zachwycony|в восторге|мн.ч.', 'wszystkiego': 'wszystko|всё|dopełniacz: dotknąć wszystkiego',
      'dotknąć': 'dotknąć|потрогать|dotknąć czegoś (+ dopełniacz)', 'spróbować': 'попробовать', 'młodych': 'młody|молодых|dopełniacz мн.ч.', 'par': 'para|пар|dopełniacz мн.ч.', 'kolei': 'kolej|очереди|z kolei = в свою очередь',
      'pomysł': 'идея', 'oryginalną': 'oryginalny|оригинальное|biernik ж.р.', 'randkę': 'randka|свидание|biernik', 'odbyła': 'odbyć się|состоялась', 'poznaniu': 'Poznań|Познани|miejscownik',
      'roku': 'rok|году; года|miejscownik / dopełniacz', 'tego': 'ten|этого|od tego czasu = с тех пор', 'impreza': 'мероприятие', 'przyciąga': 'przyciągać|привлекает', 'prawdziwe': 'prawdziwy|настоящий',
      'święto': 'праздник', 'którym': 'który|котором|miejscownik', 'całym': 'cały|всей|miejscownik', 'kilkaset': 'несколько сотен', 'tysięcy': 'tysiąc|тысяч|dopełniacz мн.ч.', 'minusy': 'minus|минусы',
      'najpopularniejszymi': 'najpopularniejszy|самыми популярными|narzędnik мн.ч.: przed najpopularniejszymi miejscami', 'miejscami': 'miejsce|местами|narzędnik мн.ч.', 'czekać': 'ждать', 'kolejce': 'kolejka|очереди|miejscownik',
      'salach': 'sala|залах|miejscownik мн.ч.', 'ciasno': 'тесно', 'głośno': 'шумно', 'doświadczeni': 'doświadczony|опытные', 'zwiedzający': 'посетители',
      'radzą': 'radzić|советуют', 'wcześniej': 'wcześnie|заранее', 'przygotować': 'подготовить', 'plan': 'план', 'wybrać': 'выбрать', 'znane': 'znany|известные', 'muzea': 'muzeum|музеи|мн.ч. (muzeum не склоняется в ед.ч.)',
      'wyjść': 'выйти', 'domu': 'dom|дома|dopełniacz: z domu', 'zaraz': 'zaraz|сразу|zaraz po = сразу после', 'otwarciu': 'otwarcie|открытия|miejscownik: po otwarciu = после открытия', 'zwykle': 'обычно',
      'godziny': 'godzina|часа|dwie godziny = два часа; około godziny osiemnastej = около 18:00', 'osiemnastej': 'osiemnasta|восемнадцати (часов)|около 18:00', 'zabrać': 'взять с собой', 'wygodne': 'wygodny|удобные', 'buty': 'but|обувь',
      'picia': 'picie|питьё|dopełniacz: coś do picia = что-нибудь попить', 'bywa': 'bywać|бывает', 'długa': 'długi|длинная',
    },
    questions: [
      ch('Kiedy odbywa się Noc Muzeów?', ['w sobotę w połowie maja', 'w Wigilię', 'w każdy piątek'], 0, X('read', '«Raz w roku, w sobotę w połowie maja»; w połowie = в середине.')),
      tf('Wstęp do muzeów w Noc Muzeów jest zawsze bardzo drogi.', false, X('read', '«wstęp jest zazwyczaj bezpłatny albo kosztuje symboliczną złotówkę».')),
      ch('Kto stoi na pierwszym planie opisanego zdjęcia?', ['tylko turyści z zagranicy', 'rodziny z dziećmi, studenci i starsze pary', 'aktorzy w kostiumach'], 1, X('read', '«Na pierwszym planie stoją…». Na pierwszym planie / w tle — лексика для описания картинки на устной части.')),
      ch('Co można zwiedzić w tę noc?', ['tylko muzea sztuki', 'miejsca, które na co dzień są zamknięte', 'prywatne mieszkania'], 1, X('read', '«Można zwiedzić miejsca, które na co dzień są zamknięte» — na co dzień = обычно, в будни.')),
      ch('Dlaczego córki pana Krzysztofa są zachwycone?', ['bo dostały prezenty', 'bo mogą wszystkiego dotknąć i spróbować', 'bo nie muszą iść spać'], 1, X('read', '«Dzieci są zachwycone, bo mogą wszystkiego dotknąć i spróbować».')),
      ch('Jaki minus Nocy Muzeów opisuje tekst?', ['długie kolejki i tłok', 'brak programu', 'zamknięte tramwaje'], 0, X('read', '«trzeba czekać w kolejce nawet dwie godziny, a w salach bywa ciasno i głośno».')),
      ch('O której godzinie zwykle otwierają się muzea w Noc Muzeów?', ['około szesnastej', 'około osiemnastej', 'o północy'], 1, X('read', '«zaraz po otwarciu, czyli zwykle około godziny osiemnastej».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a22', level: 'B1+', after: 21, lesson: 'l22', topic: 'Edukacja',
    title: 'Nigdy nie jest za późno na naukę',
    headline: 'Jeden zawód to dziś za mało', // перефраз заголовка для задания «подберите заголовок»
    text: `Jeszcze kilkadziesiąt lat temu edukacja kończyła się zwykle na szkole albo studiach. Później pracowało się w jednym zawodzie aż do emerytury. Dziś rynek pracy zmienia się tak szybko, że wiedza zdobyta w młodości często nie wystarcza. Eksperci mówią o konieczności uczenia się przez całe życie.

Coraz więcej dorosłych Polaków decyduje się na powrót do nauki. Jedni wybierają studia podyplomowe, inni krótkie kursy zawodowe, na przykład z programowania, księgowości czy grafiki komputerowej. Ogromną popularnością cieszą się też kursy internetowe. Można je oglądać wieczorem, w pociągu albo w przerwie na lunch, a wiele z nich jest bezpłatnych. Niektóre uczelnie udostępniają w internecie nagrania wykładów, z których może skorzystać każdy.

Pani Małgorzata ma pięćdziesiąt dwa lata i przez ćwierć wieku pracowała jako księgowa w fabryce mebli. Kiedy fabrykę zamknięto, długo nie mogła znaleźć nowej pracy. – Myślałam, że w moim wieku nikt mnie już nie zatrudni – wspomina. Zapisała się na roczny kurs analizy danych, finansowany przez urząd pracy. Było ciężko: musiała nauczyć się zupełnie nowych programów, a młodsi koledzy z grupy wszystko rozumieli szybciej. – Ale nie poddałam się. Uczyłam się codziennie, nawet w weekendy – mówi. Dziś pracuje w dużej firmie informatycznej i zarabia więcej niż wcześniej.

Psycholodzy podkreślają, że nauka w dojrzałym wieku przynosi korzyści nie tylko zawodowe. Osoby, które regularnie uczą się nowych rzeczy, dłużej zachowują dobrą pamięć i koncentrację. Dla wielu seniorów zajęcia na uniwersytetach trzeciego wieku są też sposobem na samotność. Uczą się tam języków obcych, historii sztuki czy obsługi komputera, a przy okazji poznają nowych przyjaciół.

Oczywiście powrót do nauki nie zawsze jest łatwy. Dorośli mają mniej wolnego czasu, obowiązki w domu i w pracy, a czasem po prostu boją się, że sobie nie poradzą. Specjaliści radzą, żeby zaczynać od małych kroków: jednej krótkiej lekcji dziennie, jasnego celu i nagrody za każdy sukces. Najważniejsze to nie porównywać się z innymi. Pani Małgorzata dodaje: – Gdybym wiedziała, że nauka może dać tyle radości, wróciłabym do niej dużo wcześniej.`,
    gloss: {
      'nigdy': 'никогда', 'późno': 'późno|поздно|za późno = слишком поздно', 'naukę': 'nauka|учёбу|biernik', 'kilkadziesiąt': 'несколько десятков', 'edukacja': 'образование', 'kończyła': 'kończyć się|заканчивалось',
      'szkole': 'szkoła|школе|miejscownik', 'studiach': 'studia|вузе|miejscownik', 'pracowało': 'pracować|работали|pracowało się = работали (безличн.)', 'zawodzie': 'zawód|профессии|miejscownik',
      'emerytury': 'emerytura|пенсии|dopełniacz: aż do emerytury', 'rynek': 'rynek|рынок|rynek pracy = рынок труда', 'pracy': 'praca|труда, работы|dopełniacz', 'zmienia': 'zmieniać się|меняется',
      'wiedza': 'знания', 'zdobyta': 'zdobyty|полученные|причастие', 'młodości': 'młodość|молодости|miejscownik', 'wystarcza': 'wystarczać|хватает', 'eksperci': 'ekspert|эксперты',
      'konieczności': 'konieczność|необходимости|miejscownik', 'uczenia': 'uczenie się|учёбы|dopełniacz', 'całe': 'cały|всю|biernik ср.р.: przez całe życie = всю жизнь', 'życie': 'жизнь',
      'dorosłych': 'dorosły|взрослых|dopełniacz мн.ч.', 'decyduje': 'decydować się|решается|decydować się na coś', 'powrót': 'возвращение', 'nauki': 'nauka|учёбе|dopełniacz: powrót do nauki', 'jedni': 'jeden|одни',
      'wybierają': 'wybierać|выбирают', 'studia': 'учёба в вузе', 'podyplomowe': 'podyplomowy|последипломные|studia podyplomowe = второе высшее / курсы для специалистов', 'inni': 'inny|другие',
      'krótkie': 'krótki|короткие', 'kursy': 'kurs|курсы', 'zawodowe': 'zawodowy|профессиональные', 'przykład': 'przykład|пример|na przykład = например', 'programowania': 'programowanie|программированию|dopełniacz',
      'księgowości': 'księgowość|бухгалтерии|dopełniacz', 'grafiki': 'grafika|графике|dopełniacz', 'komputerowej': 'komputerowy|компьютерной|dopełniacz ж.р.', 'ogromną': 'ogromny|огромной|narzędnik ж.р.',
      'popularnością': 'popularność|популярностью|narzędnik: cieszyć się popularnością = пользоваться популярностью', 'cieszą': 'cieszyć się|пользуются (успехом)', 'internetowe': 'internetowy|онлайн-',
      'je': 'one|их|biernik мн.ч. (курсы)', 'oglądać': 'смотреть', 'pociągu': 'pociąg|поезде|miejscownik', 'przerwie': 'przerwa|перерыве|miejscownik', 'lunch': 'обед, ланч', 'bezpłatnych': 'bezpłatny|бесплатные|dopełniacz мн.ч.: wiele z nich jest bezpłatnych',
      'niektóre': 'niektóry|некоторые', 'uczelnie': 'uczelnia|вузы', 'udostępniają': 'udostępniać|делают доступными, выкладывают', 'nagrania': 'nagranie|записи', 'wykładów': 'wykład|лекций|dopełniacz мн.ч.',
      'skorzystać': 'skorzystać|воспользоваться|skorzystać z czegoś', 'każdy': 'каждый', 'pani': 'pani|госпожа, пани', 'małgorzata': 'Małgorzata|Малгожата (имя)', 'pięćdziesiąt': 'пятьдесят',
      'ćwierć': 'ćwierć|четверть|ćwierć wieku = четверть века', 'wieku': 'wiek|века; возрасте|dopełniacz / miejscownik', 'pracowała': 'pracować|работала', 'księgowa': 'бухгалтер (женщина)', 'fabryce': 'fabryka|фабрике|miejscownik',
      'mebli': 'mebel|мебели|dopełniacz мн.ч.', 'fabrykę': 'fabryka|фабрику|biernik', 'zamknięto': 'zamknąć|закрыли|безличная форма на -to', 'długo': 'долго', 'mogła': 'móc|могла', 'znaleźć': 'найти',
      'nowej': 'nowy|новую|dopełniacz ж.р.', 'myślałam': 'myśleć|(я) думала', 'moim': 'mój|моём|miejscownik', 'zatrudni': 'zatrudnić|возьмёт на работу', 'wspomina': 'wspominać|вспоминает', 'zapisała': 'zapisać się|записалась',
      'roczny': 'годовой', 'kurs': 'курс', 'analizy': 'analiza|анализа|dopełniacz', 'danych': 'dane|данных|dopełniacz', 'finansowany': 'finansowany|финансируемый', 'urząd': 'urząd|ведомство|urząd pracy = биржа труда',
      'ciężko': 'тяжело', 'musiała': 'musieć|должна была', 'nauczyć': 'nauczyć się|научиться, выучить', 'zupełnie': 'совсем', 'nowych': 'nowy|новых|dopełniacz мн.ч.', 'programów': 'program|программ|dopełniacz мн.ч.',
      'młodsi': 'młodszy|младшие|мн.ч. мужско-личн.', 'koledzy': 'kolega|коллеги, однокурсники', 'grupy': 'grupa|группы|dopełniacz', 'rozumieli': 'rozumieć|понимали', 'szybciej': 'szybko|быстрее',
      'poddałam': 'poddać się|(я) сдалась|nie poddałam się = я не сдалась', 'uczyłam': 'uczyć się|(я) училась', 'dużej': 'duży|большой|miejscownik ж.р.', 'firmie': 'firma|фирме|miejscownik',
      'informatycznej': 'informatyczny|IT-|miejscownik ж.р.', 'zarabia': 'zarabiać|зарабатывает', 'wcześniej': 'wcześnie|раньше', 'psycholodzy': 'psycholog|психологи', 'podkreślają': 'podkreślać|подчёркивают',
      'nauka': 'учёба', 'dojrzałym': 'dojrzały|зрелом|miejscownik', 'przynosi': 'przynosić|приносит', 'korzyści': 'korzyść|пользу, выгоды', 'osoby': 'osoba|люди', 'regularnie': 'регулярно',
      'uczą': 'uczyć się|учатся|uczyć się czegoś', 'rzeczy': 'rzecz|вещам|dopełniacz мн.ч.', 'dłużej': 'długo|дольше', 'zachowują': 'zachowywać|сохраняют', 'dobrą': 'dobry|хорошую|biernik ж.р.', 'pamięć': 'память',
      'koncentrację': 'koncentracja|концентрацию|biernik', 'seniorów': 'senior|пожилых людей|dopełniacz мн.ч.', 'uniwersytetach': 'uniwersytet|университетах|miejscownik мн.ч.', 'trzeciego': 'trzeci|третьего|uniwersytet trzeciego wieku = университет третьего возраста',
      'sposobem': 'sposób|способом|narzędnik: sposób na samotność = средство от одиночества', 'samotność': 'одиночество', 'języków': 'język|языкам|dopełniacz мн.ч.', 'obcych': 'obcy|иностранным|dopełniacz мн.ч.',
      'historii': 'historia|истории|dopełniacz', 'sztuki': 'sztuka|искусства|dopełniacz', 'obsługi': 'obsługa|пользованию|dopełniacz', 'komputera': 'komputer|компьютером|dopełniacz', 'okazji': 'okazja|случаю|przy okazji = заодно',
      'poznają': 'poznawać|знакомятся с', 'przyjaciół': 'przyjaciel|друзей|biernik мн.ч.', 'łatwy': 'лёгкий', 'dorośli': 'dorosły|взрослые', 'wolnego': 'wolny|свободного|dopełniacz', 'obowiązki': 'obowiązek|обязанности',
      'domu': 'dom|доме|miejscownik', 'prostu': 'prosty|просто|po prostu = просто', 'boją': 'bać się|боятся', 'poradzą': 'poradzić sobie|справятся', 'specjaliści': 'specjalista|специалисты', 'radzą': 'radzić|советуют',
      'zaczynać': 'начинать', 'małych': 'mały|маленьких|dopełniacz мн.ч.', 'kroków': 'krok|шагов|dopełniacz мн.ч.', 'jednej': 'jeden|одного|dopełniacz ж.р.', 'krótkiej': 'krótki|короткого|dopełniacz ж.р.',
      'lekcji': 'lekcja|урока|dopełniacz', 'dziennie': 'в день', 'jasnego': 'jasny|ясной|dopełniacz', 'celu': 'cel|цели|dopełniacz', 'nagrody': 'nagroda|награды|dopełniacz', 'sukces': 'успех',
      'najważniejsze': 'najważniejszy|самое главное', 'porównywać': 'porównywać się|сравнивать себя', 'innymi': 'inny|другими|narzędnik мн.ч.', 'dodaje': 'dodawać|добавляет',
      'gdybym': 'gdyby|если бы я', 'wiedziała': 'wiedzieć|знала|gdybym wiedziała = если бы я знала', 'dać': 'дать', 'tyle': 'tyle|столько|+ dopełniacz', 'radości': 'radość|радости|dopełniacz',
      'wróciłabym': 'wrócić|я бы вернулась|сослагательное, ж.р.', 'niej': 'ona|ней|do niej = к ней', 'dużo': 'dużo|намного|dużo wcześniej = намного раньше',
    },
    questions: [
      ch('Dlaczego dziś trzeba uczyć się przez całe życie?', ['bo szkoły są gorsze niż kiedyś', 'bo rynek pracy szybko się zmienia', 'bo studia są za krótkie'], 1, X('read', '«rynek pracy zmienia się tak szybko, że wiedza zdobyta w młodości często nie wystarcza».')),
      tf('Wszystkie kursy internetowe są płatne.', false, X('read', '«wiele z nich jest bezpłatnych».')),
      ch('Dlaczego pani Małgorzata straciła pracę?', ['bo fabrykę zamknięto', 'bo przeszła na emeryturę', 'bo przeprowadziła się do innego miasta'], 0, X('read', '«Kiedy fabrykę zamknięto, długo nie mogła znaleźć nowej pracy» — zamknięto = закрыли (безличная форма).')),
      ch('Kto sfinansował kurs pani Małgorzaty?', ['ona sama', 'urząd pracy', 'firma informatyczna'], 1, X('read', '«kurs analizy danych, finansowany przez urząd pracy» — przez + кто выполняет действие в страдательном обороте.')),
      tf('Dziś pani Małgorzata zarabia mniej niż wcześniej.', false, X('read', '«zarabia więcej niż wcześniej».')),
      ch('Jaką korzyść z nauki w dojrzałym wieku wymieniają psycholodzy?', ['wyższą emeryturę', 'dłużej dobrą pamięć i koncentrację', 'lepszy wzrok'], 1, X('read', '«dłużej zachowują dobrą pamięć i koncentrację».')),
      ch('Co radzą specjaliści dorosłym, którzy wracają do nauki?', ['uczyć się po kilka godzin dziennie', 'zaczynać od małych kroków', 'porównywać się z młodszymi'], 1, X('read', '«zaczynać od małych kroków». И наоборот: «nie porównywać się z innymi».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a23', level: 'B1+', after: 22, lesson: 'l23', topic: 'Zawody',
    title: 'Wywiad z ratownikiem górskim',
    headline: 'Na służbie w Tatrach', // перефраз заголовка для задания «подберите заголовок»
    text: `Ratownicy TOPR, czyli Tatrzańskiego Ochotniczego Pogotowia Ratunkowego, co roku pomagają setkom turystów w górach. O swojej pracy opowiada Paweł, ratownik z piętnastoletnim stażem.

– Jak wygląda pana zwykły dzień pracy?
– Właściwie nie ma zwykłych dni. Rano sprawdzamy sprzęt i prognozę pogody, a potem czekamy na zgłoszenia. Czasem przez cały dzień nic się nie dzieje, a czasem mamy kilka akcji jedna po drugiej. Latem najczęściej pomagamy turystom, którzy skręcili nogę albo zgubili szlak. Zimą jest groźniej, bo dochodzą lawiny.

– Kto najczęściej potrzebuje pomocy?
– Niestety, często są to ludzie, którzy nie przygotowali się do wycieczki. Idą w góry w sandałach, bez kurtki, bez wody i bez naładowanego telefonu. Wychodzą ze schroniska o czternastej, a potem dziwią się, że zrobiło się ciemno. Góry to nie park w mieście. Pogoda może się zmienić w ciągu kilkunastu minut.

– Co by pan poradził osobom, które dopiero zaczynają chodzić po górach?
– Przede wszystkim trzeba dobrze zaplanować trasę i sprawdzić prognozę. Warto wyjść wcześnie rano i zawsze mieć ze sobą coś ciepłego do ubrania, latarkę i apteczkę. Polecam też zainstalować aplikację Ratunek. Dzięki niej możemy szybko zlokalizować osobę, która potrzebuje pomocy. A jeśli pogoda się psuje, najlepiej po prostu zawrócić. Szczyt nie ucieknie.

– Jak zostać ratownikiem TOPR?
– To nie jest proste. Kandydat musi bardzo dobrze znać Tatry, świetnie jeździć na nartach i mieć doświadczenie we wspinaczce. Potem przechodzi kilkuletnie szkolenie z ratownictwa medycznego i górskiego. Większość z nas to ochotnicy – na co dzień pracujemy w innych zawodach, a do akcji wyjeżdżamy, kiedy dostaniemy wezwanie.

– Czy akcje ratunkowe są płatne?
– Nie, w Polsce ratownictwo górskie jest bezpłatne. Ale to nie znaczy, że można wzywać nas bez powodu. Zdarzają się telefony od turystów, którzy są po prostu zmęczeni i chcą, żeby śmigłowiec zawiózł ich do Zakopanego.

– Dlaczego wybrał pan ten zawód?
– Od dziecka kocham góry. Kiedy jako nastolatek zobaczyłem akcję ratowników, wiedziałem, że chcę robić to samo. To trudna praca, ale daje ogromną satysfakcję. Nie ma nic lepszego niż uśmiech człowieka, któremu uratowało się życie.`,
    gloss: {
      'wywiad': 'интервью', 'ratownikiem': 'ratownik|спасателем|narzędnik', 'górskim': 'górski|горным|narzędnik', 'ratownicy': 'ratownik|спасатели', 'topr': 'TOPR|ТОПР (горноспасательная служба в Татрах)',
      'tatrzańskiego': 'tatrzański|Татранской|dopełniacz', 'ochotniczego': 'ochotniczy|добровольной|dopełniacz', 'pogotowia': 'pogotowie|службы помощи|dopełniacz', 'ratunkowego': 'ratunkowy|спасательной|dopełniacz',
      'pomagają': 'pomagać|помогают', 'setkom': 'setka|сотням|celownik мн.ч.', 'turystów': 'turysta|туристов|dopełniacz мн.ч.', 'swojej': 'swój|своей|miejscownik ж.р.',
      'pracy': 'praca|работе|miejscownik: o swojej pracy', 'opowiada': 'opowiadać|рассказывает', 'paweł': 'Paweł|Павел (имя)', 'ratownik': 'спасатель', 'piętnastoletnim': 'piętnastoletni|пятнадцатилетним|narzędnik',
      'stażem': 'staż|стажем|narzędnik', 'wygląda': 'wyglądać|выглядит', 'pana': 'pan|ваш (к мужчине)|dopełniacz: dzień pana pracy', 'zwykły': 'обычный', 'dzień': 'день', 'właściwie': 'собственно говоря',
      'zwykłych': 'zwykły|обычных|dopełniacz мн.ч.', 'dni': 'dzień|дней|dopełniacz мн.ч.', 'sprawdzamy': 'sprawdzać|проверяем', 'sprzęt': 'снаряжение', 'pogody': 'pogoda|погоды|dopełniacz',
      'czekamy': 'czekać|ждём|czekać na coś', 'zgłoszenia': 'zgłoszenie|вызовы, заявки|biernik мн.ч.', 'dzieje': 'dziać się|происходит|nic się nie dzieje = ничего не происходит', 'mamy': 'mieć|имеем, у нас',
      'jedna': 'jeden|одна|jedna po drugiej = одна за другой', 'drugiej': 'drugi|другой|miejscownik ж.р.', 'pomagamy': 'pomagać|помогаем',
      'turystom': 'turysta|туристам|celownik мн.ч.', 'skręcili': 'skręcić|подвернули|skręcić nogę = подвернуть ногу', 'nogę': 'noga|ногу|biernik', 'zgubili': 'zgubić|потеряли', 'szlak': 'тропа, маршрут',
      'groźniej': 'groźnie|опаснее|сравнительная степень', 'dochodzą': 'dochodzić|добавляются', 'lawiny': 'lawina|лавины', 'potrzebuje': 'potrzebować|нуждается|+ dopełniacz', 'pomocy': 'pomoc|помощи|dopełniacz',
      'ludzie': 'люди', 'przygotowali': 'przygotować się|подготовились', 'wycieczki': 'wycieczka|походу, экскурсии|dopełniacz: do wycieczki', 'idą': 'iść|идут', 'góry': 'góra|горы|w góry = в горы (куда)',
      'sandałach': 'sandał|сандалиях|miejscownik мн.ч.', 'kurtki': 'kurtka|куртки|dopełniacz', 'wody': 'woda|воды|dopełniacz', 'naładowanego': 'naładowany|заряженного|dopełniacz', 'telefonu': 'telefon|телефона|dopełniacz',
      'wychodzą': 'wychodzić|выходят', 'schroniska': 'schronisko|горного приюта|dopełniacz', 'czternastej': 'czternasta|четырнадцати (часов)|o czternastej = в 14:00', 'dziwią': 'dziwić się|удивляются',
      'zrobiło': 'zrobić się|стало|zrobiło się ciemno = стемнело', 'ciemno': 'темно', 'park': 'парк', 'mieście': 'miasto|городе|miejscownik', 'pogoda': 'погода', 'zmienić': 'zmienić się|измениться',
      'ciągu': 'ciąg|течение|w ciągu = в течение', 'kilkunastu': 'kilkanaście|нескольких десятков (11–19)|dopełniacz', 'minut': 'minuta|минут|dopełniacz мн.ч.', 'by': 'by|бы|co by pan poradził = что бы вы посоветовали',
      'poradził': 'poradzić|посоветовал', 'osobom': 'osoba|людям|celownik мн.ч.', 'dopiero': 'только (только-только)', 'zaczynają': 'zaczynać|начинают', 'chodzić': 'chodzić|ходить|chodzić po górach = ходить в горы',
      'górach': 'góra|горам; горах|miejscownik мн.ч.', 'zaplanować': 'спланировать', 'trasę': 'trasa|маршрут|biernik', 'sprawdzić': 'проверить', 'prognozę': 'prognoza|прогноз|biernik', 'wyjść': 'выйти',
      'wcześnie': 'рано', 'mieć': 'иметь', 'sobą': 'siebie|собой|ze sobą = с собой', 'ciepłego': 'ciepły|тёплое|dopełniacz: coś ciepłego', 'ubrania': 'ubranie|одежда|dopełniacz: do ubrania = чтобы надеть',
      'latarkę': 'latarka|фонарик|biernik', 'apteczkę': 'apteczka|аптечку|biernik', 'polecam': 'polecać|рекомендую', 'zainstalować': 'установить (программу)', 'aplikację': 'aplikacja|приложение|biernik',
      'ratunek': 'ratunek|«Спасение» (название приложения)|спасение', 'niej': 'ona|нему (приложению)|dzięki niej = благодаря ему', 'możemy': 'móc|можем', 'zlokalizować': 'определить местоположение',
      'osobę': 'osoba|человека|biernik', 'psuje': 'psuć się|портится', 'najlepiej': 'dobrze|лучше всего', 'prostu': 'prosty|просто|po prostu = просто', 'zawrócić': 'повернуть назад', 'szczyt': 'вершина',
      'ucieknie': 'uciec|убежит|szczyt nie ucieknie = вершина никуда не денется', 'zostać': 'zostać|стать|zostać + narzędnik', 'proste': 'prosty|просто', 'kandydat': 'кандидат', 'znać': 'знать',
      'tatry': 'Tatry|Татры', 'świetnie': 'отлично', 'jeździć': 'jeździć|кататься (ездить)|jeździć na nartach = кататься на лыжах', 'nartach': 'narty|лыжах|miejscownik', 'doświadczenie': 'опыт',
      'wspinaczce': 'wspinaczka|скалолазании|miejscownik', 'potem': 'потом', 'przechodzi': 'przechodzić|проходит', 'kilkuletnie': 'kilkuletni|многолетнее (несколько лет)', 'szkolenie': 'обучение, подготовка',
      'ratownictwa': 'ratownictwo|спасательному делу|dopełniacz', 'medycznego': 'medyczny|медицинскому|dopełniacz', 'górskiego': 'górski|горному|dopełniacz', 'większość': 'большинство', 'ochotnicy': 'ochotnik|добровольцы',
      'pracujemy': 'pracować|работаем', 'innych': 'inny|других|miejscownik мн.ч.', 'zawodach': 'zawód|профессиях|miejscownik мн.ч.', 'akcji': 'akcja|операций; операции|dopełniacz мн.ч.: kilka akcji; ед.ч.: do akcji = на операцию', 'wyjeżdżamy': 'wyjeżdżać|выезжаем',
      'dostaniemy': 'dostać|получим', 'wezwanie': 'вызов', 'akcje': 'akcja|операции', 'ratunkowe': 'ratunkowy|спасательные', 'płatne': 'płatny|платные', 'ratownictwo': 'спасательное дело',
      'górskie': 'górski|горное', 'bezpłatne': 'bezpłatny|бесплатное', 'znaczy': 'znaczyć|значит', 'wzywać': 'вызывать', 'powodu': 'powód|причины|dopełniacz: bez powodu = без причины',
      'zdarzają': 'zdarzać się|случаются', 'telefony': 'telefon|звонки', 'zmęczeni': 'zmęczony|уставшие|мн.ч. мужско-личн.', 'śmigłowiec': 'вертолёт', 'zawiózł': 'zawieźć|отвёз|форма на -ł после żeby',
      'zakopanego': 'Zakopane|Закопане|dopełniacz: do Zakopanego', 'wybrał': 'wybrać|выбрали (вы)|dlaczego wybrał pan = почему вы выбрали', 'zawód': 'профессия', 'dziecka': 'dziecko|детства|od dziecka = с детства',
      'kocham': 'kochać|люблю', 'nastolatek': 'подросток', 'zobaczyłem': 'zobaczyć|(я) увидел', 'akcję': 'akcja|спасательную операцию|biernik', 'ratowników': 'ratownik|спасателей|dopełniacz мн.ч.',
      'wiedziałem': 'wiedzieć|(я) знал', 'chcę': 'chcieć|хочу', 'samo': 'sam|то же самое|to samo = то же самое', 'trudna': 'trudny|трудная', 'praca': 'работа', 'daje': 'dawać|даёт', 'ogromną': 'ogromny|огромное|biernik ж.р.',
      'satysfakcję': 'satysfakcja|удовлетворение|biernik', 'lepszego': 'lepszy|лучше|dopełniacz: nie ma nic lepszego = нет ничего лучше', 'uśmiech': 'улыбка', 'człowieka': 'człowiek|человека|dopełniacz',
      'któremu': 'który|которому|celownik', 'uratowało': 'uratować|спасли|któremu uratowało się życie = которому спасли жизнь (безличн.)', 'życie': 'жизнь',
    },
    questions: [
      ch('Co ratownicy robią rano?', ['odpoczywają po nocnej akcji', 'sprawdzają sprzęt i prognozę pogody', 'prowadzą wycieczki'], 1, X('read', '«Rano sprawdzamy sprzęt i prognozę pogody».')),
      ch('Dlaczego zimą praca ratowników jest groźniejsza?', ['bo jest więcej turystów', 'bo dochodzą lawiny', 'bo nie lata śmigłowiec'], 1, X('read', '«Zimą jest groźniej, bo dochodzą lawiny» — dochodzić = добавляться.')),
      ch('Kto według Pawła najczęściej potrzebuje pomocy?', ['doświadczeni alpiniści', 'ludzie nieprzygotowani do wycieczki', 'małe dzieci'], 1, X('read', '«często są to ludzie, którzy nie przygotowali się do wycieczki».')),
      ch('Do czego służy aplikacja Ratunek?', ['do kupowania biletów', 'do szybkiego zlokalizowania osoby, która potrzebuje pomocy', 'do sprawdzania pogody'], 1, X('read', '«Dzięki niej możemy szybko zlokalizować osobę, która potrzebuje pomocy» — dzięki niej = благодаря ему (приложению).')),
      ch('Co radzi Paweł, gdy pogoda się psuje?', ['iść szybciej na szczyt', 'zawrócić', 'zadzwonić do znajomych'], 1, X('read', '«najlepiej po prostu zawrócić. Szczyt nie ucieknie».')),
      tf('Za akcję ratunkową w Tatrach trzeba zapłacić.', false, X('read', '«w Polsce ratownictwo górskie jest bezpłatne».')),
      ch('Dlaczego Paweł został ratownikiem?', ['bo dobrze zarabia', 'bo kocha góry i jako nastolatek zobaczył akcję ratowników', 'bo tak chcieli rodzice'], 1, X('read', '«Od dziecka kocham góry. Kiedy jako nastolatek zobaczyłem akcję ratowników…».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a24', level: 'B1+', after: 23, lesson: 'l24', topic: 'Pieniądze',
    title: 'Oszczędzać czy wydawać?',
    headline: 'Masz zapas na trudne chwile?', // перефраз заголовка для задания «подберите заголовок»
    text: `Jak Polacy gospodarują swoimi pieniędzmi? Z badania przeprowadzonego przez jeden z banków wynika, że mniej więcej co trzeci Polak nie ma żadnych oszczędności. Gdyby nagle stracił pracę, nie wystarczyłoby mu pieniędzy nawet na miesiąc życia. Ekonomiści alarmują, że to bardzo niebezpieczna sytuacja.

Ci, którzy oszczędzają, najczęściej robią to «na czarną godzinę», czyli na wypadek choroby, utraty pracy albo nagłej awarii samochodu. Inni odkładają pieniądze na konkretny cel: wakacje, nowe mieszkanie albo studia dzieci. Wciąż najpopularniejsze są lokaty bankowe i konta oszczędnościowe, choć coraz więcej młodych ludzi inwestuje też w fundusze czy obligacje skarbowe.

Eksperci od finansów osobistych radzą, żeby mieć tak zwaną poduszkę finansową, czyli oszczędności wystarczające na co najmniej trzy do sześciu miesięcy życia. Jak ją zbudować? Najprostsza metoda to odkładać stałą kwotę zaraz po otrzymaniu wypłaty, a nie dopiero na końcu miesiąca, kiedy często nic już nie zostaje. Pomaga też prowadzenie budżetu domowego. Wiele osób jest zaskoczonych, kiedy po raz pierwszy zapisze wszystkie wydatki i zobaczy, ile wydaje na jedzenie na mieście, taksówki czy subskrypcje, z których prawie nie korzysta.

Coraz popularniejsze są też aplikacje, które same dzielą wydatki na kategorie i pokazują, gdzie ucieka najwięcej pieniędzy. Niektóre banki oferują funkcję automatycznego oszczędzania: każda płatność kartą jest zaokrąglana w górę, a różnica trafia na konto oszczędnościowe. Kupując kawę za 9,40 zł, odkładamy więc 60 groszy.

Psycholodzy zwracają uwagę, że na nasze decyzje finansowe wpływają emocje. Robimy zakupy, kiedy jesteśmy zmęczeni albo smutni, a promocje typu «drugi produkt za złotówkę» sprawiają, że kupujemy rzeczy, których nie potrzebujemy. Szczególnie niebezpieczne są zakupy na raty i szybkie pożyczki. Reklamy obiecują pieniądze «od ręki», ale nie zawsze jasno informują o wysokich kosztach.

Czy to znaczy, że trzeba rezygnować z przyjemności? Niekoniecznie. – Oszczędzanie nie polega na tym, żeby niczego sobie nie kupować – tłumaczy doradczyni finansowa Monika Lewandowska. – Chodzi o to, żeby świadomie decydować, na co wydajemy pieniądze. Wtedy łatwiej odłożyć coś na przyszłość i nie mieć wyrzutów sumienia, kiedy kupimy sobie coś miłego.`,
    gloss: {
      'oszczędzać': 'копить, экономить', 'wydawać': 'тратить', 'gospodarują': 'gospodarować|распоряжаются|gospodarować pieniędzmi', 'swoimi': 'swój|своими|narzędnik мн.ч.', 'pieniędzmi': 'pieniądze|деньгами|narzędnik',
      'badania': 'badanie|исследования|dopełniacz', 'przeprowadzonego': 'przeprowadzony|проведённого|dopełniacz', 'banków': 'bank|банков|dopełniacz мн.ч.', 'wynika': 'wynikać|следует|z badania wynika = из исследования следует',
      'mniej': 'mniej|мало-мальски (меньше)|mniej więcej = примерно', 'polak': 'Polak|поляк', 'żadnych': 'żaden|никаких|dopełniacz мн.ч.', 'oszczędności': 'oszczędność|сбережения; сбережений', 'gdyby': 'если бы',
      'nagle': 'внезапно', 'stracił': 'stracić|потерял', 'pracę': 'praca|работу|biernik', 'wystarczyłoby': 'wystarczyć|хватило бы|сослагательное', 'pieniędzy': 'pieniądze|денег|dopełniacz', 'miesiąc': 'месяц',
      'życia': 'życie|жизни|dopełniacz', 'ekonomiści': 'ekonomista|экономисты', 'alarmują': 'alarmować|бьют тревогу', 'niebezpieczna': 'niebezpieczny|опасная', 'sytuacja': 'ситуация', 'ci': 'ten|те|ci, którzy = те, кто',
      'oszczędzają': 'oszczędzać|копят', 'robią': 'robić|делают', 'czarną': 'czarny|чёрный|na czarną godzinę = на чёрный день', 'godzinę': 'godzina|час', 'wypadek': 'wypadek|случай|na wypadek = на случай',
      'choroby': 'choroba|болезни|dopełniacz', 'utraty': 'utrata|потери|dopełniacz', 'pracy': 'praca|работы|dopełniacz', 'nagłej': 'nagły|внезапной|dopełniacz ж.р.', 'awarii': 'awaria|поломки|dopełniacz',
      'samochodu': 'samochód|машины|dopełniacz', 'inni': 'inny|другие', 'odkładają': 'odkładać|откладывают', 'pieniądze': 'деньги', 'konkretny': 'конкретный', 'cel': 'цель', 'wakacje': 'отпуск, каникулы',
      'nowe': 'nowy|новую', 'mieszkanie': 'квартира', 'studia': 'учёба в вузе', 'wciąż': 'всё ещё', 'najpopularniejsze': 'najpopularniejszy|самые популярные', 'lokaty': 'lokata|вклады, депозиты',
      'bankowe': 'bankowy|банковские', 'konta': 'konto|счета', 'oszczędnościowe': 'oszczędnościowy|сберегательные', 'młodych': 'młody|молодых|dopełniacz мн.ч.', 'inwestuje': 'inwestować|инвестирует',
      'fundusze': 'fundusz|фонды', 'obligacje': 'obligacja|облигации', 'skarbowe': 'skarbowy|государственные|obligacje skarbowe = гособлигации', 'eksperci': 'ekspert|эксперты', 'finansów': 'finanse|финансам|dopełniacz',
      'osobistych': 'osobisty|личным|dopełniacz мн.ч.', 'radzą': 'radzić|советуют', 'zwaną': 'zwany|называемую|tak zwany = так называемый', 'poduszkę': 'poduszka|подушку|biernik', 'finansową': 'finansowy|финансовую|biernik ж.р.',
      'wystarczające': 'wystarczający|достаточные', 'najmniej': 'mało|меньшей|co najmniej = как минимум', 'sześciu': 'sześć|шести|dopełniacz', 'miesięcy': 'miesiąc|месяцев|dopełniacz мн.ч.', 'ją': 'ona|её|biernik',
      'zbudować': 'построить, создать', 'najprostsza': 'najprostszy|самый простой', 'metoda': 'метод', 'odkładać': 'откладывать', 'stałą': 'stały|постоянную|biernik ж.р.', 'kwotę': 'kwota|сумму|biernik',
      'zaraz': 'zaraz|сразу|zaraz po = сразу после', 'otrzymaniu': 'otrzymanie|получения|miejscownik: po otrzymaniu', 'wypłaty': 'wypłata|зарплаты|dopełniacz', 'dopiero': 'только (не раньше)', 'końcu': 'koniec|конце|miejscownik',
      'miesiąca': 'miesiąc|месяца|dopełniacz', 'zostaje': 'zostawać|остаётся', 'pomaga': 'pomagać|помогает', 'prowadzenie': 'ведение', 'budżetu': 'budżet|бюджета|dopełniacz', 'domowego': 'domowy|домашнего|dopełniacz',
      'osób': 'osoba|людей|dopełniacz мн.ч.', 'zaskoczonych': 'zaskoczony|удивлены|dopełniacz мн.ч.', 'raz': 'raz|раз|po raz pierwszy = впервые', 'zapisze': 'zapisać|запишет', 'wszystkie': 'wszystek|все',
      'wydatki': 'wydatek|расходы', 'zobaczy': 'zobaczyć|увидит', 'ile': 'сколько', 'wydaje': 'wydawać|тратит', 'jedzenie': 'еда', 'mieście': 'miasto|городе|jedzenie na mieście = еда вне дома',
      'taksówki': 'taksówka|такси', 'subskrypcje': 'subskrypcja|подписки', 'korzysta': 'korzystać|пользуется', 'coraz': 'всё (более)', 'popularniejsze': 'popularny|популярнее', 'aplikacje': 'aplikacja|приложения',
      'same': 'sam|сами', 'dzielą': 'dzielić|делят', 'kategorie': 'kategoria|категории', 'pokazują': 'pokazywać|показывают', 'ucieka': 'uciekać|утекает', 'najwięcej': 'dużo|больше всего', 'banki': 'bank|банки',
      'oferują': 'oferować|предлагают', 'funkcję': 'funkcja|функцию|biernik', 'automatycznego': 'automatyczny|автоматического|dopełniacz', 'oszczędzania': 'oszczędzanie|накопления|dopełniacz', 'każda': 'każdy|каждый',
      'płatność': 'платёж', 'kartą': 'karta|картой|narzędnik', 'zaokrąglana': 'zaokrąglany|округляется', 'górę': 'góra|верх|w górę = вверх', 'różnica': 'разница', 'trafia': 'trafiać|попадает', 'konto': 'счёт',
      'kupując': 'kupować|покупая|деепричастие -ąc', 'kawę': 'kawa|кофе|biernik', 'zł': 'złoty|злотых (сокращение)', 'odkładamy': 'odkładać|откладываем', 'groszy': 'grosz|грошей (1/100 злотого)|dopełniacz мн.ч.',
      'psycholodzy': 'psycholog|психологи', 'zwracają': 'zwracać|обращают|zwracać uwagę = обращать внимание', 'uwagę': 'uwaga|внимание|biernik', 'nasze': 'nasz|наши', 'decyzje': 'decyzja|решения',
      'finansowe': 'finansowy|финансовые', 'wpływają': 'wpływać|влияют|wpływać na coś', 'emocje': 'emocja|эмоции', 'robimy': 'robić|делаем', 'zakupy': 'покупки', 'jesteśmy': 'być|(мы) есть',
      'zmęczeni': 'zmęczony|уставшие', 'smutni': 'smutny|грустные', 'promocje': 'promocja|акции, скидки', 'typu': 'typ|типа|dopełniacz', 'drugi': 'второй', 'produkt': 'продукт, товар', 'złotówkę': 'złotówka|злотый|biernik',
      'sprawiają': 'sprawiać|приводят к тому|sprawiać, że… = делать так, что…', 'kupujemy': 'kupować|покупаем', 'potrzebujemy': 'potrzebować|нуждаемся|+ dopełniacz', 'szczególnie': 'особенно', 'niebezpieczne': 'niebezpieczny|опасны',
      'raty': 'rata|рассрочку|na raty = в рассрочку', 'szybkie': 'szybki|быстрые', 'pożyczki': 'pożyczka|займы', 'reklamy': 'reklama|реклама', 'obiecują': 'obiecywać|обещают', 'ręki': 'ręka|руки|od ręki = сразу, без ожидания',
      'jasno': 'ясно', 'informują': 'informować|сообщают', 'wysokich': 'wysoki|высоких|miejscownik мн.ч.', 'kosztach': 'koszt|расходах|miejscownik мн.ч.', 'znaczy': 'znaczyć|значит', 'rezygnować': 'rezygnować|отказываться|rezygnować z czegoś',
      'przyjemności': 'przyjemność|удовольствий|dopełniacz мн.ч.', 'niekoniecznie': 'не обязательно', 'oszczędzanie': 'накопление, экономия', 'polega': 'polegać|заключается|polegać na czymś', 'niczego': 'nic|ничего|dopełniacz',
      'kupować': 'покупать', 'tłumaczy': 'tłumaczyć|объясняет', 'doradczyni': 'консультант (женщина)', 'finansowa': 'finansowy|финансовый', 'monika': 'Monika|Моника (имя)', 'lewandowska': 'Lewandowska|Левандовская (фамилия)',
      'chodzi': 'chodzić|речь идёт|chodzi o to, żeby… = дело в том, чтобы…', 'świadomie': 'осознанно', 'decydować': 'решать', 'wydajemy': 'wydawać|тратим', 'łatwiej': 'łatwo|легче', 'odłożyć': 'отложить',
      'przyszłość': 'будущее', 'wyrzutów': 'wyrzut|упрёков|wyrzuty sumienia = угрызения совести', 'sumienia': 'sumienie|совести|dopełniacz', 'kupimy': 'kupić|купим', 'miłego': 'miły|приятное|dopełniacz: coś miłego',
    },
    questions: [
      ch('Ilu Polaków według badania nie ma oszczędności?', ['co drugi', 'mniej więcej co trzeci', 'co dziesiąty'], 1, X('read', '«mniej więcej co trzeci Polak nie ma żadnych oszczędności» — co trzeci = каждый третий.')),
      ch('Co znaczy oszczędzać «na czarną godzinę»?', ['oszczędzać na wakacje', 'odkładać pieniądze na wypadek trudnej sytuacji', 'płacić rachunki w nocy'], 1, X('read', 'Объяснение после «czyli»: «na wypadek choroby, utraty pracy albo nagłej awarii samochodu».')),
      ch('Co to jest poduszka finansowa?', ['kredyt w banku', 'oszczędności na co najmniej trzy do sześciu miesięcy życia', 'rodzaj ubezpieczenia'], 1, X('read', '«poduszkę finansową, czyli oszczędności wystarczające na co najmniej trzy do sześciu miesięcy życia».')),
      ch('Kiedy najlepiej odkładać pieniądze?', ['na końcu miesiąca', 'zaraz po otrzymaniu wypłaty', 'tylko w grudniu'], 1, X('read', '«odkładać stałą kwotę zaraz po otrzymaniu wypłaty, a nie dopiero na końcu miesiąca».')),
      tf('Według psychologów emocje nie mają wpływu na nasze zakupy.', false, X('read', '«na nasze decyzje finansowe wpływają emocje».')),
      ch('Przed czym ostrzega tekst?', ['przed lokatami bankowymi', 'przed zakupami na raty i szybkimi pożyczkami', 'przed prowadzeniem budżetu'], 1, X('read', '«Szczególnie niebezpieczne są zakupy na raty i szybkie pożyczki».')),
      ch('Na czym według doradczyni polega oszczędzanie?', ['na tym, żeby niczego sobie nie kupować', 'na świadomym decydowaniu, na co wydajemy pieniądze', 'na inwestowaniu w fundusze'], 1, X('read', '«nie polega na tym, żeby niczego sobie nie kupować… Chodzi o to, żeby świadomie decydować» — конструкция «nie… , chodzi o to, żeby…».')),
    ],
  });

  // =================================================================== A2
  A.push({
    id: 'a25', level: 'A2', after: 0, a2after: 1, lesson: 'm02', topic: 'Ludzie',
    title: 'Moja sąsiadka, pani Irena',
    headline: 'Ktoś, na kogo zawsze można liczyć',
    text: `Moja sąsiadka, pani Irena, mieszka obok mnie od dwudziestu lat. Ma siedemdziesiąt pięć lat, ale wygląda młodziej. Jest niska i szczupła. Ma krótkie, siwe włosy i niebieskie oczy. Zawsze nosi okulary i kolorowe swetry. Lubi czerwony kolor.

Pani Irena jest bardzo miła i wesoła. Kiedy spotykam ją na schodach, zawsze się uśmiecha i pyta, co u mnie słychać. Wszyscy sąsiedzi bardzo ją lubią. Jest też bardzo pracowita. Codziennie rano chodzi na spacer z psem, a potem pracuje w ogrodzie za blokiem. Latem ma tam piękne kwiaty.

Kiedyś pani Irena była nauczycielką matematyki. Dzisiaj jest na emeryturze, ale dalej pomaga dzieciom z bloku w lekcjach. Dzieci ją kochają, bo jest cierpliwa i nigdy się nie złości.

W zeszłym miesiącu byłam chora. Pani Irena zrobiła mi zakupy i przyniosła rosół. Rozmawiałyśmy długo w kuchni. Opowiadała mi o swojej młodości i o mężu, który już nie żyje. Myślę, że to najlepsza sąsiadka na świecie.`,
    gloss: {
      'chodzi': 'chodzić|ходит|chodzić na spacer = гулять',
      'sąsiadka': 'соседка', 'irena': 'Irena|Ирена (имя)', 'dwudziestu': 'dwadzieścia|двадцати|od dwudziestu lat = уже двадцать лет', 'młodziej': 'młodo|моложе|сравнительная степень',
      'niska': 'niski|невысокая, низкая', 'szczupła': 'szczupły|стройная', 'siwe': 'siwy|седые', 'niebieskie': 'niebieski|голубые, синие', 'nosi': 'nosić|носит',
      'okulary': 'очки', 'kolorowe': 'kolorowy|разноцветные', 'swetry': 'sweter|свитеры', 'lubi': 'lubić|любит', 'czerwony': 'красный', 'kolor': 'цвет',
      'miła': 'miły|милая', 'wesoła': 'wesoły|весёлая', 'spotykam': 'spotykać|встречаю', 'ją': 'ona|её|biernik', 'schodach': 'schody|лестнице|miejscownik: na schodach = на лестнице',
      'uśmiecha': 'uśmiechać się|улыбается', 'pyta': 'pytać|спрашивает', 'słychać': 'słychać|слышно|co słychać? = как дела?', 'sąsiedzi': 'sąsiad|соседи', 'lubią': 'lubić|любят',
      'pracowita': 'pracowity|трудолюбивая', 'psem': 'pies|собакой|narzędnik: z psem', 'ogrodzie': 'ogród|саду|miejscownik', 'blokiem': 'blok|домом (многоэтажкой)|narzędnik: za blokiem = за домом',
      'piękne': 'piękny|красивые', 'kwiaty': 'kwiat|цветы', 'matematyki': 'matematyka|математики|dopełniacz', 'emeryturze': 'emerytura|пенсии|miejscownik: na emeryturze = на пенсии',
      'dalej': 'dalej|по-прежнему|дальше; по-прежнему', 'dzieciom': 'dziecko|детям|celownik мн.ч.', 'bloku': 'blok|дома (многоэтажки)|dopełniacz: dzieci z bloku', 'lekcjach': 'lekcja|урокам|miejscownik мн.ч.: pomagać w lekcjach = помогать с уроками',
      'kochają': 'kochać|любят', 'cierpliwa': 'cierpliwy|терпеливая', 'złości': 'złościć się|сердится', 'zeszłym': 'zeszły|прошлом|miejscownik', 'miesiącu': 'miesiąc|месяце|miejscownik',
      'chora': 'chory|больна', 'zrobiła': 'zrobić|сделала|zrobić komuś zakupy = сделать кому-то покупки', 'zakupy': 'покупки', 'przyniosła': 'przynieść|принесла', 'rosół': 'бульон',
      'rozmawiałyśmy': 'rozmawiać|(мы) разговаривали|ж.р. мн.ч.', 'kuchni': 'kuchnia|кухне|miejscownik', 'opowiadała': 'opowiadać|рассказывала', 'swojej': 'swój|своей|miejscownik ж.р.',
      'młodości': 'młodość|молодости|miejscownik', 'mężu': 'mąż|муже|miejscownik', 'żyje': 'żyć|жив(ёт)|już nie żyje = уже умер', 'myślę': 'myśleć|думаю', 'najlepsza': 'najlepszy|лучшая', 'świecie': 'świat|мире|miejscownik: na świecie',
    },
    questions: [
      ch('Ile lat ma pani Irena?', ['pięćdziesiąt pięć', 'siedemdziesiąt pięć', 'dwadzieścia'], 1, X('read', '«Ma siedemdziesiąt pięć lat». Двадцать лет она живёт по соседству — ловушка.')),
      tf('Pani Irena ma długie, ciemne włosy.', false, X('read', '«Ma krótkie, siwe włosy» — krótkie = короткие, siwe = седые.')),
      ch('Co pani Irena robi codziennie rano?', ['pracuje w szkole', 'chodzi na spacer z psem', 'robi zakupy'], 1, X('read', '«Codziennie rano chodzi na spacer z psem».')),
      ch('Kim była pani Irena?', ['lekarką', 'nauczycielką matematyki', 'sprzedawczynią'], 1, X('read', '«Kiedyś pani Irena była nauczycielką matematyki».')),
      tf('Dzieci z bloku lubią panią Irenę.', true, X('read', '«Dzieci ją kochają, bo jest cierpliwa».')),
      ch('Co zrobiła pani Irena, kiedy autorka była chora?', ['zadzwoniła po lekarza', 'zrobiła zakupy i przyniosła rosół', 'zabrała ją do szpitala'], 1, X('read', '«Pani Irena zrobiła mi zakupy i przyniosła rosół».')),
    ],
  });

  A.push({
    id: 'a26', level: 'A2', after: 0, a2after: 2, lesson: 'm03', topic: 'Dzień powszedni',
    title: 'Dzień z życia piekarza',
    headline: 'Kiedy wszyscy śpią, on już pracuje',
    text: `Pan Marek jest piekarzem. Pracuje w małej piekarni w centrum Gdańska. Jego dzień zaczyna się bardzo wcześnie. Budzi się o drugiej w nocy, myje się, ubiera się i szybko pije kawę. O wpół do trzeciej jest już w pracy.

Najpierw pan Marek robi ciasto na chleb i bułki. Potem piecze chleb w dużym piecu. O szóstej rano piekarnia się otwiera. Pierwsi klienci przychodzą, kiedy na dworze jest jeszcze ciemno. Kupują świeże bułki na śniadanie, a dzieci – drożdżówki do szkoły.

Pan Marek kończy pracę o jedenastej. Jest zmęczony, ale zadowolony. Wraca do domu, je obiad i śpi dwie albo trzy godziny. Po południu ma czas dla rodziny. Często chodzi z córką na basen albo jeździ z nią na rowerze.

– Wieczorem nie oglądam filmów, bo idę spać już o ósmej – mówi pan Marek. – Moi przyjaciele mówią, że jestem prawdziwym skowronkiem. Ale lubię swoją pracę. Zapach świeżego chleba rano to dla mnie najlepszy początek dnia.`,
    gloss: {
      'chodzi': 'chodzić|ходит|chodzić na basen = ходить в бассейн', 'domu': 'dom|дом|do domu = домой',
      'piekarzem': 'piekarz|пекарем|narzędnik', 'małej': 'mały|маленькой|miejscownik ж.р.', 'piekarni': 'piekarnia|пекарне|miejscownik', 'gdańska': 'Gdańsk|Гданьска|dopełniacz',
      'zaczyna': 'zaczynać się|начинается', 'wcześnie': 'рано', 'budzi': 'budzić się|просыпается', 'drugiej': 'druga|двух (часов)|o drugiej = в два часа', 'nocy': 'noc|ночи|w nocy = ночью',
      'myje': 'myć się|умывается', 'ubiera': 'ubierać się|одевается', 'pije': 'pić|пьёт', 'kawę': 'kawa|кофе|biernik', 'wpół': 'wpół|половина|o wpół do trzeciej = в половине третьего (2:30)',
      'trzeciej': 'trzecia|третьего (часа)|wpół do trzeciej = 2:30', 'pracy': 'praca|работе|miejscownik: w pracy', 'najpierw': 'сначала', 'ciasto': 'тесто', 'chleb': 'хлеб', 'bułki': 'bułka|булочки',
      'piecze': 'piec|печёт', 'dużym': 'duży|большой|miejscownik', 'piecu': 'piec|печи|miejscownik', 'szóstej': 'szósta|шесть (часов)|o szóstej = в шесть', 'piekarnia': 'пекарня',
      'otwiera': 'otwierać się|открывается', 'pierwsi': 'pierwszy|первые|мн.ч. мужско-личн.', 'klienci': 'klient|клиенты', 'przychodzą': 'przychodzić|приходят', 'dworze': 'dwór|улице|na dworze = на улице (снаружи)',
      'ciemno': 'темно', 'kupują': 'kupować|покупают', 'świeże': 'świeży|свежие', 'śniadanie': 'śniadanie|завтрак|na śniadanie = на завтрак', 'drożdżówki': 'drożdżówka|сдобные булочки',
      'kończy': 'kończyć|заканчивает', 'jedenastej': 'jedenasta|одиннадцать (часов)|o jedenastej = в одиннадцать', 'zmęczony': 'уставший', 'zadowolony': 'довольный', 'wraca': 'wracać|возвращается',
      'je': 'jeść|ест', 'obiad': 'обед', 'śpi': 'spać|спит', 'godziny': 'godzina|часа|2–4 godziny', 'południu': 'południe|полдень|po południu = после обеда, днём',
      'córką': 'córka|дочерью|narzędnik', 'basen': 'бассейн', 'jeździ': 'jeździć|ездит, катается|jeździć na rowerze = кататься на велосипеде', 'nią': 'ona|ней|narzędnik: z nią = с ней',
      'rowerze': 'rower|велосипеде|miejscownik', 'oglądam': 'oglądać|смотрю', 'filmów': 'film|фильмов|dopełniacz мн.ч. (после отрицания)', 'idę': 'iść|иду|iść spać = идти спать',
      'spać': 'спать', 'ósmej': 'ósma|восемь (часов)|o ósmej = в восемь', 'moi': 'mój|мои|мн.ч. мужско-личн.', 'przyjaciele': 'przyjaciel|друзья', 'prawdziwym': 'prawdziwy|настоящим|narzędnik',
      'skowronkiem': 'skowronek|жаворонком (кто рано встаёт)|narzędnik', 'swoją': 'swój|свою|biernik ж.р.', 'pracę': 'praca|работу|biernik', 'zapach': 'запах', 'świeżego': 'świeży|свежего|dopełniacz',
      'najlepszy': 'najlepszy|лучший', 'początek': 'начало', 'dnia': 'dzień|дня|dopełniacz',
    },
    questions: [
      ch('O której godzinie pan Marek się budzi?', ['o drugiej w nocy', 'o szóstej rano', 'o jedenastej'], 0, X('read', '«Budzi się o drugiej w nocy». O szóstej otwiera się piekarnia.')),
      ch('Co pan Marek robi najpierw w pracy?', ['sprzedaje bułki', 'robi ciasto na chleb i bułki', 'sprząta piekarnię'], 1, X('read', '«Najpierw pan Marek robi ciasto na chleb i bułki» — najpierw = сначала.')),
      tf('Piekarnia otwiera się o ósmej rano.', false, X('read', '«O szóstej rano piekarnia się otwiera». O ósmej pan Marek idzie spać — wieczorem.')),
      ch('Co kupują dzieci?', ['chleb', 'drożdżówki do szkoły', 'kawę'], 1, X('read', '«a dzieci – drożdżówki do szkoły».')),
      ch('Co pan Marek robi po południu?', ['pracuje w piekarni', 'spędza czas z rodziną', 'ogląda filmy'], 1, X('read', '«Po południu ma czas dla rodziny».')),
      tf('Pan Marek chodzi spać bardzo późno.', false, X('read', '«idę spać już o ósmej» — już = уже (рано).')),
    ],
  });

  A.push({
    id: 'a27', level: 'A2', after: 0, a2after: 4, lesson: 'm05', topic: 'Jedzenie',
    title: 'Nowy bar mleczny na rogu',
    headline: 'Tanio i smacznie jak dawniej',
    text: `W poniedziałek na rogu naszej ulicy otworzył się nowy bar mleczny «Pod Lipą». Bary mleczne to tanie restauracje z tradycyjną polską kuchnią. Kiedyś było ich w Polsce bardzo dużo, a teraz znowu są modne.

Byłam tam wczoraj z koleżanką na obiad. W środku jest mało miejsca, ale jest czysto i przytulnie. Menu wisi na ścianie. Na pierwsze danie można zamówić żurek, barszcz albo zupę pomidorową. Na drugie danie są pierogi, gołąbki, kotlet schabowy z ziemniakami i placki ziemniaczane. Zupa kosztuje osiem złotych, a pierogi – piętnaście.

Zamówiłam pierogi ruskie i kompot. Moja koleżanka nie je mięsa, więc wzięła zupę pomidorową i naleśniki z serem. Trzeba zamawiać przy kasie i płacić od razu. Potem pani przy okienku woła numer i trzeba samemu odebrać jedzenie.

Jedzenie było smaczne, ciepłe i domowe, jak u babci. Za dwa obiady zapłaciłyśmy razem czterdzieści złotych. Na pewno tam wrócimy. Bar jest otwarty od poniedziałku do soboty, od dziewiątej do osiemnastej.`,
    gloss: {
      'poniedziałek': 'poniedziałek|понедельник|w poniedziałek = в понедельник', 'rogu': 'róg|углу|miejscownik: na rogu = на углу', 'naszej': 'nasz|нашей|dopełniacz ж.р.', 'ulicy': 'ulica|улицы|dopełniacz',
      'otworzył': 'otworzyć się|открылся', 'nowy': 'новый', 'bar': 'бар, закусочная', 'mleczny': 'mleczny|молочный|bar mleczny = дешёвая столовая с польской кухней', 'lipą': 'lipa|липой|«Pod Lipą» = «Под липой» (название)',
      'bary': 'bar|бары', 'mleczne': 'mleczny|молочные', 'tanie': 'tani|дешёвые', 'restauracje': 'restauracja|рестораны', 'tradycyjną': 'tradycyjny|традиционной|narzędnik ж.р.', 'polską': 'polski|польской|narzędnik ж.р.',
      'kuchnią': 'kuchnia|кухней|narzędnik', 'ich': 'one|их|dopełniacz: było ich dużo = их было много', 'znowu': 'снова', 'modne': 'modny|модные', 'wczoraj': 'вчера', 'koleżanką': 'koleżanka|подругой|narzędnik',
      'obiad': 'obiad|обед|na obiad = на обед', 'środku': 'środek|середине|w środku = внутри', 'miejsca': 'miejsce|места|dopełniacz: mało miejsca', 'czysto': 'чисто', 'przytulnie': 'уютно',
      'menu': 'меню', 'wisi': 'wisieć|висит', 'ścianie': 'ściana|стене|miejscownik: na ścianie', 'pierwsze': 'pierwszy|первое|pierwsze danie = первое блюдо', 'danie': 'блюдо', 'zamówić': 'заказать',
      'żurek': 'журек (суп на ржаной закваске)', 'barszcz': 'борщ', 'zupę': 'zupa|суп|biernik', 'pomidorową': 'pomidorowy|томатный|biernik ж.р.: zupa pomidorowa', 'drugie': 'drugi|второе|drugie danie = второе блюдо',
      'pierogi': 'pierogi|вареники', 'gołąbki': 'голубцы', 'kotlet': 'kotlet|котлета|kotlet schabowy = свиная отбивная', 'schabowy': 'schabowy|свиная (отбивная)', 'ziemniakami': 'ziemniak|картофелем|narzędnik мн.ч.',
      'placki': 'placek|оладьи|placki ziemniaczane = драники', 'ziemniaczane': 'ziemniaczany|картофельные', 'zupa': 'суп', 'kosztuje': 'kosztować|стоит', 'osiem': 'восемь', 'złotych': 'złoty|злотых|dopełniacz мн.ч.',
      'piętnaście': 'пятнадцать', 'zamówiłam': 'zamówić|(я) заказала', 'ruskie': 'ruski|«русские» (с картошкой и творогом)|pierogi ruskie', 'kompot': 'компот', 'moja': 'mój|моя', 'koleżanka': 'подруга',
      'je': 'jeść|ест', 'mięsa': 'mięso|мяса|dopełniacz (после отрицания)', 'wzięła': 'wziąć|взяла', 'naleśniki': 'naleśnik|блины', 'serem': 'ser|творогом, сыром|narzędnik: z serem',
      'trzeba': 'нужно', 'zamawiać': 'заказывать', 'kasie': 'kasa|кассе|miejscownik: przy kasie', 'płacić': 'платить', 'razu': 'raz|сразу|od razu = сразу', 'okienku': 'okienko|окошке|miejscownik',
      'woła': 'wołać|зовёт, выкрикивает', 'numer': 'номер', 'samemu': 'sam|самому|samemu odebrać = забрать самому', 'odebrać': 'забрать', 'jedzenie': 'еда', 'było': 'być|было',
      'smaczne': 'smaczny|вкусная', 'ciepłe': 'ciepły|тёплая, горячая', 'domowe': 'domowy|домашняя', 'babci': 'babcia|бабушки|dopełniacz: u babci = у бабушки', 'dwa': 'два',
      'obiady': 'obiad|обеда|мн.ч.: za dwa obiady = за два обеда', 'zapłaciłyśmy': 'zapłacić|(мы) заплатили|ж.р. мн.ч.', 'razem': 'razem|в сумме|вместе', 'czterdzieści': 'сорок', 'pewno': 'pewny|наверняка|na pewno = наверняка',
      'wrócimy': 'wrócić|вернёмся', 'otwarty': 'открыт', 'poniedziałku': 'poniedziałek|понедельника|dopełniacz: od poniedziałku', 'soboty': 'sobota|субботы|dopełniacz: do soboty',
      'dziewiątej': 'dziewiąta|девяти (часов)|od dziewiątej = с девяти', 'osiemnastej': 'osiemnasta|восемнадцати (часов)|do osiemnastej = до 18:00',
    },
    questions: [
      ch('Co to jest bar mleczny?', ['drogi klub', 'tania restauracja z polską kuchnią', 'sklep z mlekiem'], 1, X('read', '«Bary mleczne to tanie restauracje z tradycyjną polską kuchnią».')),
      tf('W barze jest dużo miejsca.', false, X('read', '«W środku jest mało miejsca, ale jest czysto i przytulnie».')),
      ch('Ile kosztuje zupa?', ['osiem złotych', 'piętnaście złotych', 'czterdzieści złotych'], 0, X('read', '«Zupa kosztuje osiem złotych, a pierogi – piętnaście».')),
      ch('Co zamówiła koleżanka?', ['kotlet schabowy', 'pierogi ruskie i kompot', 'zupę pomidorową i naleśniki z serem'], 2, X('read', '«nie je mięsa, więc wzięła zupę pomidorową i naleśniki z serem». Pierogi zamówiła autorka.')),
      ch('Gdzie trzeba zamawiać jedzenie?', ['przy stoliku', 'przy kasie', 'przez telefon'], 1, X('read', '«Trzeba zamawiać przy kasie i płacić od razu».')),
      tf('Bar jest otwarty w niedzielę.', false, X('read', '«Bar jest otwarty od poniedziałku do soboty» — в воскресенье закрыт.')),
    ],
  });

  A.push({
    id: 'a28', level: 'A2', after: 0, a2after: 5, lesson: 'm06', topic: 'Mieszkanie',
    title: 'Szukam pokoju',
    headline: 'Gdzie zamieszka dziewczyna z kotem?',
    text: `Kasia studiuje w Krakowie i od października szuka pokoju. Nie chce mieszkać w akademiku. Znalazła w internecie trzy ogłoszenia.

Pierwsze: «Wynajmę pokój w mieszkaniu trzypokojowym niedaleko centrum. Pokój jest mały, ale jasny, z balkonem. W mieszkaniu mieszkają dwie studentki. Cena: tysiąc złotych miesięcznie z opłatami. Bez zwierząt».

Drugie: «Duży pokój w domu z ogrodem, dwadzieścia minut autobusem do centrum. Kuchnia i łazienka wspólne z właścicielką. Cena: osiemset złotych plus prąd. Możliwy kot lub pies».

Trzecie: «Pokój w nowym bloku, pięć minut pieszo od uniwersytetu. Umeblowany: łóżko, biurko, szafa. W mieszkaniu jest pralka i szybki internet. Cena: tysiąc trzysta złotych miesięcznie. Tylko dla osób niepalących».

Kasia ma kota i nie ma dużo pieniędzy. Pokój przy uniwersytecie bardzo jej się podoba, ale jest za drogi. W pierwszym mieszkaniu nie można mieć zwierząt. Dlatego Kasia zadzwoniła pod drugi numer. W sobotę ogląda pokój w domu z ogrodem. Ma nadzieję, że właścicielka jest miła, a autobus jeździ często.`,
    gloss: {
      'kasia': 'Kasia|Кася (уменьш. от Katarzyna)', 'studiuje': 'studiować|учится (в вузе)', 'krakowie': 'Kraków|Кракове|miejscownik', 'października': 'październik|октября|dopełniacz: od października',
      'szuka': 'szukać|ищет|+ dopełniacz', 'pokoju': 'pokój|комнаты|dopełniacz', 'chce': 'chcieć|хочет', 'mieszkać': 'жить', 'akademiku': 'akademik|общежитии|miejscownik',
      'znalazła': 'znaleźć|нашла', 'internecie': 'internet|интернете|miejscownik', 'ogłoszenia': 'ogłoszenie|объявления', 'pierwsze': 'pierwszy|первое', 'wynajmę': 'wynająć|сдам (внаём)',
      'pokój': 'комната', 'mieszkaniu': 'mieszkanie|квартире|miejscownik', 'trzypokojowym': 'trzypokojowy|трёхкомнатной|miejscownik', 'niedaleko': 'niedaleko|недалеко|+ dopełniacz', 'centrum': 'centrum|центра|центр',
      'mały': 'маленький', 'jasny': 'светлый', 'balkonem': 'balkon|балконом|narzędnik', 'mieszkają': 'mieszkać|живут', 'dwie': 'dwa|две', 'studentki': 'studentka|студентки',
      'cena': 'цена', 'tysiąc': 'тысяча', 'złotych': 'złoty|злотых|dopełniacz мн.ч.', 'miesięcznie': 'в месяц', 'opłatami': 'opłata|коммунальными платежами|narzędnik мн.ч.: z opłatami',
      'zwierząt': 'zwierzę|животных|dopełniacz мн.ч.: bez zwierząt', 'drugie': 'drugi|второе', 'duży': 'большой', 'domu': 'dom|доме|miejscownik', 'ogrodem': 'ogród|садом|narzędnik',
      'dwadzieścia': 'двадцать', 'minut': 'minuta|минут|dopełniacz мн.ч.', 'autobusem': 'autobus|на автобусе|narzędnik', 'kuchnia': 'кухня', 'łazienka': 'ванная', 'wspólne': 'wspólny|общие',
      'właścicielką': 'właścicielka|хозяйкой|narzędnik', 'osiemset': 'восемьсот', 'plus': 'плюс', 'prąd': 'электричество', 'możliwy': 'możliwy|можно (с)|возможен', 'kot': 'кот', 'lub': 'или', 'pies': 'собака',
      'trzecie': 'trzeci|третье', 'nowym': 'nowy|новом|miejscownik', 'bloku': 'blok|многоэтажке|miejscownik', 'pięć': 'пять', 'pieszo': 'пешком', 'uniwersytetu': 'uniwersytet|университета|dopełniacz',
      'umeblowany': 'меблированный', 'łóżko': 'кровать', 'biurko': 'письменный стол', 'szafa': 'шкаф', 'pralka': 'стиральная машина', 'szybki': 'быстрый', 'internet': 'интернет', 'trzysta': 'триста',
      'osób': 'osoba|людей|dopełniacz мн.ч.', 'niepalących': 'niepalący|некурящих|dopełniacz мн.ч.', 'kota': 'kot|кота|biernik', 'pieniędzy': 'pieniądze|денег|dopełniacz', 'uniwersytecie': 'uniwersytet|университете|miejscownik: przy uniwersytecie',
      'jej': 'ona|ей|celownik: podoba jej się = ей нравится', 'podoba': 'podobać się|нравится', 'drogi': 'дорогой', 'pierwszym': 'pierwszy|первой|miejscownik', 'mieć': 'mieć|держать (животных)|иметь',
      'dlatego': 'поэтому', 'zadzwoniła': 'zadzwonić|позвонила', 'drugi': 'второй', 'sobotę': 'sobota|субботу|biernik: w sobotę', 'ogląda': 'oglądać|смотрит, осматривает', 'nadzieję': 'nadzieja|надежду|mieć nadzieję = надеяться',
      'właścicielka': 'хозяйка, владелица', 'miła': 'miły|милая', 'autobus': 'автобус', 'jeździ': 'jeździć|ходит (о транспорте)', 'często': 'часто',
    },
    questions: [
      ch('Ile ogłoszeń znalazła Kasia?', ['dwa', 'trzy', 'pięć'], 1, X('read', '«Znalazła w internecie trzy ogłoszenia».')),
      ch('Który pokój jest najbliżej uniwersytetu?', ['pierwszy', 'drugi', 'trzeci'], 2, X('read', 'Trzecie ogłoszenie: «pięć minut pieszo od uniwersytetu».')),
      tf('W pierwszym mieszkaniu można mieć psa.', false, X('read', 'W pierwszym ogłoszeniu: «Bez zwierząt».')),
      ch('Ile kosztuje pokój w domu z ogrodem?', ['osiemset złotych plus prąd', 'tysiąc złotych z opłatami', 'tysiąc trzysta złotych'], 0, X('read', 'Drugie ogłoszenie: «Cena: osiemset złotych plus prąd».')),
      ch('Dlaczego Kasia nie wybrała pokoju przy uniwersytecie?', ['bo jest za mały', 'bo jest za drogi', 'bo nie ma internetu'], 1, X('read', '«bardzo jej się podoba, ale jest za drogi».')),
      ch('Co Kasia robi w sobotę?', ['przeprowadza się', 'ogląda pokój w domu z ogrodem', 'kupuje kota'], 1, X('read', '«W sobotę ogląda pokój w domu z ogrodem».')),
    ],
  });

  A.push({
    id: 'a29', level: 'A2', after: 0, a2after: 7, lesson: 'm08', topic: 'Podróże',
    title: 'Weekend w Toruniu',
    headline: 'Pierniki, Kopernik i gotyckie mury',
    text: `W piątek po pracy pojechaliśmy z mężem pociągiem do Torunia. Bilety kupiliśmy wcześniej przez internet, więc nie musieliśmy stać w kolejce do kasy. Pociąg odjechał z Warszawy punktualnie i po niecałych trzech godzinach byliśmy na miejscu.

Dworzec w Toruniu jest po drugiej stronie Wisły. Do Starego Miasta pojechaliśmy autobusem przez most. Nasz hotel był w małej uliczce, blisko rynku. Pokój był mały, ale czysty i wygodny.

W sobotę rano zwiedzaliśmy Stare Miasto. Toruń to miasto Mikołaja Kopernika, słynnego astronoma. Byliśmy w muzeum w domu, w którym się urodził. Potem spacerowaliśmy nad Wisłą i oglądaliśmy stare, czerwone kościoły i kamienice. Całe Stare Miasto jest na liście UNESCO.

Toruń jest też słynny z pierników. Po południu poszliśmy do Muzeum Piernika. Tam sami upiekliśmy pierniki według starego przepisu! Oczywiście kupiliśmy też dużo pierników dla rodziny.

W niedzielę wieczorem wróciliśmy do domu. Byliśmy zmęczeni, ale bardzo zadowoleni. Polecam Toruń każdemu, kto lubi historię i słodycze.`,
    gloss: {
      'drugiej': 'drugi|другой|po drugiej stronie = на другой стороне',
      'piątek': 'piątek|пятницу (пятница)|w piątek = в пятницу', 'pracy': 'praca|работы|po pracy = после работы', 'pojechaliśmy': 'pojechać|(мы) поехали', 'mężem': 'mąż|мужем|narzędnik: z mężem',
      'pociągiem': 'pociąg|на поезде|narzędnik', 'torunia': 'Toruń|Торуня|dopełniacz: do Torunia', 'bilety': 'bilet|билеты', 'kupiliśmy': 'kupić|(мы) купили', 'wcześniej': 'wcześnie|заранее',
      'internet': 'internet|интернет|przez internet = через интернет', 'musieliśmy': 'musieć|(мы) должны были|nie musieliśmy = нам не пришлось', 'stać': 'стоять', 'kolejce': 'kolejka|очереди|miejscownik',
      'kasy': 'kasa|кассе|dopełniacz: kolejka do kasy', 'pociąg': 'поезд', 'odjechał': 'odjechać|отправился, уехал', 'warszawy': 'Warszawa|Варшавы|dopełniacz', 'punktualnie': 'вовремя, по расписанию',
      'niecałych': 'niecały|неполных|po niecałych trzech godzinach = меньше чем через три часа', 'godzinach': 'godzina|часах|miejscownik мн.ч.', 'byliśmy': 'być|(мы) были', 'miejscu': 'miejsce|месте|na miejscu = на месте',
      'dworzec': 'вокзал', 'toruniu': 'Toruń|Торуне|miejscownik', 'stronie': 'strona|стороне|po drugiej stronie = на другой стороне', 'wisły': 'Wisła|Вислы|dopełniacz', 'starego': 'stary|Старого|Stare Miasto = Старый город',
      'miasta': 'miasto|города|dopełniacz', 'autobusem': 'autobus|на автобусе|narzędnik', 'most': 'most|мост|przez most = через мост', 'hotel': 'гостиница', 'małej': 'mały|маленькой|miejscownik ж.р.',
      'uliczce': 'uliczka|улочке|miejscownik', 'blisko': 'blisko|близко|+ dopełniacz', 'rynku': 'rynek|рыночной площади|dopełniacz', 'pokój': 'pokój|номер (в гостинице)|комната', 'mały': 'маленький', 'czysty': 'чистый', 'wygodny': 'удобный',
      'sobotę': 'sobota|субботу|w sobotę = в субботу', 'zwiedzaliśmy': 'zwiedzać|(мы) осматривали', 'stare': 'stary|Старый; старые', 'miasto': 'город', 'mikołaja': 'Mikołaj|Николая (Коперника)|dopełniacz',
      'kopernika': 'Kopernik|Коперника|dopełniacz', 'słynnego': 'słynny|знаменитого|dopełniacz', 'astronoma': 'astronom|астронома|dopełniacz', 'muzeum': 'muzeum|музее|музей', 'domu': 'dom|доме|miejscownik',
      'którym': 'który|котором|miejscownik', 'urodził': 'urodzić się|родился', 'spacerowaliśmy': 'spacerować|(мы) гуляли', 'wisłą': 'Wisła|Вислой|narzędnik: nad Wisłą = у Вислы', 'oglądaliśmy': 'oglądać|(мы) смотрели, разглядывали',
      'czerwone': 'czerwony|красные', 'kościoły': 'kościół|костёлы, церкви', 'kamienice': 'kamienica|старые каменные дома', 'całe': 'cały|весь', 'liście': 'lista|списке|miejscownik: na liście UNESCO',
      'unesco': 'ЮНЕСКО', 'słynny': 'słynny|знаменит|słynny z czegoś = славится чем-то', 'pierników': 'piernik|пряников|dopełniacz мн.ч.', 'poszliśmy': 'pójść|(мы) пошли', 'piernika': 'piernik|пряника|Muzeum Piernika = Музей пряника',
      'upiekliśmy': 'upiec|(мы) испекли', 'pierniki': 'piernik|пряники', 'według': 'według|по|według przepisu = по рецепту', 'przepisu': 'przepis|рецепта|dopełniacz', 'oczywiście': 'конечно', 'rodziny': 'rodzina|семьи|dopełniacz: dla rodziny',
      'niedzielę': 'niedziela|воскресенье|w niedzielę', 'wróciliśmy': 'wrócić|(мы) вернулись', 'zmęczeni': 'zmęczony|уставшие', 'zadowoleni': 'zadowolony|довольные', 'polecam': 'polecać|рекомендую',
      'toruń': 'Торунь (город)', 'każdemu': 'każdy|каждому|celownik', 'lubi': 'lubić|любит', 'historię': 'historia|историю|biernik', 'słodycze': 'сладости',
    },
    questions: [
      ch('Jak autorka i jej mąż pojechali do Torunia?', ['samochodem', 'pociągiem', 'autobusem'], 1, X('read', '«pojechaliśmy z mężem pociągiem do Torunia». Autobusem jechali tylko z dworca do Starego Miasta.')),
      tf('Bilety kupili na dworcu w kasie.', false, X('read', '«Bilety kupiliśmy wcześniej przez internet, więc nie musieliśmy stać w kolejce do kasy».')),
      ch('Kto urodził się w Toruniu?', ['Fryderyk Chopin', 'Mikołaj Kopernik', 'Maria Skłodowska-Curie'], 1, X('read', '«Toruń to miasto Mikołaja Kopernika… w domu, w którym się urodził».')),
      ch('Co robili w Muzeum Piernika?', ['jedli obiad', 'sami upiekli pierniki', 'oglądali film'], 1, X('read', '«Tam sami upiekliśmy pierniki według starego przepisu!»')),
      tf('Stare Miasto w Toruniu jest na liście UNESCO.', true, X('read', '«Całe Stare Miasto jest na liście UNESCO».')),
      ch('Kiedy wrócili do domu?', ['w sobotę rano', 'w niedzielę wieczorem', 'w poniedziałek'], 1, X('read', '«W niedzielę wieczorem wróciliśmy do domu».')),
    ],
  });

  A.push({
    id: 'a30', level: 'A2', after: 0, a2after: 9, lesson: 'm10', topic: 'Wakacje',
    title: 'Wakacje nad jeziorem',
    headline: 'Słońce, woda i rodzinne przygody',
    text: `Cześć Ania!

Wróciłam wczoraj z wakacji i od razu piszę do Ciebie. Byłam z rodziną dwa tygodnie na Kaszubach. Mieszkaliśmy w drewnianym domku nad jeziorem, blisko lasu. Domek był mały, ale bardzo wygodny.

Pogoda była prawie cały czas piękna. Było ciepło i słonecznie, tylko jeden dzień padał deszcz. Wieczorem było chłodniej, więc nosiliśmy swetry. Wtedy siedzieliśmy w domku, graliśmy w karty i czytaliśmy książki.

Codziennie pływaliśmy w jeziorze. Woda była czysta i niezbyt zimna. Mój brat nauczył się pływać kajakiem, a tata łowił ryby. Raz złowił dużą rybę i zrobiliśmy kolację przy ognisku. Byliśmy też w lesie na grzybach i jagodach. Mama zrobiła z jagód pyszne pierogi!

Pewnego dnia pojechaliśmy rowerami do małego miasteczka. Zjedliśmy tam lody i kupiliśmy pamiątki. Na rynku grała orkiestra i wszyscy tańczyli. Wieczorem oglądaliśmy zachód słońca nad jeziorem. Było cudownie!

A Ty? Gdzie byłaś na wakacjach? Napisz, jak było. Mam dla Ciebie małą pamiątkę z Kaszub.

Ściskam,
Ola`,
    gloss: {
      'cześć': 'привет', 'ania': 'Ania|Аня', 'wróciłam': 'wrócić|(я) вернулась', 'wakacji': 'wakacje|отпуска, каникул|dopełniacz: z wakacji', 'razu': 'raz|сразу|od razu = сразу', 'piszę': 'pisać|пишу',
      'ciebie': 'ty|тебе|do ciebie = тебе (кому пишу)', 'byłam': 'być|(я) была', 'rodziną': 'rodzina|семьёй|narzędnik', 'tygodnie': 'tydzień|недели|dwa tygodnie = две недели', 'kaszubach': 'Kaszuby|Кашубах (край у Гданьска)|miejscownik',
      'mieszkaliśmy': 'mieszkać|(мы) жили', 'drewnianym': 'drewniany|деревянном|miejscownik', 'domku': 'domek|домике|miejscownik', 'jeziorem': 'jezioro|озером|narzędnik: nad jeziorem = у озера', 'blisko': 'blisko|близко|+ dopełniacz',
      'lasu': 'las|леса|dopełniacz', 'domek': 'домик', 'był': 'być|был', 'mały': 'маленький', 'wygodny': 'удобный', 'pogoda': 'погода', 'była': 'być|была', 'cały': 'cały|всё (время)|весь', 'czas': 'время', 'piękna': 'piękny|прекрасная',
      'ciepło': 'тепло', 'słonecznie': 'солнечно', 'dzień': 'день', 'padał': 'padać|шёл (дождь)', 'deszcz': 'дождь', 'chłodniej': 'chłodno|прохладнее', 'nosiliśmy': 'nosić|(мы) носили', 'swetry': 'sweter|свитеры',
      'wtedy': 'тогда', 'siedzieliśmy': 'siedzieć|(мы) сидели', 'graliśmy': 'grać|(мы) играли|grać w karty = играть в карты', 'karty': 'karta|карты', 'czytaliśmy': 'czytać|(мы) читали', 'książki': 'książka|книги',
      'codziennie': 'каждый день', 'pływaliśmy': 'pływać|(мы) плавали', 'jeziorze': 'jezioro|озере|miejscownik', 'woda': 'вода', 'czysta': 'czysty|чистая', 'niezbyt': 'не очень', 'zimna': 'zimny|холодная',
      'brat': 'брат', 'nauczył': 'nauczyć się|научился', 'pływać': 'pływać|плавать|pływać kajakiem = плавать на байдарке', 'kajakiem': 'kajak|на байдарке|narzędnik', 'tata': 'папа', 'łowił': 'łowić|ловил',
      'ryby': 'ryba|рыбу|łowić ryby = рыбачить', 'raz': 'raz|однажды|раз', 'złowił': 'złowić|поймал', 'dużą': 'duży|большую|biernik ж.р.', 'rybę': 'ryba|рыбу|biernik', 'zrobiliśmy': 'zrobić|(мы) сделали, приготовили',
      'kolację': 'kolacja|ужин|biernik', 'ognisku': 'ognisko|костре|miejscownik: przy ognisku = у костра', 'lesie': 'las|лесу|miejscownik', 'grzybach': 'grzyb|грибах|na grzybach = за грибами',
      'jagodach': 'jagoda|ягодах (чернике)|na jagodach = за черникой', 'mama': 'мама', 'zrobiła': 'zrobić|сделала', 'jagód': 'jagoda|черники|dopełniacz мн.ч.', 'pyszne': 'pyszny|очень вкусные', 'pierogi': 'pierogi|вареники',
      'pewnego': 'pewien|одного|pewnego dnia = однажды', 'dnia': 'dzień|дня|dopełniacz', 'pojechaliśmy': 'pojechać|(мы) поехали', 'rowerami': 'rower|на велосипедах|narzędnik мн.ч.', 'małego': 'mały|маленького|dopełniacz',
      'miasteczka': 'miasteczko|городка|dopełniacz', 'zjedliśmy': 'zjeść|(мы) съели', 'lody': 'мороженое', 'kupiliśmy': 'kupić|(мы) купили', 'pamiątki': 'pamiątka|сувениры', 'rynku': 'rynek|площади|miejscownik: na rynku',
      'grała': 'grać|играла', 'orkiestra': 'оркестр', 'tańczyli': 'tańczyć|танцевали', 'wieczorem': 'вечером', 'oglądaliśmy': 'oglądać|(мы) смотрели', 'zachód': 'zachód|закат|zachód słońca = закат', 'słońca': 'słońce|солнца|dopełniacz',
      'cudownie': 'чудесно', 'ty': 'ты', 'byłaś': 'być|(ты) была', 'wakacjach': 'wakacje|отпуске, каникулах|miejscownik: na wakacjach', 'napisz': 'napisać|напиши|императив', 'jak': 'как',
      'małą': 'mały|маленький|biernik ж.р.', 'pamiątkę': 'pamiątka|сувенир|biernik', 'kaszub': 'Kaszuby|Кашуб|dopełniacz: z Kaszub', 'ściskam': 'ściskać|обнимаю (в конце письма)', 'ola': 'Ola|Оля',
    },
    questions: [
      ch('Gdzie Ola była na wakacjach?', ['w górach', 'na Kaszubach', 'nad morzem'], 1, X('read', '«Byłam z rodziną dwa tygodnie na Kaszubach».')),
      ch('Jak długo trwały wakacje?', ['tydzień', 'dwa tygodnie', 'miesiąc'], 1, X('read', '«dwa tygodnie na Kaszubach».')),
      tf('Przez całe wakacje padał deszcz.', false, X('read', '«Pogoda była prawie cały czas piękna… tylko jeden dzień padał deszcz».')),
      ch('Co robił tata?', ['pływał kajakiem', 'łowił ryby', 'zbierał jagody'], 1, X('read', '«a tata łowił ryby». Kajakiem pływał brat.')),
      ch('Z czego mama zrobiła pierogi?', ['z grzybów', 'z jagód', 'z ryby'], 1, X('read', '«Mama zrobiła z jagód pyszne pierogi!»')),
      tf('Ola ma pamiątkę dla Ani.', true, X('read', '«Mam dla Ciebie małą pamiątkę z Kaszub».')),
    ],
  });

  A.push({
    id: 'a31', level: 'A2', after: 0, a2after: 14, lesson: 'm15', topic: 'Czas wolny',
    title: 'Kino pod gwiazdami',
    headline: 'Seans na leżaku',
    text: `Latem w wielu polskich miastach można chodzić do kina pod gołym niebem. W naszym parku miejskim kino letnie działa w lipcu i w sierpniu. Filmy są w każdy piątek i sobotę. Pokaz zaczyna się o dziewiątej wieczorem, kiedy jest już ciemno. Wstęp jest wolny.

Ludzie siedzą na trawie albo na leżakach. Trzeba przyjść trochę wcześniej, bo leżaków nie ma dużo. Wiele osób przynosi koce, poduszki i coś do picia. Są też małe stoiska z popcornem i lemoniadą.

W zeszły piątek byłam tam pierwszy raz. Zaprosiła mnie koleżanka z pracy, Magda. Napisała SMS: «Idziesz w piątek do kina w parku? Grają polską komedię. Spotkajmy się o wpół do dziewiątej przy fontannie». Oczywiście się zgodziłam.

Film był bardzo śmieszny i wszyscy dużo się śmiali. Było ciepło, a nad nami świeciły gwiazdy. Tylko komary trochę przeszkadzały. Następnym razem na pewno wezmę ze sobą krem na komary i ciepły sweter, bo w nocy zrobiło się zimno.`,
    gloss: {
      'latem': 'летом', 'wielu': 'wiele|многих|miejscownik мн.ч.', 'polskich': 'polski|польских|miejscownik мн.ч.', 'miastach': 'miasto|городах|miejscownik мн.ч.', 'chodzić': 'ходить',
      'kina': 'kino|кино|dopełniacz: do kina = в кино', 'gołym': 'goły|открытым|pod gołym niebem = под открытым небом', 'niebem': 'niebo|небом|narzędnik', 'naszym': 'nasz|нашем|miejscownik', 'parku': 'park|парке|miejscownik',
      'miejskim': 'miejski|городском|miejscownik', 'kino': 'кино, кинотеатр', 'letnie': 'letni|летний', 'działa': 'działać|работает', 'lipcu': 'lipiec|июле|miejscownik', 'sierpniu': 'sierpień|августе|miejscownik',
      'filmy': 'film|фильмы', 'każdy': 'każdy|каждую (каждый)|w każdy piątek = каждую пятницу', 'piątek': 'piątek|пятницу|пятница', 'sobotę': 'sobota|субботу|biernik', 'pokaz': 'показ, сеанс', 'zaczyna': 'zaczynać się|начинается',
      'dziewiątej': 'dziewiąta|девять (часов)|o dziewiątej = в девять', 'ciemno': 'темно', 'wstęp': 'вход', 'wolny': 'wolny|бесплатный (свободный)|wstęp wolny = вход свободный', 'ludzie': 'люди', 'siedzą': 'siedzieć|сидят',
      'trawie': 'trawa|траве|miejscownik', 'leżakach': 'leżak|шезлонгах|miejscownik мн.ч.', 'przyjść': 'прийти', 'trochę': 'немного', 'wcześniej': 'wcześnie|раньше', 'leżaków': 'leżak|шезлонгов|dopełniacz мн.ч.',
      'osób': 'osoba|людей|dopełniacz мн.ч.', 'przynosi': 'przynosić|приносит', 'koce': 'koc|пледы', 'poduszki': 'poduszka|подушки', 'picia': 'picie|питьё|coś do picia = что-нибудь попить',
      'małe': 'mały|маленькие', 'stoiska': 'stoisko|ларьки, прилавки', 'popcornem': 'popcorn|попкорном|narzędnik', 'lemoniadą': 'lemoniada|лимонадом|narzędnik', 'zeszły': 'zeszły|прошлую (прошлый)|w zeszły piątek = в прошлую пятницу',
      'byłam': 'być|(я) была', 'pierwszy': 'pierwszy|первый|pierwszy raz = в первый раз', 'raz': 'раз', 'zaprosiła': 'zaprosić|пригласила', 'koleżanka': 'коллега, подруга', 'pracy': 'praca|работы|dopełniacz: z pracy',
      'magda': 'Magda|Магда', 'napisała': 'napisać|написала', 'sms': 'SMS|СМС', 'idziesz': 'iść|идёшь', 'grają': 'grać|показывают (фильм)|grają film = показывают фильм',
      'polską': 'polski|польскую|biernik ж.р.', 'komedię': 'komedia|комедию|biernik', 'spotkajmy': 'spotkać się|давайте встретимся|императив мн.ч.', 'wpół': 'wpół|половина|o wpół do dziewiątej = в 8:30',
      'fontannie': 'fontanna|фонтане|miejscownik: przy fontannie = у фонтана', 'oczywiście': 'конечно', 'zgodziłam': 'zgodzić się|(я) согласилась', 'film': 'фильм', 'śmieszny': 'смешной', 'wszyscy': 'все',
      'śmiali': 'śmiać się|смеялись', 'ciepło': 'тепло', 'nami': 'my|нами|narzędnik: nad nami = над нами', 'świeciły': 'świecić|светили', 'gwiazdy': 'gwiazda|звёзды', 'komary': 'komar|комары',
      'przeszkadzały': 'przeszkadzać|мешали', 'następnym': 'następny|следующим|następnym razem = в следующий раз', 'razem': 'raz|разом|następnym razem = в следующий раз', 'wezmę': 'wziąć|возьму',
      'sobą': 'siebie|собой|ze sobą = с собой', 'krem': 'крем', 'ciepły': 'тёплый', 'sweter': 'свитер', 'nocy': 'noc|ночь|w nocy = ночью', 'zrobiło': 'zrobić się|стало|zrobiło się zimno = стало холодно', 'zimno': 'холодно',
    },
    questions: [
      ch('Kiedy działa kino letnie w parku?', ['w czerwcu', 'w lipcu i w sierpniu', 'przez cały rok'], 1, X('read', '«kino letnie działa w lipcu i w sierpniu».')),
      ch('O której zaczyna się pokaz?', ['o siódmej', 'o wpół do dziewiątej', 'o dziewiątej wieczorem'], 2, X('read', '«Pokaz zaczyna się o dziewiątej wieczorem». O wpół do dziewiątej — встреча с Магдой, ловушка.')),
      tf('Za wstęp trzeba zapłacić.', false, X('read', '«Wstęp jest wolny» — wstęp wolny = вход бесплатный.')),
      ch('Gdzie autorka spotkała się z Magdą?', ['przy fontannie', 'przy kasie', 'w kawiarni'], 0, X('read', '«Spotkajmy się o wpół do dziewiątej przy fontannie».')),
      ch('Jaki film oglądały?', ['polską komedię', 'horror', 'film dla dzieci'], 0, X('read', '«Grają polską komedię».')),
      ch('Co autorka weźmie następnym razem?', ['koc i poduszkę', 'krem na komary i ciepły sweter', 'lemoniadę'], 1, X('read', '«wezmę ze sobą krem na komary i ciepły sweter».')),
    ],
  });

  A.push({
    id: 'a32', level: 'A2', after: 0, a2after: 17, lesson: 'm18', topic: 'Święta',
    title: 'Wielkanoc w Polsce',
    headline: 'Pisanki, koszyczek i mokry poniedziałek',
    text: `Wielkanoc to jedno z najważniejszych świąt w Polsce. Jest zawsze wiosną, w marcu albo w kwietniu, w niedzielę. Przygotowania zaczynają się kilka dni wcześniej. Ludzie sprzątają mieszkania, robią zakupy i pieką ciasta, na przykład mazurki i babki.

W sobotę przed Wielkanocą rodziny idą do kościoła ze święconką. To mały koszyk z jedzeniem: są w nim jajka, chleb, sól, kiełbasa i mały baranek z cukru albo z czekolady. Dzieci wcześniej malują jajka na różne kolory. Takie jajka to pisanki.

W niedzielę rano cała rodzina je uroczyste śniadanie. Najpierw ludzie dzielą się jajkiem ze święconki i składają sobie życzenia, na przykład: «Zdrowych, wesołych świąt!» albo «Smacznego jajka!». Na stole jest żurek z jajkiem i białą kiełbasą, sałatka jarzynowa i ciasta.

Poniedziałek to lany poniedziałek, czyli śmigus-dyngus. Tego dnia ludzie polewają się wodą. Dzieci i młodzież biegają z butelkami i pistoletami na wodę. Dawniej był to zwyczaj ze wsi, dziś bawią się tak też w miastach. Dlatego w poniedziałek lepiej nie zakładać nowych ubrań!`,
    gloss: {
      'wielkanoc': 'Пасха', 'jedno': 'jeden|один|jedno z = один из', 'najważniejszych': 'najważniejszy|самых важных|dopełniacz мн.ч.', 'świąt': 'święto|праздников|dopełniacz мн.ч.', 'zawsze': 'всегда',
      'wiosną': 'весной', 'marcu': 'marzec|марте|miejscownik', 'kwietniu': 'kwiecień|апреле|miejscownik', 'niedzielę': 'niedziela|воскресенье|biernik: w niedzielę', 'przygotowania': 'przygotowanie|приготовления',
      'zaczynają': 'zaczynać się|начинаются', 'dni': 'dzień|дней|dopełniacz мн.ч.', 'wcześniej': 'wcześnie|раньше', 'sprzątają': 'sprzątać|убирают', 'mieszkania': 'mieszkanie|квартиры', 'robią': 'robić|делают',
      'zakupy': 'покупки', 'pieką': 'piec|пекут', 'ciasta': 'ciasto|пироги, торты', 'przykład': 'przykład|пример|na przykład = например', 'mazurki': 'mazurek|мазурки (плоские пасхальные пироги)',
      'babki': 'babka|бабки (пасхальные кексы)', 'sobotę': 'sobota|субботу|w sobotę = в субботу', 'wielkanocą': 'Wielkanoc|Пасхой|narzędnik: przed Wielkanocą', 'rodziny': 'rodzina|семьи', 'idą': 'iść|идут',
      'kościoła': 'kościół|церковь|dopełniacz: do kościoła', 'święconką': 'święconka|освящённой корзинкой|narzędnik', 'mały': 'маленький', 'koszyk': 'корзинка', 'jedzeniem': 'jedzenie|едой|narzędnik',
      'nim': 'on|нём|miejscownik: w nim = в ней (корзинке)', 'chleb': 'хлеб', 'sól': 'соль', 'kiełbasa': 'колбаса', 'baranek': 'барашек', 'cukru': 'cukier|сахара|dopełniacz',
      'czekolady': 'czekolada|шоколада|dopełniacz', 'dzieci': 'дети', 'malują': 'malować|раскрашивают|malować jajka = красить яйца', 'różne': 'różny|разные', 'kolory': 'kolor|цвета', 'takie': 'taki|такие',
      'pisanki': 'pisanka|расписные пасхальные яйца', 'rano': 'утром', 'cała': 'cały|вся', 'rodzina': 'семья', 'je': 'jeść|ест', 'uroczyste': 'uroczysty|праздничный', 'śniadanie': 'завтрак',
      'najpierw': 'сначала', 'ludzie': 'люди', 'dzielą': 'dzielić się|делятся', 'jajkiem': 'jajko|яйцом|narzędnik', 'święconki': 'święconka|корзинки (освящённой)|dopełniacz', 'składają': 'składać|приносят|składać życzenia = поздравлять',
      'życzenia': 'życzenie|пожелания, поздравления', 'zdrowych': 'zdrowy|здоровых|Zdrowych, wesołych świąt! = Здоровых, весёлых праздников!', 'wesołych': 'wesoły|весёлых', 'smacznego': 'smaczny|вкусного|Smacznego jajka! = Вкусного яичка! (пасхальное пожелание)',
      'jajka': 'jajko|яйца; яичка', 'stole': 'stół|столе|miejscownik: na stole', 'żurek': 'журек (суп на закваске)', 'białą': 'biały|белой|narzędnik ж.р.', 'kiełbasą': 'kiełbasa|колбасой|narzędnik',
      'sałatka': 'салат', 'jarzynowa': 'jarzynowy|овощной|sałatka jarzynowa = овощной салат (как оливье)', 'poniedziałek': 'понедельник', 'lany': 'lany|«обливной»|lany poniedziałek = обливной понедельник',
      'czyli': 'то есть', 'śmigus-dyngus': 'смигус-дынгус (обливание водой в пасхальный понедельник)', 'tego': 'ten|этого|tego dnia = в этот день', 'dnia': 'dzień|дня', 'polewają': 'polewać|обливают|polewać się = обливать друг друга',
      'wodą': 'woda|водой|narzędnik', 'młodzież': 'молодёжь', 'biegają': 'biegać|бегают', 'butelkami': 'butelka|бутылками|narzędnik мн.ч.', 'pistoletami': 'pistolet|пистолетами|narzędnik мн.ч.: pistolety na wodę = водяные пистолеты',
      'wodę': 'woda|воду|biernik', 'dawniej': 'раньше, в старину', 'był': 'być|был', 'zwyczaj': 'обычай', 'wsi': 'wieś|деревни|dopełniacz: ze wsi', 'dziś': 'сегодня', 'bawią': 'bawić się|играют, развлекаются',
      'miastach': 'miasto|городах|miejscownik мн.ч.', 'dlatego': 'поэтому', 'lepiej': 'лучше', 'zakładać': 'надевать', 'nowych': 'nowy|новых|dopełniacz мн.ч.', 'ubrań': 'ubranie|одежды|dopełniacz мн.ч.',
    },
    questions: [
      ch('Kiedy jest Wielkanoc?', ['zimą', 'wiosną', 'latem'], 1, X('read', '«Jest zawsze wiosną, w marcu albo w kwietniu».')),
      ch('Co to jest święconka?', ['ciasto', 'koszyk z jedzeniem', 'kościół'], 1, X('read', '«To mały koszyk z jedzeniem» — объяснение сразу после слова.')),
      ch('Co to są pisanki?', ['kolorowe jajka', 'ciasta', 'życzenia'], 0, X('read', '«Dzieci wcześniej malują jajka na różne kolory. Takie jajka to pisanki»')),
      tf('W niedzielę rano rodzina je uroczystą kolację.', false, X('read', '«W niedzielę rano cała rodzina je uroczyste śniadanie» — śniadanie = завтрак.')),
      ch('Co ludzie robią w lany poniedziałek?', ['pieką ciasta', 'polewają się wodą', 'idą do kościoła ze święconką'], 1, X('read', '«Tego dnia ludzie polewają się wodą». Со święconką идут в субботу.')),
      tf('Śmigus-dyngus to dziś zwyczaj tylko na wsi.', false, X('read', '«Dawniej był to zwyczaj ze wsi, dziś bawią się tak też w miastach».')),
    ],
  });

  // ---------------------------------------------------------------- A2: ещё 12 статей — к урокам курса A2 без своей статьи
  // ===================================================================
  A.push({
    id: 'a33', level: 'A2', after: 0, a2after: 0, lesson: 'm01', topic: 'Ludzie',
    title: 'Nowa osoba w grupie',
    headline: 'Lekarka z Kijowa, która kocha góry',
    text: `Cześć! Mam na imię Olena i jestem nowa w grupie. Mam trzydzieści dwa lata. Pochodzę z Ukrainy, z Kijowa, ale od dwóch lat mieszkam w Polsce, w Lublinie. Mieszkam z mężem i synem w małym mieszkaniu blisko centrum.

Z zawodu jestem lekarką. W Ukrainie pracowałam w szpitalu, a teraz pracuję w przychodni jako pielęgniarka, bo muszę jeszcze zdać egzamin z polskiego. Dlatego uczę się na tym kursie. Mój mąż, Andrij, jest informatykiem i pracuje w dużej firmie. Nasz syn Maksym ma siedem lat i chodzi do polskiej szkoły. On mówi po polsku lepiej niż ja!

W wolnym czasie lubię chodzić po górach i czytać kryminały. Latem jeździmy w Tatry, a zimą jeździmy na nartach. Chętnie gotuję, szczególnie barszcz i pierogi. Nie lubię zimna i deszczu.

Polski jest dla mnie trudny, ale bardzo ładny. Najtrudniejsze są końcówki i wymowa. Mam nadzieję, że w tej grupie poznam nowych przyjaciół. Do zobaczenia na zajęciach!`,
    gloss: {
      'cześć': 'привет', 'mam': 'mieć|имею|mam na imię = меня зовут', 'imię': 'имя', 'olena': 'Олена (имя)', 'nowa': 'nowy|новая', 'grupie': 'grupa|группе|miejscownik',
      'trzydzieści': 'тридцать', 'dwa': 'два', 'lata': 'rok|года|dwa lata = два года', 'pochodzę': 'pochodzić|происхожу, я родом', 'ukrainy': 'Ukraina|Украины|dopełniacz: z Ukrainy',
      'kijowa': 'Kijów|Киева|dopełniacz', 'dwóch': 'dwa|двух|od dwóch lat = уже два года', 'lat': 'rok|лет', 'mieszkam': 'mieszkać|живу', 'polsce': 'Polska|Польше|miejscownik', 'lublinie': 'Lublin|Люблине|miejscownik',
      'mężem': 'mąż|мужем|narzędnik', 'synem': 'syn|сыном|narzędnik', 'małym': 'mały|маленькой|miejscownik', 'mieszkaniu': 'mieszkanie|квартире|miejscownik', 'blisko': 'близко', 'centrum': 'центр',
      'zawodu': 'zawód|профессии|z zawodu = по профессии', 'lekarką': 'lekarka|врачом|narzędnik', 'ukrainie': 'Ukraina|Украине|miejscownik', 'pracowałam': 'pracować|работала', 'szpitalu': 'szpital|больнице|miejscownik',
      'pracuję': 'pracować|работаю', 'przychodni': 'przychodnia|поликлинике|miejscownik', 'jako': 'как, в качестве', 'pielęgniarka': 'медсестра', 'muszę': 'musieć|должна', 'zdać': 'сдать', 'egzamin': 'экзамен',
      'polskiego': 'polski|польского (языка)|dopełniacz', 'dlatego': 'поэтому', 'uczę': 'uczyć się|учусь', 'kursie': 'kurs|курсе|miejscownik', 'mąż': 'муж', 'andrij': 'Андрий (имя)', 'informatykiem': 'informatyk|программистом|narzędnik',
      'pracuje': 'pracować|работает', 'dużej': 'duży|большой|miejscownik ж.р.', 'firmie': 'firma|фирме|miejscownik', 'nasz': 'наш', 'syn': 'сын', 'maksym': 'Максим (имя)', 'siedem': 'семь', 'chodzi': 'chodzić|ходит',
      'polskiej': 'polski|польскую|dopełniacz: do polskiej szkoły', 'szkoły': 'szkoła|школы|dopełniacz: do szkoły', 'mówi': 'mówić|говорит', 'polsku': 'po polsku = по-польски', 'lepiej': 'лучше', 'niż': 'чем',
      'wolnym': 'wolny|свободное|w wolnym czasie = в свободное время', 'czasie': 'czas|время|miejscownik', 'lubię': 'lubić|люблю', 'chodzić': 'chodzić|ходить|chodzić po górach = ходить в походы по горам', 'górach': 'góra|горам|miejscownik мн.ч.',
      'czytać': 'читать', 'kryminały': 'kryminał|детективы', 'latem': 'летом', 'jeździmy': 'jeździć|ездим', 'tatry': 'Tatry|Татры (горы)', 'zimą': 'зимой', 'nartach': 'narty|лыжах|jeździć na nartach = кататься на лыжах',
      'chętnie': 'охотно', 'gotuję': 'gotować|готовлю', 'szczególnie': 'особенно', 'barszcz': 'борщ', 'pierogi': 'вареники', 'zimna': 'zimno|холода|dopełniacz после отрицания', 'deszczu': 'deszcz|дождя|dopełniacz после отрицания',
      'polski': 'польский (язык)', 'trudny': 'трудный', 'ładny': 'красивый', 'najtrudniejsze': 'najtrudniejszy|самые трудные', 'końcówki': 'końcówka|окончания', 'wymowa': 'произношение',
      'nadzieję': 'nadzieja|надежду|mam nadzieję = надеюсь', 'tej': 'ten|этой', 'poznam': 'poznać|познакомлюсь с, узнаю', 'nowych': 'nowy|новых|biernik мн.ч.', 'przyjaciół': 'przyjaciel|друзей|biernik мн.ч.',
      'zobaczenia': 'do zobaczenia = до встречи', 'zajęciach': 'zajęcia|занятиях|miejscownik',
    },
    questions: [
      ch('Skąd pochodzi Olena?', ['z Polski', 'z Ukrainy', 'z Litwy'], 1, X('read', '«Pochodzę z Ukrainy, z Kijowa».')),
      tf('Olena mieszka w Polsce od dwóch lat.', true, X('read', '«od dwóch lat mieszkam w Polsce» — od dwóch lat = уже два года.')),
      ch('Gdzie teraz pracuje Olena?', ['w szpitalu', 'w szkole', 'w przychodni'], 2, X('read', '«teraz pracuję w przychodni jako pielęgniarka». В больнице она работала в Украине.')),
      tf('Mąż Oleny jest lekarzem.', false, X('read', '«Mój mąż, Andrij, jest informatykiem» — врач по профессии сама Олена.')),
      ch('Kto w rodzinie mówi po polsku najlepiej?', ['syn', 'mąż', 'Olena'], 0, X('read', 'О сыне: «On mówi po polsku lepiej niż ja!»')),
      tf('Olena lubi deszcz.', false, X('read', '«Nie lubię zimna i deszczu».')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a34', level: 'A2', after: 0, a2after: 3, lesson: 'm04', topic: 'Zakupy',
    title: 'Lista zakupów na urodziny',
    headline: 'Supermarket, drogeria i jedna zapomniana rzecz',
    text: `W piątek wieczorem Marta pisze listę zakupów. W sobotę ma urodziny i zaprasza do domu ośmiu przyjaciół. Na liście jest dużo rzeczy: kilogram pomidorów, dwa ogórki, pół kilo sera, dziesięć bułek, butelka oliwy, sześć butelek soku i duży tort.

W sobotę rano Marta idzie do supermarketu. Najpierw bierze koszyk, potem szuka warzyw. Kupuje też ogórki i bułki. Pomidory kosztują dziewięć złotych za kilogram. To drogo, ale są bardzo ładne. Sera nie ma, więc Marta kupuje ser w innym sklepie obok. Tortu też nie kupuje, bo w supermarkecie są tylko małe ciasta. Zamawia tort w cukierni na ulicy Długiej.

Potem Marta idzie jeszcze do drogerii. Kupuje szampon, pastę do zębów i świeczki na tort. Przy kasie płaci kartą. Wszystkie zakupy kosztują sto czterdzieści złotych.

W domu Marta widzi, że zapomniała o jednej rzeczy: o chlebie! Na szczęście piekarnia jest blisko i jest otwarta do czternastej. Marta szybko bierze torbę i znowu wychodzi z domu. Wieczorem wszystko jest gotowe.`,
    gloss: {
      'piątek': 'piątek|пятница|w piątek = в пятницу', 'wieczorem': 'вечером', 'marta': 'Марта (имя)', 'pisze': 'pisać|пишет', 'listę': 'lista|список|biernik', 'zakupów': 'zakupy|покупок|dopełniacz',
      'sobotę': 'sobota|субботу|w sobotę = в субботу', 'ma': 'mieć|имеет|ma urodziny = у неё день рождения', 'urodziny': 'день рождения', 'zaprasza': 'zapraszać|приглашает', 'domu': 'dom|дом|dopełniacz: do domu',
      'ośmiu': 'osiem|восемь|мужско-личная форма', 'przyjaciół': 'przyjaciel|друзей|biernik мн.ч.', 'liście': 'lista|списке|miejscownik', 'dużo': 'много',
      'kilogram': 'килограмм', 'pomidorów': 'pomidor|помидоров|dopełniacz мн.ч.', 'dwa': 'два', 'ogórki': 'ogórek|огурцы', 'pół': 'пол-, половина', 'kilo': 'кило', 'sera': 'ser|сыра|dopełniacz',
      'dziesięć': 'десять', 'bułek': 'bułka|булочек|dopełniacz мн.ч.', 'butelka': 'бутылка', 'oliwy': 'oliwa|оливкового масла|dopełniacz', 'sześć': 'шесть', 'butelek': 'butelka|бутылок|dopełniacz мн.ч.',
      'soku': 'sok|сока|dopełniacz', 'duży': 'большой', 'tort': 'торт', 'rano': 'утром', 'idzie': 'iść|идёт', 'supermarketu': 'supermarket|супермаркет|dopełniacz: do supermarketu', 'najpierw': 'сначала',
      'bierze': 'brać|берёт', 'koszyk': 'корзинка', 'potem': 'потом', 'szuka': 'szukać|ищет', 'warzyw': 'warzywo|овощей|dopełniacz мн.ч.', 'pomidory': 'pomidor|помидоры', 'kosztują': 'kosztować|стоят',
      'dziewięć': 'девять', 'złotych': 'złoty|злотых|dopełniacz мн.ч.', 'drogo': 'дорого', 'ładne': 'ładny|красивые', 'więc': 'так что, поэтому', 'kupuje': 'kupować|покупает', 'ser': 'сыр',
      'innym': 'inny|другом|miejscownik', 'sklepie': 'sklep|магазине|miejscownik', 'obok': 'рядом', 'tortu': 'tort|торта|dopełniacz после отрицания', 'supermarkecie': 'supermarket|супермаркете|miejscownik',
      'tylko': 'только', 'małe': 'mały|маленькие', 'ciasta': 'ciasto|пирожные, пироги', 'zamawia': 'zamawiać|заказывает', 'cukierni': 'cukiernia|кондитерской|miejscownik', 'ulicy': 'ulica|улице|miejscownik',
      'długiej': 'długi|Длинной (название улицы)|miejscownik', 'jeszcze': 'ещё', 'drogerii': 'drogeria|магазин бытовой химии и косметики|dopełniacz: do drogerii', 'szampon': 'шампунь', 'pastę': 'pasta|пасту|biernik',
      'zębów': 'ząb|зубов|pasta do zębów = зубная паста', 'świeczki': 'świeczka|свечки', 'kasie': 'kasa|кассе|miejscownik: przy kasie', 'płaci': 'płacić|платит', 'kartą': 'karta|картой|narzędnik',
      'wszystkie': 'wszystek|все', 'zakupy': 'покупки', 'sto': 'сто', 'czterdzieści': 'сорок', 'widzi': 'widzieć|видит', 'zapomniała': 'zapomnieć|забыла|zapomnieć o czymś = забыть о чём-то',
      'jednej': 'jeden|одной|miejscownik ж.р.', 'rzeczy': 'rzecz|вещи; вещей', 'chlebie': 'chleb|хлебе|miejscownik', 'szczęście': 'na szczęście = к счастью', 'piekarnia': 'пекарня', 'blisko': 'близко',
      'otwarta': 'otwarty|открыта', 'czternastej': 'czternasta|четырнадцати (часов)|do czternastej = до 14:00', 'szybko': 'быстро', 'torbę': 'torba|сумку|biernik', 'znowu': 'снова', 'wychodzi': 'wychodzić|выходит', 'też': 'тоже', 'bułki': 'bułka|булочки', 'wszystko': 'всё', 'gotowe': 'gotowy|готово',
    },
    questions: [
      ch('Ilu przyjaciół zaprasza Marta?', ['sześciu', 'ośmiu', 'dziesięciu'], 1, X('read', '«zaprasza do domu ośmiu przyjaciół» — ośmiu: мужско-личная форма числа osiem.')),
      tf('Pomidory w supermarkecie są tanie.', false, X('read', '«Pomidory kosztują dziewięć złotych za kilogram. To drogo».')),
      ch('Gdzie Marta kupuje ser?', ['w supermarkecie', 'w drogerii', 'w innym sklepie obok'], 2, X('read', '«Sera nie ma, więc Marta kupuje ser w innym sklepie obok».')),
      ch('Dlaczego Marta nie kupuje tortu w supermarkecie?', ['bo są tam tylko małe ciasta', 'bo tort jest za drogi', 'bo nie ma pieniędzy'], 0, X('read', '«Tortu też nie kupuje, bo w supermarkecie są tylko małe ciasta».')),
      tf('Marta płaci przy kasie gotówką.', false, X('read', '«Przy kasie płaci kartą» — kartą = картой, gotówką = наличными.')),
      ch('O czym zapomniała Marta?', ['o soku', 'o świeczkach', 'o chlebie'], 2, X('read', '«zapomniała o jednej rzeczy: o chlebie!»')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a35', level: 'A2', after: 0, a2after: 6, lesson: 'm07', topic: 'Miasto',
    title: 'Jak dojść do nas z dworca',
    headline: 'Wiadomość z instrukcją dla gościa',
    text: `Cześć Tomek! Bardzo się cieszę, że przyjeżdżasz w sobotę! Niestety, nie mogę odebrać cię z dworca, bo do czternastej jestem w pracy. Ale nasz dom jest niedaleko i łatwo do nas dojść. To tylko piętnaście minut pieszo. Na pewno sobie poradzisz.

Kiedy wysiądziesz z pociągu, idź schodami w górę i wyjdź z dworca na ulicę Głogowską. Potem skręć w lewo i idź prosto do skrzyżowania. Na rogu jest duża apteka. Tam przejdź przez ulicę i skręć w prawo, w ulicę Kolejową.

Idź prosto około pięciu minut. Po lewej stronie zobaczysz park, a po prawej stronie szkołę. Nasz blok jest za szkołą, obok małego sklepu spożywczego. To numer dwanaście, mieszkanie numer siedem, na trzecim piętrze. Wejście jest od strony parku. Niestety, w bloku nie ma windy!

Klucz jest u sąsiadki, pani Marii, w mieszkaniu numer sześć. Ona wie, że przyjedziesz. Ma też dla ciebie mapę miasta. Jeśli się zgubisz, zadzwoń do mnie albo zapytaj kogoś na ulicy. Do zobaczenia! Kasia`,
    gloss: {
      'cześć': 'привет', 'tomek': 'Томек (имя)', 'cieszę': 'cieszyć się|радуюсь', 'przyjeżdżasz': 'przyjeżdżać|приезжаешь', 'sobotę': 'sobota|субботу|w sobotę = в субботу', 'niestety': 'к сожалению',
      'mogę': 'móc|могу', 'odebrać': 'забрать, встретить', 'cię': 'ty|тебя', 'dworca': 'dworzec|вокзала|dopełniacz', 'czternastej': 'czternasta|14 часов|do czternastej = до 14:00', 'pracy': 'praca|работе|miejscownik: w pracy',
      'nasz': 'наш', 'dom': 'дом', 'niedaleko': 'недалеко', 'łatwo': 'легко', 'nas': 'my|нам, к нам|do nas = к нам', 'dojść': 'дойти', 'piętnaście': 'пятнадцать', 'minut': 'minuta|минут|dopełniacz мн.ч.', 'pieszo': 'пешком',
      'wysiądziesz': 'wysiąść|выйдешь (из транспорта)|будущее время', 'pociągu': 'pociąg|поезда|dopełniacz', 'idź': 'iść|иди|повелительное', 'schodami': 'schody|по лестнице|narzędnik', 'górę': 'góra|верх|w górę = вверх',
      'wyjdź': 'wyjść|выйди|повелительное', 'ulicę': 'ulica|улицу|biernik', 'głogowską': 'Głogowska|Глоговскую (название улицы)|biernik', 'potem': 'потом', 'skręć': 'skręcić|поверни|повелительное', 'lewo': 'w lewo = налево',
      'prosto': 'прямо', 'skrzyżowania': 'skrzyżowanie|перекрёстка|dopełniacz: do skrzyżowania', 'rogu': 'róg|углу|miejscownik: na rogu', 'duża': 'duży|большая', 'apteka': 'аптека', 'tam': 'там',
      'przejdź': 'przejść|перейди|повелительное', 'przez': 'через', 'prawo': 'w prawo = направо', 'kolejową': 'Kolejowa|Железнодорожную (название улицы)|biernik', 'około': 'около', 'pięciu': 'pięć|пяти|dopełniacz',
      'lewej': 'lewy|левой|po lewej stronie = слева', 'stronie': 'strona|стороне|miejscownik', 'zobaczysz': 'zobaczyć|увидишь', 'park': 'парк', 'prawej': 'prawy|правой|po prawej stronie = справа', 'szkołę': 'szkoła|школу|biernik',
      'blok': 'многоэтажный дом', 'szkołą': 'szkoła|школой|narzędnik: za szkołą', 'obok': 'рядом', 'małego': 'mały|маленького|dopełniacz', 'sklepu': 'sklep|магазина|dopełniacz', 'spożywczego': 'spożywczy|продуктового|dopełniacz',
      'numer': 'номер', 'dwanaście': 'двенадцать', 'mieszkanie': 'квартира', 'siedem': 'семь', 'trzecim': 'trzeci|третьем|miejscownik', 'piętrze': 'piętro|этаже|miejscownik', 'bloku': 'blok|доме|miejscownik',
      'windy': 'winda|лифта|dopełniacz после отрицания', 'klucz': 'ключ', 'sąsiadki': 'sąsiadka|соседки|dopełniacz: u sąsiadki', 'pani': 'пани', 'marii': 'Maria|Марии|dopełniacz', 'mieszkaniu': 'mieszkanie|квартире|miejscownik',
      'sześć': 'шесть', 'wie': 'wiedzieć|знает', 'przyjedziesz': 'przyjechać|приедешь', 'jeśli': 'если', 'zgubisz': 'zgubić się|заблудишься', 'zadzwoń': 'zadzwonić|позвони|повелительное', 'mnie': 'ja|мне|do mnie = мне',
      'albo': 'или', 'zapytaj': 'zapytać|спроси|повелительное', 'kogoś': 'ktoś|кого-нибудь|biernik', 'ulicy': 'ulica|улице|miejscownik', 'zobaczenia': 'do zobaczenia = до встречи', 'kasia': 'Кася (имя)', 'pewno': 'na pewno = наверняка', 'sobie': 'się|себе|poradzić sobie = справиться', 'poradzisz': 'poradzić sobie|справишься', 'wejście': 'вход', 'strony': 'strona|стороны|od strony parku = со стороны парка', 'parku': 'park|парка|dopełniacz', 'ma': 'mieć|имеет, у неё есть', 'też': 'тоже', 'ciebie': 'ty|тебя|dla ciebie = для тебя', 'mapę': 'mapa|карту|biernik', 'miasta': 'miasto|города|dopełniacz',
    },
    questions: [
      tf('Kasia odbierze Tomka z dworca.', false, X('read', '«nie mogę odebrać cię z dworca, bo do czternastej jestem w pracy».')),
      ch('Ile minut idzie się z dworca do domu Kasi?', ['pięć', 'piętnaście', 'czternaście'], 1, X('read', '«To tylko piętnaście minut pieszo».')),
      ch('Co jest na rogu przy skrzyżowaniu?', ['apteka', 'park', 'sklep spożywczy'], 0, X('read', '«Na rogu jest duża apteka».')),
      ch('Gdzie jest blok Kasi?', ['przed parkiem', 'obok apteki', 'za szkołą'], 2, X('read', '«Nasz blok jest za szkołą, obok małego sklepu spożywczego»')),
      tf('W bloku Kasi jest winda.', false, X('read', '«Niestety, w bloku nie ma windy!»')),
      ch('U kogo jest klucz do mieszkania?', ['u Kasi w pracy', 'u sąsiadki', 'w sklepie'], 1, X('read', '«Klucz jest u sąsiadki, pani Marii»')),
    ],
  });

  // ===================================================================
  A.push({
    id: 'a36', level: 'A2', after: 0, a2after: 8, lesson: 'm09', topic: 'Weekend',
    title: 'Weekend u rodziców na wsi',
    headline: 'Dwa dni bez telefonu i komputera',
    text: `W piątek po pracy pojechałem z żoną i dziećmi do moich rodziców na wieś. Jechaliśmy samochodem prawie trzy godziny, bo na autostradzie był duży korek. Byliśmy na miejscu dopiero o dziewiątej wieczorem.

W sobotę rano tata obudził nas o siódmej. Razem zrobiliśmy śniadanie, a potem poszliśmy do lasu na grzyby. Dzieci znalazły dużo grzybów, a ja tylko trzy! Po południu mama upiekła szarlotkę, a my pracowaliśmy w ogrodzie. Wieczorem siedzieliśmy przy ognisku i śpiewaliśmy piosenki.

W niedzielę padał deszcz, więc zostaliśmy w domu. Graliśmy w karty i oglądaliśmy stare zdjęcia. Moja córka pierwszy raz zobaczyła, jak wyglądałem, kiedy miałem dziesięć lat. Bardzo się śmiała! Potem tata opowiadał nam historie z dzieciństwa.

Wróciliśmy do domu w niedzielę wieczorem. Przez cały weekend nie używaliśmy telefonów ani komputera, bo na wsi nie było internetu. Na początku dzieci były trochę złe, ale potem nikt o tym nie myślał. Było naprawdę wspaniale. W przyszłym miesiącu chcemy pojechać tam znowu.`,
    gloss: {
      'piątek': 'piątek|пятница|w piątek = в пятницу', 'pracy': 'praca|работы|po pracy = после работы', 'pojechałem': 'pojechać|поехал', 'żoną': 'żona|женой|narzędnik', 'dziećmi': 'dzieci|детьми|narzędnik',
      'moich': 'mój|моих|dopełniacz мн.ч.', 'rodziców': 'rodzice|родителей|dopełniacz: do rodziców', 'wieś': 'wieś|деревня|na wieś = в деревню', 'jechaliśmy': 'jechać|ехали', 'samochodem': 'samochód|на машине|narzędnik',
      'prawie': 'почти', 'trzy': 'три', 'godziny': 'godzina|часа', 'autostradzie': 'autostrada|автостраде|miejscownik', 'był': 'być|был', 'duży': 'большой', 'korek': 'пробка', 'byliśmy': 'być|были',
      'miejscu': 'miejsce|месте|na miejscu = на месте', 'dopiero': 'только (лишь)', 'dziewiątej': 'dziewiąta|девять (часов)|o dziewiątej = в девять', 'wieczorem': 'вечером', 'sobotę': 'sobota|субботу|w sobotę = в субботу',
      'rano': 'утром', 'tata': 'папа', 'obudził': 'obudzić|разбудил', 'nas': 'my|нас', 'siódmej': 'siódma|семь (часов)|o siódmej = в семь', 'razem': 'вместе', 'zrobiliśmy': 'zrobić|сделали, приготовили', 'śniadanie': 'завтрак',
      'potem': 'потом', 'poszliśmy': 'pójść|пошли', 'lasu': 'las|лес|dopełniacz: do lasu', 'grzyby': 'grzyb|грибы|iść na grzyby = идти за грибами', 'dzieci': 'дети', 'znalazły': 'znaleźć|нашли|форма -ły (не мужско-личная)',
      'dużo': 'много', 'grzybów': 'grzyb|грибов|dopełniacz мн.ч.', 'tylko': 'только', 'południu': 'południe|полдень|po południu = после обеда', 'mama': 'мама', 'upiekła': 'upiec|испекла', 'szarlotkę': 'szarlotka|шарлотку (яблочный пирог)|biernik',
      'pracowaliśmy': 'pracować|работали', 'ogrodzie': 'ogród|саду|miejscownik', 'siedzieliśmy': 'siedzieć|сидели', 'ognisku': 'ognisko|костра|miejscownik: przy ognisku = у костра', 'śpiewaliśmy': 'śpiewać|пели', 'piosenki': 'piosenka|песни',
      'niedzielę': 'niedziela|воскресенье|w niedzielę = в воскресенье', 'padał': 'padać|шёл (дождь)', 'deszcz': 'дождь', 'więc': 'поэтому', 'zostaliśmy': 'zostać|остались', 'domu': 'dom|доме; дом', 'graliśmy': 'grać|играли|grać w karty = играть в карты',
      'karty': 'karta|карты', 'oglądaliśmy': 'oglądać|смотрели', 'stare': 'stary|старые', 'zdjęcia': 'zdjęcie|фотографии', 'moja': 'mój|моя', 'córka': 'дочь', 'pierwszy': 'pierwszy|первый|pierwszy raz = впервые', 'raz': 'раз',
      'zobaczyła': 'zobaczyć|увидела', 'wyglądałem': 'wyglądać|выглядел', 'miałem': 'mieć|имел|miałem dziesięć lat = мне было десять лет', 'dziesięć': 'десять', 'lat': 'rok|лет', 'śmiała': 'śmiać się|смеялась',
      'wróciliśmy': 'wrócić|вернулись', 'przez': 'przez|в течение|przez cały weekend = весь уикенд', 'cały': 'весь', 'weekend': 'выходные', 'używaliśmy': 'używać|пользовались', 'telefonów': 'telefon|телефонами|dopełniacz после отрицания',
      'ani': 'ни', 'komputera': 'komputer|компьютером|dopełniacz после отрицания', 'wsi': 'wieś|деревне|miejscownik: na wsi', 'było': 'być|было', 'internetu': 'internet|интернета|dopełniacz после отрицания',
      'początku': 'początek|начале|na początku = вначале', 'były': 'być|были|форма -ły', 'trochę': 'немного', 'złe': 'zły|злые, недовольные', 'nikt': 'никто', 'tym': 'to|этом|o tym = об этом', 'myślał': 'myśleć|думал',
      'naprawdę': 'действительно', 'wspaniale': 'замечательно', 'opowiadał': 'opowiadać|рассказывал', 'nam': 'my|нам', 'historie': 'historia|истории', 'dzieciństwa': 'dzieciństwo|детства|dopełniacz', 'przyszłym': 'przyszły|следующем|miejscownik', 'miesiącu': 'miesiąc|месяце|miejscownik', 'chcemy': 'chcieć|хотим', 'pojechać': 'поехать', 'tam': 'туда', 'znowu': 'снова',
    },
    questions: [
      ch('Dlaczego podróż trwała prawie trzy godziny?', ['bo padał deszcz', 'bo na autostradzie był korek', 'bo samochód się zepsuł'], 1, X('read', '«Jechaliśmy samochodem prawie trzy godziny, bo na autostradzie był duży korek»')),
      tf('W sobotę rodzina wstała o siódmej.', true, X('read', '«W sobotę rano tata obudził nas o siódmej».')),
      ch('Kto znalazł najwięcej grzybów?', ['narrator', 'tata', 'dzieci'], 2, X('read', '«Dzieci znalazły dużo grzybów, a ja tylko trzy!»')),
      ch('Co rodzina robiła w niedzielę?', ['pracowała w ogrodzie', 'grała w karty i oglądała zdjęcia', 'zbierała grzyby w lesie'], 1, X('read', '«W niedzielę padał deszcz, więc zostaliśmy w domu. Graliśmy w karty i oglądaliśmy stare zdjęcia».')),
      tf('Córka już wcześniej widziała stare zdjęcia taty.', false, X('read', '«Moja córka pierwszy raz zobaczyła, jak wyglądałem» — pierwszy raz = впервые.')),
      tf('Na wsi był internet, ale nikt go nie używał.', false, X('read', '«na wsi nie było internetu».')),
    ],
  });

  A.push({
    id: 'a37', level: 'A2', after: 0, a2after: 10, lesson: 'm11', topic: 'Plany',
    title: 'Co będzie po kursie?',
    headline: 'Nowy rok, nowe plany Marty',
    text: `Marta ma dwadzieścia osiem lat i od roku mieszka w Gdańsku. Pracuje w hotelu na recepcji. W czerwcu skończy kurs polskiego i już ma dużo planów.

Najpierw chce zdać egzamin A2. Egzamin będzie w lipcu, dlatego teraz Marta codziennie powtarza słówka i słucha polskiego radia. «Będę się uczyć każdego wieczoru, nawet w weekendy» — mówi. Chce mieć dobry wynik, bo ten certyfikat jest dla niej bardzo ważny.

Po egzaminie Marta ma zamiar zmienić pracę. Chce pracować w biurze podróży, bo lubi rozmawiać z ludźmi i zna trzy języki. W sierpniu napisze nowe CV i wyśle je do kilku firm.

We wrześniu przyjedzie do niej mama. Razem pojadą na tydzień do Krakowa i Zakopanego. Marta pokaże mamie Wawel i góry. Mama nie mówi po polsku, więc Marta będzie tłumaczyć wszystko w sklepach i w restauracjach.

A jesienią? Marta zapisze się na kurs B1. «Za dwa lata chcę mówić po polsku bez problemu» — mówi z uśmiechem.`,
    gloss: {
      'po': 'po|после; по-|po kursie = после курса; po polsku = по-польски', 'kursie': 'kurs|курсе|miejscownik: po kursie', 'marta': 'Марта', 'osiem': 'восемь', 'dwadzieścia': 'двадцать',
      'gdańsku': 'Gdańsk|Гданьске|miejscownik', 'hotelu': 'hotel|гостинице|miejscownik', 'recepcji': 'recepcja|ресепшене|miejscownik', 'czerwcu': 'czerwiec|июне|miejscownik',
      'skończy': 'skończyć|закончит|будущее время dk', 'kurs': 'курс', 'polskiego': 'polski|польского', 'planów': 'plan|планов|dopełniacz мн.ч.: dużo planów',
      'zdać': 'сдать', 'egzamin': 'экзамен', 'lipcu': 'lipiec|июле|miejscownik', 'dlatego': 'поэтому', 'codziennie': 'каждый день', 'powtarza': 'powtarzać|повторяет',
      'słówka': 'słówko|слова (для заучивания)', 'słucha': 'słuchać|слушает', 'radia': 'radio|радио|dopełniacz', 'będę': 'być|буду|będę się uczyć = буду учиться',
      'uczyć': 'uczyć się|учиться', 'każdego': 'każdy|каждого|każdego wieczoru = каждый вечер', 'wieczoru': 'wieczór|вечера|dopełniacz', 'nawet': 'даже', 'weekendy': 'weekend|выходные',
      'egzaminie': 'egzamin|экзамена|miejscownik: po egzaminie', 'zamiar': 'zamiar|намерение|mieć zamiar = собираться', 'zmienić': 'сменить', 'biurze': 'biuro|бюро, офисе|miejscownik',
      'podróży': 'podróż|путешествий|biuro podróży = турагентство', 'rozmawiać': 'разговаривать', 'ludźmi': 'ludzie|людьми|narzędnik', 'zna': 'znać|знает', 'języki': 'język|языка|biernik мн.ч.',
      'sierpniu': 'sierpień|августе|miejscownik', 'napisze': 'napisać|напишет|будущее время dk', 'cv': 'резюме', 'wyśle': 'wysłać|отправит|будущее время dk', 'kilku': 'kilka|нескольких', 'firm': 'firma|фирм|dopełniacz мн.ч.',
      'wrześniu': 'wrzesień|сентябре|miejscownik', 'przyjedzie': 'przyjechać|приедет|будущее время dk', 'niej': 'ona|ней|do niej = к ней', 'razem': 'вместе', 'pojadą': 'pojechać|поедут|будущее время dk',
      'tydzień': 'tydzień|неделя|na tydzień = на неделю', 'krakowa': 'Kraków|Кракова|dopełniacz: do Krakowa', 'zakopanego': 'Zakopane|Закопане|dopełniacz', 'pokaże': 'pokazać|покажет|будущее время dk',
      'mamie': 'mama|маме|celownik', 'wawel': 'Вавель (королевский замок в Кракове)', 'góry': 'góra|горы', 'będzie': 'być|будет', 'tłumaczyć': 'переводить; объяснять', 'wszystko': 'всё',
      'sklepach': 'sklep|магазинах|miejscownik мн.ч.', 'restauracjach': 'restauracja|ресторанах|miejscownik мн.ч.', 'jesienią': 'осенью', 'zapisze': 'zapisać się|запишется|zapisać się na kurs = записаться на курс',
      'b1': 'уровень B1', 'a2': 'уровень A2', 'lata': 'rok|года|za dwa lata = через два года', 'bez': 'без', 'problemu': 'problem|проблемы|dopełniacz', 'uśmiechem': 'uśmiech|улыбкой|narzędnik: z uśmiechem',
      'nowy': 'новый', 'nowe': 'nowy|новые', 'plany': 'plan|планы', 'marty': 'Marta|Марты|dopełniacz', 'chce': 'chcieć|хочет', 'mieć': 'иметь', 'dobry': 'хороший', 'wynik': 'результат', 'ten': 'этот', 'certyfikat': 'сертификат', 'dla': 'для', 'ważny': 'важный',
    },
    questions: [
      ch('Kiedy Marta skończy kurs polskiego?', ['w czerwcu', 'w lipcu', 'we wrześniu'], 0, X('read', '«W czerwcu skończy kurs polskiego». В июле — экзамен.')),
      tf('Marta będzie się uczyć tylko od poniedziałku do piątku.', false, X('a2-11-bede', '«Będę się uczyć każdego wieczoru, nawet w weekendy» — даже в выходные.')),
      ch('Gdzie Marta chce pracować po egzaminie?', ['w hotelu', 'w szkole', 'w biurze podróży'], 2, X('a2-11-zamiar', '«Marta ma zamiar zmienić pracę. Chce pracować w biurze podróży».')),
      ch('Co Marta zrobi w sierpniu?', ['pojedzie do Krakowa', 'napisze nowe CV', 'zapisze się na kurs B1'], 1, X('a2-11-dk', '«W sierpniu napisze nowe CV i wyśle je do kilku firm» — napisze: будущее совершенного вида.')),
      tf('Mama Marty dobrze mówi po polsku.', false, X('read', '«Mama nie mówi po polsku, więc Marta będzie tłumaczyć wszystko».')),
      ch('Co Marta planuje jesienią?', ['zmienić mieszkanie', 'zapisać się na kurs B1', 'pojechać w góry'], 1, X('read', '«A jesienią? Marta zapisze się na kurs B1»')),
    ],
  });

  A.push({
    id: 'a38', level: 'A2', after: 0, a2after: 11, lesson: 'm12', topic: 'Dom',
    title: 'Sobota z farbą i pędzlem',
    headline: 'Jeden dzień, jeden nowy pokój',
    text: `W sobotę Tomek i jego brat Paweł malowali pokój. Tomek od dawna chciał mieć jasne ściany, bo stary kolor był ciemny i smutny. Mama powiedziała, że to dobry pomysł, i dała im pieniądze na farbę.

Rano bracia pojechali do sklepu i kupili farbę, pędzle i taśmę. Potem długo wybierali kolor. Paweł chciał zielony, a Tomek niebieski. W końcu wybrali żółty. Kiedy wrócili do domu, najpierw wynieśli meble do kuchni. To trwało prawie godzinę, bo szafa była bardzo ciężka.

Potem zaczęli malować. Paweł malował ściany, a Tomek w tym czasie mył okno i słuchał muzyki. O czternastej zrobili przerwę i zjedli pizzę. Pizza była zimna, ale bardzo smaczna. Po obiedzie pomalowali jeszcze sufit.

Wieczorem wszystko było gotowe. Bracia wnieśli meble z powrotem i powiesili obrazy. Pokój wyglądał zupełnie inaczej: był jasny i wesoły. Tomek był zmęczony, ale bardzo zadowolony. «Robiliśmy to cały dzień, ale zrobiliśmy wszystko!» — powiedział i zrobił zdjęcie dla mamy. Teraz chce pomalować też kuchnię.`,
    gloss: {
      'sobota': 'суббота', 'farbą': 'farba|краской|narzędnik', 'pędzlem': 'pędzel|кистью|narzędnik', 'tomek': 'Томек (Томаш)', 'brat': 'брат', 'paweł': 'Павел',
      'malowali': 'malować|красили|ndk: процесс', 'pokój': 'комната', 'dawna': 'od dawna = давно', 'chciał': 'chcieć|хотел', 'jasne': 'jasny|светлые', 'ściany': 'ściana|стены',
      'stary': 'старый', 'kolor': 'цвет', 'ciemny': 'тёмный', 'smutny': 'грустный', 'bracia': 'brat|братья', 'pojechali': 'pojechać|поехали', 'sklepu': 'sklep|магазина|dopełniacz: do sklepu',
      'kupili': 'kupić|купили|dk: результат', 'farbę': 'farba|краску|biernik', 'pędzle': 'pędzel|кисти', 'taśmę': 'taśma|ленту, скотч|biernik', 'długo': 'долго', 'wybierali': 'wybierać|выбирали|ndk: процесс',
      'zielony': 'зелёный', 'niebieski': 'синий, голубой', 'końcu': 'koniec|конце|w końcu = в конце концов', 'wybrali': 'wybrać|выбрали|dk: результат', 'żółty': 'жёлтый',
      'wrócili': 'wrócić|вернулись', 'domu': 'dom|дом|dopełniacz: do domu', 'najpierw': 'сначала', 'wynieśli': 'wynieść|вынесли', 'meble': 'mebel|мебель', 'kuchni': 'kuchnia|кухню|dopełniacz: do kuchni',
      'trwało': 'trwać|длилось', 'prawie': 'почти', 'godzinę': 'godzina|час|biernik', 'szafa': 'шкаф', 'była': 'być|была', 'ciężka': 'ciężki|тяжёлая',
      'zaczęli': 'zacząć|начали', 'malować': 'красить', 'malował': 'malować|красил|ndk', 'tym': 'ten|это|w tym czasie = в это время', 'czasie': 'czas|время|miejscownik', 'mył': 'myć|мыл|ndk',
      'okno': 'окно', 'słuchał': 'słuchać|слушал', 'muzyki': 'muzyka|музыку|dopełniacz: słuchać muzyki', 'czternastej': 'czternasta|четырнадцать часов|o czternastej = в 14:00',
      'zrobili': 'zrobić|сделали|dk', 'przerwę': 'przerwa|перерыв|biernik', 'zjedli': 'zjeść|съели|dk', 'pizzę': 'pizza|пиццу|biernik', 'obiedzie': 'obiad|обеда|miejscownik: po obiedzie',
      'pomalowali': 'pomalować|покрасили|dk: результат', 'jeszcze': 'ещё', 'sufit': 'потолок', 'wieczorem': 'вечером', 'wszystko': 'всё', 'gotowe': 'gotowy|готово',
      'wnieśli': 'wnieść|внесли', 'powrotem': 'z powrotem = обратно', 'powiesili': 'powiesić|повесили', 'obrazy': 'obraz|картины', 'wyglądał': 'wyglądać|выглядел',
      'zupełnie': 'совсем', 'inaczej': 'иначе', 'jasny': 'светлый', 'wesoły': 'весёлый', 'zmęczony': 'усталый', 'zadowolony': 'довольный',
      'robiliśmy': 'robić|делали|ndk: процесс', 'cały': 'весь', 'dzień': 'день', 'zrobiliśmy': 'zrobić|сделали|dk: результат', 'powiedział': 'powiedzieć|сказал', 'zrobił': 'zrobić|сделал',
      'zdjęcie': 'фотография', 'mamy': 'mama|мамы|dla mamy = для мамы', 'jeden': 'один', 'nowy': 'новый', 'mama': 'мама', 'dobry': 'хороший', 'pomysł': 'идея', 'dała': 'dać|дала', 'im': 'oni|им|celownik', 'pieniądze': 'деньги', 'pizza': 'пицца', 'zimna': 'zimny|холодная', 'smaczna': 'smaczny|вкусная', 'teraz': 'сейчас', 'chce': 'chcieć|хочет', 'pomalować': 'pomalować|покрасить|dk', 'też': 'тоже', 'kuchnię': 'kuchnia|кухню|biernik',
    },
    questions: [
      ch('Dlaczego Tomek chciał pomalować pokój?', ['bo ściany były brudne', 'bo stary kolor był ciemny i smutny', 'bo mama tak chciała'], 1, X('read', '«…bo stary kolor był ciemny i smutny».')),
      ch('Jaki kolor w końcu wybrali bracia?', ['żółty', 'zielony', 'niebieski'], 0, X('a2-12-dk', '«Długo wybierali kolor… W końcu wybrali żółty» — wybierali (процесс) → wybrali (результат).')),
      tf('Wynoszenie mebli trwało krótko.', false, X('read', '«To trwało prawie godzinę, bo szafa była bardzo ciężka».')),
      ch('Co robił Tomek, kiedy Paweł malował ściany?', ['jadł pizzę', 'kupował farbę', 'mył okno i słuchał muzyki'], 2, X('a2-12-ndk', '«Paweł malował ściany, a Tomek w tym czasie mył okno» — два одновременных процесса: ndk.')),
      tf('Po obiedzie bracia pomalowali też sufit.', true, X('a2-12-dk', '«Po obiedzie pomalowali jeszcze sufit» — pomalowali: результат, работа закончена.')),
      ch('Co znaczy zdanie «Robiliśmy to cały dzień, ale zrobiliśmy wszystko»?', ['Nie skończyli pracy.', 'Praca trwała długo, ale jest skończona.', 'Pracowali tylko rano.'], 1, X('a2-12-pairs', 'robiliśmy (ndk) — процесс длился весь день; zrobiliśmy (dk) — результат: всё готово.')),
    ],
  });

  A.push({
    id: 'a39', level: 'A2', after: 0, a2after: 12, lesson: 'm13', topic: 'Zdrowie',
    title: 'Wizyta w przychodni',
    headline: 'Gorączka, recepta i trzy dni w łóżku',
    text: `W poniedziałek rano Kasia źle się czuła. Bolała ją głowa i gardło, miała też gorączkę. Zadzwoniła do pracy i powiedziała szefowi, że nie przyjdzie. Potem zadzwoniła do przychodni i zapisała się do lekarza na godzinę jedenastą.

Lekarka była bardzo miła. Zapytała: «Co pani dolega?». Kasia odpowiedziała: «Boli mnie gardło i jestem bardzo zmęczona». Lekarka zbadała ją i powiedziała, że to grypa. «Musi pani leżeć w łóżku trzy dni. Powinna pani dużo pić, na przykład herbatę z miodem i cytryną». Potem dała jej receptę i zwolnienie z pracy.

Po wizycie Kasia poszła do apteki. Farmaceutka dała jej lekarstwo na gorączkę i tabletki na gardło. Powiedziała też, jak brać leki: dwa razy dziennie po jedzeniu. W aptece była długa kolejka, więc Kasia czekała dwadzieścia minut.

Wieczorem przyszła do Kasi siostra. Przyniosła jej owoce i zupę. Zrobiła jej też herbatę z miodem. Kasia powiedziała: «Dziękuję ci, jesteś kochana!». Po trzech dniach Kasia czuła się już dużo lepiej.`,
    gloss: {
      'wizyta': 'визит', 'przychodni': 'przychodnia|поликлинике; поликлинику|miejscownik / dopełniacz', 'poniedziałek': 'понедельник', 'rano': 'утром', 'kasia': 'Кася (Катажина)',
      'źle': 'плохо', 'czuła': 'czuć się|чувствовала (себя)', 'bolała': 'boleć|болела|bolała ją głowa = у неё болела голова', 'ją': 'ona|её', 'głowa': 'голова', 'gardło': 'горло',
      'miała': 'mieć|имела, была (у неё)', 'też': 'тоже', 'gorączkę': 'gorączka|температуру, жар|biernik', 'zadzwoniła': 'zadzwonić|позвонила', 'pracy': 'praca|работу|dopełniacz: do pracy; z pracy',
      'powiedziała': 'powiedzieć|сказала', 'szefowi': 'szef|начальнику|celownik', 'przyjdzie': 'przyjść|придёт', 'potem': 'потом', 'zapisała': 'zapisać się|записалась',
      'lekarza': 'lekarz|врачу|dopełniacz: do lekarza', 'godzinę': 'godzina|час|na godzinę jedenastą = на одиннадцать часов', 'jedenastą': 'jedenasta|одиннадцать (часов)|biernik',
      'lekarka': 'врач (женщина)', 'była': 'być|была', 'miła': 'miły|приятная, милая', 'zapytała': 'zapytać|спросила', 'dolega': 'dolegać|беспокоит|Co pani dolega? = Что вас беспокоит?',
      'odpowiedziała': 'odpowiedzieć|ответила', 'boli': 'boleć|болит|boli mnie = у меня болит', 'mnie': 'ja|меня', 'zmęczona': 'zmęczony|усталая', 'zbadała': 'zbadać|осмотрела',
      'grypa': 'грипп', 'musi': 'musieć|должна|musi pani = вы должны', 'leżeć': 'лежать', 'łóżku': 'łóżko|кровати|miejscownik: w łóżku', 'dni': 'dzień|дня', 'powinna': 'powinien|должна (следует)',
      'pić': 'пить', 'przykład': 'przykład|пример|na przykład = например', 'herbatę': 'herbata|чай|biernik', 'miodem': 'miód|мёдом|narzędnik', 'cytryną': 'cytryna|лимоном|narzędnik',
      'dała': 'dać|дала', 'jej': 'ona|ей|celownik', 'receptę': 'recepta|рецепт|biernik', 'zwolnienie': 'zwolnienie|больничный лист|zwolnienie z pracy', 'wizycie': 'wizyta|визита|miejscownik: po wizycie',
      'poszła': 'pójść|пошла', 'apteki': 'apteka|аптеку|dopełniacz: do apteki', 'farmaceutka': 'фармацевт (женщина)', 'lekarstwo': 'лекарство',
      'tabletki': 'tabletka|таблетки', 'brać': 'принимать (лекарство)', 'leki': 'lek|лекарства', 'razy': 'raz|раза', 'dziennie': 'в день', 'jedzeniu': 'jedzenie|еды|miejscownik: po jedzeniu',
      'wieczorem': 'вечером', 'przyszła': 'przyjść|пришла', 'kasi': 'Kasia|Касе|dopełniacz: do Kasi', 'siostra': 'сестра', 'przyniosła': 'przynieść|принесла', 'owoce': 'owoc|фрукты',
      'zupę': 'zupa|суп|biernik', 'dziękuję': 'dziękować|спасибо', 'ci': 'ty|тебе|celownik', 'kochana': 'kochany|милая, дорогая', 'trzech': 'trzy|трёх', 'dniach': 'dzień|днях|po trzech dniach = через три дня',
      'lepiej': 'лучше', 'recepta': 'рецепт', 'jesteś': 'być|ты есть|jesteś kochana = ты милая', 'aptece': 'apteka|аптеке|miejscownik', 'długa': 'długi|длинная', 'kolejka': 'очередь', 'więc': 'поэтому', 'czekała': 'czekać|ждала', 'dwadzieścia': 'двадцать', 'minut': 'minuta|минут|dopełniacz мн.ч.', 'zrobiła': 'zrobić|сделала', 'w': 'в',
    },
    questions: [
      ch('Co bolało Kasię w poniedziałek?', ['brzuch i plecy', 'głowa i gardło', 'ząb'], 1, X('a2-13-boli', '«Bolała ją głowa i gardło» — boleć + винительный падеж того, у кого болит: boli mnie, bolała ją.')),
      tf('Kasia poszła do lekarza bez wizyty.', false, X('read', '«Zadzwoniła do przychodni i zapisała się do lekarza na godzinę jedenastą».')),
      ch('Co powiedziała lekarka?', ['że to grypa', 'że to nic poważnego', 'że Kasia musi iść do szpitala'], 0, X('read', '«Lekarka zbadała ją i powiedziała, że to grypa».')),
      ch('Ile dni Kasia musi leżeć w łóżku?', ['jeden dzień', 'tydzień', 'trzy dni'], 2, X('a2-13-musiec', '«Musi pani leżeć w łóżku trzy dni» — musieć + инфинитив.')),
      tf('Kasia ma brać leki dwa razy dziennie po jedzeniu. W aptece była długa kolejka, więc Kasia czekała dwadzieścia minut.', true, X('a2-13-apteka', '«…jak brać leki: dwa razy dziennie po jedzeniu».')),
      ch('Komu Kasia powiedziała «Dziękuję ci»?', ['lekarce', 'siostrze', 'szefowi'], 1, X('a2-13-celownik', 'Вечером пришла сестра и принесла фрукты и суп — ей Кася сказала «Dziękuję ci» (ci — celownik от ty).')),
    ],
  });

  A.push({
    id: 'a40', level: 'A2', after: 0, a2after: 13, lesson: 'm14', topic: 'Pogoda',
    title: 'Cztery pory roku w Poznaniu',
    headline: 'Od śniegu w styczniu do deszczu w listopadzie',
    text: `Nazywam się Olga i od trzech lat mieszkam w Poznaniu. Pogoda w Polsce jest bardzo zmienna, ale każda pora roku ma swoje plusy.

Zima zaczyna się dwudziestego pierwszego grudnia. W styczniu i w lutym jest zimno, często minus pięć stopni. Czasami pada śnieg i wtedy miasto jest białe i piękne. Dzieci robią bałwany. Lubię chodzić na łyżwy, ale nie lubię, kiedy jest ślisko.

Wiosna przychodzi w marcu. W kwietniu pogoda jest jak w kalendarzu: rano świeci słońce, a po południu pada deszcz. W maju jest już ciepło, wszystko jest zielone, a w parkach kwitną drzewa.

Latem jest gorąco, nawet trzydzieści stopni. W lipcu jeżdżę nad jezioro albo nad morze. Czasami jest burza z piorunami. W sierpniu jest tu pełno turystów.

Jesień jest kolorowa, szczególnie we wrześniu i w październiku. W listopadzie jest szaro, wieje wiatr i często pada. Wtedy siedzę w domu, piję herbatę i czytam książki. Moja ulubiona pora roku? Chyba złota polska jesień!`,
    gloss: {
      'cztery': 'четыре', 'pory': 'pora|времени (года)|pory roku = времена года', 'roku': 'rok|года', 'poznaniu': 'Poznań|Познани|miejscownik', 'nazywam': 'nazywać się|меня зовут|nazywam się = меня зовут',
      'olga': 'Ольга', 'trzech': 'trzy|трёх', 'lat': 'rok|лет|dopełniacz мн.ч.', 'pogoda': 'погода', 'polsce': 'Polska|Польше|miejscownik', 'zmienna': 'zmienny|переменчивая',
      'każda': 'każdy|каждая', 'pora': 'pora|время, пора|pora roku = время года', 'swoje': 'swój|свои', 'plusy': 'plus|плюсы', 'zima': 'зима', 'zaczyna': 'zaczynać się|начинается',
      'dwudziestego': 'dwudziesty|двадцать (первого)|дата: dopełniacz', 'pierwszego': 'pierwszy|первого|дата: dopełniacz', 'grudnia': 'grudzień|декабря|dopełniacz', 'styczniu': 'styczeń|январе|miejscownik',
      'lutym': 'luty|феврале|miejscownik', 'zimno': 'холодно', 'często': 'часто', 'minus': 'минус', 'pięć': 'пять', 'stopni': 'stopień|градусов|dopełniacz мн.ч.', 'czasami': 'иногда',
      'pada': 'padać|идёт (дождь, снег)', 'śnieg': 'снег', 'wtedy': 'тогда', 'miasto': 'город', 'białe': 'biały|белый', 'piękne': 'piękny|красивый', 'lubię': 'lubić|люблю',
      'chodzić': 'chodzić|ходить|chodzić na łyżwy = кататься на коньках', 'łyżwy': 'łyżwa|коньки', 'ślisko': 'скользко', 'wiosna': 'весна', 'przychodzi': 'przychodzić|приходит',
      'marcu': 'marzec|марте|miejscownik', 'kwietniu': 'kwiecień|апреле|miejscownik', 'kalendarzu': 'kalendarz|календаре|miejscownik', 'rano': 'утром', 'świeci': 'świecić|светит',
      'słońce': 'солнце', 'południu': 'południe|полдень|po południu = после обеда', 'deszcz': 'дождь', 'maju': 'maj|мае|miejscownik', 'ciepło': 'тепло', 'wszystko': 'всё',
      'zielone': 'zielony|зелёное', 'parkach': 'park|парках|miejscownik мн.ч.', 'kwitną': 'kwitnąć|цветут', 'drzewa': 'drzewo|деревья', 'latem': 'летом', 'gorąco': 'жарко',
      'nawet': 'даже', 'trzydzieści': 'тридцать', 'lipcu': 'lipiec|июле|miejscownik', 'jeżdżę': 'jeździć|езжу', 'jezioro': 'озеро', 'morze': 'море', 'burza': 'гроза',
      'piorunami': 'piorun|молниями|narzędnik мн.ч.: burza z piorunami = гроза с молниями', 'jesień': 'осень', 'kolorowa': 'kolorowy|красочная', 'szczególnie': 'особенно',
      'wrześniu': 'wrzesień|сентябре|miejscownik', 'październiku': 'październik|октябре|miejscownik', 'listopadzie': 'listopad|ноябре|miejscownik', 'szaro': 'серо', 'wieje': 'wiać|дует',
      'wiatr': 'ветер', 'siedzę': 'siedzieć|сижу', 'domu': 'dom|доме|miejscownik: w domu', 'piję': 'pić|пью', 'herbatę': 'herbata|чай|biernik', 'czytam': 'czytać|читаю', 'książki': 'książka|книги',
      'ulubiona': 'ulubiony|любимое', 'chyba': 'наверное', 'złota': 'złoty|золотая|złota polska jesień = золотая польская осень', 'polska': 'polski|польская',
      'śniegu': 'śnieg|снега|dopełniacz', 'deszczu': 'deszcz|дождя|dopełniacz', 'mieszkam': 'mieszkać|живу', 'dzieci': 'дети', 'robią': 'robić|делают, лепят', 'bałwany': 'bałwan|снеговиков', 'sierpniu': 'sierpień|августе|miejscownik', 'tu': 'здесь', 'pełno': 'pełno|полно|pełno turystów = полно туристов', 'turystów': 'turysta|туристов|dopełniacz мн.ч.',
    },
    questions: [
      ch('Od kiedy Olga mieszka w Poznaniu?', ['od roku', 'od trzech lat', 'od urodzenia'], 1, X('read', '«…od trzech lat mieszkam w Poznaniu».')),
      ch('Kiedy zaczyna się zima?', ['dwudziestego pierwszego grudnia', 'pierwszego stycznia', 'w lutym'], 0, X('a2-14-daty', '«Zima zaczyna się dwudziestego pierwszego grudnia» — дата: порядковое числительное + месяц в dopełniaczu.')),
      tf('Olga lubi, kiedy na ulicy jest ślisko.', false, X('read', '«Lubię chodzić na łyżwy, ale nie lubię, kiedy jest ślisko».')),
      ch('Jaka jest pogoda w kwietniu?', ['zawsze jest gorąco', 'cały czas pada śnieg', 'jest zmienna: słońce i deszcz'], 2, X('a2-14-pogoda', '«…rano świeci słońce, a po południu pada deszcz» — погода меняется.')),
      tf('Latem Olga jeździ nad jezioro albo nad morze.', true, X('a2-14-narz', '«W lipcu jeżdżę nad jezioro albo nad morze» — куда? nad + biernik.')),
      ch('Co Olga robi w listopadzie?', ['jeździ na łyżwach', 'siedzi w domu i czyta', 'chodzi do parku'], 1, X('read', '«Wtedy siedzę w domu, piję herbatę i czytam książki»')),
    ],
  });

  A.push({
    id: 'a41', level: 'A2', after: 0, a2after: 15, lesson: 'm16', topic: 'Praca',
    title: 'Moja pierwsza praca w kawiarni',
    headline: 'Studentka, która nauczyła się robić kawę',
    text: `Nazywam się Marta i jestem studentką. Studiuję ekonomię w Poznaniu. Od miesiąca pracuję też jako kelnerka w małej kawiarni na Starym Rynku. Pracuję trzy dni w tygodniu: w piątki, soboty i niedziele. Wtedy mam więcej czasu, bo nie mam zajęć.

Moja praca zaczyna się o ósmej rano. Najpierw przygotowuję stoliki i włączam ekspres do kawy. Potem przychodzą pierwsi klienci. Robię kawę, podaję ciasta i kanapki, a na końcu przyjmuję pieniądze. Na początku było trudno, bo nie pamiętałam wszystkich cen. Teraz robię już bardzo dobre cappuccino!

Mój szef, pan Tomasz, jest miłym człowiekiem. Kiedyś był kucharzem w dużym hotelu, a teraz ma własną kawiarnię. W kawiarni pracuje też Ola. Ona jest baristką i uczy mnie robić desery, na przykład sernik i szarlotkę.

Ta praca nie jest łatwa. Cały dzień stoję i często jestem zmęczona. Ale lubię rozmawiać z ludźmi, a klienci zostawiają napiwki. W przyszłości chcę pracować w banku, ale na razie kawiarnia to dla mnie dobra szkoła.`,
    gloss: {
      'nazywam': 'nazywać się|зовусь|Nazywam się… = Меня зовут…', 'studentką': 'studentka|студенткой|narzędnik: jestem studentką', 'studiuję': 'studiować|учусь (в вузе)', 'ekonomię': 'ekonomia|экономику|biernik', 'pracuję': 'pracować|работаю|pracować jako = работать кем-то', 'kelnerka': 'kelnerka|официантка|pracuję jako kelnerka (mianownik после jako)', 'starym': 'stary|старом|Stary Rynek = Старая рыночная площадь', 'piątki': 'piątek|пятницы|w piątki = по пятницам', 'niedziele': 'niedziela|воскресенья|w niedziele = по воскресеньям', 'zajęć': 'zajęcia|занятий|dopełniacz: nie mam zajęć', 'przygotowuję': 'przygotowywać|готовлю', 'stoliki': 'stolik|столики', 'włączam': 'włączać|включаю', 'ekspres': 'ekspres|кофемашина|ekspres do kawy', 'robię': 'robić|делаю, готовлю', 'podaję': 'podawać|подаю', 'kanapki': 'kanapka|бутерброды', 'przyjmuję': 'przyjmować|принимаю', 'pamiętałam': 'pamiętać|помнила', 'cen': 'cena|цен|dopełniacz мн.ч. после отрицания', 'cappuccino': 'капучино', 'szef': 'начальник, шеф', 'tomasz': 'Tomasz|Томаш (имя)', 'miłym': 'miły|приятным|narzędnik: jest miłym człowiekiem', 'człowiekiem': 'człowiek|человеком|narzędnik', 'kucharzem': 'kucharz|поваром|narzędnik: był kucharzem', 'hotelu': 'hotel|отеле|miejscownik: w hotelu', 'kawiarnię': 'kawiarnia|кафе|biernik: ma kawiarnię', 'baristką': 'baristka|бариста (о женщине)|narzędnik: jest baristką', 'desery': 'deser|десерты', 'łatwa': 'łatwy|лёгкая', 'stoję': 'stać|стою', 'zmęczona': 'zmęczony|уставшая', 'napiwki': 'napiwek|чаевые', 'banku': 'bank|банке|miejscownik: w banku', 'kawiarnia': 'кафе, кофейня',
    },
    questions: [
      ch('Kim jest Marta?', ['kucharką', 'studentką i kelnerką', 'baristką'], 1, X('read', '«Jestem studentką… pracuję też jako kelnerka» — pracować jako + mianownik, być + narzędnik.')),
      tf('Marta pracuje w kawiarni codziennie.', false, X('read', '«Pracuję trzy dni w tygodniu: w piątki, soboty i niedziele».')),
      ch('Co Marta robi najpierw rano?', ['przyjmuje pieniądze', 'robi desery', 'przygotowuje stoliki'], 2, X('read', '«Najpierw przygotowuję stoliki i włączam ekspres do kawy»; pieniądze — «na końcu».')),
      ch('Kim był kiedyś pan Tomasz?', ['kucharzem w hotelu', 'kelnerem w kawiarni', 'pracownikiem banku'], 0, X('read', '«Kiedyś był kucharzem w dużym hotelu» — być + narzędnik: kucharz → kucharzem.')),
      tf('Na początku Marta nie pamiętała wszystkich cen.', true, X('read', '«Na początku było trudno, bo nie pamiętałam wszystkich cen»')),
      ch('Gdzie Marta chce pracować w przyszłości?', ['w hotelu', 'w kawiarni', 'w banku'], 2, X('read', '«W przyszłości chcę pracować w banku» — kawiarnia только «na razie».')),
    ],
  });

  A.push({
    id: 'a42', level: 'A2', after: 0, a2after: 16, lesson: 'm17', topic: 'Urząd',
    title: 'Paczka dla mamy i nowe konto',
    headline: 'Jeden wolny dzień i trzy okienka',
    text: `Andrij mieszka w Krakowie od pół roku. W poniedziałek miał wolny dzień, więc postanowił załatwić kilka ważnych spraw. Wziął wszystkie dokumenty i wyszedł z domu o dziewiątej.

Najpierw poszedł na pocztę, bo chciał wysłać paczkę do mamy na Ukrainę. W środku były książki i polskie słodycze. Pani w okienku zapytała: «Priorytet czy zwykła?». Andrij odpowiedział: «Poproszę zwykłą. Ile to kosztuje?». Paczka kosztowała czterdzieści pięć złotych.

Potem poszedł do banku, bo chciał otworzyć konto. «Dzień dobry, chciałbym założyć konto» – powiedział. «Czy mógłby pan pokazać paszport?» – zapytał pracownik. Andrij dał paszport, podpisał umowę i dostał kartę. Teraz może płacić też telefonem. Pracownik banku był bardzo cierpliwy.

Na końcu poszedł do urzędu, bo potrzebował numeru PESEL. Niestety, w urzędzie była długa kolejka. Andrij wziął numerek i czekał godzinę. Urzędniczka była bardzo miła i wszystko mu wyjaśniła. «Czy mogę jeszcze o coś zapytać?» – powiedział Andrij na koniec. Wieczorem wrócił do domu zmęczony, ale zadowolony, bo załatwił wszystkie sprawy w jeden dzień.`,
    gloss: {
      'andrij': 'Andrij|Андрий (имя)', 'postanowił': 'postanowić|решил', 'wziął': 'wziąć|взял', 'wyszedł': 'wyjść|вышел', 'pocztę': 'poczta|почту|biernik: iść na pocztę', 'chciał': 'chcieć|хотел', 'ukrainę': 'Ukraina|Украину|biernik: na Ukrainę', 'zapytała': 'zapytać|спросила', 'priorytet': 'приоритетная (быстрая) отправка', 'zwykła': 'zwykły|обычная', 'poproszę': 'poprosić|попрошу, мне, пожалуйста…', 'zwykłą': 'zwykły|обычную|biernik ж.р.', 'kosztowała': 'kosztować|стоила', 'banku': 'bank|банка|dopełniacz: do banku', 'chciałbym': 'chcieć|я хотел бы|вежливая просьба', 'pokazać': 'показать', 'paszport': 'паспорт', 'zapytał': 'zapytać|спросил', 'pracownik': 'сотрудник', 'dał': 'dać|дал', 'podpisał': 'podpisać|подписал', 'dostał': 'dostać|получил', 'kartę': 'karta|карту|biernik', 'potrzebował': 'potrzebować|нуждался|potrzebować + dopełniacz', 'numeru': 'numer|номера|dopełniacz', 'urzędniczka': 'чиновница, служащая', 'wyjaśniła': 'wyjaśnić|объяснила', 'załatwił': 'załatwić|уладил, сделал (дела)', 'pesel': 'PESEL|ПЕСЕЛЬ (личный номер в Польше)', 'cierpliwy': 'терпеливый',
    },
    questions: [
      ch('Dlaczego Andrij poszedł na pocztę?', ['chciał kupić znaczki', 'chciał wysłać paczkę do mamy', 'chciał odebrać list'], 1, X('read', '«Poszedł na pocztę, bo chciał wysłać paczkę do mamy»')),
      tf('Andrij wysłał paczkę priorytetową.', false, X('read', '«Poproszę zwykłą» — он выбрал обычную посылку, не priorytet.')),
      ch('Co było w paczce?', ['książki i słodycze', 'ubrania', 'dokumenty'], 0, X('read', '«W środku były książki i polskie słodycze»')),
      ch('Co Andrij musiał pokazać w banku?', ['zdjęcie', 'numer telefonu', 'paszport'], 2, X('read', '«Czy mógłby pan pokazać paszport?» — вежливая просьба: czy mógłby pan + инфинитив.')),
      tf('W urzędzie Andrij czekał godzinę.', true, X('read', '«Andrij wziął numerek i czekał godzinę»')),
      ch('Jak czuł się Andrij wieczorem?', ['był zły i smutny', 'był zmęczony, ale zadowolony', 'był chory'], 1, X('read', '«Wrócił do domu zmęczony, ale zadowolony»')),
    ],
  });

  A.push({
    id: 'a43', level: 'A2', after: 0, a2after: 18, lesson: 'm19', topic: 'Miasta',
    title: 'Gdańsk czy Kraków?',
    headline: 'Dwa piękne miasta i jedna trudna decyzja',
    text: `Ewa i Piotr chcą przeprowadzić się z małego miasta do większego. Ewa woli Gdańsk, a Piotr Kraków. Dlatego zrobili listę plusów i minusów.

Kraków jest większy od Gdańska i ma więcej mieszkańców. Jest też starszy. Stare Miasto w Krakowie jest najładniejsze w Polsce – tak mówi Piotr. W Krakowie jest więcej studentów, więc życie jest ciekawsze, ale też głośniejsze. Niestety, zimą powietrze w Krakowie jest gorsze niż w Gdańsku.

Gdańsk leży nad morzem. Latem jest tam chłodniej niż w Krakowie, ale za to plaża jest blisko. Mieszkanie, które Ewa i Piotr znaleźli w Gdańsku, jest mniejsze od mieszkania w Krakowie, ale tańsze. Ewa uważa, że ludzie nad morzem są spokojniejsi.

– Najważniejsza jest dla mnie dobra praca – mówi Piotr. Szuka pracy w firmie komputerowej. – A dla mnie najlepsze jest świeże powietrze – odpowiada Ewa. Na razie nie wiedzą, co wybiorą. Może pojadą na weekend do obu miast i wtedy zdecydują. Jedno jest pewne: oba miasta są piękne.`,
    gloss: {
      'większego': 'większy|большего|dopełniacz: do większego (miasta)', 'woli': 'woleć|предпочитает', 'gdańsk': 'Gdańsk|Гданьск', 'zrobili': 'zrobić|сделали', 'plusów': 'plus|плюсов|dopełniacz мн.ч.', 'minusów': 'minus|минусов|dopełniacz мн.ч.', 'starszy': 'stary|старше|сравнительная степень', 'najładniejsze': 'ładny|самое красивое|превосходная степень', 'studentów': 'student|студентов|dopełniacz мн.ч.', 'ciekawsze': 'ciekawy|интереснее', 'głośniejsze': 'głośny|шумнее', 'gorsze': 'zły|хуже|нерегулярная форма: zły → gorszy', 'leży': 'leżeć|лежит, находится', 'znaleźli': 'znaleźć|нашли', 'mniejsze': 'mały|меньше|нерегулярная форма: mały → mniejszy', 'spokojniejsi': 'spokojny|спокойнее|мужско-личная форма мн.ч.', 'odpowiada': 'odpowiadać|отвечает', 'wybiorą': 'wybrać|выберут', 'pojadą': 'pojechać|поедут', 'obu': 'oba|обоих|do obu miast = в оба города', 'zdecydują': 'zdecydować|решат', 'oba': 'оба', 'szuka': 'szukać|ищет|szukać + dopełniacz', 'pracy': 'praca|работы|dopełniacz', 'firmie': 'firma|фирме|miejscownik', 'komputerowej': 'komputerowy|компьютерной',
    },
    questions: [
      ch('Które miasto jest większe?', ['Gdańsk', 'Kraków', 'oba są takie same'], 1, X('read', '«Kraków jest większy od Gdańska» — większy od + dopełniacz = większy niż Gdańsk.')),
      tf('Według Piotra Stare Miasto w Krakowie jest najładniejsze w Polsce.', true, X('read', '«Stare Miasto w Krakowie jest najładniejsze w Polsce – tak mówi Piotr»')),
      ch('Jakie jest powietrze w Krakowie zimą?', ['lepsze niż w Gdańsku', 'takie samo jak w Gdańsku', 'gorsze niż w Gdańsku'], 2, X('read', '«Zimą powietrze w Krakowie jest gorsze niż w Gdańsku» — gorszy: нерегулярная форма от zły.')),
      ch('Jakie jest mieszkanie w Gdańsku?', ['mniejsze i tańsze', 'większe i droższe', 'większe i tańsze'], 0, X('read', '«Jest mniejsze od mieszkania w Krakowie, ale tańsze»')),
      tf('Latem w Gdańsku jest cieplej niż w Krakowie.', false, X('read', '«Latem jest tam chłodniej niż w Krakowie» — chłodniej = прохладнее, а не теплее.')),
      ch('Co jest najważniejsze dla Ewy?', ['dobra praca', 'świeże powietrze', 'Stare Miasto'], 1, X('read', '«A dla mnie najlepsze jest świeże powietrze – odpowiada Ewa». Praca важнее всего для Piotra.')),
    ],
  });

  A.push({
    id: 'a44', level: 'A2', after: 0, a2after: 19, lesson: 'm20', topic: 'Egzamin',
    title: 'Zdałam egzamin A2!',
    headline: 'Stres, długi dzień i dobry wynik',
    text: `Mam na imię Lena i od dwóch lat mieszkam we Wrocławiu. W czerwcu zdawałam egzamin z języka polskiego na poziomie A2. Przygotowywałam się pół roku na kursie. Bardzo się bałam, ale wszystko poszło dobrze.

Egzamin zaczął się rano. Najpierw była część pisemna. Słuchałam nagrań i odpowiadałam na pytania. Potem czytałam krótkie teksty, na przykład ogłoszenia i informacje. W zadaniach z gramatyki trzeba było wybrać poprawną formę. Na końcu napisałam pocztówkę z wakacji i zaproszenie dla koleżanki. Część pisemna była długa i po niej byłam bardzo zmęczona.

Po przerwie była część ustna. Rozmawiałam z egzaminatorami. Zadawali proste pytania. Opowiedziałam o sobie, opisałam zdjęcie i rozmawiałam o zakupach w sklepie. Na początku mówiłam cicho, ale egzaminatorzy byli sympatyczni i szybko się uspokoiłam.

Na wyniki trzeba było trochę poczekać. Zdałam! Trzeba mieć co najmniej połowę punktów z każdej części egzaminu. Moja rada: dużo słuchaj, czytaj proste teksty i mów po polsku codziennie, nawet z kasjerką w sklepie. Teraz chcę uczyć się dalej.`,
    gloss: {
      'lena': 'Lena|Лена (имя)', 'mieszkam': 'mieszkać|живу', 'zdawałam': 'zdawać|сдавала|zdawać egzamin = сдавать экзамен (процесс)', 'przygotowywałam': 'przygotowywać się|готовилась', 'zaczął': 'zacząć się|начался', 'pisemna': 'pisemny|письменная', 'słuchałam': 'słuchać|слушала', 'nagrań': 'nagranie|записей|dopełniacz мн.ч.', 'odpowiadałam': 'odpowiadać|отвечала', 'pytania': 'pytanie|вопросы', 'czytałam': 'czytać|читала', 'teksty': 'tekst|тексты', 'zadaniach': 'zadanie|заданиях|miejscownik мн.ч.', 'gramatyki': 'gramatyka|грамматики|dopełniacz', 'poprawną': 'poprawny|правильную', 'formę': 'forma|форму|biernik', 'napisałam': 'napisać|написала', 'pocztówkę': 'pocztówka|открытку|biernik', 'zmęczona': 'zmęczony|уставшая', 'ustna': 'ustny|устная', 'egzaminatorami': 'egzaminator|экзаменаторами|narzędnik мн.ч.', 'zadawali': 'zadawać|задавали|zadawać pytania = задавать вопросы', 'opowiedziałam': 'opowiedzieć|рассказала', 'opisałam': 'opisać|описала', 'zakupach': 'zakupy|покупках|miejscownik', 'egzaminatorzy': 'egzaminator|экзаменаторы', 'sympatyczni': 'sympatyczny|симпатичные, приветливые|мужско-личная форма', 'uspokoiłam': 'uspokoić się|успокоилась', 'poczekać': 'подождать', 'zdałam': 'zdać|сдала|zdać egzamin = сдать экзамен (результат)', 'połowę': 'połowa|половину|biernik', 'części': 'część|части|dopełniacz: z każdej części', 'egzaminu': 'egzamin|экзамена|dopełniacz', 'słuchaj': 'słuchać|слушай|повелительное', 'czytaj': 'czytać|читай|повелительное', 'mów': 'mówić|говори|повелительное', 'kasjerką': 'kasjerka|кассиршей|narzędnik: z kasjerką',
    },
    questions: [
      ch('Kiedy Lena zdawała egzamin?', ['w czerwcu', 'w maju', 'we wrześniu'], 0, X('read', '«W czerwcu zdawałam egzamin z języka polskiego»')),
      ch('Co było najpierw?', ['część ustna', 'przerwa', 'część pisemna'], 2, X('read', '«Najpierw była część pisemna», «Po przerwie była część ustna».')),
      tf('W części pisemnej Lena napisała pocztówkę i zaproszenie.', true, X('read', '«Na końcu napisałam pocztówkę z wakacji i zaproszenie dla koleżanki»')),
      ch('Jak czuła się Lena po części pisemnej?', ['była znudzona', 'była bardzo zmęczona', 'była zła'], 1, X('read', '«Część pisemna była długa i po niej byłam bardzo zmęczona»')),
      tf('Na początku części ustnej Lena mówiła głośno.', false, X('read', '«Na początku mówiłam cicho» — cicho = тихо.')),
      ch('Ile punktów trzeba mieć z każdej części?', ['wszystkie', 'co najmniej połowę', 'jedną czwartą'], 1, X('read', '«Trzeba mieć co najmniej połowę punktów z każdej części egzaminu» — порог 50% в каждой части.')),
    ],
  });

  window.PL_ARTICLES = A;
})();
