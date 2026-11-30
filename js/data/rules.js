/* Справочник правил. Каждое упражнение ссылается на правило по id (поле r).
   lesson — урок, где правило разобрано в теории (null = урок самого упражнения).
   q — поисковый запрос для подборки видео на YouTube (необязательно). */
(function () {
  'use strict';
  // anchor — куда прокрутить страницу урока (по умолчанию к теории)
  const rule = (title, lesson, text, q, anchor) => ({ title, lesson, text, q, anchor });

  window.PL_RULES = {
    // --- общие
    'diacritics': rule('Польские буквы', null, 'ą, ę, ł, ó, ś, ź, ż, ć, ń — отдельные буквы, а не «украшения». На экзамене слово без них считается ошибкой: mamę ≠ mame.'),
    'vocab': rule('Лексика урока', null, 'Это слово из словаря урока. Добавьте слова в карточки и повторяйте их каждый день.', null, 'vocab-sec'),
    'listen': rule('Стратегия аудирования', 'l23', 'Прочитайте вопросы до прослушивания, выделите ключевые слова (kiedy? ile? gdzie?). Цифры записывайте сразу. Правильный ответ часто звучит после «ale, niestety, jednak». Слушайте максимум два раза.', 'egzamin B1 polski rozumienie ze słuchu'),
    'read': rule('Стратегия чтения', 'l22', 'Сначала вопросы, потом текст. Ищите в тексте синонимы ключевых слов из вопроса и проверяйте отрицания и ограничители: nie, tylko, wszyscy, część, nadal.', 'egzamin B1 polski czytanie'),

    // --- biernik (l01)
    'acc-masc-anim': rule('Biernik: м.р. одушевлённые', 'l01', 'Одушевлённые существительные м.р. в biernik имеют форму родительного: -a, прилагательные и местоимения — -ego. Znam mojego brata. Widzę starszego pana.', 'biernik rzeczowniki męskożywotne'),
    'acc-inanim': rule('Biernik: неодушевлённые м.р. и ср.р.', 'l01', 'У неодушевлённых м.р. и у всех ср.р. biernik совпадает с mianownik: Mam nowy samochód. Widzę małe dziecko.', 'biernik polish accusative'),
    'acc-fem': rule('Biernik: женский род', 'l01', 'У существительных -a → -ę (mama → mamę), у прилагательных и местоимений -a → -ą (moja → moją). ta → tę, pani → panią.', 'biernik rodzaj żeński'),
    'acc-pl-mo': rule('Biernik мн.ч. мужско-личный', 'l01', 'Если речь о группе мужчин (или смешанной группе людей), biernik мн.ч. = dopełniacz: widzę tych studentów, moich braci. В остальных случаях = mianownik: widzę te kobiety.', 'biernik liczba mnoga męskoosobowa'),
    'acc-prep': rule('Глаголы и предлоги с biernikiem', 'l01', 'czekać na, patrzeć na, prosić o, liczyć na + biernik: Czekam na moją koleżankę.', 'czekać na kogo biernik'),

    // --- dopełniacz (l02)
    'gen-neg': rule('Dopełniacz после отрицания', 'l02', 'Если в утвердительном предложении дополнение в biernik, то после «nie» оно стоит в dopełniacz: Mam czas → Nie mam czasu. Piję mleko → Nie piję mleka.', 'dopełniacz po przeczeniu'),
    'gen-qty': rule('Dopełniacz после слов количества', 'l02', 'kilogram, butelka, szklanka, dużo, mało, trochę, ile, 5+ → dopełniacz: butelka wody, dużo czasu, pięć jabłek.', 'dopełniacz ilość polish'),
    'gen-prep': rule('Предлоги с dopełniaczem', 'l02', 'do, od, z (откуда), bez, dla, u, obok, koło, według, podczas, mimo, oprócz, zamiast + dopełniacz: do sklepu, bez cukru, dla mamy, mimo deszczu.', 'przyimki z dopełniaczem'),
    'gen-verb': rule('Глаголы с dopełniaczem', 'l02', 'szukać, potrzebować, słuchać, uczyć się, bać się, używać, życzyć + dopełniacz: Szukam apteki. Słucham muzyki.', 'czasowniki z dopełniaczem'),
    'gen-poss': rule('Принадлежность (чей?)', 'l02', 'Владелец стоит после предмета в dopełniacz: samochód mojego ojca, dom brata, imię matki.', 'dopełniacz przynależność'),
    'gen-pl': rule('Dopełniacz мн.ч.', 'l02', 'М.р. — обычно -ów (pomidorów, studentów); ж.р. и ср.р. — нулевое окончание, часто с беглым e (kobieta → kobiet, jabłko → jabłek, książka → książek).', 'dopełniacz liczba mnoga'),

    // --- narzędnik (l03)
    'ins-prof': rule('być / zostać + narzędnik', 'l03', 'Кто кем является или станет → narzędnik: Ona jest pielęgniarką. Chcę zostać programistą (м.р. на -a склоняются как ж.р.: -ą).', 'narzędnik być kim'),
    'ins-to-jest': rule('«To jest» + mianownik', 'l03', 'После «to jest / to są» — именительный падеж: To jest dobry nauczyciel. Сравните: On jest dobrym nauczycielem.', 'to jest czy jest kim narzędnik'),
    'ins-z': rule('z + narzędnik (с кем? с чем?)', 'l03', 'Совместность: z kolegą, z mamą, kawa z mlekiem, z nowymi kolegami (мн.ч. -ami / -ymi).', 'z kim narzędnik'),
    'ins-verb': rule('Глаголы с narzędnikiem', 'l03', 'interesować się, zajmować się, opiekować się, kierować, martwić się + narzędnik: Interesuję się polityką.', 'interesować się czym'),
    'ins-transport': rule('Транспорт → narzędnik', 'l03', 'Чем едем? — narzędnik без предлога: jechać autobusem, tramwajem, pociągiem.', 'jechać czym narzędnik'),
    'ins-place': rule('przed, za, nad, pod, między + narzędnik', 'l03', 'Где? (положение) → narzędnik: pod stołem, nad morzem, przed domem. Куда? → biernik: pod stół, nad morze.', 'przyimki nad pod przed narzędnik'),
    'ins-pl-exc': rule('Narzędnik мн.ч.: исключения', 'l03', 'Обычно -ami (kolegami), но: ludźmi, dziećmi, przyjaciółmi, pieniędzmi, braćmi.', 'narzędnik liczba mnoga'),

    // --- miejscownik (l04)
    'loc-e': rule('Miejscownik: -e с чередованием', 'l04', 'Твёрдая основа → -e с чередованием: stół → stole, obiad → obiedzie, Kraków → Krakowie, Polska → Polsce, poczta → poczcie, miasto → mieście.', 'miejscownik oboczności'),
    'loc-u': rule('Miejscownik: -u', 'l04', 'М.р. и ср.р. после k, g, ch и мягких согласных, а также dom, syn, pan → -u: w parku, w domu, w pokoju.', 'miejscownik końcówka u'),
    'loc-adj': rule('Miejscownik прилагательных', 'l04', 'м.р./ср.р. -ym/-im, ж.р. -ej: w dużym mieście, o nowym mieszkaniu, w nowej kuchni.', 'miejscownik przymiotniki'),

    // --- celownik (l05)
    'dat-use': rule('Когда нужен celownik', 'l05', 'Кому? — дать, купить, помочь, поблагодарить: kupić mamie, pomagać bratu, dziękować panu. Также после dzięki, przeciwko.', 'celownik komu czemu'),
    'dat-masc-exc': rule('Celownik м.р.: -owi и исключения', 'l05', 'Обычно -owi (Markowi), но: bratu, ojcu, panu, psu, kotu, chłopcu. Прилагательные: -emu (mojemu).', 'celownik bratu ojcu panu'),
    'dat-fem': rule('Celownik ж.р.', 'l05', 'Окончание как в miejscownik: mamie, siostrze, Ani, koleżance.', 'celownik rodzaj żeński'),
    'dat-neut': rule('Celownik ср.р.: -u', 'l05', 'dziecko → dziecku, okno → oknu.', 'celownik rodzaj nijaki'),
    'dat-pl': rule('Celownik мн.ч.: -om', 'l05', 'rodzice → rodzicom, dzieci → dzieciom, koledzy → kolegom.', 'celownik liczba mnoga'),
    'dat-pron': rule('Местоимения в celowniku', 'l05', 'mi/mnie, ci/tobie, mu/jemu, jej, nam, wam, im. Короткие формы без ударения (Podoba mi się, Jest mi zimno), длинные — после предлогов и под ударением (dzięki tobie).', 'zaimki celownik mi mnie'),
    'brakuje': rule('brakować komu? czego?', 'l05', 'Кому не хватает — celownik, чего — dopełniacz: Brakuje mi rodziny.', 'brakuje mi czego'),

    // --- czas przeszły (l06)
    'past-form': rule('Образование прошедшего времени', 'l06', 'Основа инфинитива + ł + личное окончание: być → byłem / byłam / byłeś / byłaś; robić → robiłaś.', 'czas przeszły polish past tense'),
    'past-mo': rule('-li или -ły?', 'l06', '-li — если в группе есть хотя бы один мужчина (Marek i Ania byli). -ły — только женщины, дети, предметы, животные (Ania i Kasia były, dzieci jadły).', 'rodzaj męskoosobowy czas przeszły'),
    'past-irr': rule('Нерегулярное прошедшее', 'l06', 'iść → szedł / szła / szli; móc → mógł / mogła; wziąć → wziął / wzięła; jeść → jadł / jadła / jedli.', 'czas przeszły nieregularne'),

    // --- aspekt (l07)
    'asp-ndk': rule('Несовершенный вид: процесс и повтор', 'l07', 'codziennie, często, zwykle, przez godzinę, cały wieczór → ndk: Codziennie wstaję o 7. Cały wieczór oglądałem TV.', 'aspekt niedokonany'),
    'asp-dk': rule('Совершенный вид: результат', 'l07', 'w końcu, już, nagle, za godzinę, обещание конкретного результата → dk: W końcu skończyłem. Jutro oddam ci książkę.', 'aspekt dokonany'),
    'asp-bg': rule('Фон (ndk) + событие (dk)', 'l07', 'Длительное действие-фон — ndk, внезапное событие — dk: Kiedy jadłem obiad, zadzwonił telefon.', 'aspekt kiedy jadłem zadzwonił'),
    'asp-pairs': rule('Видовые пары', 'l07', 'kupować–kupić, brać–wziąć, mówić–powiedzieć, oglądać–obejrzeć, kłaść–położyć, widzieć–zobaczyć.', 'pary aspektowe'),

    // --- czas przyszły (l08)
    'fut-dk': rule('Будущее dk — простая форма', 'l08', 'Совершенный вид образует будущее без «będę»: zrobię, pojadę, zdam. «Będę zdać» — ошибка.', 'czas przyszły prosty'),
    'fut-ndk': rule('Будущее ndk — będę + …', 'l08', 'będę, będziesz, będzie, będziemy, będziecie, będą + инфинитив или форма на -ł: będziemy oglądać = będziemy oglądali.', 'czas przyszły złożony'),
    'fut-clause': rule('Будущее в придаточных', 'l08', 'После kiedy / jeśli о будущем ставим будущее время, а не настоящее: Kiedy będziesz w Warszawie, zadzwoń. Kiedy wrócisz…', 'kiedy będziesz czas przyszły'),
    'mieć-zamiar': rule('mieć zamiar + инфинитив', 'l08', 'Mam zamiar = собираюсь: Mam zamiar kupić nowy telefon.', 'mam zamiar'),

    // --- czasowniki ruchu (l09)
    'motion-uni': rule('iść / jechać — сейчас, в одну сторону', 'l09', 'Конкретное движение сейчас или один раз: Teraz idę do sklepu. Jutro jadę do Krakowa.', 'iść czy chodzić'),
    'motion-multi': rule('chodzić / jeździć — регулярно', 'l09', 'Привычка, повтор, «вообще»: Codziennie chodzę pieszo. Często jeżdżę pociągiem.', 'chodzić jeździć regularnie'),
    'motion-prefix': rule('Приставки глаголов движения', 'l09', 'przy- (прибыть), wy- (выйти/уехать), w- (войти), prze- (через), do- (до), od- (от/отправиться), z-/s- (вниз), po- (начать движение): wychodzić z domu, przechodzić przez ulicę, odjeżdżać z peronu.', 'czasowniki ruchu przedrostki'),

    // --- tryb rozkazujący (l10)
    'imp-form': rule('Образование повелительного', 'l10', 'Берём 3 л. мн.ч. и убираем -ą: piją → pij! pijcie!; palą → pal!', 'tryb rozkazujący'),
    'imp-irr': rule('Нерегулярный императив', 'l10', 'być → bądź, wziąć → weź, mieć → miej, jeść → jedz, iść → idź (мы: chodźmy / idźmy).', 'tryb rozkazujący nieregularny'),
    'imp-polite': rule('Вежливая просьба', 'l10', 'Proszę + инфинитив (Proszę oddychać) или Niech pan/pani + 3 л. (Niech pani usiądzie).', 'niech pan proszę usiąść'),
    'imp-neg': rule('Отрицательный императив', 'l10', 'В запретах обычно несовершенный вид: Nie pal! Nie jedz tego!', 'tryb rozkazujący przeczenie'),

    // --- tryb przypuszczający (l11)
    'cond-form': rule('Сослагательное наклонение', 'l11', 'Форма на -ł + by + окончание: chciałbym, mógłbyś, zadzwoniłbym, chciałabym.', 'tryb przypuszczający'),
    'cond-gdyby': rule('Нереальное условие: gdyby', 'l11', 'Gdybym / gdybyś / gdyby + форма на -ł, затем сослагательное: Gdybym miała pieniądze, kupiłabym dom. Gdybyśmy wygrali, pojechalibyśmy.', 'gdybym miał'),
    'cond-real': rule('Реальное условие: jeśli', 'l11', 'Реальная возможность → jeśli + будущее, без «by»: Jeśli będzie ładna pogoda, pójdziemy na plażę.', 'jeśli czy gdyby'),
    'zeby': rule('żeby + форма на -ł', 'l11', 'Желание или просьба о другом человеке: Chcę, żebyś przyszedł. Mama chce, żebyś wrócił. Форма -bym/-byś присоединяется к żeby.', 'żeby żebyś polish'),
    'powinien': rule('powinien / powinnaś', 'l11', 'ja: powinienem/powinnam, ty: powinieneś/powinnaś, on: powinien, ona: powinna + инфинитив.', 'powinienem powinnam'),

    // --- stopniowanie (l12)
    'comp-form': rule('Сравнительная степень', 'l12', '-szy / -ejszy, часто с чередованием: ładny → ładniejszy, wysoki → wyższy, drogi → droższy. Согласуется с существительным: ładniejsza sukienka.', 'stopniowanie przymiotników'),
    'comp-irr': rule('Нерегулярные степени', 'l12', 'dobry → lepszy → najlepszy, zły → gorszy, duży → większy, mały → mniejszy; наречия: dobrze → lepiej, źle → gorzej.', 'lepszy najlepszy lepiej'),
    'comp-niz-od': rule('niż + mianownik / od + dopełniacz', 'l12', 'Kraków jest mniejszy niż Warszawa = Kraków jest mniejszy od Warszawy.', 'niż czy od porównanie'),
    'comp-analytic': rule('bardziej / najbardziej', 'l12', 'Для длинных прилагательных и причастий — описательная форма: bardziej interesujący, najbardziej interesująca.', 'bardziej najbardziej'),
    'im-tym': rule('im…, tym…', 'l12', 'Чем…, тем…: Im więcej się uczysz, tym więcej wiesz.', 'im tym polish'),

    // --- liczebniki (l13)
    'num-234': rule('2, 3, 4 + mianownik мн.ч.', 'l13', 'Также 22–24, 32–34…: trzy bilety, dwadzieścia dwa lata, dwa złote.', 'liczebniki dwa trzy cztery'),
    'num-5': rule('5+ + dopełniacz мн.ч.', 'l13', '5–21, 25–31… → dopełniacz: pięć złotych, pięć lat, dwanaście lat. Люди-мужчины: pięciu studentów.', 'liczebniki pięć dopełniacz'),
    'num-dwie': rule('dwa / dwie / dwoje', 'l13', 'dwie — женский род (dwie córki), dwa — м.р. и ср.р. (dwa koty), dwoje — дети и смешанные группы (dwoje dzieci).', 'dwa dwie dwoje'),
    'num-date': rule('Даты и время', 'l13', 'Дата: порядковое + месяц в dopełniacz (trzeciego maja). Время: o + порядковое в miejscownik (o piątej).', 'daty po polsku'),

    // --- zaimki (l14)
    'pron-n': rule('n-формы после предлогов', 'l14', 'После предлога местоимения 3-го лица получают n-: na niego, do niej, z nią, o nich.', 'do niego z nią zaimki'),
    'pron-long': rule('Короткая или длинная форма', 'l14', 'После предлогов и под ударением — длинная (dla ciebie, o tobie); без ударения — короткая (Pomóż mi. Widzę cię).', 'zaimki krótkie długie'),
    'pron-loc': rule('Местоимения в miejscowniku', 'l14', 'o mnie, o tobie, o nim, o niej, o nas, o was, o nich.', 'zaimki miejscownik'),
    'swoj': rule('swój', 'l14', 'Если владелец — подлежащее предложения, используем swój: Anna zabrała swój parasol (свой). Jej parasol — зонт другой женщины.', 'swój czy mój'),
    'sie': rule('się', 'l14', 'Возвратность и взаимность (kłócić się, poznać się) и безличные конструкции (mówi się, że…).', 'się polish'),

    // --- zdania złożone (l15)
    'ktory': rule('Падеж слова «który»', 'l15', 'Падеж определяет глагол или предлог в придаточном: film, o którym (o + Ms.) mówiłem; kobieta, którą (kogo? B.) poznałem.', 'który która które przypadki'),
    'zeby-cel': rule('żeby — цель', 'l15', 'Цель действия: Uczę się, żeby zdać egzamin (то же подлежащее → инфинитив).', 'żeby cel'),
    'concession': rule('Уступка: chociaż, mimo', 'l15', 'chociaż / mimo że + предложение: Poszedł, chociaż padał deszcz. mimo + dopełniacz: mimo deszczu, mimo złej pogody.', 'chociaż mimo że'),
    'dlatego': rule('Причина и следствие', 'l15', 'Причина: bo, ponieważ (Jestem zmęczony, bo…). Следствие: dlatego, więc (Jestem zmęczony, dlatego idę spać).', 'dlatego ponieważ'),
    'opinion': rule('Фразы мнения', 'l15', 'Moim zdaniem (narzędnik!), Uważam, że…, Wydaje mi się, że…, Z jednej strony…, z drugiej strony…', 'wyrażanie opinii po polsku'),
    'comma': rule('Запятая перед союзами', 'l15', 'В польском перед że, który, żeby, bo, ponieważ, chociaż всегда ставится запятая: Myślę, że masz rację.', 'przecinek przed że'),

    // --- strona bierna (l16)
    'pass-zostac': rule('zostać + причастие (событие)', 'l16', 'Совершившееся событие в пассиве: Złodziej został zatrzymany. Dom został zbudowany w 1990 roku.', 'strona bierna został'),
    'part-pass': rule('Страдательное причастие', 'l16', '-ny / -ony / -ty, согласуется с существительным: sklep jest otwarty, list został wysłany, drzwi są zamknięte (мн.ч.).', 'imiesłów przymiotnikowy bierny'),
    'impersonal-no': rule('Безличные формы -no / -to', 'l16', 'Без указания деятеля: napisano (было написано), zbudowano (построили).', 'formy bezosobowe no to'),
    'part-act': rule('Действительное причастие -ący', 'l16', 'От несовершенного вида, согласуется в роде: siedzący mężczyzna, siedząca kobieta.', 'imiesłów przymiotnikowy czynny'),
    'przez': rule('przez + biernik (кем?)', 'l16', 'Деятель в пассиве: Wiersz został napisany przez Szymborską.', 'strona bierna przez kogo'),

    // --- odczasownikowe (l17)
    'verbal-noun': rule('Отглагольные существительные', 'l17', '-nie / -cie: gotować → gotowanie, pływać → pływanie, palić → palenie. Склоняются как ср.р.: interesuję się pływaniem, nie lubię sprzątania.', 'rzeczowniki odczasownikowe'),
    'adv-part': rule('Деепричастие -ąc', 'l17', 'Одновременное действие того же подлежащего: Słuchając muzyki, gotuję. ❌ Jadąc autobusem, zepsuł się silnik — разные подлежащие.', 'imiesłów przysłówkowy ąc'),

    // --- mowa zależna (l18)
    'reported-tense': rule('Нет согласования времён', 'l18', 'В косвенной речи время не сдвигается: «Jestem zmęczony» → Powiedział, że jest zmęczony.', 'mowa zależna polish'),
    'indirect-czy': rule('czy в косвенном вопросе', 'l18', 'Вопрос «да/нет» в косвенной речи вводится через czy: Zapytała, czy mam czas.', 'pytania pośrednie czy'),
    'indirect-zeby': rule('Просьба → żeby', 'l18', 'Косвенная просьба или приказ: Poprosił, żebym zamknęła okno.', 'poprosił żebym'),
    'indirect-q': rule('Косвенный вопрос', 'l18', 'Вопросительное слово + прямой порядок слов: Czy wie pan, gdzie jest urząd? Nie wiem, o której otwierają.', 'pytania pośrednie'),
    'pan-pani': rule('Pan / Pani + 3-е лицо', 'l18', 'Вежливое обращение: Czy mógłby pan…? Czy mogłaby Pani…? (глагол в 3-м лице, не «mógłbyś»).', 'forma grzecznościowa pan pani'),

    // --- pisanie (l19, l20)
    'letter-formal': rule('Формальный и неформальный стиль', 'l19', 'Формально: Szanowni Państwo / Szanowna Pani … Z poważaniem, обращение Pan/Pani + 3 л. Неформально: Cześć / Droga Kasiu … Pozdrawiam, Buziaki.', 'list formalny po polsku'),
    'vocative': rule('Звательный падеж (wołacz)', 'l19', 'В обращениях: Anna → Anno, Kasia → Kasiu, Marek → Marku, Tomasz → Tomaszu, pan dyrektor → Panie Dyrektorze.', 'wołacz polish vocative'),
    'letter-phrases': rule('Устойчивые фразы писем', 'l19', 'Piszę w sprawie…, Zwracam się z prośbą o…, Z góry dziękuję za odpowiedź, W załączniku przesyłam…', 'zwroty list formalny'),
    'writing-genres': rule('Жанры письменной части', 'l20', 'Рассказ: Najpierw… Potem… Nagle… Na koniec. Мнение: тезис → аргументы → вывод. Объявление: кто, что, где, когда, контакт.', 'egzamin B1 pisanie'),
    'dbac-o': rule('dbać o + biernik', 'l20', 'dbać o środowisko, o zdrowie, o dzieci.', 'dbać o co'),

    // --- дополнительно для экзаменационных заданий
    'adj-pred': rule('Прилагательное после «być» → mianownik', 'l03', 'Существительное после być стоит в narzędnik (jest lekarzem), а прилагательное — в mianownik: Historia jest ciekawa (не «ciekawą»).', 'być + przymiotnik mianownik'),
    'ins-instrument': rule('Чем? (средство, инструмент) → narzędnik', 'l03', 'Чем сделано/написано: pisać długopisem, napisana trudnym językiem, podzielić jabłko widelcem.', 'narzędnik czym'),
    'adj-agree': rule('Согласование прилагательного', 'l01', 'Прилагательное согласуется с существительным в роде, числе и падеже: dawne słowa (мн.ч., не мужско-личное), dawni przyjaciele (мужско-личное).', 'zgoda przymiotnika z rzeczownikiem'),
    'loc-prep': rule('po, w, na, o, przy + miejscownik', 'l04', 'po kilku stronach (после нескольких страниц), w internecie, na stole, o tobie, przy stole.', 'przyimki z miejscownikiem'),
    'conj': rule('Союзы', 'l15', 'czyli — то есть; oraz — и, а также; ale — но; że — что; więc — поэтому; ani — ни; chociaż — хотя.', 'spójniki polskie'),
    'q-words': rule('Вопрос к части предложения', 'l18', 'Вопросительное слово стоит в том же падеже, что и ответ: Komu? — Piotrowi; Na kogo? — na koleżankę; Czym? — widelcem; Jak długo? — dwa tygodnie; Gdzie? — w sklepie.', 'zaimki pytające przypadki'),
    'transform': rule('Перефразирование с другим глаголом', 'l24', 'Новый глагол — новое управление: przyglądać się komu → obserwować kogo; wspominać co → opowiadać o czym; być w teatrze → pójść do teatru; znać adres → wiedzieć, jaki jest adres.', 'transformacje zdań polski B1'),
    'prep-time': rule('Предлоги места и времени', 'l24', 'przed + N. (przed wakacjami), w + Ms. (w internecie), nad + N. (nad morzem), na + B. — на срок (na trzy tygodnie), do + D. — в страну/город (do Grecji).', 'przyimki miejsca i czasu'),
    'ins-time': rule('Время года и суток → narzędnik', 'l03', 'Когда? без предлога: latem, zimą, wiosną, jesienią, wieczorem, nocą; с прилагательным — тоже narzędnik: późnym latem, zimnym wieczorem.', 'narzędnik czasu latem zimą'),
    'pron-acc-pl': rule('«Они» в biernik: ich или je', 'l14', 'Мужчины и смешанные группы → ich (widzę ich), остальные (женщины, дети, животные, предметы) → je: obserwować je (zwierzęta). После предлога: na nich / na nie.', 'zaimki ich je biernik'),
    'grac-w': rule('grać w / grać na', 'l17', 'grać w + biernik — игра, спорт: grać w piłkę, w tenisa, w szachy. grać na + miejscownik — инструмент: grać na gitarze.', 'grać w grać na'),
    'present-future': rule('Настоящее и будущее время', 'l08', 'Факт сейчас → настоящее (daje, mówi, informuje). Будущее ndk → będę + инфинитив/-ł (będziemy pracować). Будущее dk → простая форма (zmienią, przyjadą, poprowadzą).', 'czas teraźniejszy i przyszły'),

    // --- курс A1 (уроки k01–k26, по программе «Polski krok po kroku A1»)
    // --- курс A2 (уроки m01–m20)
    'a2-listen': rule('Как слушать', null, 'Каждую запись на экзамене A2 слушают дважды: в первый раз поймите, кто говорит и где, во второй — детали (числа, время, места). Текст записи открывайте только после ответа.', null, 'listening-sec'),
    'a2-01-conj': rule('Три типа спряжения', 'm01', '-m/-sz: czytam, czytasz, czyta, czytamy, czytacie, czytają (mieć, mieszkać, znać). -ę/-isz: mówię, mówisz, mówi… (robić, lubić; после cz, sz, ż, rz — -y: uczysz się). -ę/-esz: piszę, piszesz, pisze…; глаголы на -ować: pracuję, pracujesz.', 'koniugacja czasowników polski'),
    'a2-01-intro': rule('Рассказ о себе', 'm01', 'Nazywam się… / Mam na imię… · Mam 30 lat (mieć + возраст) · Pochodzę z Polski (z + dopełniacz) · Mieszkam w Krakowie · Pracuję jako… / Studiuję… · Mam brata i siostrę.', 'przedstawianie się po polsku'),
    'a2-02-adj': rule('Согласование прилагательных', 'm02', 'Прилагательное согласуется с существительным: м.р. -y/-i (wysoki brat), ж.р. -a (wysoka siostra), ср.р. -e (wysokie dziecko). Мн.ч. не мужско-личное — на -e: długie włosy, niebieskie oczy, miłe koleżanki.', 'przymiotniki rodzaj polski'),
    'a2-02-plural': rule('Мужско-личная форма мн.ч.', 'm02', 'Если в группе есть мужчина: miły → mili, młody → młodzi, dobry → dobrzy, wysoki → wysocy, wesoły → weseli. Без мужчин (женщины, животные, предметы): miłe, młode, dobre, wysokie, wesołe.', 'rodzaj męskoosobowy przymiotniki'),
    'a2-03-reflexive': rule('Возвратные глаголы с się', 'm03', 'się не меняется: myję się, myjesz się, myje się. Обычно стоит рядом с глаголом, но не в начале предложения: Codziennie się myję / Myję się codziennie. Частые: budzić się, myć się, ubierać się, czesać się, kłaść się spać (kładę się).', 'czasowniki zwrotne polski'),
    'a2-03-time': rule('Время: która godzina, o której', 'm03', 'Jest ósma (8:00), ósma piętnaście / kwadrans po ósmej (8:15), wpół do dziewiątej (8:30), za kwadrans dziewiąta (8:45). О которой? — o ósmej, o dwunastej. С… до…: od ósmej do szesnastej.', 'godziny po polsku'),
    'a2-03-freq': rule('Как часто?', 'm03', 'zawsze → zwykle → często → czasami → rzadko → nigdy. После nigdy обязательно nie: Nigdy nie jem mięsa.', 'przysłówki częstotliwości polski'),
    'a2-04-acc': rule('Biernik: что покупаем', 'm04', 'ж.р. -a → -ę: kawa → kawę, woda → wodę. Неодушевлённые м.р. и ср.р. не меняются: chleb, ser, mleko, masło. Одушевлённые м.р. → -a: kurczak → kurczaka.', 'biernik po polsku'),
    'a2-04-qty': rule('Количество + dopełniacz', 'm04', 'После слов меры — dopełniacz: kilo jabłek, pół kilo sera, butelka wody, karton mleka, litr soku, dziesięć jajek, trochę cukru.', 'dopełniacz ilość polski'),
    'a2-04-price': rule('Цены и сотни', 'm04', '1 złoty; 2, 3, 4 złote (и 22–24, 32–34…); 5–21 złotych, 25 złotych. Так же: grosz → 2 grosze → 5 groszy. Сотни: sto, dwieście, trzysta, czterysta, pięćset, sześćset, siedemset, osiemset, dziewięćset, tysiąc.', 'ceny po polsku złoty złote złotych'),
    'a2-05-neg': rule('Dopełniacz после отрицания', 'm05', 'Если глагол требует biernik, при отрицании ставим dopełniacz: jem mięso → nie jem mięsa; piję kawę → nie piję kawy; mam czas → nie mam czasu. Nie ma + dopełniacz: Nie ma zupy.', 'dopełniacz po negacji'),
    'a2-05-order': rule('Заказ в ресторане', 'm05', 'Poproszę… (+ biernik) · Dla mnie… · Na deser… · Co pan/pani poleca? · Czy są dania wegetariańskie? · Poproszę rachunek. · Smacznego!', 'w restauracji po polsku'),
    'a2-06-loc': rule('Miejscownik: где?', 'm06', 'w, na, przy, o, po + miejscownik. Твёрдая основа → -e с чередованием: stół → na stole, okno → przy oknie, szafa → w szafie, łazienka → w łazience (k → c). После k, g, ch и мягких → -u / -i: biurko → na biurku, pokój → w pokoju, kuchnia → w kuchni, mieszkanie → w mieszkaniu. Исключение: dom → w domu.', 'miejscownik po polsku'),
    'a2-06-flat': rule('Квартира и объявления', 'm06', 'В объявлениях: wynajmę — сдам, szukam — ищу, 2 pokoje, umeblowane — с мебелью, piętro — этаж, czynsz / opłaty — платежи, blisko metra — рядом с метро.', 'ogłoszenia mieszkanie po polsku'),
    'a2-07-imp': rule('Повелительное наклонение', 'm07', 'ty: idź, jedź, skręć, przejdź, zapytaj; wy: idźcie, skręćcie. Вежливо (pan/pani): Proszę iść prosto. Proszę skręcić w lewo.', 'tryb rozkazujący polski'),
    'a2-07-place': rule('Где? Предлоги места', 'm07', '+ narzędnik: przed kinem, za domem, nad rzeką, pod mostem, między bankiem a pocztą. + dopełniacz: obok banku, naprzeciwko dworca, koło parku, blisko centrum.', 'przyimki miejsca polski'),
    'a2-08-motion': rule('iść / jechać, chodzić / jeździć', 'm08', 'iść, chodzić — пешком; jechać, jeździć — на транспорте. Сейчас, в одну сторону: idę, jadę. Регулярно: chodzę, jeżdżę. jechać: jadę, jedziesz, jedzie, jedziemy, jedziecie, jadą. jeździć: jeżdżę, jeździsz, jeździ, jeździmy, jeździcie, jeżdżą.', 'czasowniki ruchu iść jechać'),
    'a2-08-transport': rule('Транспорт → narzędnik', 'm08', 'jadę autobusem, tramwajem, pociągiem, samochodem, metrem, taksówką; lecę samolotem. Велосипед: rowerem или na rowerze.', 'narzędnik środek transportu'),
    'a2-08-signs': rule('Надписи в общественных местах', 'm08', 'Kasy czynne… — кассы работают; Nieczynne — не работает; Proszę nie wchodzić — не входить; Wejście / Wyjście — вход / выход; Wyjście awaryjne — запасной выход; Zakaz palenia — курить запрещено.', 'napisy informacyjne po polsku'),
    'a2-09-past': rule('Прошедшее время', 'm09', 'Основа инфинитива + -ł- + окончание: (ja) czytałem / czytałam, (ty) czytałeś / czytałaś, on czytał, ona czytała, ono czytało. -eć → -iał-: mieć → miałem, widzieć → widziałam.', 'czas przeszły polski'),
    'a2-09-plural': rule('Прошедшее время мн.ч.: -li или -ły', 'm09', 'Если в группе есть мужчина: my byliśmy, wy byliście, oni byli (mieć → mieli, widzieć → widzieli). Если мужчин нет: my byłyśmy, wy byłyście, one były (miały, widziały).', 'czas przeszły liczba mnoga'),
    'a2-10-irr': rule('Нерегулярное прошедшее время', 'm10', 'iść: szedł, szła, szli · jeść: jadł, jadła, jedli · móc: mógł, mogła, mogli · wziąć: wziął, wzięła, wzięli · przyjść: przyszedł, przyszła, przyszli · być: był, była, byli. Окончания лица те же: szłam, mogłem, jedliśmy.', 'czasowniki nieregularne czas przeszły'),
    'a2-10-holiday': rule('Рассказ о каникулах', 'm10', 'Gdzie? nad morzem, nad jeziorem, w górach, na wsi, za granicą. Z kim? z rodziną, z przyjaciółmi. Gdzie mieszkałeś? w hotelu, w pensjonacie, pod namiotem. Pogoda: było ciepło / zimno, była ładna pogoda, padał deszcz.', 'wakacje po polsku opowiadanie'),
    'a2-11-bede': rule('Будущее время ndk: będę + …', 'm11', 'być в будущем: będę, będziesz, będzie, będziemy, będziecie, będą + инфинитив несовершенного вида (или форма на -ł): Jutro będę pracować / będę pracował(a). Слова будущего: jutro, pojutrze, za tydzień, w przyszłym roku.', 'czas przyszły polski A2'),
    'a2-11-dk': rule('Простое будущее совершенного вида', 'm11', 'Глагол dk спрягается как настоящее время, но значит будущее: zrobić → zrobię, zrobisz, zrobi; pojechać → pojadę, pojedziesz, pojedzie; napisać → napiszę; kupić → kupię. «Będę zrobić» — ошибка.', 'czas przyszły prosty dokonany'),
    'a2-11-zamiar': rule('mieć zamiar — собираться', 'm11', 'mieć zamiar + инфинитив: Mam zamiar studiować w Krakowie. Oni mają zamiar wyjechać. Похоже: planować + инфинитив / + biernik (Planuję wyjazd).'),
    'a2-12-ndk': rule('Несовершенный вид (ndk): процесс и повтор', 'm12', 'ndk — действие как процесс, его длительность или повтор: codziennie czytam, często dzwoniłem, przez godzinę gotowałam, kiedy jadłem, zadzwonił telefon (фон). Настоящее время есть только у ndk.', 'aspekt czasownika A2'),
    'a2-12-dk': rule('Совершенный вид (dk): результат', 'm12', 'dk — законченное действие, результат, одно событие: w końcu napisałam, już wysłałeś?, wczoraj kupiłem telefon. В будущем: jutro zadzwonię (= позвоню). Формы настоящего у dk означают будущее.'),
    'a2-12-pairs': rule('Видовые пары', 'm12', 'dk чаще всего образуется приставкой: pisać → napisać, czytać → przeczytać, robić → zrobić, jeść → zjeść, pić → wypić, gotować → ugotować, dzwonić → zadzwonić. Бывает другая основа: kupować → kupić, oglądać → obejrzeć, brać → wziąć.'),
    'a2-13-boli': rule('Boli mnie… — у меня болит', 'm13', 'То, что болит, стоит в mianowniku и согласуется с глаголом: boli mnie głowa (ед.ч.), bolą mnie zęby, bolą mnie plecy (мн.ч.). «Mnie» — форма от ja: boli mnie, boli cię, boli go, boli ją. Врач спрашивает: Co panu / pani dolega?', 'u lekarza po polsku'),
    'a2-13-celownik': rule('Местоимения в celowniku', 'm13', 'Кому? ja → mi (mnie), ty → ci (tobie), on → mu (jemu), ona → jej, my → nam, wy → wam, oni → im. Jest mi zimno, podoba mi się, co mu dolega? Длинные формы — под ударением и после предлогов.'),
    'a2-13-musiec': rule('musieć и powinien', 'm13', 'musieć: muszę, musisz, musi, musimy, musicie, muszą + инфинитив (надо, обязательно). powinien (стоит, следует): ja powinienem / powinnam, ty powinieneś / powinnaś, on powinien, ona powinna, oni powinni: Powinieneś odpocząć.'),
    'a2-13-apteka': rule('В аптеке', 'm13', 'Poproszę coś na ból głowy / na kaszel / na katar (na + biernik). Lek bez recepty / na receptę. Jak to brać? — Dwa razy dziennie po jednej tabletce.'),
    'a2-14-pogoda': rule('Погода', 'm14', 'Jest ciepło / zimno / gorąco / chłodno / słonecznie / pochmurno. Pada deszcz / śnieg. Świeci słońce. Wieje wiatr. Градусы: 1 stopień, 2–4 stopnie, 5+ stopni: minus dziesięć stopni.', 'pogoda po polsku'),
    'a2-14-narz': rule('Когда? Время года и суток', 'm14', 'Время года в narzędniku без предлога: wiosną, latem, jesienią, zimą (можно и w lecie, w zimie). Время суток: rano, w południe, po południu, wieczorem, w nocy.'),
    'a2-14-daty': rule('Месяцы и даты', 'm14', 'В каком месяце? w + miejscownik: w styczniu, w lutym, w marcu, w kwietniu, w maju, w czerwcu, w lipcu, w sierpniu, we wrześniu, w październiku, w listopadzie, w grudniu. Дата «когда?» — порядковое число в dopełniaczu: piętnastego marca. «Какое сегодня число?» — Dzisiaj jest piętnasty marca.', 'daty po polsku'),
    'a2-15-interes': rule('interesować się, lubić', 'm15', 'interesować się + narzędnik: interesuję się muzyką, sportem, historią. lubić + инфинитив (lubię czytać) или + biernik (lubię muzykę).', 'czas wolny po polsku'),
    'a2-15-grac': rule('grać w / grać na', 'm15', 'grać w + biernik — игры и спорт: w piłkę, w tenisa, w szachy, w karty. grać na + miejscownik — инструменты: na gitarze, na pianinie, na skrzypcach.'),
    'a2-15-zaproszenie': rule('Приглашение и время', 'm15', 'Masz ochotę pójść do kina? Może pójdziemy w sobotę na…? Spotkajmy się przed kinem o… Ответы: Chętnie! / Świetny pomysł! / Niestety nie mogę, bo… / Może innym razem. Время: o wpół do ósmej = 7.30, kwadrans po szóstej = 6.15, za kwadrans siódma = 6.45.', 'zaproszenie do kina po polsku'),
    'a2-16-zawod': rule('Профессии: być + narzędnik', 'm16', 'Kim jesteś z zawodu? — Jestem nauczycielem / lekarką / inżynierem (być + narzędnik). Женские формы: nauczycielka, lekarka, kelnerka, fryzjerka; sprzedawca → sprzedawczyni.', 'zawody po polsku'),
    'a2-16-pracowac': rule('pracować jako / pracować w', 'm16', 'pracować jako + mianownik: Pracuję jako kierowca (но: Jestem kierowcą). Где? w + miejscownik: w szpitalu, w banku, w szkole, w biurze, w fabryce; na poczcie, na uczelni.'),
    'a2-16-ankieta': rule('Анкета: личные данные', 'm16', 'miejsce urodzenia (Urodziłem się w Poznaniu → Poznań — в анкете именительный падеж), miejsce zamieszkania, wykształcenie: podstawowe / średnie / wyższe, stan cywilny: kawaler / żonaty (о мужчине), panna / zamężna (о женщине), rozwiedziony / rozwiedziona.'),
    'a2-17-chcialbym': rule('chciałbym / chciałabym', 'm17', 'Вежливое желание: мужчина — chciałbym, женщина — chciałabym + инфинитив: Chciałabym wysłać paczkę. Chciałbym otworzyć konto.', 'na poczcie po polsku'),
    'a2-17-mogby': rule('Czy mógłby pan…? Czy mogę…?', 'm17', 'Вежливая просьба: к мужчине — Czy mógłby pan…?, к женщине — Czy mogłaby pani…?, к другу — Czy mógłbyś / mogłabyś…? Разрешение: Czy mogę zapłacić kartą?'),
    'a2-17-dane': rule('Почта, банк, ведомство', 'm17', 'Poczta: list polecony, paczka, znaczek, nadawca, odbiorca. Bank: konto, przelew, wpłacić / wypłacić pieniądze, w bankomacie. Urząd: formularz, wniosek, podpis, okienko. Proszę wypełnić formularz drukowanymi literami.'),
    'a2-18-zyczenia': rule('Пожелания', 'm18', 'Wszystkiego najlepszego z okazji urodzin / imienin / świąt (z okazji + dopełniacz)! Życzę ci (komu? — celownik) zdrowia, szczęścia, sukcesów (чего? — dopełniacz). Готовые формулы: Sto lat!, Wesołych Świąt!, Szczęśliwego Nowego Roku!, Powodzenia!', 'życzenia po polsku'),
    'a2-18-celownik': rule('Celownik существительных (кому?)', 'm18', 'М.р.: -owi (synowi, Tomkowi, nauczycielowi), исключения: bratu, ojcu, panu, chłopcu. Ж.р.: -e / -i, как в miejscowniku: mamie, siostrze, córce, koleżance, babci, cioci. Ср.р.: -u (dziecku). Глаголы с celownikiem: dać, kupić, życzyć, dziękować, pomagać.'),
    'a2-18-swieta': rule('Польские праздники', 'm18', 'Nowy Rok — 1 stycznia, Wielkanoc — весной (воскресенье и понедельник), Wigilia — 24 grudnia, Boże Narodzenie — 25–26 grudnia. Imieniny — именины: в Польше их празднуют почти как день рождения.'),
    'a2-19-stopien': rule('Степени сравнения прилагательных', 'm19', 'Сравнительная: -szy / -ejszy: tani → tańszy, nowy → nowszy, ładny → ładniejszy, wysoki → wyższy. Превосходная: naj- + сравнительная: najtańszy, najładniejszy. Длинные слова: bardziej / najbardziej interesujący. Согласование: wyższa (ж.р.), wyższe (ср.р.).', 'stopniowanie przymiotników'),
    'a2-19-nieregularne': rule('Нерегулярные формы', 'm19', 'dobry → lepszy → najlepszy, zły → gorszy → najgorszy, duży → większy → największy, mały → mniejszy → najmniejszy. Наречия: dobrze → lepiej → najlepiej, źle → gorzej, dużo → więcej → najwięcej, mało → mniej → najmniej.'),
    'a2-19-niz': rule('niż / od', 'm19', 'Сравнение: niż + mianownik (Ewa jest wyższa niż Ania) или od + dopełniacz (Ewa jest wyższa od Ani). То же с местоимениями: starszy niż ja = starszy ode mnie.'),
    'a2-20-format': rule('Экзамен A2: формат', 'm20', 'Четыре части: аудирование (25 мин, 30 б.), чтение с грамматикой (45 мин, 30 б.), письмо (45 мин, 20 б.), говорение (до 10 мин, 40 б.). Нужно набрать не меньше 50% в каждой части. Каждую запись слушают два раза.', 'egzamin A2 język polski'),
    'a2-20-napisy': rule('Надписи', 'm20', 'Nieczynne — не работает / закрыто. Wejście / Wyjście — вход / выход. Wstęp wolny — вход бесплатный. Zajęte / Wolne — занято / свободно. Szatnia — гардероб. Kasa — касса. Proszę nie palić — не курить.'),
    'a2-20-forma': rule('Как выбрать форму', 'm20', 'Смотрите на слово перед пропуском: предлог (w domu → miejscownik, do domu → dopełniacz), отрицание (nie mam czasu → dopełniacz), глагол (jadę autobusem → narzędnik, interesuję się muzyką → narzędnik), подлежащее (oni byli, one były).'),
    'a2-20-ramka': rule('Слова из рамки', 'm20', 'Сначала прочитайте весь текст, затем вставьте слова, в которых уверены. Проверяйте грамматику: часть речи, падеж, время. Каждое слово из рамки используется один раз, лишние слова бывают.'),
    'a1-listen': rule('Как слушать', null, 'Послушайте два раза: сначала общий смысл, потом детали (имена, цифры, время). Текст записи открывайте только после ответа.', null, 'listening-sec'),
    'a1-sounds': rule('Польские буквы и звуки', 'k01', 'sz = ш, cz = ч, rz и ż = ж, ch и h = х, ś/si — мягкое «щ», ć/ci — мягкое «ч», ź/zi — мягкое «ж», ń/ni — «нь», ł — как английское w, y — «ы», ó — «у». Ударение почти всегда на предпоследнем слоге.', 'polski alfabet wymowa'),
    'a1-formal': rule('Вежливо и по-дружески', 'k01', 'Официально: Dzień dobry, Jak się pan/pani nazywa?, Do widzenia. Неофициально: Cześć, Jak masz na imię? / Jak się nazywasz?, Na razie.', 'powitania po polsku'),
    'a1-numbers': rule('Числительные', 'k01', '0 zero, 1 jeden, 2 dwa, 3 trzy, 4 cztery, 5 pięć, 6 sześć, 7 siedem, 8 osiem, 9 dziewięć, 10 dziesięć; 11 jedenaście … 19 dziewiętnaście; 20 dwadzieścia, 30 trzydzieści, 40 czterdzieści, 50 pięćdziesiąt; 100 sto, 200 dwieście, 300 trzysta, 500 pięćset, 1000 tysiąc.', 'liczebniki polskie'),
    'a1-byc': rule('być — быть', 'k02', 'ja jestem, ty jesteś, on/ona/ono jest, my jesteśmy, wy jesteście, oni/one są.', 'czasownik być'),
    'a1-conj-am': rule('Спряжение -m, -sz', 'k02', 'mieszkać: mieszkam, mieszkasz, mieszka, mieszkamy, mieszkacie, mieszkają. Так же: mieć (mam, masz… mają), czytać, znać, pamiętać.', 'koniugacja m sz'),
    'a1-gender': rule('Род существительных', 'k03', 'Согласный на конце — м.р. (dom, stół), -a — ж.р. (szkoła, kawa), -o, -e, -um — ср.р. (okno, morze, muzeum). Исключения: mężczyzna, kierowca — м.р. на -a.', 'rodzaj rzeczownika'),
    'a1-ten': rule('Kto? Co? ten / ta / to', 'k03', 'Kto to jest? — о людях и животных; Co to jest? — о предметах. ten dom (м.р.), ta książka (ж.р.), to okno (ср.р.).', 'kto to jest co to jest'),
    'a1-adj': rule('Прилагательные: -y/-i, -a, -e', 'k03', 'м.р. nowy dom, ж.р. nowa szkoła, ср.р. nowe okno. После k, g → -i: wysoki, drogi.', 'przymiotniki rodzaj'),
    'a1-conj-isz': rule('Спряжение -ę, -isz / -ysz', 'k04', 'mówić: mówię, mówisz, mówi, mówimy, mówicie, mówią. После cz, rz, sz, ż — -y: uczyć się → uczysz się, słyszeć → słyszy.', 'koniugacja ę isz'),
    'a1-ins-prof': rule('Kim jesteś? → narzędnik', 'k05', 'Профессия после być: Jestem lekarzem (м.р. -em), Jestem lekarką (ж.р. -ą). Так же interesować się czym?: muzyką, sportem.', 'narzędnik zawody'),
    'a1-age': rule('Возраст: rok, lata, lat', 'k05', '1 rok; 2–4, 22–24, 32–34… lata; 5–21, 25–31… lat. Mam 23 lata, mam 30 lat.', 'ile masz lat'),
    'a1-conj-esz': rule('Спряжение -ę, -esz', 'k06', 'pisać: piszę, piszesz, pisze, piszemy, piszecie, piszą. Глаголы на -ować: gotować → gotuję, gotujesz.', 'koniugacja ę esz'),
    'a1-moj': rule('Притяжательные местоимения', 'k06', 'mój/moja/moje, twój/twoja/twoje, nasz/nasza/nasze, wasz…; jego, jej, ich — не изменяются: jej brat, jego siostra.', 'zaimki dzierżawcze'),
    'a1-lubic': rule('lubić + инфинитив / biernik', 'k06', 'Lubię czytać. Lubię kawę (biernik). grać w + игра (w tenisa), grać na + инструмент (na gitarze).', 'lubić co robić'),
    'a1-acc': rule('Biernik (винительный) ед.ч.', 'k07', 'ж.р.: -a → -ę, прил. -ą (poproszę zimną kawę). м.р. неодушевлённые и ср.р. не меняются (mam nowy telefon). м.р. одушевлённые → -a (mam brata).', 'biernik A1'),
    'a1-ins-z': rule('z + narzędnik; płacić czym?', 'k08', 'kanapka z serem, herbata z cytryną, sałatka z pomidorami (мн.ч. -ami). Płacę kartą / gotówką.', 'narzędnik z czym'),
    'a1-pl': rule('Множественное число (не мужско-личное)', 'k09', 'м.р. и ж.р. на твёрдый согласный → -y (banany, kawy); после k, g → -i (ogórki); ср.р. → -a (jabłka). Прилагательные → -e (czerwone pomidory). Исключение: oko → oczy.', 'liczba mnoga rzeczowników'),
    'a1-gen-neg': rule('Отрицание → dopełniacz', 'k10', 'Mam kawę → Nie mam kawy. Jest zupa → Nie ma zupy. Также szukać + dopełniacz: szukam pokoju.', 'dopełniacz po przeczeniu A1'),
    'a1-pron-ins': rule('Местоимения после предлогов', 'k10', 'z + narzędnik: ze mną, z tobą, z nim, z nią, z nami, z wami, z nimi. o + miejscownik: o mnie, o tobie, o nim, o niej.', 'zaimki osobowe narzędnik'),
    'a1-czyj': rule('Czyj? Czyja? Czyje?', 'k11', 'Czyj to dom? (м.р.) Czyja to książka? (ж.р.) Czyje to dziecko? (ср.р.)', 'czyj czyja czyje'),
    'a1-freq': rule('Как часто? Когда?', 'k11', 'zawsze, zwykle, często, czasami, rzadko, nigdy — с nigdy глагол всегда с «nie»: Nigdy nie piję kawy. rano, po południu, wieczorem, w nocy.', 'jak często po polsku'),
    'a1-time': rule('Который час?', 'k12', 'Jest ósma (8:00). O której? — o ósmej, o dziewiętnastej. 7:30 — wpół do ósmej, 6:45 — za piętnaście siódma, 6:15 — piętnaście po szóstej.', 'godziny po polsku'),
    'a1-days': rule('Дни недели', 'k12', 'w poniedziałek, we wtorek, w środę, w czwartek, w piątek, w sobotę, w niedzielę.', 'dni tygodnia'),
    'a1-past': rule('Прошедшее время', 'k13', 'być: byłem/byłam, byłeś/byłaś, był/była, byliśmy, byli/były. jeść → jadłem/jadłam; pójść → poszedłem/poszłam, oni poszli.', 'czas przeszły A1'),
    'a1-motion': rule('iść/chodzić, jechać/jeździć', 'k14', 'Сейчас, один раз → idę, jadę. Регулярно, часто → chodzę, jeżdżę.', 'iść chodzić jechać jeździć'),
    'a1-pron-acc': rule('Местоимения в biernik/dopełniacz', 'k14', 'Znam go / ją. Kocham cię. Widzisz mnie? После предлога — n-форма: od niej, do niego, na nią. dzwonić do kogo?: do ciebie.', 'zaimki osobowe biernik'),
    'a1-gen-pl': rule('Количество и упаковка + dopełniacz', 'k15', 'butelka wody, paczka herbaty, kilogram jabłek, pięć bułek (мн.ч. ж.р. — нулевое окончание), dużo pomidorów.', 'dopełniacz liczba mnoga A1'),
    'a1-num-noun': rule('Числительное + существительное', 'k15', '2, 3, 4 + mianownik мн.ч. (dwa listy); 5 и больше + dopełniacz мн.ч. (pięć listów).', 'liczebnik rzeczownik'),
    'a1-future': rule('Будущее время', 'k16', 'być: będę, będziesz, będzie, będziemy, będziecie, będą. ndk: będę robić. dk — простая форма: pojedziemy, zrobię.', 'czas przyszły A1'),
    'a1-weather': rule('Погода', 'k16', 'Jest ciepło / zimno / słonecznie / pochmurno — наречия. Pada deszcz / śnieg, świeci słońce, wieje wiatr.', 'pogoda po polsku'),
    'a1-podobac': rule('lubić или podobać się?', 'k17', 'Lubię Kraków — нравится давно, вообще (+ biernik). Podoba mi się ten film — впечатление (кому? — mi, ci, mu, jej). Мн.ч.: podobają mi się te buty.', 'lubić czy podobać się'),
    'a1-loc': rule('Miejscownik: где?', 'k18', 'w kuchni, w sypialni, w pokoju, na biurku, na kanapie, przy oknie, w dużym mieszkaniu (прил. -ym).', 'miejscownik A1'),
    'a1-prep-static': rule('Предлоги места', 'k19', 'na stole, w szafie; pod, nad, przed, za, między + narzędnik (pod łóżkiem, między oknem a drzwiami); obok, koło, u + dopełniacz (obok domu).', 'przyimki miejsca'),
    'a1-dokad': rule('Gdzie? или Dokąd?', 'k20', 'Gdzie? — w Krakowie, nad morzem, w górach, na północy. Dokąd? — do Krakowa, nad morze, w góry.', 'gdzie czy dokąd'),
    'a1-aspect-past': rule('Вид глагола в прошедшем', 'k21', 'Процесс, длительность → ndk: czytałem cały dzień. Результат → dk: przeczytałem książkę. Пары: robić–zrobić, pisać–napisać, kupować–kupić, oglądać–obejrzeć.', 'aspekt czas przeszły'),
    'a1-dates': rule('Даты', 'k21', 'W którym roku? — w 1995 roku. Kiedy? — trzeciego maja (порядковое и месяц в dopełniacz).', 'daty po polsku'),
    'a1-aspect-fut': rule('Вид глагола в будущем', 'k22', 'Процесс → będę + ndk: będę się uczyć cały wieczór. Результат → простая форма dk: napiszę ci jutro.', 'aspekt czas przyszły'),
    'a1-comp': rule('Степени сравнения прилагательных', 'k23', 'tani → tańszy → najtańszy; ładny → ładniejszy; stary → starszy; нерегулярные: dobry → lepszy, duży → większy, mały → mniejszy. za mały / za duży / w sam raz.', 'stopniowanie przymiotników A1'),
    'a1-nosic': rule('mieć na sobie / nosić + biernik', 'k23', 'Mam na sobie niebieską sukienkę. Zawsze noszę okulary.', 'mieć na sobie nosić'),
    'a1-comp-adv': rule('Степени сравнения наречий', 'k24', 'szybko → szybciej → najszybciej; dobrze → lepiej → najlepiej; ładnie → ładniej. Wyglądasz świetnie (wyglądać + наречие).', 'stopniowanie przysłówków'),
    'a1-powinien': rule('powinien / powinna', 'k25', 'ja: powinienem / powinnam; ty: powinieneś / powinnaś; on: powinien; ona: powinna; oni: powinni + инфинитив.', 'powinienem powinnam'),
    'a1-boli': rule('Boli mnie…', 'k25', 'Boli mnie głowa / gardło / brzuch (что болит — mianownik). Мн.ч.: bolą mnie nogi.', 'boli mnie głowa'),
    'a1-cond': rule('Вежливые просьбы: chciałbym, mógłby pan', 'k26', 'chciałbym (м.р.) / chciałabym (ж.р.) — я бы хотел(а). Czy mógłby pan…? Czy mogłaby pani…? — Не могли бы вы…?', 'tryb przypuszczający chciałbym'),

    // --- mówienie (l21)
    'describe': rule('Описание картинки', 'l21', 'na pierwszym planie, w tle, po lewej/prawej stronie; wyglądać na + biernik (wygląda na zmęczonego); być ubranym w + biernik (w czerwoną sukienkę).', 'opis obrazka po polsku'),
    'reactions': rule('Реакции в ситуациях', 'l21', 'Przepraszam → Nic się nie stało; Smacznego → Nawzajem; Dziękuję → Nie ma za co; плохая новость → Przykro mi; отказ → Szkoda, ale niestety nie mogę…', 'zwroty grzecznościowe po polsku'),
  };
})();
