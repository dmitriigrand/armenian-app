// Eastern Armenian alphabet: ու and և count as letters in modern Armenian.
const lessons = [
  ["Ա", "ա", "а", "как «а» в слове «арбуз»", "Աист", "аист", "гласная"],
  ["Բ", "բ", "б", "как «б» в слове «бабушка»", "Բабушка", "бабушка", "согласная"],
  ["Գ", "գ", "г", "как «г» в слове «гора»", "Գора", "гора", "согласная"],
  ["Դ", "դ", "д", "как «д» в слове «дом»", "Դом", "дом", "согласная"],
  ["Ե", "ե", "йе / е", "в начале слова похоже на «йе»", "Եнот", "енот", "гласная"],
  ["Զ", "զ", "з", "как «з» в слове «зонт»", "Զонт", "зонт", "согласная"],
  ["Է", "է", "э", "как «э» в слове «эхо»", "Էхо", "эхо", "гласная"],
  ["Ը", "ը", "ə", "короткий нейтральный звук между «ы» и «а»", "Ըкать", "ыкать", "гласная"],
  ["Թ", "թ", "тʰ", "похоже на «т» с лёгким выдохом", "Թанк", "танк", "согласная"],
  ["Ժ", "ժ", "ж", "как «ж» в слове «жук»", "Ժук", "жук", "согласная"],
  ["Ի", "ի", "и", "как «и» в слове «ирис»", "Իрис", "ирис", "гласная"],
  ["Լ", "լ", "л", "как «л» в слове «луна»", "Լуна", "луна", "согласная"],
  ["Խ", "խ", "х", "похоже на русское «х», звук глубже", "Խлеб", "хлеб", "согласная"],
  ["Ծ", "ծ", "цʰ", "похоже на «ц» с лёгким выдохом", "Ծирк", "цирк", "согласная"],
  ["Կ", "կ", "к", "как «к» в слове «кот»", "Կот", "кот", "согласная"],
  ["Հ", "հ", "h", "лёгкий выдох, близко к английскому h", "Հобби", "хобби", "согласная"],
  ["Ձ", "ձ", "дз", "как начало слова «дзюдо»", "Ձюдо", "дзюдо", "согласная"],
  ["Ղ", "ղ", "gh", "глубокий звонкий звук; точного русского аналога нет", "Ղруша", "груша", "согласная"],
  ["Ճ", "ճ", "чʰ", "похоже на «ч» с лёгким выдохом", "Ճай", "чай", "согласная"],
  ["Մ", "մ", "м", "как «м» в слове «мама»", "Մама", "мама", "согласная"],
  ["Յ", "յ", "й", "как «й» в слове «йогурт»", "Յогурт", "йогурт", "согласная"],
  ["Ն", "ն", "н", "как «н» в слове «нос»", "Նос", "нос", "согласная"],
  ["Շ", "շ", "ш", "как «ш» в слове «шар»", "Շар", "шар", "согласная"],
  ["Ո", "ո", "во / о", "в начале слова похоже на «во»", "Ոда", "вода", "гласная"],
  ["Չ", "չ", "чʰ", "похоже на «ч» с лёгким выдохом", "Չай", "чай", "согласная"],
  ["Պ", "պ", "п", "как «п» в слове «пицца»", "Պицца", "пицца", "согласная"],
  ["Ջ", "ջ", "дж", "как «дж» в слове «джем»", "Ջем", "джем", "согласная"],
  ["Ռ", "ռ", "р", "раскатистое «р»", "Ռак", "рак", "согласная"],
  ["Ս", "ս", "с", "как «с» в слове «сок»", "Սок", "сок", "согласная"],
  ["Վ", "վ", "в", "как «в» в слове «ветер»", "Վетер", "ветер", "согласная"],
  ["Տ", "տ", "т", "похоже на «т» с лёгким выдохом", "Տанк", "танк", "согласная"],
  ["Ր", "ր", "р", "короткое, быстрое «р»", "Րыба", "рыба", "согласная"],
  ["Ց", "ց", "цʰ", "похоже на «ц» с лёгким выдохом", "Ցапля", "цапля", "согласная"],
  ["Ու", "ու", "у", "как «у» в слове «утка»", "Ուтка", "утка", "гласная"],
  ["Փ", "փ", "пʰ", "похоже на «п» с лёгким выдохом", "Փарта", "парта", "согласная"],
  ["Ք", "ք", "кʰ", "похоже на «к» с лёгким выдохом", "Քошка", "кошка", "согласная"],
  ["ԵՎ", "և", "йев", "сочетание звучит примерно как «ев»", "ԵՎро", "евро", "сочетание"],
  ["Օ", "օ", "о", "как «о» в слове «окно»", "Օкно", "окно", "гласная"],
  ["Ֆ", "ֆ", "ф", "как «ф» в слове «флаг»", "Ֆлаг", "флаг", "согласная"]
].map(([capital, lower, sound, note, word, translation, type]) => ({
  capital, lower, sound, note, word, translation, type,
  heading: `Буква за буквой<br /><span>${capital} · ${lower}</span>`,
  intro: `Познакомься с буквой ${capital} и попробуй прочитать слово с ней.`,
  hint: `В слове «${translation}» первая буква заменена на армянскую.`
}));

// Each pictogram matches the Russian mnemonic word shown with the Armenian letter.
const letterIllustrations = [
  "🐦", "👵", "🏔️", "🏠", "🦝", "☂️", "🔊", "💬", "🪖", "🪲",
  "🌸", "🌙", "🍞", "🎪", "🐈", "🎨", "🥋", "🍐", "🍵", "👩‍👧",
  "🥣", "👃", "🎈", "💧", "🍵", "🍕", "🍯", "🦀", "🧃", "🌬️",
  "🪖", "🐟", "🪶", "🦆", "🪑", "🐈", "💶", "🪟", "🚩"
];
lessons.forEach((lesson, index) => {
  lesson.illustration = letterIllustrations[index];
  lesson.illustrationCaption = lesson.translation;
  lesson.description = "";
});

// Short Russian sentences for the ten letter blocks, followed by cumulative review.
const blockSentenceExamples = [
  ["Аня дала деду яблоко.", "Галя и Аня идут домой.", "Дед дал бабушке банан."],
  ["Эти звёзды видны издалека.", "Зоя ест сыр и пьёт эскимо.", "Эта зима выдалась морозной."],
  ["Лиза ждёт тёплый лимонад.", "Жёлтый лист летит над домом.", "Тётя Лида купила журнал."],
  ["Художник и Катя искали цирк.", "Кекс стоял у холодильника.", "Цыплёнок нашёл книгу в кухне."],
  ["Дзюдоист Гена читает журнал.", "Мама купила чашку чая.", "Гамлет мечтал о джеме."],
  ["Йогурт во дворе, Нина нашла шишку.", "Йона увидел новый школьный двор.", "Нина нашла шапку и шёлковый шарф."],
  ["Джазовый певец Пётр читает рассказ.", "Робот принёс чашку и джем.", "Рита подарила Чаре журнал."],
  ["Света встретила Тиграна у вокзала.", "Три сестры рисуют весенний сад.", "Вера поставила стул у сарая."],
  ["Цыплёнок клюёт кукурузу у пруда.", "Путник купил цветы и утюг.", "Купец спрятал циркуль в сундук."],
  ["Ева нашла фото в Европе.", "Фильм о Европе был коротким.", "Новый фестиваль в Евпатории."]
];

const wordPools = {
  "а": "арбуз ананас апельсин автобус адрес альбом аптека артист аппарат авокадо автор акция анкета афиша армия атом абрикос аэропорт акула арена арфа",
  "б": "бабушка банан билет берег бумага барабан баран ботинок букет банка башня балкон блюдо борода борьба рыбак обед библиотека бегемот барашек ботинок",
  "г": "гора гусь гриб газета груша гитара город герой гнездо гвоздь огонь снег дорога берег магазин книга пирог сапог вокзал тигр агрегат гараж",
  "д": "дом дорога дыня дерево диван девочка дождь подарок город вода медведь одежда еда радуга дедушка доска доктор дверь сад досуг дракон",
  "е": "ель енот еда ехать едет ерунда если дерево лето место песня ветер неделя берег белка снег день река человек земля семья",
  "з": "зонт зебра замок зубы звезда завод зима заяц змея зеркало зарядка озеро воздух музыка гвоздь гроза узор корзина вокзал задача",
  "э": "этаж экран эхо эра эскиз эльф эго эмаль эпос эпилог эскимо энергия экономика экватор эклер экзамен экскурсия экспресс эксперимент эффект",
  "ы": "сыр мыло мышь бык рынок лыжи сын дым крыло рыба тыква пыль быстро был бутылка язык вымыть мышка крышка глыба крыша",
  "т": "танк торт тетрадь тигр театр тополь цветок работа ответ кот автобус билет туман плита стул артист футболист таблетка аптека трактор",
  "ж": "жук журнал жираф живот жизнь жёлтый пожар нож ложка лыжи одежда жалюзи художник бумажка книжка вежливый мороженое ежевика дрожжи багаж",
  "и": "ирис игла игра книга лимон зима кино тигр билет диван гриб магазин пирог машина картина карман сила письмо сирень лиса рисунок",
  "л": "луна лампа лодка лиса ложка яблоко стол платье молоко улыбка школа облако клубника велосипед самолёт мелодия телефон салат колокол плавать",
  "х": "хлеб хомяк холод хутор хор уха кухня охота запах сахар смех мех поход дух горох пух петух сухарь хруст хрусталь",
  "ц": "цирк цапля цена цветок цифра центр улица яйцо солнце кольцо танцы станция цыплёнок царь цепь циновка цех цедра цукат царапина цоколь",
  "к": "кот книга кино котёнок курица кошка кукла капуста картина карман коробка кухня куртка кружка ключ кровать колено класс клен каша кран",
  "дз": "дзюдо дзюдоист дзюдоистка дзюдоисты дзюдоистский дзынь дзета дзетта подземный подземка надземный подзаголовок подзарядка подзапрос подзона подзаработать подзимний предзимье подзаконный подзапись",
  "ч": "чай чаша часы человек черепаха чемодан черника чердак черта чулок чехол ключ дача свеча ночь печенье очки ручка мяч врач",
  "м": "мама море мяч машина музыка магазин молоко морковь мост медведь место месяц музей молния малина медаль метро мелодия мысль бумага",
  "й": "йогурт йод йога майор музей герой трамвай край сарай урожай чайка чайник майка йодистый район тайна бой стройка чай май урожай",
  "н": "нос ночь нитка нога небо книга окно банан танк диван звонок лимон снег сон страна кино машина карман конь носок ножницы",
  "ш": "шар школа шапка шуба шина шишка мышь машина карандаш камыш малыш душ каша кошка крыша уши ландыш шоколад шоссе шахматы",
  "во": "вода волк воздух ворона волосы вопрос вокзал возраст волшебник ворота воробей волнение ворс водопад водолаз водоросли водопровод водоворот воображение военный водород",
  "п": "папа поезд пицца парта папка пух подарок пёс пирог платье письмо парк перо полка пальто песня пуговица поездка папоротник пруд",
  "дж": "джем джин джунгли джаз джип джокер джинсы джазмен джазовый джентльмен джойстик джакузи джемпер джиу-джитсу джерси джинсовый джинсовка джинн джоуль джаз-клуб",
  "р": "рак рыба река рука работа радуга робот рисунок ромашка рюкзак рынок радио дорога гора дерево игра город пирог берег огород трава",
  "с": "сок собака сыр солнце сова стол снег салат самолёт сестра собор сосуд страна станция костёр нос лес автобус компас рысь сказка",
  "в": "ветер ваза ворона волк вода вишня велосипед вагон вилка ведро ворота весна воздух трава слово остров диван кровать свитер звонок",
  "у": "утка улица утро улыбка ухо ужин улитка учебник узор укроп утюг ураган музыка сумка луна курица рубашка футболка паук бурундук",
  "ев": "евро европа европеец европейский евразия евразийский евангелие ева евнух еврей еврейский еврокубок еврокомиссия евросоюз евростандарт евробанк евровидение еврофутбол еврошок евродизель",
  "о": "окно облако осень остров огонь огород автобус молоко город котёнок подарок дорога голос солнце полоса порог робот коробка корова собор",
  "ф": "флаг фонарь фото футбол физика фабрика ферма фокус фонтан фарфор фокусник фиалка финик фартук фильтр фонетика форма фрукт фея флот"
};

