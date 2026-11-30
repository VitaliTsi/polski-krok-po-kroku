/* Общий словарь частотных слов для перевода по клику.
   Формат значения: 'перевод'  |  'лемма|перевод'  |  'лемма|перевод|грамматика'.
   Ключ — словоформа в нижнем регистре. Слова, специфичные для статьи, лежат в её glossary (articles.js). */
(function () {
  'use strict';
  window.PL_DICT = {
    // союзы и частицы
    'i': 'и', 'a': 'а; и', 'ale': 'но', 'albo': 'или', 'lub': 'или', 'czy': 'ли; или', 'oraz': 'а также, и',
    'że': 'что (союз)', 'żeby': 'чтобы', 'aby': 'чтобы', 'bo': 'потому что', 'więc': 'поэтому, итак', 'jeśli': 'если', 'jeżeli': 'если',
    'gdyby': 'если бы', 'kiedy': 'когда', 'gdy': 'когда', 'jak': 'как', 'niż': 'чем (при сравнении)', 'też': 'тоже, также', 'także': 'также',
    'jednak': 'однако', 'jeszcze': 'ещё', 'już': 'уже', 'tylko': 'только', 'nawet': 'даже', 'bardzo': 'очень', 'tak': 'так; да',
    'nie': 'не; нет', 'to': 'это; то', 'czyli': 'то есть', 'dlatego': 'поэтому', 'ponieważ': 'потому что', 'chociaż': 'хотя', 'choć': 'хотя',
    'ani': 'ни', 'coraz': 'coraz|всё (более)|coraz częściej = всё чаще', 'zbyt': 'слишком', 'prawie': 'почти', 'około': 'около',
    'naprawdę': 'действительно, правда', 'oczywiście': 'конечно', 'niestety': 'к сожалению', 'może': 'móc|может; возможно|3 л. ед.ч.',

    // предлоги
    'w': 'в', 'we': 'w|в', 'na': 'на', 'do': 'do|в, до (куда)|+ dopełniacz', 'z': 'с; из', 'ze': 'z|с; из', 'od': 'od|от; с (от; с (о времени))|+ dopełniacz',
    'po': 'после; по', 'pod': 'под', 'przy': 'у, при, возле', 'przed': 'перед; до', 'za': 'за; через (о времени)', 'dla': 'dla|для|+ dopełniacz',
    'bez': 'без', 'o': 'о; в (о времени)', 'u': 'u|у|+ dopełniacz', 'przez': 'через; в течение; из-за', 'nad': 'над', 'między': 'между',
    'mimo': 'mimo|несмотря на|+ dopełniacz; mimo to = несмотря на это', 'dzięki': 'dzięki|благодаря|+ celownik', 'podczas': 'podczas|во время|+ dopełniacz',
    'zamiast': 'zamiast|вместо|+ dopełniacz', 'według': 'według|согласно (согласно, по мнению)|+ dopełniacz', 'wśród': 'wśród|среди|+ dopełniacz', 'spod': 'из-под',
    'obok': 'рядом с', 'koło': 'около, возле', 'ponad': 'более, свыше',

    // местоимения
    'ja': 'я', 'mnie': 'ja|меня; мне', 'mi': 'ja|мне|celownik', 'ty': 'ты', 'ciebie': 'ty|тебя', 'cię': 'ty|тебя', 'ci': 'ty|тебе',
    'on': 'он', 'ona': 'она', 'ono': 'оно', 'jego': 'on|его', 'go': 'on|его|biernik', 'mu': 'on|ему', 'niego': 'on|него|после предлога',
    'jej': 'ona|её; ей', 'ją': 'ona|её|biernik', 'nią': 'ona|ней, ею|после предлога', 'niej': 'ona|ней|после предлога',
    'my': 'мы', 'nas': 'my|нас', 'nam': 'my|нам', 'wy': 'вы', 'was': 'wy|вас', 'wam': 'wy|вам',
    'oni': 'они', 'one': 'они (не о мужчинах)', 'ich': 'oni|их', 'im': 'oni|им', 'nich': 'oni|них|после предлога', 'nimi': 'oni|ними',
    'się': 'себя (возвратная частица -ся)', 'sobie': 'siebie|себе; друг другу', 'siebie': 'себя',
    'co': 'что', 'kto': 'кто', 'coś': 'что-то', 'ktoś': 'кто-то', 'nic': 'ничего', 'nikt': 'никто',
    'który': 'который', 'która': 'który|которая', 'które': 'który|которые; которое', 'którzy': 'który|которые|мужско-личн.', 'których': 'który|которых; в которых',
    'ten': 'этот', 'ta': 'ten|эта', 'tego': 'ten|этого', 'tej': 'ten|этой', 'tym': 'ten|этим; тем', 'te': 'ten|эти',
    'taki': 'такой', 'takie': 'taki|такие; такое', 'każdy': 'каждый', 'wszyscy': 'все (люди)', 'wszystko': 'всё', 'wszystkim': 'wszystko|всем; всё|przede wszystkim = прежде всего',
    'cały': 'весь, целый', 'cała': 'cały|вся, целая', 'sam': 'сам; один', 'sami': 'sam|сами; одни',
    'swój': 'свой', 'mój': 'мой', 'moja': 'mój|моя', 'nasz': 'наш',

    // быть, иметь, мочь…
    'być': 'быть', 'jest': 'być|есть, является|3 л. ед.ч.', 'są': 'być|есть, являются|3 л. мн.ч.', 'jestem': 'być|я есть|1 л. ед.ч.',
    'był': 'być|был', 'była': 'być|была', 'było': 'być|было', 'byli': 'być|были|мужско-личн.', 'były': 'być|были', 'byłam': 'być|(я) была', 'byłem': 'być|(я) был',
    'będzie': 'być|будет', 'będą': 'być|будут',
    'mieć': 'иметь', 'ma': 'mieć|имеет, у него/неё есть', 'mają': 'mieć|имеют, у них есть', 'mam': 'mieć|у меня есть',
    'mogą': 'móc|могут', 'możemy': 'móc|можем', 'mógł': 'móc|мог', 'muszą': 'musieć|должны', 'musi': 'musieć|должен',
    'chcą': 'chcieć|хотят', 'chce': 'chcieć|хочет', 'wie': 'wiedzieć|знает',
    'można': 'можно', 'trzeba': 'нужно, надо', 'warto': 'стоит (имеет смысл)',
    'mówi': 'mówić|говорит', 'mówią': 'mówić|говорят', 'pracuje': 'pracować|работает', 'pracować': 'работать',
    'mieszka': 'mieszkać|живёт', 'mieszkają': 'mieszkać|живут',

    // числа
    'jeden': 'один', 'jedna': 'jeden|одна', 'jedno': 'jeden|одно', 'dwa': 'два', 'dwie': 'dwa|две|ж.р.', 'dwoje': 'dwoje|двое (двое (детей))|собирательное',
    'trzy': 'три', 'trzech': 'trzy|трёх', 'cztery': 'четыре', 'czterech': 'cztery|четырёх', 'pięć': 'пять', 'dziesięć': 'десять',
    'dwanaście': 'двенадцать', 'dwadzieścia': 'двадцать', 'sto': 'сто', 'tysiąc': 'тысяча', 'kilka': 'несколько', 'kilku': 'kilka|нескольких',
    'pierwszy': 'первый', 'drugi': 'второй', 'trzeci': 'третий',

    // время и частотность
    'dziś': 'сегодня', 'dzisiaj': 'сегодня', 'jutro': 'завтра', 'wczoraj': 'вчера', 'teraz': 'сейчас', 'potem': 'потом', 'później': 'позже, потом',
    'wtedy': 'тогда', 'zawsze': 'всегда', 'nigdy': 'никогда', 'często': 'часто', 'częściej': 'często|чаще|сравнительная степень', 'rzadko': 'редко', 'czasem': 'иногда', 'czasami': 'иногда',
    'codziennie': 'ежедневно', 'rano': 'утром', 'wieczorem': 'wieczór|вечером', 'zimą': 'zima|зимой', 'latem': 'lato|летом',
    'rok': 'год', 'roku': 'rok|года; в году', 'lat': 'rok|лет|dopełniacz мн.ч.', 'lata': 'rok|года|2–4 lata',
    'dzień': 'день', 'dnia': 'dzień|дня', 'dniu': 'dzień|дне, день|miejscownik', 'tydzień': 'неделя', 'tygodniu': 'tydzień|неделе|miejscownik: w tygodniu = в неделю',
    'raz': 'раз', 'razy': 'raz|раза, раз', 'temu': 'тому назад; этому',

    // частые существительные
    'polska': 'Польша', 'polsce': 'Polska|Польше|miejscownik: w Polsce', 'polski': 'польский', 'polaków': 'Polak|поляков|dopełniacz мн.ч.', 'polacy': 'Polak|поляки',
    'ludzie': 'człowiek|люди', 'ludzi': 'człowiek|людей|dopełniacz мн.ч.', 'dzieci': 'dziecko|дети', 'osób': 'osoba|человек, людей|dopełniacz мн.ч.: wiele osób', 'osoby': 'osoba|люди, лица',
    'szybko': 'быстро', 'wolno': 'медленно; можно', 'trudno': 'трудно', 'łatwo': 'легко', 'dobrze': 'хорошо', 'źle': 'плохо',
    'wiele': 'много', 'wielu': 'wiele|многие, многих|о людях', 'więcej': 'больше', 'mniej': 'меньше', 'dużo': 'много', 'mało': 'мало',
    'tam': 'там', 'tu': 'здесь', 'tutaj': 'здесь', 'gdzie': 'где', 'dlaczego': 'почему', 'dokąd': 'куда', 'skąd': 'откуда',
    'przede': 'przed|прежде|przede wszystkim = прежде всего',
  };
})();