const replacementKeys = [
  "а", "б", "г", "д", "е", "з", "э", "ы", "т", "ж", "и", "л", "х", "ц", "к",
  "х", "дз", "г", "ч", "м", "й", "н", "ш", "во", "ч", "п", "дж", "р", "с", "в",
  "т", "р", "ц", "у", "п", "к", "ев", "о", "ф"
];
const requiredWordsPerLetter = 20;
lessons.forEach((lesson, index) => {
  lesson.replaceKey = replacementKeys[index];
  const translations = [...new Set(wordPools[lesson.replaceKey].split(" "))]
    .filter((translation) => translation.includes(lesson.replaceKey));
  if (translations.length < requiredWordsPerLetter) {
    throw new Error(`Недостаточно слов для буквы ${lesson.capital}`);
  }
  lesson.words = translations.map((translation) => ({
    translation,
    mixed: replaceLetter(`${translation[0].toLocaleUpperCase("ru")}${translation.slice(1)}`, lesson)
  })).slice(0, requiredWordsPerLetter);
});

const reviewSentences = [
  "Армянский алфавит создал монах и учёный Месроп Маштоц в начале пятого века.",
  "Сначала в армянском алфавите было тридцать шесть букв.",
  "В современной восточноармянской азбуке насчитывается тридцать девять букв.",
  "Эту букву «о», как и букву «ф», добавили позже первых тридцати шести букв.",
  "В армянском алфавите есть отдельная буква со звучанием «йев».",
  "Армянский текст читают слева направо.",
  "Название армянского алфавита образовано от названий первых двух букв.",
  "Армянский язык входит в индоевропейскую языковую семью.",
  "У армянского языка есть восточная и западная литературные формы.",
  "Восточноармянский язык является государственным языком Армении.",
  "Армянские буквы имеют прописные и строчные формы.",
  "Сочетание букв со звуком «у» в восточноармянской азбуке считается одной буквой.",
  "Знак «йев» возник как особое письменное соединение двух армянских букв.",
  "Армянский вопросительный знак ставят над ударной гласной вопросительного слова.",
  "Для конца предложения в армянском письме есть собственный знак ։.",
  "В старой армянской записи буквами обозначали также числа.",
  "Грабар — название древнего литературного армянского языка.",
  "Перевод Библии в пятом веке стал важной частью армянской письменной традиции.",
  "Некоторые армянские согласные требуют выдоха; сравни русское «дз» в слове «дзюдо».",
  "В восточном армянском звук буквы, близкой к русскому «дж», звонкий; в западном он звучит иначе."
];
const cumulativeReadingSentences = [
  ...reviewSentences,
  "На старых книгах переписчики выводили крупные заглавные буквы.",
  "Слово в словаре можно найти по первой букве.",
  "Транскрипция подсказывает произношение незнакомого слова.",
  "Сравнивай начертание новой буквы с уже знакомыми.",
  "Короткая фраза помогает читать без спешки.",
  "Регулярное чтение помогает быстрее узнавать знакомые слова.",
  "В каждом предложении сначала найди уже знакомые знаки."
];

const topicExercises = [
  { category: "Приветствия", armenian: "Բարև", pronunciation: "barev", translation: "Привет (неформально)" },
  { category: "Приветствия", armenian: "Բարև ձեզ", pronunciation: "barev dzez", translation: "Здравствуйте (вежливо)" },
  { category: "Приветствия", armenian: "Բարի լույս", pronunciation: "bari luys", translation: "Доброе утро" },
  { category: "Приветствия", armenian: "Ցտեսություն", pronunciation: "tstesutyun", translation: "До свидания" },
  { category: "Вежливость", armenian: "Շնորհակալություն", pronunciation: "shnorhakalutyun", translation: "Спасибо" },
  { category: "Вежливость", armenian: "Խնդրում եմ", pronunciation: "khndrum em", translation: "Пожалуйста (когда просишь)" },
  { category: "Вежливость", armenian: "Խնդրեմ", pronunciation: "khndrem", translation: "Пожалуйста / не за что" },
  { category: "Вежливость", armenian: "Կներեք", pronunciation: "knerek", translation: "Извините" },
  { category: "Знакомство", armenian: "Ինչպե՞ս եք", pronunciation: "inchpes ek", translation: "Как дела? (вежливо)" },
  { category: "Знакомство", armenian: "Լավ եմ", pronunciation: "lav em", translation: "У меня всё хорошо" },
  { category: "Знакомство", armenian: "Իմ անունը … է", pronunciation: "im anuny … e", translation: "Меня зовут …" },
  { category: "В кафе", armenian: "Ջուր", pronunciation: "jur", translation: "Вода" },
  { category: "В кафе", armenian: "Սուրճ", pronunciation: "surch", translation: "Кофе" },
  { category: "В кафе", armenian: "Հաց", pronunciation: "hats", translation: "Хлеб" },
  { category: "В кафе", armenian: "Հաշիվը, խնդրում եմ", pronunciation: "hashivy, khndrum em", translation: "Счёт, пожалуйста" },
  { category: "Ориентирование", armenian: "Որտե՞ղ է …", pronunciation: "vortegh e …", translation: "Где находится …?" },
  { category: "Ориентирование", armenian: "Ձախ", pronunciation: "dzakh", translation: "Налево" },
  { category: "Ориентирование", armenian: "Աջ", pronunciation: "aj", translation: "Направо" },
  { category: "Числа и покупки", armenian: "Մեկ, երկու, երեք, չորս, հինգ", pronunciation: "mek, yerku, yerek, chors, hing", translation: "Один, два, три, четыре, пять" },
  { category: "Числа и покупки", armenian: "Ինչքա՞ն արժե", pronunciation: "inchkan arzhe", translation: "Сколько стоит?" }
];
const topicCategories = [...new Set(topicExercises.map((exercise) => exercise.category))];

const phrasebook = [
  { category: "Приветствия", armenian: "Բարև ձեզ։", pronunciation: "Barev dzez", translation: "Здравствуйте. (вежливо)" },
  { category: "Приветствия", armenian: "Բարև։", pronunciation: "Barev", translation: "Привет. (неформально)" },
  { category: "Приветствия", armenian: "Բարի լույս։", pronunciation: "Bari luys", translation: "Доброе утро." },
  { category: "Приветствия", armenian: "Բարի երեկո։", pronunciation: "Bari yereko", translation: "Добрый вечер." },
  { category: "Приветствия", armenian: "Ցտեսություն։", pronunciation: "Tstesutyun", translation: "До свидания." },
  { category: "Вежливость", armenian: "Խնդրում եմ։", pronunciation: "Khndrum em", translation: "Пожалуйста. (просьба)" },
  { category: "Вежливость", armenian: "Շնորհակալություն։", pronunciation: "Shnorhakalutyun", translation: "Спасибо." },
  { category: "Вежливость", armenian: "Խնդրեմ։", pronunciation: "Khndrem", translation: "Пожалуйста. / Не за что." },
  { category: "Вежливость", armenian: "Ներեցեք։", pronunciation: "Neretsek", translation: "Извините." },
  { category: "Вежливость", armenian: "Հաճելի օր։", pronunciation: "Hacheli or", translation: "Хорошего дня." },
  { category: "Общение", armenian: "Ինչպե՞ս եք։", pronunciation: "Inchpes ek", translation: "Как вы? / Как дела? (вежливо)" },
  { category: "Общение", armenian: "Իմ անունը … է։", pronunciation: "Im anuny … e", translation: "Меня зовут …" },
  { category: "Общение", armenian: "Դուք անգլերեն խոսո՞ւմ եք։", pronunciation: "Duk angleren khosum ek?", translation: "Вы говорите по-английски?" },
  { category: "Общение", armenian: "Ես հայերեն չեմ խոսում։", pronunciation: "Yes hayeren chem khosum", translation: "Я не говорю по-армянски." },
  { category: "Общение", armenian: "Չեմ հասկանում։", pronunciation: "Chem haskanum", translation: "Я не понимаю." },
  { category: "В городе", armenian: "Որտե՞ղ է …։", pronunciation: "Vortegh e …", translation: "Где находится …?" },
  { category: "В городе", armenian: "Զուգարանը որտե՞ղ է։", pronunciation: "Zugarany vortegh e?", translation: "Где туалет?" },
  { category: "В городе", armenian: "Ձախ։", pronunciation: "Dzakh", translation: "Налево." },
  { category: "В городе", armenian: "Աջ։", pronunciation: "Aj", translation: "Направо." },
  { category: "В городе", armenian: "Ուղիղ։", pronunciation: "Ughigh", translation: "Прямо." },
  { category: "В кафе", armenian: "Ջուր։", pronunciation: "Jur", translation: "Вода." },
  { category: "В кафе", armenian: "Սուրճ։", pronunciation: "Surch", translation: "Кофе." },
  { category: "В кафе", armenian: "Մենյուն, խնդրում եմ։", pronunciation: "Menyun, khndrum em", translation: "Меню, пожалуйста." },
  { category: "В кафе", armenian: "Հաշիվը, խնդրում եմ։", pronunciation: "Hashivy, khndrum em", translation: "Счёт, пожалуйста." },
  { category: "В кафе", armenian: "Շատ համեղ է։", pronunciation: "Shat hamegh e", translation: "Очень вкусно." },
  { category: "Покупки", armenian: "Ինչքա՞ն արժե։", pronunciation: "Inchkan arzhe?", translation: "Сколько стоит?" },
  { category: "Покупки", armenian: "Քարտով կարելի՞ է վճարել։", pronunciation: "Kartov kareli e vcharel?", translation: "Можно заплатить картой?" },
  { category: "Покупки", armenian: "Կանխիկ։", pronunciation: "Kankhik", translation: "Наличные." },
  { category: "Покупки", armenian: "Շատ թանկ է։", pronunciation: "Shat tank e", translation: "Это очень дорого." },
  { category: "Покупки", armenian: "Ես ուզում եմ …։", pronunciation: "Yes uzum em …", translation: "Я хочу …" },
  { category: "Помощь", armenian: "Օգնեցե՛ք։", pronunciation: "Ognetsek!", translation: "Помогите!" },
  { category: "Помощь", armenian: "Ինձ բժիշկ է պետք։", pronunciation: "Indz bzhishk e petk", translation: "Мне нужен врач." },
  { category: "Помощь", armenian: "Շտապ օգնություն կանչեք։", pronunciation: "Shtap ognutyun kanchek", translation: "Вызовите скорую помощь." },
  { category: "Помощь", armenian: "Ոստիկանություն կանչեք։", pronunciation: "Vostikanutyun kanchek", translation: "Вызовите полицию." },
  { category: "Помощь", armenian: "Կարո՞ղ եք կրկնել։", pronunciation: "Karogh ek krknel?", translation: "Можете повторить?" }
];
const phrasebookAdditions = [
  { category: "Основы", level: "beginner", armenian: "Այո։", pronunciation: "Ayo", translation: "Да.", kind: "word" },
  { category: "Основы", level: "beginner", armenian: "Ոչ։", pronunciation: "Voch", translation: "Нет.", kind: "word" },
  { category: "Приветствия", level: "beginner", armenian: "Բարի գիշեր։", pronunciation: "Bari gisher", translation: "Спокойной ночи.", kind: "phrase" },
  { category: "Жильё", level: "beginner", armenian: "Հյուրանոց", pronunciation: "Hyuranots", translation: "Отель.", kind: "word" },
  { category: "Здоровье и помощь", level: "beginner", armenian: "Դեղատուն", pronunciation: "Deghatun", translation: "Аптека.", kind: "word" },
  { category: "Числа и время", level: "beginner", armenian: "Մեկ, երկու, երեք", pronunciation: "Mek, yerku, yerek", translation: "Один, два, три.", kind: "phrase" },
  { category: "Числа и время", level: "beginner", armenian: "Չորս, հինգ, վեց", pronunciation: "Chors, hing, vets", translation: "Четыре, пять, шесть.", kind: "phrase" },
  { category: "Числа и время", level: "beginner", armenian: "Յոթ, ութ, ինը, տասը", pronunciation: "Yot, ut, iny, tasy", translation: "Семь, восемь, девять, десять.", kind: "phrase" },
  { category: "Числа и время", level: "beginner", armenian: "Այսօր", pronunciation: "Aysor", translation: "Сегодня.", kind: "word" },
  { category: "Числа и время", level: "beginner", armenian: "Վաղը", pronunciation: "Vaghy", translation: "Завтра.", kind: "word" },
  { category: "Числа и время", level: "beginner", armenian: "Երեկ", pronunciation: "Yerek", translation: "Вчера.", kind: "word" },
  { category: "Транспорт", level: "beginner", armenian: "Ավտոբուս", pronunciation: "Avtobus", translation: "Автобус.", kind: "word" },
  { category: "Транспорт", level: "beginner", armenian: "Մետրո", pronunciation: "Metro", translation: "Метро.", kind: "word" },
  { category: "Транспорт", level: "beginner", armenian: "Տաքսի", pronunciation: "Taksi", translation: "Такси.", kind: "word" },
  { category: "Еда", level: "beginner", armenian: "Թեյ", pronunciation: "Tey", translation: "Чай.", kind: "word" },
  { category: "Еда", level: "beginner", armenian: "Հաց", pronunciation: "Hats", translation: "Хлеб.", kind: "word" },
  { category: "Общение", level: "intermediate", armenian: "Ես … տարեկան եմ։", pronunciation: "Yes … tarekan em", translation: "Мне … лет.", kind: "phrase" },
  { category: "Знакомство", level: "intermediate", armenian: "Ես …ից եմ։", pronunciation: "Yes …its em", translation: "Я из … .", kind: "phrase" },
  { category: "Знакомство", level: "intermediate", armenian: "Հաճելի է ծանոթանալ։", pronunciation: "Hacheli e tsanotanal", translation: "Приятно познакомиться.", kind: "phrase" },
  { category: "Транспорт", level: "intermediate", armenian: "Ավտոբուսի կանգառը որտե՞ղ է։", pronunciation: "Avtobusi kangary vortegh e?", translation: "Где автобусная остановка?", kind: "phrase" },
  { category: "Транспорт", level: "intermediate", armenian: "Այստեղ կանգնեք, խնդրում եմ։", pronunciation: "Aystegh kangnek, khndrum em", translation: "Остановите здесь, пожалуйста.", kind: "phrase" },
  { category: "Жильё", level: "intermediate", armenian: "Որտե՞ղ է հյուրանոցը։", pronunciation: "Vortegh e hyuranotsy?", translation: "Где находится отель?", kind: "phrase" },
  { category: "Еда", level: "intermediate", armenian: "Միս չեմ ուտում։", pronunciation: "Mis chem utum", translation: "Я не ем мясо.", kind: "phrase" },
  { category: "Еда", level: "intermediate", armenian: "Բարի ախորժակ։", pronunciation: "Bari akhorzhak", translation: "Приятного аппетита.", kind: "phrase" },
  { category: "Общение", level: "intermediate", armenian: "Ռուսերեն խոսո՞ւմ եք։", pronunciation: "Ruseren khosum ek?", translation: "Вы говорите по-русски?", kind: "phrase" },
  { category: "Числа и время", level: "intermediate", armenian: "Ժամը քանի՞սն է։", pronunciation: "Zhamy kanisn e?", translation: "Который час?", kind: "phrase" },
  { category: "Еда", level: "advanced", armenian: "Կարո՞ղ եմ թեյ ստանալ։", pronunciation: "Karogh em tey stanal?", translation: "Можно мне чаю?", kind: "phrase" },
  { category: "Общение", level: "advanced", armenian: "Կարո՞ղ եք ավելի դանդաղ խոսել։", pronunciation: "Karogh ek aveli dandagh khosel?", translation: "Не могли бы вы говорить медленнее?", kind: "phrase" },
  { category: "Общение", level: "advanced", armenian: "Կարո՞ղ եք դա գրել։", pronunciation: "Karogh ek da grel?", translation: "Не могли бы вы это записать?", kind: "phrase" },
  { category: "Обмен валюты", level: "advanced", armenian: "Որտե՞ղ կարող եմ գումար փոխանակել։", pronunciation: "Vortegh karogh em gumar pokhanakel?", translation: "Где я могу обменять деньги?", kind: "phrase" },
  { category: "Транспорт", level: "advanced", armenian: "Ինչպե՞ս գնամ …։", pronunciation: "Inchpes gnam …?", translation: "Как мне добраться до …?", kind: "phrase" },
  { category: "Здоровье и помощь", level: "advanced", armenian: "Կարո՞ղ եք օգնել ինձ գտնել …։", pronunciation: "Karogh ek ognel indz gtnel …?", translation: "Можете помочь мне найти …?", kind: "phrase" }
];

const beginnerPhraseTexts = new Set([
  "Բարև ձեզ։", "Բարև։", "Բարի լույս։", "Բարի երեկո։", "Ցտեսություն։",
  "Խնդրում եմ։", "Շնորհակալություն։", "Խնդրեմ։", "Ներեցեք։", "Հաճելի օր։",
  "Ձախ։", "Աջ։", "Ուղիղ։", "Ջուր։", "Սուրճ։", "Մենյուն, խնդրում եմ։",
  "Հաշիվը, խնդրում եմ։", "Շատ համեղ է։", "Ինչքա՞ն արժե։", "Կանխիկ։", "Օգնեցե՛ք։", "Ինձ բժիշկ է պետք։"
]);
const advancedPhraseTexts = new Set([
  "Դուք անգլերեն խոսո՞ւմ եք։", "Ես հայերեն չեմ խոսում։", "Քարտով կարելի՞ է վճարել։",
  "Շատ թանկ է։", "Ես ուզում եմ …։", "Շտապ օգնություն կանչեք։",
  "Ոստիկանություն կանչեք։", "Կարո՞ղ եք կրկնել։"
]);
phrasebook.forEach((phrase) => {
  phrase.level = beginnerPhraseTexts.has(phrase.armenian)
    ? "beginner"
    : advancedPhraseTexts.has(phrase.armenian) ? "advanced" : "intermediate";
  phrase.kind = phrase.armenian.trim().split(/\s+/u).length === 1 ? "word" : "phrase";
});

const customPhrasesKey = "ayb-custom-phrasebook-v1";
const customCategoriesKey = "ayb-custom-phrasebook-categories-v1";
const accountDataKeys = ["ayb-course-v4", "ayb-reading-series-v3", customPhrasesKey, customCategoriesKey];
const accountDataOwnerKey = "ayb-account-data-owner";
let activeGoogleUser = false;
let activeGoogleSub = null;
let accountSyncHydrated = false;
let accountSyncTimer = null;
let accountDataUploadQueue = Promise.resolve();

function accountDataSnapshot() {
  return Object.fromEntries(accountDataKeys.map((key) => [key, localStorage.getItem(key)]));
}

function accountDataDirtyKey(sub = activeGoogleSub) {
  return sub ? `ayb-account-data-dirty:${sub}` : "";
}

function uploadAccountData() {
  const upload = accountDataUploadQueue.catch(() => {}).then(async () => {
    const snapshot = accountDataSnapshot();
    const response = await fetch("/api/auth/data", {
      method: "PUT", credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ data: snapshot })
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      throw new Error(result.error || "Не удалось сохранить прогресс в аккаунте.");
    }
    localStorage.setItem(accountDataOwnerKey, activeGoogleSub);
    localStorage.setItem(accountDataDirtyKey(), JSON.stringify(accountDataSnapshot()) === JSON.stringify(snapshot) ? "0" : "1");
  });
  accountDataUploadQueue = upload;
  return upload;
}

function scheduleAccountDataUpload() {
  if (!activeGoogleUser || !accountSyncHydrated) return;
  localStorage.setItem(accountDataDirtyKey(), "1");
  clearTimeout(accountSyncTimer);
  accountSyncTimer = setTimeout(() => {
    uploadAccountData().catch((error) => {
      accountStatus.title = error.message;
      accountStatus.textContent = "Ошибка синхронизации";
      accountStatus.classList.add("account-profile-error");
    });
  }, 300);
}

function saveAccountValue(key, value) {
  localStorage.setItem(key, value);
  if (accountDataKeys.includes(key)) scheduleAccountDataUpload();
}

async function syncAccountData() {
  const response = await fetch("/api/auth/data", { credentials: "same-origin" });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.error || "Хранилище прогресса не настроено.");
  }
  const remote = await response.json();
  const owner = localStorage.getItem(accountDataOwnerKey);
  const dirtyForThisAccount = owner === activeGoogleSub
    && localStorage.getItem(accountDataDirtyKey()) === "1";
  if (!remote.data && (!owner || owner === activeGoogleSub)) {
    accountSyncHydrated = true;
    await uploadAccountData();
    return;
  }
  if (remote.data && dirtyForThisAccount) {
    accountSyncHydrated = true;
    await uploadAccountData();
    return;
  }

  let changed = false;
  for (const key of accountDataKeys) {
    const value = remote.data?.[key] ?? null;
    if (localStorage.getItem(key) !== value) changed = true;
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  }
  localStorage.setItem(accountDataOwnerKey, activeGoogleSub);
  localStorage.setItem(accountDataDirtyKey(), "0");
  accountSyncHydrated = true;
  if (changed) window.location.reload();
}

function readSavedArray(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
const customPhrasebook = readSavedArray(customPhrasesKey).filter((phrase) =>
  phrase && typeof phrase.category === "string" && typeof phrase.armenian === "string"
  && typeof phrase.translation === "string"
);
const customPhrasebookCategories = readSavedArray(customCategoriesKey)
  .filter((category) => typeof category === "string" && category.trim());
phrasebook.push(...phrasebookAdditions, ...customPhrasebook);
let phrasebookCategories = [...new Set([
  ...phrasebook.map((phrase) => phrase.category), ...customPhrasebookCategories
])];

function reviewSentencesFor(letterIndex) {
  return reviewSentences.map((_, index) => reviewSentences[(letterIndex + index) % reviewSentences.length]);
}

function replaceLetter(text, lesson) {
  const pattern = new RegExp(lesson.replaceKey, "iu");
  return text.replace(pattern, (match) => {
    const isUpper = match[0] !== match[0].toLocaleLowerCase("ru");
    return isUpper ? lesson.capital : lesson.lower;
  });
}

function replaceKnownLetters(text, availableLessons, offset = 0) {
  const byKey = new Map();
  availableLessons.forEach((lesson) => {
    if (!byKey.has(lesson.replaceKey)) byKey.set(lesson.replaceKey, []);
    byKey.get(lesson.replaceKey).push(lesson);
  });
  const keys = [...byKey.keys()].sort((left, right) => right.length - left.length);
  const pattern = new RegExp(keys.map((key) => key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "giu");
  const useCounts = new Map();
  return text.replace(pattern, (match) => {
    const key = match.toLocaleLowerCase("ru");
    const matches = byKey.get(key);
    const useIndex = (offset + (useCounts.get(key) || 0)) % matches.length;
    useCounts.set(key, (useCounts.get(key) || 0) + 1);
    const lesson = matches[useIndex];
    const isUpper = match[0] !== match[0].toLocaleLowerCase("ru");
    return `<span class="learned-letter">${isUpper ? lesson.capital : lesson.lower}</span>`;
  });
}

const readingBlocks = blockSentenceExamples.map((sentences, index) => {
  const startIndex = index * 4;
  const blockLessons = lessons.slice(startIndex, startIndex + 4);
  return {
    number: index + 1,
    startIndex,
    lessons: blockLessons,
    letters: blockLessons.map((lesson) => lesson.capital),
    sentences
  };
});

const readingSeries = lessons.map((lesson, index) => {
  const blockNumber = Math.floor(index / 4) + 1;
  const block = readingBlocks[blockNumber - 1];
  return {
    kind: "буква",
    level: "letter",
    prompt: "",
    text: lesson.lower,
    word: lesson.word,
    speechText: lesson.translation,
    letter: lesson,
    transcription: lesson.sound,
    description: lesson.description,
    illustration: lesson.illustration,
    illustrationCaption: lesson.translation,
    letterIndex: index,
    blockNumber,
    letterPosition: index - block.startIndex + 1,
    blockSize: block.lessons.length,
    knownCount: index + 1,
    letters: lessons.slice(0, index + 1).map((item) => item.capital)
  };
});

const readingSteps = [];
readingBlocks.forEach((block) => {
  readingSeries.slice(block.startIndex, block.startIndex + block.lessons.length)
    .forEach((step) => readingSteps.push(step));
  block.sentences.forEach((sentence, index) => readingSteps.push({
    kind: "предложение",
    level: "block",
    prompt: `Прочитай предложение с буквами блока ${block.number}.`,
    text: replaceKnownLetters(sentence, block.lessons, index),
    speechText: sentence,
    description: "",
    note: sentence,
    blockNumber: block.number,
    sentencePosition: index + 1,
    sentencesInStage: block.sentences.length,
    knownCount: block.startIndex + block.lessons.length,
    letters: block.letters
  }));
});

for (let blockCount = 2; blockCount <= readingBlocks.length; blockCount += 1) {
  const knownCount = Math.min(blockCount * 4, lessons.length);
  const knownLessons = lessons.slice(0, knownCount);
  const sentenceStart = (blockCount - 2) * 3;
  const sentences = Array.from({ length: 3 }, (_, index) =>
    cumulativeReadingSentences[sentenceStart + index]
  );
  sentences.forEach((sentence, index) => readingSteps.push({
    kind: "предложение",
    level: "cumulative",
    prompt: `Теперь читаем с буквами блоков 1–${blockCount}.`,
    text: replaceKnownLetters(sentence, knownLessons, sentenceStart + index),
    speechText: sentence,
    description: "Каждый новый шаг добавляет буквы следующего блока к уже знакомым.",
    note: sentence,
    blockNumber: blockCount,
    sentencePosition: index + 1,
    sentencesInStage: sentences.length,
    knownCount,
    letters: knownLessons.map((lesson) => lesson.capital)
  }));
}

const legacyReadingStepMap = [];
let legacyReadingIndex = 0;
readingBlocks.forEach((block) => {
  block.lessons.forEach((lesson) => {
    legacyReadingStepMap[legacyReadingIndex++] = readingSteps.findIndex((step) =>
      step.level === "letter" && step.letter === lesson
    );
  });
  legacyReadingStepMap[legacyReadingIndex++] = readingSteps.findIndex((step) =>
    step.level === "block" && step.blockNumber === block.number
  );
});

function makeChoices(values, correctIndex) {
  const correct = values[correctIndex];
  const options = [correct];
  for (let offset = 1; options.length < 3; offset += 1) {
    const candidate = values[(correctIndex + offset * 7) % values.length];
    if (!options.includes(candidate)) options.push(candidate);
  }
  const answerPosition = correctIndex % options.length;
  [options[0], options[answerPosition]] = [options[answerPosition], options[0]];
  return options;
}

function practiceExamplesFor(indices) {
  const selected = [...new Set(indices)]
    .filter((index) => Number.isInteger(index) && index >= 0 && index < lessons.length)
    .map((index) => lessons[index]);
  if (!selected.length) return { words: [], sentences: [] };

  const keys = [...new Set(selected.map((lesson) => lesson.replaceKey))];
  const countMatches = (text) => keys.filter((key) => new RegExp(key, "iu").test(text)).length;
  const minMatches = keys.length > 1 ? 2 : 1;
  const candidates = [...new Set(Object.values(wordPools).flatMap((pool) => pool.split(" ")))];
  const sources = candidates.filter((word) => countMatches(word) >= minMatches);
  const wordSources = (sources.length ? sources : candidates.filter((word) => countMatches(word) > 0)).slice(0, 12);
  const words = wordSources.map((source, index) => ({
    source,
    mixed: replaceKnownLetters(`${source[0].toLocaleUpperCase("ru")}${source.slice(1)}`, selected, index)
  }));

  const sentenceSources = reviewSentences.filter((sentence) => countMatches(sentence) >= minMatches);
  const chosenSentences = (sentenceSources.length
    ? sentenceSources
    : reviewSentences.filter((sentence) => countMatches(sentence) > 0)).slice(0, 8);
  const sentences = chosenSentences.map((source, index) => ({
    source,
    mixed: replaceKnownLetters(source, selected, index)
  }));
  return { words, sentences };
}

const currentProgress = JSON.parse(localStorage.getItem("ayb-course-v4") || "null");
const readingProgressKey = "ayb-reading-series-v3";
const savedReadingIndex = localStorage.getItem(readingProgressKey);
const storedLegacyReadingIndex = Number(localStorage.getItem("ayb-reading-series-v2") || 0);
const requestedReadingIndex = savedReadingIndex === null
  ? legacyReadingStepMap[storedLegacyReadingIndex] ?? 0
  : Number(savedReadingIndex);
let readingStepIndex = Number.isInteger(requestedReadingIndex)
  ? Math.min(Math.max(requestedReadingIndex, 0), readingSteps.length - 1)
  : 0;
let readingHintShown = false;
if (savedReadingIndex === null) saveAccountValue(readingProgressKey, String(readingStepIndex));
const previousProgress = JSON.parse(localStorage.getItem("ayb-course-v3") || "{}");
const savedProgress = currentProgress || {
  ...previousProgress,
  phase: previousProgress.phase === "complete" ? "topics" : previousProgress.phase
};
let current = Math.min(Math.max(savedProgress.current || 0, 0), lessons.length - 1);
let wordIndex = Math.min(Math.max(savedProgress.wordIndex || 0, 0), requiredWordsPerLetter - 1);
let reviewIndex = Math.min(Math.max(savedProgress.reviewIndex || 0, 0), 19);
let topicIndex = Math.min(Math.max(savedProgress.topicIndex || 0, 0), topicExercises.length);
let phase = ["review", "topics", "finished"].includes(savedProgress.phase) ? savedProgress.phase : "letter";
if (phase === "topics" && topicIndex === topicExercises.length) phase = "finished";
let mastered = new Set(savedProgress.mastered || []);
let letterWordPositions = { ...(savedProgress.letterWordPositions || {}) };
if (letterWordPositions[current] === undefined) letterWordPositions[current] = wordIndex;
let selectedPracticeLetters = new Set([current, Math.min(current + 1, lessons.length - 1)]);
let practiceWordIndex = 0;
let practiceSentenceIndex = 0;
let selectedPhraseCategory = phrasebookCategories[0];
let selectedPhraseLevel = "beginner";
let phraseIndex = 0;
let answerChosen = false;
let answerSelected = false;
let answerFeedback = "";
let correctAnswer = "";
const $ = (id) => document.getElementById(id);

function saveProgress() {
  letterWordPositions[current] = wordIndex;
  saveAccountValue("ayb-course-v4", JSON.stringify({
    current, phase, wordIndex, reviewIndex, topicIndex, mastered: [...mastered], letterWordPositions
  }));
}

function showView(view) {
  const practice = view === "practice";
  const lettersView = view === "letters";
  const phrasebookView = view === "phrasebook";
  const readingView = view === "reading";
  const photoView = view === "photo";
  const course = !practice && !lettersView && !phrasebookView && !readingView && !photoView;
  $("lessons").classList.toggle("hidden", !course);
  $("practice").classList.toggle("hidden", !practice);
  $("letters").classList.toggle("hidden", !lettersView);
  $("phrasebook").classList.toggle("hidden", !phrasebookView);
  $("reading-series").classList.toggle("hidden", !readingView);
  $("photo-dictionary").classList.toggle("hidden", !photoView);
  ["course-nav", "mobile-course-nav"].forEach((id) => {
    $(id).classList.toggle(id.startsWith("mobile-") ? "selected" : "active", course);
  });
  ["alphabet-nav", "mobile-letters-nav"].forEach((id) => {
    $(id).classList.toggle(id.startsWith("mobile-") ? "selected" : "active", lettersView);
  });
  $("alphabet-nav").classList.toggle("muted", !lettersView);
  ["practice-nav", "mobile-practice-nav"].forEach((id) => {
    $(id).classList.toggle(id.startsWith("mobile-") ? "selected" : "active", practice);
  });
  $("practice-nav").classList.toggle("muted", !practice);
  ["phrasebook-nav", "mobile-phrasebook-nav"].forEach((id) => {
    $(id).classList.toggle(id.startsWith("mobile-") ? "selected" : "active", phrasebookView);
  });
  $("phrasebook-nav").classList.toggle("muted", !phrasebookView);
  ["reading-nav", "mobile-reading-nav"].forEach((id) => {
    $(id).classList.toggle(id.startsWith("mobile-") ? "selected" : "active", readingView);
  });
  $("reading-nav").classList.toggle("muted", !readingView);
  ["photo-nav", "mobile-photo-nav"].forEach((id) => {
    $(id).classList.toggle(id.startsWith("mobile-") ? "selected" : "active", photoView);
  });
  $("photo-nav").classList.toggle("muted", !photoView);
  $("breadcrumb-title").textContent = phrasebookView ? "Разговорник"
    : photoView ? "Фото-перевод" : readingView ? "Читаем по буквам" : practice ? "Практика по буквам" : "Уроки по алфавиту";
}

function renderReadingSeries() {
  const step = readingSteps[readingStepIndex];
  const learnedLetters = lessons.slice(0, step.knownCount).map((lesson) => lesson.capital);
  $("reading-step-count").textContent = step.level === "cumulative"
    ? `УРОВЕНЬ 2 · БЛОКИ 1–${step.blockNumber} · ПРЕДЛОЖЕНИЕ ${step.sentencePosition}/${step.sentencesInStage}`
    : step.level === "block"
      ? `БЛОК ${step.blockNumber} · ПРЕДЛОЖЕНИЕ ${step.sentencePosition}/${step.sentencesInStage}`
      : `БЛОК ${step.blockNumber} · БУКВА ${step.letterPosition}/${step.blockSize}`;
  $("reading-kind").textContent = step.kind.toLocaleUpperCase("ru");
  $("reading-letter").textContent = step.level === "letter"
    ? `${step.letter.capital} · ${step.letter.lower}`
    : step.level === "block"
      ? `Блок ${step.blockNumber}: ${step.letters.join(" · ")}`
      : `Блоки 1–${step.blockNumber}: ${step.letters.join(" · ")}`;
  $("reading-prompt").textContent = step.prompt;
  $("reading-prompt").classList.toggle("hidden", !step.prompt);
  $("reading-visual").classList.toggle("hidden", step.level !== "letter");
  $("reading-illustration").textContent = step.level === "letter" ? step.illustration : "";
  $("reading-visual-caption").textContent = step.level === "letter" ? step.illustrationCaption : "";
  $("reading-transcription").textContent = step.level === "letter" ? `Транскрипция: /${step.transcription}/` : "";
  $("reading-transcription").classList.toggle("hidden", step.level !== "letter");
  $("reading-description").textContent = step.description;
  $("reading-description").classList.toggle("hidden", !step.description);
  $("reading-example").classList.toggle("is-sentence", step.kind === "предложение");
  if (step.kind === "предложение") $("reading-example").innerHTML = step.text;
  else $("reading-example").textContent = step.word;
  const hasSentenceHint = step.kind === "предложение";
  readingHintShown = false;
  $("reading-hint").classList.toggle("hidden", !hasSentenceHint);
  $("reading-hint").textContent = "Подсказка";
  $("reading-hint").setAttribute("aria-expanded", "false");
  $("reading-hint-answer").textContent = hasSentenceHint ? step.speechText : "";
  $("reading-hint-answer").classList.add("hidden");
  $("reading-known").textContent = `${step.level === "letter" ? "Уже знакомы" : "Буквы в примерах"}: ${step.letters.join(" · ")}`;
  $("reading-progress-copy").textContent = step.level === "cumulative"
    ? `Объединяем блоки 1–${step.blockNumber} · ${step.sentencePosition}/${step.sentencesInStage}`
    : step.level === "block"
      ? `Блок ${step.blockNumber} · предложение ${step.sentencePosition}/${step.sentencesInStage}`
      : `Блок ${step.blockNumber} · буква ${step.letterPosition} из ${step.blockSize}`;
  $("reading-progress-fill").style.width = `${((readingStepIndex + 1) / readingSteps.length) * 100}%`;
  $("reading-previous").disabled = readingStepIndex === 0;
  $("reading-next").disabled = readingStepIndex === readingSteps.length - 1;
  const lastStep = readingStepIndex === readingSteps.length - 1;
  const lastSentenceInStage = step.kind === "предложение" && step.sentencePosition === step.sentencesInStage;
  const lastLetterInBlock = step.level === "letter" && step.letterPosition === step.blockSize;
  const nextLabel = lastStep ? "Завершить чтение <span>✓</span>"
    : step.level === "block" && lastSentenceInStage
      ? step.blockNumber === readingBlocks.length ? "Перейти к уровню 2 <span>→</span>" : "Следующий блок <span>→</span>"
    : step.level === "cumulative" && lastSentenceInStage
      ? "Расширить набор букв <span>→</span>"
    : lastLetterInBlock ? "К предложениям <span>→</span>"
    : step.kind === "предложение" ? "Следующее предложение <span>→</span>" : "Следующая буква <span>→</span>";
  $("reading-next").innerHTML = nextLabel;
}

function renderPracticeResults() {
  const indices = [...selectedPracticeLetters].sort((left, right) => left - right);
  const results = practiceExamplesFor(indices);
  practiceWordIndex = Math.min(practiceWordIndex, Math.max(0, results.words.length - 1));
  practiceSentenceIndex = Math.min(practiceSentenceIndex, Math.max(0, results.sentences.length - 1));
  $("practice-selection-note").textContent = indices.length
    ? `Выбрано букв: ${indices.length}. В примерах армянскими будут только отмеченные буквы.`
    : "Отметь хотя бы одну букву, чтобы собрать примеры.";
  $("practice-results").classList.toggle("hidden", !indices.length);
  const word = results.words[practiceWordIndex];
  const sentence = results.sentences[practiceSentenceIndex];
  $("practice-words").innerHTML = word
    ? `<article class="practice-word"><strong>${word.mixed}</strong><button class="practice-hint" type="button" data-answer="practice-word-answer" aria-expanded="false">Подсказка</button><span class="practice-answer hidden" id="practice-word-answer">Исходное слово: ${word.source}</span></article>`
    : "<p>Для выбранных букв пока нет слов.</p>";
  $("practice-sentences").innerHTML = sentence
    ? `<article class="practice-sentence">${sentence.mixed}<button class="practice-hint" type="button" data-answer="practice-sentence-answer" aria-expanded="false">Подсказка</button><small class="practice-answer hidden" id="practice-sentence-answer">Исходное предложение: ${sentence.source}</small></article>`
    : "<p>Для выбранных букв пока нет предложений.</p>";
  $("practice-word-count").textContent = `${results.words.length ? practiceWordIndex + 1 : 0} из ${results.words.length}`;
  $("practice-sentence-count").textContent = `${results.sentences.length ? practiceSentenceIndex + 1 : 0} из ${results.sentences.length}`;
  $("practice-word-previous").disabled = practiceWordIndex === 0 || !results.words.length;
  $("practice-word-next").disabled = practiceWordIndex >= results.words.length - 1;
  $("practice-sentence-previous").disabled = practiceSentenceIndex === 0 || !results.sentences.length;
  $("practice-sentence-next").disabled = practiceSentenceIndex >= results.sentences.length - 1;
  document.querySelectorAll(".practice-hint").forEach((button) => {
    button.addEventListener("click", () => {
      const answer = $(button.dataset.answer);
      const hidden = answer.classList.toggle("hidden");
      button.setAttribute("aria-expanded", String(!hidden));
      button.textContent = hidden ? "Подсказка" : "Скрыть подсказку";
    });
  });
}

function renderPracticePicker() {
  $("practice-letter-grid").innerHTML = lessons.map((lesson, index) => `
    <label class="practice-letter"><input class="practice-letter-checkbox" type="checkbox" data-letter="${index}" ${selectedPracticeLetters.has(index) ? "checked" : ""}>
      <span><strong>${lesson.capital}</strong><small>${lesson.sound}</small></span>
    </label>`).join("");
  renderPracticeResults();
}

function renderAlphabetPicker() {
  $("alphabet-letter-grid").innerHTML = lessons.map((lesson, index) => `
    <button class="alphabet-letter" type="button" data-letter="${index}" aria-label="Открыть букву ${lesson.capital}, ${lesson.sound}">
      <strong>${lesson.capital}</strong><span>${lesson.lower}</span><small>${lesson.sound}</small>
    </button>`).join("");
  document.querySelectorAll(".alphabet-letter").forEach((button) => {
    button.addEventListener("click", () => {
      selectLetter(Number(button.dataset.letter));
      showView("course");
      $("lessons").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderPhrasebook() {
  $("phrase-level").value = selectedPhraseLevel;
  const categoryPhrases = phrasebook.filter((phrase) => phrase.category === selectedPhraseCategory
    && (selectedPhraseLevel === "all" || phrase.level === selectedPhraseLevel));
  phraseIndex = Math.min(Math.max(phraseIndex, 0), Math.max(0, categoryPhrases.length - 1));
  const phrase = categoryPhrases[phraseIndex];
  const levelLabels = { beginner: "НАЧИНАЮЩИЙ", intermediate: "СРЕДНИЙ", advanced: "ПРОДВИНУТЫЙ", all: "ВСЕ УРОВНИ" };
  $("phrase-count").textContent = categoryPhrases.length
    ? `${selectedPhraseCategory.toUpperCase()} · ${phraseIndex + 1} ИЗ ${categoryPhrases.length}`
    : `${selectedPhraseCategory.toUpperCase()} · ПОКА НЕТ ЗАПИСЕЙ`;
  $("phrase-level-badge").textContent = phrase ? levelLabels[phrase.level] : levelLabels[selectedPhraseLevel];
  $("phrase-kind-badge").textContent = phrase ? (phrase.kind === "word" ? "СЛОВО" : "ФРАЗА") : "";
  $("phrase-armenian").textContent = phrase ? phrase.armenian : "Добавьте сюда своё слово или выберите другой уровень.";
  $("phrase-pronunciation").textContent = phrase?.pronunciation || "";
  $("phrase-translation").textContent = phrase?.translation || "";
  $("phrase-translation").classList.add("hidden");
  $("phrase-translation-toggle").textContent = "Перевод";
  $("phrase-translation-toggle").setAttribute("aria-expanded", "false");
  $("phrase-translation-toggle").disabled = !phrase;
  $("phrase-previous").disabled = phraseIndex === 0 || !phrase;
  $("phrase-next").disabled = phraseIndex === categoryPhrases.length - 1 || !phrase;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/gu, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function renderPhrasebookControls() {
  const options = phrasebookCategories.map((category) =>
    `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`
  ).join("");
  $("phrase-category").innerHTML = options;
  $("phrase-category").value = selectedPhraseCategory;
  $("custom-phrase-category").innerHTML = options;
  $("custom-phrase-category").value = selectedPhraseCategory;
}

function selectAvailablePhraseLevel(category) {
  const availableLevels = ["beginner", "intermediate", "advanced"].filter((level) =>
    phrasebook.some((phrase) => phrase.category === category && phrase.level === level)
  );
  if (selectedPhraseLevel !== "all" && !availableLevels.includes(selectedPhraseLevel)) {
    selectedPhraseLevel = availableLevels[0] || "all";
    $("phrase-level").value = selectedPhraseLevel;
  }
}

function addCustomCategory() {
  const input = $("custom-category-name");
  const category = input.value.trim().slice(0, 36);
  const feedback = $("custom-category-feedback");
  if (!category) {
    feedback.textContent = "Введите название темы.";
    return;
  }
  if (phrasebookCategories.some((existing) => existing.toLocaleLowerCase("ru") === category.toLocaleLowerCase("ru"))) {
    feedback.textContent = "Такая тема уже есть.";
    return;
  }
  customPhrasebookCategories.push(category);
  phrasebookCategories.push(category);
  saveAccountValue(customCategoriesKey, JSON.stringify(customPhrasebookCategories));
  selectedPhraseCategory = category;
  selectedPhraseLevel = "all";
  phraseIndex = 0;
  $("phrase-level").value = selectedPhraseLevel;
  input.value = "";
  feedback.textContent = `Тема «${category}» добавлена.`;
  renderPhrasebookControls();
  renderPhrasebook();
}

function addCustomPhrase() {
  const category = $("custom-phrase-category").value || selectedPhraseCategory;
  const armenian = $("custom-phrase-armenian").value.trim();
  const pronunciation = $("custom-phrase-pronunciation").value.trim();
  const translation = $("custom-phrase-translation").value.trim();
  const level = $("custom-phrase-level").value;
  const kind = $("custom-phrase-kind").value;
  const feedback = $("custom-phrase-feedback");
  if (!armenian || !translation) {
    feedback.textContent = "Заполните армянский текст и перевод.";
    return;
  }
  const phrase = {
    category, armenian, pronunciation: pronunciation || "—", translation,
    level: ["beginner", "intermediate", "advanced"].includes(level) ? level : "beginner",
    kind: kind === "word" ? "word" : "phrase", custom: true
  };
  customPhrasebook.push(phrase);
  phrasebook.push(phrase);
  if (!phrasebookCategories.includes(category)) {
    phrasebookCategories.push(category);
    customPhrasebookCategories.push(category);
    saveAccountValue(customCategoriesKey, JSON.stringify(customPhrasebookCategories));
  }
  saveAccountValue(customPhrasesKey, JSON.stringify(customPhrasebook));
  selectedPhraseCategory = category;
  selectedPhraseLevel = phrase.level;
  phraseIndex = phrasebook.filter((item) => item.category === category && item.level === selectedPhraseLevel).length - 1;
  $("phrase-category").value = category;
  $("phrase-level").value = selectedPhraseLevel;
  $("custom-phrase-armenian").value = "";
  $("custom-phrase-pronunciation").value = "";
  $("custom-phrase-translation").value = "";
  feedback.textContent = "Запись добавлена и сохранена на этом устройстве.";
  renderPhrasebookControls();
  renderPhrasebook();
}

function renderOptions(options, answer) {
  correctAnswer = answer;
  $("answer-options").innerHTML = options.map((option) => `
    <button class="answer-option" type="button" data-answer="${option}">${option}</button>`).join("");
  document.querySelectorAll(".answer-option").forEach((button) => {
    button.addEventListener("click", () => {
      if (answerChosen) return;
      answerSelected = true;
      $("next-button").disabled = false;
      if (button.dataset.answer === correctAnswer) {
        answerChosen = true;
        answerFeedback = `Верно! ${correctAnswer}`;
        $("answer-feedback").className = "answer-feedback correct";
      } else {
        answerFeedback = `Правильный ответ: ${correctAnswer}`;
        $("answer-feedback").className = "answer-feedback retry";
      }
      $("answer-feedback").textContent = answerFeedback;
      button.classList.add(button.dataset.answer === correctAnswer ? "chosen-correct" : "chosen-wrong");
    });
  });
}

function render() {
  const lesson = lessons[current];
  const done = phase === "finished";
  const inReview = phase === "review";
  const inTopics = phase === "topics";
  const topic = topicExercises[Math.min(topicIndex, topicExercises.length - 1)];
  const learnedIndices = [...mastered, ...(inReview ? [current] : [])].sort((left, right) => left - right);
  const learned = learnedIndices.map((index) => lessons[index]);
  const themeItems = topicExercises.filter((exercise) => exercise.category === topic.category);
  const themePosition = themeItems.findIndex((exercise) => exercise === topic) + 1;
  const topicNumber = topicIndex + 1;

  $("letter-select").value = String(current);
  $("breadcrumb-title").textContent = inTopics || done ? "Базовые слова и фразы" : "Уроки по алфавиту";
  $("lesson-count").textContent = done
    ? "КУРС ЗАВЕРШЁН"
    : inTopics
      ? `УПРАЖНЕНИЕ ${topicNumber}/20 · ${topic.category.toUpperCase()}`
    : inReview
      ? `ОБЩИЙ УРОК · ${reviewIndex + 1}/20`
      : `БУКВА ${String(current + 1).padStart(2, "0")} · СЛОВО ${wordIndex + 1}/20`;
  $("lesson-title").innerHTML = done
    ? "Отличная работа!<br /><span>Ты прошёл курс</span>"
    : inTopics
      ? `Базовые фразы<br /><span>${topic.category}</span>`
    : inReview
      ? `Повторяем<br /><span>знакомые буквы</span>`
      : lesson.heading;
  $("lesson-intro").textContent = done
    ? "Ты прошёл алфавит и базовые слова и фразы на армянском."
    : inTopics
      ? `Прочитай фразу ${topic.armenian} и выбери её русский перевод.`
    : inReview
      ? `Читай предложения, используя только уже изученные буквы.`
      : `Пройди 20 коротких упражнений, чтобы закрепить букву ${lesson.capital}.`;
  $("letter-card").classList.toggle("hidden", inTopics || done);
  $("word-card").classList.toggle("hidden", inReview || done);
  $("completion-card").classList.toggle("hidden", !done);
  $("letter-capital").textContent = lesson.capital;
  $("letter-lower").textContent = lesson.lower;
  $("letter-sound").textContent = `«${lesson.sound}»`;
  $("pronounce-note").textContent = lesson.translation;
  $("letter-illustration").textContent = lesson.illustration;
  $("letter-visual-caption").textContent = lesson.illustrationCaption;
  $("letter-description").textContent = lesson.description;
  $("letter-description").classList.toggle("hidden", !lesson.description);
  document.querySelector(".sound-chip").innerHTML = `<span class="sound-dot"></span>${inTopics ? "РАЗГОВОРНАЯ ФРАЗА" : inReview ? "ПОВТОРЕНИЕ" : lesson.type.toUpperCase()}`;
  $("sentence-card").classList.toggle("hidden", !inReview || done);
  $("answer-panel").classList.toggle("hidden", done || phase === "letter" || inReview);
  $("alphabet-note").classList.toggle("hidden", inTopics || done);
  $("answer-feedback").textContent = answerFeedback;
  $("answer-feedback").className = `answer-feedback ${answerChosen ? "correct" : answerFeedback ? "retry" : ""}`;

  if (inTopics) {
    const topicPositionText = `${themePosition} из ${themeItems.length} · тема ${topicCategories.indexOf(topic.category) + 1} из ${topicCategories.length}`;
    $("rail-kicker").textContent = "ВОСТОЧНОАРМЯНСКИЙ";
    $("rail-title").textContent = "Базовые темы";
    $("exercise-count").textContent = `УПРАЖНЕНИЕ ${topicNumber} ИЗ 20 · ${topicPositionText}`;
    $("exercise-question").textContent = "Выбери русский перевод";
    $("exercise-word").textContent = topic.armenian;
    $("exercise-pronunciation").textContent = topic.pronunciation;
    $("exercise-pronunciation").classList.remove("hidden");
    $("exercise-hint").textContent = "Прочитай армянскую фразу и выбери значение. После ответа можно продолжить.";
    $("exercise-hint").classList.add("hidden");
    $("exercise-answer").classList.add("hidden");
    const answers = makeChoices(topicExercises.map((item) => item.translation), topicIndex);
    renderOptions(answers, topic.translation);
  } else if (!inReview && !done) {
    const exercise = lesson.words[wordIndex];
    $("rail-kicker").textContent = "ВОСТОЧНОАРМЯНСКИЙ";
    $("rail-title").textContent = "Все буквы";
    $("exercise-count").textContent = `УПРАЖНЕНИЕ ${wordIndex + 1} ИЗ ${requiredWordsPerLetter}`;
    $("exercise-question").textContent = "Запомни слово с армянской буквой";
    $("exercise-word").textContent = exercise.mixed;
    $("exercise-pronunciation").textContent = "";
    $("exercise-pronunciation").classList.add("hidden");
    $("exercise-hint").textContent = "Подсказка";
    $("exercise-hint").classList.remove("hidden");
    $("exercise-hint").setAttribute("aria-expanded", "false");
    $("exercise-answer").textContent = `Исходное слово: ${exercise.translation}`;
    $("exercise-answer").classList.add("hidden");
  } else if (inReview) {
    const reviewExamples = reviewSentencesFor(current);
    const sentence = reviewExamples[reviewIndex];
    $("sentence-level").textContent = `${learned.length} ${learned.length === 1 ? "буква" : "буквы"} изучены`;
    $("sentence-mixed").innerHTML = replaceKnownLetters(sentence, learned, reviewIndex);
    $("answer-options").innerHTML = "";
  } else {
    $("rail-kicker").textContent = "КУРС ПРОЙДЕН";
    $("rail-title").textContent = "Темы курса";
    $("completion-themes").innerHTML = topicCategories.map((category) =>
      `<span>${category} <strong>${topicExercises.filter((item) => item.category === category).length}</strong></span>`
    ).join("");
    $("answer-options").innerHTML = "";
    $("sentence-mixed").textContent = "";
  }

  const progressPart = inTopics ? topicIndex / topicExercises.length : inReview ? (reviewIndex / 20) : done ? 1 : (wordIndex / requiredWordsPerLetter);
  $("progress-copy").textContent = done ? "Курс пройден" : inTopics ? `Упражнение ${topicNumber} из 20` : `Буква ${current + 1} из ${lessons.length}`;
  $("progress-fill").style.width = `${done ? 100 : inTopics ? progressPart * 100 : ((current + progressPart) / lessons.length) * 100}%`;
  $("chapter-count").textContent = inTopics || done
    ? `${String(done ? topicExercises.length : topicNumber).padStart(2, "0")}/20`
    : `${String(current + 1).padStart(2, "0")}/${lessons.length}`;
  $("next-button").innerHTML = done
    ? `Готово <span>✓</span>`
    : inTopics
      ? topicIndex === topicExercises.length - 1 ? `Завершить курс <span>✓</span>` : `Следующая фраза <span>→</span>`
    : inReview
      ? reviewIndex === 19 ? `Перейти к следующей букве <span>→</span>` : `Следующее упражнение <span>→</span>`
      : wordIndex === requiredWordsPerLetter - 1 ? `К общему уроку <span>→</span>` : `Следующее слово <span>→</span>`;
  $("next-button").disabled = done || (inTopics && !answerSelected);
  $("previous-button").disabled = phase === "letter" && current === 0 && wordIndex === 0;

  if (inTopics || done) {
    $("lesson-list").innerHTML = topicCategories.map((category, index) => {
      const items = topicExercises.filter((item) => item.category === category);
      const completedCount = topicExercises.slice(0, topicIndex).filter((item) => item.category === category).length;
      const active = inTopics && topic.category === category;
      return `<div class="topic-row ${active ? "selected" : ""} ${completedCount === items.length ? "done" : ""}">
        <span class="topic-number">${String(index + 1).padStart(2, "0")}</span><span class="lesson-meta"><strong>${category}</strong><small>${completedCount} из ${items.length} упражнений</small></span><span class="row-status">${completedCount === items.length ? "✓" : active ? "●" : "○"}</span>
      </div>`;
    }).join("");
  } else {
    $("lesson-list").innerHTML = lessons.map((item, index) => {
      const isCurrent = index === current;
      const isMastered = mastered.has(index);
      const detail = isMastered ? "пройдено · нажми для повтора" : isCurrent ? inReview ? "общий урок" : `${wordIndex + 1}/20 слов` : "нажми, чтобы начать";
      return `<button class="lesson-row ${isCurrent ? "selected" : ""} ${isMastered ? "done" : ""}" data-lesson="${index}">
        <span class="lesson-number">${item.capital}</span><span class="lesson-meta"><strong>${index === 0 ? "Первая буква" : `Буква ${item.capital}`}</strong><small>${detail}</small></span><span class="row-status">${isMastered ? "✓" : isCurrent ? "●" : "⌑"}</span>
      </button>`;
    }).join("");
  }
  document.querySelectorAll(".lesson-row").forEach((button) => {
    button.addEventListener("click", () => {
      const selectedIndex = Number(button.dataset.lesson);
      letterWordPositions[current] = wordIndex;
      current = selectedIndex;
      phase = "letter";
      wordIndex = mastered.has(current) ? 0 : Number(letterWordPositions[current] || 0);
      reviewIndex = 0;
      answerChosen = false;
      answerSelected = false;
      answerFeedback = "";
      saveProgress();
      render();
    });
  });
}

function selectLetter(index) {
  if (!Number.isInteger(index) || index < 0 || index >= lessons.length) return;
  letterWordPositions[current] = wordIndex;
  current = index;
  phase = "letter";
  wordIndex = mastered.has(current) ? 0 : Number(letterWordPositions[current] || 0);
  reviewIndex = 0;
  answerChosen = false;
  answerSelected = false;
  answerFeedback = "";
  saveProgress();
  render();
}

$("next-button").addEventListener("click", () => {
  if (phase === "topics" && !answerSelected || phase === "finished") return;
  const previousPhase = phase;
  answerChosen = false;
  answerSelected = false;
  answerFeedback = "";
  if (previousPhase === "topics") {
    if (topicIndex < topicExercises.length - 1) topicIndex += 1;
    else { topicIndex += 1; phase = "finished"; }
  } else if (phase === "letter") {
    if (wordIndex < requiredWordsPerLetter - 1) wordIndex += 1;
    else { phase = "review"; reviewIndex = 0; }
  } else if (reviewIndex < 19) reviewIndex += 1;
  else {
    mastered.add(current);
    const nextLetter = lessons.findIndex((_, index) => !mastered.has(index));
    if (nextLetter === -1) { phase = "topics"; topicIndex = 0; }
    else { current = nextLetter; phase = "letter"; wordIndex = Number(letterWordPositions[current] || 0); reviewIndex = 0; }
  }
  saveProgress();
  render();
});

$("previous-button").addEventListener("click", () => {
  if (phase === "finished") {
    phase = "topics";
    topicIndex = Math.max(0, topicExercises.length - 1);
  } else if (phase === "topics") {
    if (topicIndex > 0) topicIndex -= 1;
    else {
      current = lessons.length - 1;
      phase = "review";
      reviewIndex = 19;
    }
  } else if (phase === "review") {
    if (reviewIndex > 0) reviewIndex -= 1;
    else {
      phase = "letter";
      wordIndex = requiredWordsPerLetter - 1;
    }
  } else if (wordIndex > 0) {
    wordIndex -= 1;
  } else if (current > 0) {
    current -= 1;
    if (mastered.has(current)) {
      phase = "review";
      reviewIndex = 19;
    } else {
      phase = "letter";
      wordIndex = Math.min(Number(letterWordPositions[current] || 0), requiredWordsPerLetter - 1);
    }
  }
  answerChosen = false;
  answerSelected = false;
  answerFeedback = "";
  saveProgress();
  render();
});

$("exercise-hint").addEventListener("click", () => {
  if (phase !== "letter") return;
  const revealed = $("exercise-answer").classList.toggle("hidden");
  $("exercise-hint").setAttribute("aria-expanded", String(!revealed));
});

$("letter-select").innerHTML = lessons.map((lesson, index) =>
  `<option value="${index}">${lesson.capital} ${lesson.lower} · ${lesson.sound}</option>`
).join("");
$("letter-select").addEventListener("change", (event) => selectLetter(Number(event.target.value)));

$("practice-letter-grid").addEventListener("change", (event) => {
  const checkbox = event.target;
  if (!checkbox.classList.contains("practice-letter-checkbox")) return;
  const index = Number(checkbox.dataset.letter);
  if (checkbox.checked) selectedPracticeLetters.add(index);
  else selectedPracticeLetters.delete(index);
  practiceWordIndex = 0;
  practiceSentenceIndex = 0;
  renderPracticeResults();
});

$("practice-word-previous").addEventListener("click", () => {
  practiceWordIndex = Math.max(0, practiceWordIndex - 1);
  renderPracticeResults();
});
$("practice-word-next").addEventListener("click", () => {
  practiceWordIndex += 1;
  renderPracticeResults();
});
$("practice-sentence-previous").addEventListener("click", () => {
  practiceSentenceIndex = Math.max(0, practiceSentenceIndex - 1);
  renderPracticeResults();
});
$("practice-sentence-next").addEventListener("click", () => {
  practiceSentenceIndex += 1;
  renderPracticeResults();
});

$("course-nav").addEventListener("click", (event) => { event.preventDefault(); showView("course"); });
$("mobile-course-nav").addEventListener("click", (event) => { event.preventDefault(); showView("course"); });
$("mobile-letters-nav").addEventListener("click", (event) => { event.preventDefault(); showView("letters"); });
$("alphabet-nav").addEventListener("click", (event) => { event.preventDefault(); showView("letters"); });
$("practice-nav").addEventListener("click", (event) => { event.preventDefault(); showView("practice"); });
$("mobile-practice-nav").addEventListener("click", (event) => { event.preventDefault(); showView("practice"); });
$("phrasebook-nav").addEventListener("click", (event) => { event.preventDefault(); showView("phrasebook"); });
$("mobile-phrasebook-nav").addEventListener("click", (event) => { event.preventDefault(); showView("phrasebook"); });
$("reading-nav").addEventListener("click", (event) => { event.preventDefault(); showView("reading"); renderReadingSeries(); });
$("mobile-reading-nav").addEventListener("click", (event) => { event.preventDefault(); showView("reading"); renderReadingSeries(); });
$("photo-nav").addEventListener("click", (event) => { event.preventDefault(); showView("photo"); });
$("mobile-photo-nav").addEventListener("click", (event) => { event.preventDefault(); showView("photo"); });
$("reading-previous").addEventListener("click", () => {
  readingStepIndex = Math.max(0, readingStepIndex - 1);
  saveAccountValue(readingProgressKey, String(readingStepIndex));
  renderReadingSeries();
});
$("reading-next").addEventListener("click", () => {
  readingStepIndex = Math.min(readingSteps.length - 1, readingStepIndex + 1);
  saveAccountValue(readingProgressKey, String(readingStepIndex));
  renderReadingSeries();
});
$("reading-hint").addEventListener("click", () => {
  readingHintShown = !readingHintShown;
  $("reading-hint-answer").classList.toggle("hidden", !readingHintShown);
  $("reading-hint").textContent = readingHintShown ? "Скрыть подсказку" : "Подсказка";
  $("reading-hint").setAttribute("aria-expanded", String(readingHintShown));
});
$("reading-speak").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const step = readingSteps[readingStepIndex];
  const utterance = new SpeechSynthesisUtterance(step.speechText || step.text);
  utterance.lang = "ru-RU";
  window.speechSynthesis.speak(utterance);
});

renderPhrasebookControls();
renderReadingSeries();
$("phrase-level").addEventListener("change", (event) => {
  selectedPhraseLevel = event.target.value;
  phraseIndex = 0;
  renderPhrasebook();
});
$("phrase-category").addEventListener("change", (event) => {
  selectedPhraseCategory = event.target.value;
  $("custom-phrase-category").value = selectedPhraseCategory;
  phraseIndex = 0;
  selectAvailablePhraseLevel(selectedPhraseCategory);
  renderPhrasebook();
});
$("phrase-previous").addEventListener("click", () => {
  phraseIndex = Math.max(0, phraseIndex - 1);
  renderPhrasebook();
});
$("phrase-next").addEventListener("click", () => {
  phraseIndex += 1;
  renderPhrasebook();
});
$("phrase-translation-toggle").addEventListener("click", () => {
  const hidden = $("phrase-translation").classList.toggle("hidden");
  $("phrase-translation-toggle").textContent = hidden ? "Перевод" : "Скрыть перевод";
  $("phrase-translation-toggle").setAttribute("aria-expanded", String(!hidden));
});
$("add-custom-category").addEventListener("click", addCustomCategory);
$("add-custom-phrase").addEventListener("click", addCustomPhrase);

let photoImage = null;
let photoObjectUrl = null;

function setPhotoImage(file) {
  if (!file || !file.type?.startsWith("image/")) return false;
  photoImage = file;
  $("photo-results").classList.add("hidden");
  $("photo-save-status").textContent = "";
  $("photo-status").textContent = `Выбрано: ${file.name || "из буфера обмена"}`;
  $("photo-scan").disabled = false;
  if (photoObjectUrl) URL.revokeObjectURL(photoObjectUrl);
  photoObjectUrl = URL.createObjectURL(photoImage);
  $("photo-preview").src = photoObjectUrl;
  $("photo-preview").classList.remove("hidden");
  return true;
}

$("photo-input").addEventListener("click", (event) => { event.target.value = ""; });
$("photo-input").addEventListener("change", (event) => {
  if (!setPhotoImage(event.target.files?.[0])) {
    photoImage = null;
    $("photo-status").textContent = "Выбери изображение, чтобы начать.";
    $("photo-scan").disabled = true;
    $("photo-preview").classList.add("hidden");
  }
});

function imageFromPasteEvent(event) {
  const items = [...(event.clipboardData?.items || [])];
  for (const item of items) {
    if (item.kind === "file" && item.type.startsWith("image/")) {
      const file = item.getAsFile();
      if (file) return file;
    }
  }
  return [...(event.clipboardData?.files || [])].find((file) => file.type.startsWith("image/")) || null;
}

document.addEventListener("paste", (event) => {
  const file = imageFromPasteEvent(event);
  if (!file) return;
  event.preventDefault();
  setPhotoImage(file);
});

$("photo-paste").addEventListener("click", async () => {
  if (!navigator.clipboard?.read) {
    $("photo-status").textContent = "Буфер недоступен в этом браузере. Попробуй Ctrl+V или меню «Вставить».";
    return;
  }
  try {
    const items = await navigator.clipboard.read();
    for (const item of items) {
      const imageType = item.types.find((type) => type.startsWith("image/"));
      if (!imageType) continue;
      const blob = await item.getType(imageType);
      if (setPhotoImage(new File([blob], `screenshot.${imageType.split("/")[1] || "png"}`, { type: imageType }))) return;
    }
    $("photo-status").textContent = "В буфере нет изображения. Скопируй скриншот и попробуй снова.";
  } catch {
    $("photo-status").textContent = "Не удалось прочитать буфер. Разреши доступ к нему и попробуй ещё раз.";
  }
});

async function resizePhoto(file) {
  let bitmap = null;
  let fallbackUrl = null;
  try {
    let source;
    let width;
    let height;
    if (typeof createImageBitmap === "function") {
      try {
        bitmap = await createImageBitmap(file);
        source = bitmap;
        width = bitmap.width;
        height = bitmap.height;
      } catch {
        // Some mobile browsers cannot decode camera formats through createImageBitmap.
      }
    }
    if (!source) {
      fallbackUrl = URL.createObjectURL(file);
      const image = new Image();
      image.src = fallbackUrl;
      if (typeof image.decode === "function") {
        await image.decode();
      } else {
        await new Promise((resolve, reject) => {
          image.onload = resolve;
          image.onerror = () => reject(new Error("decode failed"));
        });
      }
      source = image;
      width = image.naturalWidth;
      height = image.naturalHeight;
    }
    const scale = Math.min(1, 1800 / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("canvas unavailable");
    context.drawImage(source, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Не удалось подготовить фотографию.")), "image/jpeg", 0.82));
  } catch {
    throw new Error("Не удалось открыть фото. Попробуй выбрать JPG или PNG.");
  } finally {
    bitmap?.close();
    if (fallbackUrl) URL.revokeObjectURL(fallbackUrl);
  }
}

function renderPhotoWords(words) {
  const list = $("photo-words");
  list.replaceChildren();
  for (const item of words) {
    const row = document.createElement("div");
    row.className = "photo-word-row";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = true;
    checkbox.setAttribute("aria-label", `Добавить слово ${item.word}`);
    const word = document.createElement("strong");
    word.textContent = item.word;
    const translation = document.createElement("input");
    translation.type = "text";
    translation.maxLength = 180;
    translation.value = item.translation;
    translation.setAttribute("aria-label", `Перевод слова ${item.word}`);
    row.append(checkbox, word, translation);
    row.dataset.word = item.word;
    list.append(row);
  }
}

$("photo-scan").addEventListener("click", async () => {
  if (!photoImage) return;
  const button = $("photo-scan");
  button.disabled = true;
  $("photo-status").textContent = "Подготавливаем фото и распознаём текст…";
  $("photo-results").classList.add("hidden");
  try {
    const imageBlob = await resizePhoto(photoImage);
    if (imageBlob.size > 4 * 1024 * 1024) throw new Error("Фото после сжатия всё ещё больше 4 МБ. Выбери изображение поменьше.");
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Не удалось прочитать фотографию."));
      reader.readAsDataURL(imageBlob);
    });
    const response = await fetch("/api/scan", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ imageBase64: dataUrl.split(",")[1], mimeType: "image/jpeg" })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Не удалось распознать фотографию.");
    $("photo-recognized").value = result.recognizedText;
    $("photo-translation").value = result.textTranslation;
    renderPhotoWords(result.words);
    $("photo-results").classList.remove("hidden");
    $("photo-status").textContent = "Готово. Проверь распознавание и перевод перед сохранением.";
  } catch (error) {
    $("photo-status").textContent = error instanceof Error ? error.message : "Не удалось распознать снимок.";
  } finally {
    button.disabled = false;
  }
});

$("photo-save-words").addEventListener("click", () => {
  const selected = [...$("photo-words").children].filter((row) => row.querySelector("input[type=checkbox]").checked);
  const entries = selected.map((row) => ({
    category: "С фотографий", armenian: row.dataset.word, pronunciation: "—",
    translation: row.querySelector("input[type=text]").value.trim(),
    level: "beginner", kind: "word", custom: true
  })).filter((entry) => entry.translation);
  if (!entries.length) {
    $("photo-save-status").textContent = "Выбери слова и проверь, что у каждого есть перевод.";
    return;
  }
  const existing = new Set(customPhrasebook.map((entry) => `${entry.armenian.toLocaleLowerCase("hy")}\u0000${entry.translation.toLocaleLowerCase("ru")}`));
  const added = entries.filter((entry) => !existing.has(`${entry.armenian.toLocaleLowerCase("hy")}\u0000${entry.translation.toLocaleLowerCase("ru")}`));
  customPhrasebook.push(...added);
  phrasebook.push(...added);
  if (!customPhrasebookCategories.includes("С фотографий")) customPhrasebookCategories.push("С фотографий");
  if (!phrasebookCategories.includes("С фотографий")) phrasebookCategories.push("С фотографий");
  saveAccountValue(customCategoriesKey, JSON.stringify(customPhrasebookCategories));
  saveAccountValue(customPhrasesKey, JSON.stringify(customPhrasebook));
  selectedPhraseCategory = "С фотографий";
  selectedPhraseLevel = "beginner";
  phraseIndex = 0;
  $("phrase-category").value = selectedPhraseCategory;
  $("phrase-level").value = selectedPhraseLevel;
  $("custom-phrase-category").value = selectedPhraseCategory;
  renderPhrasebookControls();
  renderPhrasebook();
  $("photo-save-status").textContent = added.length
    ? `Добавлено в словарь: ${added.length}. Открыть записи можно в разделе «Разговорник».`
    : "Эти слова с такими переводами уже есть в словаре.";
});

$("share-button").addEventListener("click", () => {
  if (phase === "topics") {
    const exercise = topicExercises[topicIndex];
    const text = `${exercise.armenian} (${exercise.pronunciation}) — ${exercise.translation}.\n\nУчу армянский с приложением «Армянский АБВ».`;
    const pageUrl = /^https?:\/\//.test(window.location.href) && !/localhost|127\.0\.0\.1/.test(window.location.href)
      ? window.location.href
      : "https://t.me";
    window.open(`https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    return;
  }
  const lesson = lessons[current];
  const exercise = lesson.words[wordIndex];
  const text = `Армянская буква ${lesson.capital} ${lesson.lower} — звучит «${lesson.sound}».\n\n${exercise.mixed} → ${exercise.translation}\n\nУчу армянский с приложением «Армянский АБВ».`;
  const pageUrl = /^https?:\/\//.test(window.location.href) && !/localhost|127\.0\.0\.1/.test(window.location.href)
    ? window.location.href
    : "https://t.me";
  const url = `https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

$("speak-button").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utteranceText = phase === "topics" ? topicExercises[topicIndex].armenian : lessons[current].sound;
  const utterance = new SpeechSynthesisUtterance(utteranceText);
  utterance.lang = "hy-AM";
  utterance.rate = 0.75;
  window.speechSynthesis.speak(utterance);
});

let deferredInstallPrompt = null;
if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    $("install-app-button").classList.remove("hidden");
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    $("install-app-button").classList.add("hidden");
  });
}

$("install-app-button").addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  await deferredInstallPrompt.prompt();
  const choice = await deferredInstallPrompt.userChoice;
  if (choice.outcome === "accepted") $("install-app-button").classList.add("hidden");
  deferredInstallPrompt = null;
});

if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

const accountButton = $("account-button");
const accountName = $("account-name");
const accountStatus = $("account-status");
let googleIdentityReady = false;
let googleTokenClient = null;

function renderAccount(user) {
  activeGoogleUser = Boolean(user);
  activeGoogleSub = user?.sub || null;
  let accountAvatar = $("account-avatar");
  if (user) {
    accountName.textContent = user.name || user.email;
    accountStatus.textContent = user.email;
    accountButton.textContent = "Выйти";
    accountButton.setAttribute("aria-label", "Выйти из аккаунта Google");
    accountButton.classList.remove("hidden");
    accountAvatar.textContent = (user.name || user.email || "А").slice(0, 1).toLocaleUpperCase("ru");
    accountAvatar.classList.remove("account-avatar-image");
    if (user.picture) {
      const image = document.createElement("img");
      image.src = user.picture;
      image.alt = "";
      image.className = "avatar account-avatar-image account-avatar-rendered";
      accountAvatar.replaceWith(image);
      image.id = "account-avatar";
    }
    return;
  }
  accountName.textContent = "Мой прогресс";
  accountStatus.textContent = "Сохраняется на устройстве";
  accountButton.textContent = "Вход";
  accountButton.setAttribute("aria-label", "Вход через Google");
  accountButton.classList.remove("hidden");
  accountAvatar = $("account-avatar");
  if (accountAvatar.tagName === "IMG") {
    const fallback = document.createElement("span");
    fallback.id = "account-avatar";
    fallback.className = "avatar";
    fallback.textContent = "А";
    accountAvatar.replaceWith(fallback);
  } else {
    accountAvatar.replaceChildren("А");
  }
}

async function initializeGoogleAuth() {
  let config;
  try {
    const response = await fetch("/api/auth/config");
    if (!response.ok) throw new Error("Google-вход пока не настроен.");
    config = await response.json();
    const sessionResponse = await fetch("/api/auth/session", { credentials: "same-origin" });
    const session = await sessionResponse.json();
    renderAccount(session.user);
    if (session.user) {
      try {
        await syncAccountData();
      } catch (syncError) {
        accountStatus.title = syncError.message;
        accountStatus.textContent = "Синхронизация недоступна";
        accountStatus.classList.add("account-profile-error");
      }
    }
  } catch {
    accountStatus.textContent = "Вход через Google не настроен";
    accountStatus.classList.add("account-profile-error");
    accountButton.disabled = true;
    accountButton.title = "Нужны GOOGLE_CLIENT_ID и AUTH_SESSION_SECRET";
    return;
  }

  const setup = () => {
    if (googleTokenClient || !window.google?.accounts?.oauth2) return;
    googleTokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: config.clientId,
      scope: "openid email profile",
      prompt: "select_account",
      callback: async ({ access_token: accessToken, error }) => {
        if (error || !accessToken) {
          accountStatus.textContent = "Google не завершил вход. Попробуйте ещё раз.";
          accountStatus.classList.add("account-profile-error");
          return;
        }
        accountStatus.textContent = "Проверяем аккаунт…";
        accountStatus.classList.remove("account-profile-error");
        try {
          const response = await fetch("/api/auth/google", {
            method: "POST", credentials: "same-origin",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ accessToken })
          });
          const result = await response.json();
          if (!response.ok) throw new Error(result.error || "Не удалось войти.");
          renderAccount(result.user);
          try {
            await syncAccountData();
          } catch (syncError) {
            accountStatus.title = syncError.message;
            accountStatus.textContent = "Синхронизация недоступна";
            accountStatus.classList.add("account-profile-error");
          }
        } catch (requestError) {
          accountStatus.textContent = requestError.message;
          accountStatus.classList.add("account-profile-error");
        }
      },
      error_callback: ({ type }) => {
        accountStatus.textContent = type === "popup_failed_to_open"
          ? "Разрешите всплывающее окно Google и попробуйте ещё раз."
          : "Окно входа Google закрыто.";
        accountStatus.classList.add("account-profile-error");
      }
    });
    googleIdentityReady = true;
    accountButton.disabled = false;
    accountButton.title = "Войти через Google";
  };
  const googleScript = document.querySelector('script[src^="https://accounts.google.com/gsi/client"]');
  if (window.google?.accounts?.oauth2) setup();
  else googleScript?.addEventListener("load", setup, { once: true });

}

accountButton.addEventListener("click", async () => {
  if (activeGoogleUser) {
    if (accountSyncTimer) {
      clearTimeout(accountSyncTimer);
      accountSyncTimer = null;
      try { await uploadAccountData(); } catch (error) { accountStatus.title = error.message; }
    }
    await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
    renderAccount(null);
    return;
  }
  if (!googleIdentityReady) {
    accountStatus.textContent = "Google пока не загрузился. Проверь соединение и нажми ещё раз.";
    accountStatus.classList.add("account-profile-error");
    return;
  }
  accountStatus.textContent = "Выберите аккаунт Google для входа.";
  accountStatus.classList.remove("account-profile-error");
  googleTokenClient.requestAccessToken({ prompt: "select_account" });
});

initializeGoogleAuth();

render();
renderPracticePicker();
renderAlphabetPicker();
renderPhrasebook();
