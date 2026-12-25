const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const appSource = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const htmlSource = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const manifestSource = fs.readFileSync(path.join(__dirname, "..", "manifest.webmanifest"), "utf8");
const serviceWorkerSource = fs.readFileSync(path.join(__dirname, "..", "sw.js"), "utf8");
const cloudflareBuildSource = fs.readFileSync(path.join(__dirname, "..", "scripts", "build-cloudflare.mjs"), "utf8");

test("HTML содержит элементы, которыми управляет приложение", () => {
  assert.match(htmlSource, /id="answer-panel"/);
  assert.match(htmlSource, /id="word-card"/);
  assert.match(htmlSource, /id="exercise-answer"/);
  assert.match(htmlSource, /id="phrasebook"/);
  assert.match(htmlSource, /id="photo-dictionary"/);
  assert.match(htmlSource, /id="photo-nav"/);
  assert.match(htmlSource, /id="photo-input"/);
  assert.match(htmlSource, /id="photo-input" class="photo-input" type="file" accept="image\/\*"/);
  assert.doesNotMatch(htmlSource, /id="photo-input"[^>]*capture=/);
  assert.match(htmlSource, /id="photo-paste"/);
  assert.match(htmlSource, /id="photo-scan"/);
  assert.match(htmlSource, /id="photo-save-words"/);
  assert.match(htmlSource, /id="reading-series"/);
  assert.match(htmlSource, /id="reading-next"/);
  assert.match(htmlSource, /id="mobile-reading-nav"/);
  assert.match(htmlSource, /id="phrase-category"/);
  assert.match(htmlSource, /id="phrase-level"/);
  assert.match(htmlSource, /id="add-custom-category"/);
  assert.match(htmlSource, /id="add-custom-phrase"/);
  assert.match(htmlSource, /rel="manifest" href="\.\/manifest\.webmanifest"/);
  assert.match(htmlSource, /id="install-app-button"/);
  assert.match(htmlSource, /<button class="account-button" id="account-button" type="button" aria-label="Вход через Google">Вход<\/button>/);
  assert.doesNotMatch(htmlSource, /google-button-host/);
  assert.match(appSource, /accounts\.oauth2\.initTokenClient/);
  assert.match(appSource, /googleTokenClient\.requestAccessToken/);
  assert.doesNotMatch(appSource, /accounts\.id\.prompt/);
});

test("Android PWA manifest has standalone mode and required icon sizes", () => {
  const manifest = JSON.parse(manifestSource);
  const iconSizes = manifest.icons.flatMap((icon) => icon.sizes.split(" "));

  assert.equal(manifest.name, "Армянский язык");
  assert.equal(manifest.short_name, "Армянский");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.start_url, "./");
  assert.ok(iconSizes.includes("192x192"));
  assert.ok(iconSizes.includes("512x512"));
  assert.match(serviceWorkerSource, /cache\.addAll\(APP_SHELL\)/);
  assert.match(serviceWorkerSource, /armenian-abv-shell-__BUILD_VERSION__/);
  assert.match(cloudflareBuildSource, /createHash\("sha256"\)/);
  assert.match(cloudflareBuildSource, /replaceAll\("__BUILD_VERSION__", releaseVersion\)/);
  assert.match(serviceWorkerSource, /ayb-android-/);
  assert.match(serviceWorkerSource, /url\.pathname\.startsWith\("\/api\/"\)/);
  assert.match(serviceWorkerSource, /request\.mode === "navigate" \|\| url\.pathname\.endsWith\("\/index\.html"\)/);
  assert.match(serviceWorkerSource, /fetch\(request, \{ cache: "no-cache" \}\)/);
  assert.match(serviceWorkerSource, /await cache\.match\("\.\/index\.html"\)/);

  for (const icon of manifest.icons) {
    const iconPath = path.join(__dirname, "..", icon.src.replace(/^\.\//, ""));
    assert.ok(fs.existsSync(iconPath), `${icon.src} exists`);
    const png = fs.readFileSync(iconPath);
    assert.equal(png.readUInt32BE(16), Number(icon.sizes.split("x")[0]));
  }
});

test("Service Worker обновляет страницу из сети и использует кэш при офлайне", async () => {
  const listeners = {};
  const cacheEntries = new Map();
  const fetchCalls = [];
  const cache = {
    async match(request) { return cacheEntries.get(typeof request === "string" ? request : request.url); },
    async put(request, response) { cacheEntries.set(typeof request === "string" ? request : request.url, response); }
  };
  const self = {
    location: { origin: "https://armenian.example" },
    addEventListener(type, listener) { listeners[type] = listener; },
    skipWaiting() {},
    clients: { claim() {} }
  };
  let fetchImplementation = async (...args) => {
    fetchCalls.push(args);
    return { ok: true, type: "basic", body: "latest", clone() { return this; } };
  };
  vm.runInNewContext(serviceWorkerSource, {
    self,
    caches: { open: async () => cache, keys: async () => [], delete: async () => true },
    fetch: (...args) => fetchImplementation(...args),
    URL
  });

  const request = { method: "GET", url: "https://armenian.example/", mode: "navigate" };
  let responsePromise;
  listeners.fetch({ request, respondWith(promise) { responsePromise = promise; } });
  const networkResponse = await responsePromise;
  assert.equal(networkResponse.body, "latest");
  assert.equal(fetchCalls[0][1].cache, "no-cache");
  assert.equal(cacheEntries.get(request.url), networkResponse);

  const cachedResponse = { body: "cached" };
  cacheEntries.delete(request.url);
  cacheEntries.set("./index.html", cachedResponse);
  fetchImplementation = async () => { throw new Error("offline"); };
  listeners.fetch({ request, respondWith(promise) { responsePromise = promise; } });
  assert.equal(await responsePromise, cachedResponse);
});

function createApp(savedProgress = null, legacyProgress = null, savedPhrases = null, savedCategories = null, savedReadingProgress = null, clipboard = null) {
  const elements = new Map();
  const storage = new Map();
  const spoken = [];
  const opened = [];
  const windowListeners = {};
  const documentListeners = {};
  const serviceWorkerRegistrations = [];
  const rowCache = { markup: null, nodes: [] };
  const answerCache = { markup: null, nodes: [] };
  const practiceHintCache = { markup: null, nodes: [] };
  const alphabetCache = { markup: null, nodes: [] };
  if (savedProgress !== null) storage.set("ayb-course-v4", savedProgress);
  if (legacyProgress !== null) storage.set("ayb-course-v3", legacyProgress);
  if (savedPhrases !== null) storage.set("ayb-custom-phrasebook-v1", JSON.stringify(savedPhrases));
  if (savedCategories !== null) storage.set("ayb-custom-phrasebook-categories-v1", JSON.stringify(savedCategories));
  if (savedReadingProgress !== null) storage.set("ayb-reading-series-v2", String(savedReadingProgress));

  class Element {
    constructor(id = "") {
      this.id = id;
      this.value = "";
      this.textContent = "";
      this.innerHTML = "";
      this.style = {};
      this.dataset = {};
      this.listeners = {};
      this.disabled = false;
      this.className = "";
      this.classes = new Set();
      if (id === "install-app-button") this.classes.add("hidden");
      if (["exercise-answer", "practice-word-answer", "practice-sentence-answer", "phrase-translation"].includes(id)) this.classes.add("hidden");
      this.attributes = {};
      this.classList = {
        add: (name) => { this.classes.add(name); this.className = [...this.classes].join(" "); },
        remove: (name) => { this.classes.delete(name); this.className = [...this.classes].join(" "); },
        toggle: (name, force) => {
          const enabled = force === undefined ? !this.classes.has(name) : force;
          if (enabled) this.classes.add(name);
          else this.classes.delete(name);
          this.className = [...this.classes].join(" ");
          return enabled;
        }
      };
    }

    scrollIntoView() {}

    addEventListener(type, callback) {
      this.listeners[type] = callback;
    }

    setAttribute(name, value) { this.attributes[name] = value; }

    click() {
      if (!this.disabled) return this.listeners.click?.();
    }
  }

  const document = {
    addEventListener(type, callback) { documentListeners[type] = callback; },
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, new Element(id));
      return elements.get(id);
    },
    querySelector(selector) {
      assert.equal(selector, ".sound-chip");
      if (!elements.has(selector)) elements.set(selector, new Element(selector));
      return elements.get(selector);
    },
    querySelectorAll(selector) {
      if (selector === ".lesson-row") {
        const markup = elements.get("lesson-list").innerHTML;
        if (markup === rowCache.markup) return rowCache.nodes;
        rowCache.markup = markup;
        rowCache.nodes = [...markup.matchAll(/<button class="([^"]+)" data-lesson="(\d+)"([^>]*)>/g)].map((match) => {
          const button = new Element();
          button.className = match[1];
          button.dataset.lesson = match[2];
          button.disabled = /\sdisabled/.test(match[3]);
          return button;
        });
        return rowCache.nodes;
      }
      if (selector === ".alphabet-letter") {
        const markup = elements.get("alphabet-letter-grid").innerHTML;
        if (markup === alphabetCache.markup) return alphabetCache.nodes;
        alphabetCache.markup = markup;
        alphabetCache.nodes = [...markup.matchAll(/<button class="alphabet-letter" type="button" data-letter="(\d+)"[^>]*>/g)].map((match) => {
          const button = new Element();
          button.dataset.letter = match[1];
          return button;
        });
        return alphabetCache.nodes;
      }
      if (selector === ".answer-option") {
        const markup = elements.get("answer-options").innerHTML;
        if (markup === answerCache.markup) return answerCache.nodes;
        answerCache.markup = markup;
        answerCache.nodes = [...markup.matchAll(/<button class="([^"]+)" type="button" data-answer="([^"]+)">([^<]*)<\/button>/g)].map((match) => {
          const button = new Element();
          button.className = match[1];
          button.dataset.answer = match[2];
          button.textContent = match[3];
          return button;
        });
        return answerCache.nodes;
      }
      if (selector === ".practice-hint") {
        const markup = `${elements.get("practice-words").innerHTML}${elements.get("practice-sentences").innerHTML}`;
        if (markup === practiceHintCache.markup) return practiceHintCache.nodes;
        practiceHintCache.markup = markup;
        practiceHintCache.nodes = [...markup.matchAll(/<button class="practice-hint" type="button" data-answer="([^"]+)" aria-expanded="false">Подсказка<\/button>/g)].map((match) => {
          const button = new Element();
          button.dataset.answer = match[1];
          button.textContent = "Подсказка";
          return button;
        });
        return practiceHintCache.nodes;
      }
      throw new Error(`Unexpected selector: ${selector}`);
    }
  };

  class SpeechSynthesisUtterance {
    constructor(text) { this.text = text; }
  }

  const navigator = { serviceWorker: { register: (url) => { serviceWorkerRegistrations.push(url); return Promise.resolve(); } } };
  if (clipboard) navigator.clipboard = clipboard;
  const context = {
    document,
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value)
    },
    window: {
      speechSynthesis: { cancel() {}, speak: (utterance) => spoken.push(utterance) },
      location: { href: "http://localhost:8000" },
      open: (...args) => opened.push(args),
      addEventListener: (type, callback) => { windowListeners[type] = callback; }
    },
    navigator,
    SpeechSynthesisUtterance,
    URL: { createObjectURL: (file) => `blob:${file.name || "clipboard-image"}`, revokeObjectURL() {} },
    File,
    Set,
    JSON,
    String,
    Number
  };
  vm.runInNewContext(appSource, context, { filename: "app.js" });
  return {
    document, elements, storage, spoken, opened, windowListeners, documentListeners, serviceWorkerRegistrations,
    inspectLessons: () => JSON.parse(vm.runInNewContext(
      "JSON.stringify(lessons.map(({capital, lower, words, translation, illustrationCaption, description}) => ({capital, lower, words, translation, illustrationCaption, description})))", context
    )),
    inspectReview: () => JSON.parse(vm.runInNewContext(
      "JSON.stringify(lessons.map((lesson, letterIndex) => { const sentences = reviewSentencesFor(letterIndex); const known = lessons.slice(0, letterIndex + 1); return {sentences, mixed: sentences.map((sentence, index) => replaceKnownLetters(sentence, known, index))}; }))",
      context
    )),
    inspectTopics: () => JSON.parse(vm.runInNewContext(
      "JSON.stringify({topicExercises, topicCategories})", context
    )),
    inspectPracticeExamples: (indices) => JSON.parse(vm.runInNewContext(
      `JSON.stringify(practiceExamplesFor(${JSON.stringify(indices)}))`, context
    )),
    inspectPracticePages: () => JSON.parse(vm.runInNewContext(
      "JSON.stringify({words: practiceWordIndex, sentences: practiceSentenceIndex})", context
    )),
    inspectPhrasebook: () => JSON.parse(vm.runInNewContext(
      "JSON.stringify({phrasebook, phrasebookCategories})", context
    )),
    inspectReading: () => JSON.parse(vm.runInNewContext(
      "JSON.stringify({letters: lessons.map(({lower}) => lower), alphabet: readingSeries.map(({kind, text, word, letter, transcription}) => ({kind, text, word, letter: letter.lower, transcription})), blocks: readingBlocks.map(({number, letters, sentences}) => ({number, letters, sentences})), steps: readingSteps.map(({kind, text, speechText, word, letter, knownCount, level, letters: blockLetters, blockNumber, sentencePosition}) => ({kind, text, speechText, word: word || null, letter: letter?.lower || null, knownCount, level, letters: blockLetters || [], blockNumber, sentencePosition}))})", context
    )),
    selectLetter: (index) => vm.runInNewContext(`selectLetter(${index})`, context)
  };
}

test("вставка изображения через системное событие paste добавляет его в фото-перевод", () => {
  const app = createApp();
  const image = { type: "image/png", name: "clipboard.png" };
  let prevented = false;

  app.documentListeners.paste({
    clipboardData: { items: [{ kind: "file", type: "image/png", getAsFile: () => image }] },
    preventDefault() { prevented = true; }
  });

  assert.equal(prevented, true);
  assert.equal(app.elements.get("photo-status").textContent, "Выбрано: clipboard.png");
  assert.equal(app.elements.get("photo-scan").disabled, false);
  assert.equal(app.elements.get("photo-preview").src, "blob:clipboard.png");
});

test("кнопка вставки читает PNG из системного буфера", async () => {
  const imageBlob = new Blob(["clipboard image"], { type: "image/png" });
  const app = createApp(null, null, null, null, null, {
    read: async () => [{ types: ["image/png"], getType: async () => imageBlob }]
  });

  await app.elements.get("photo-paste").click();

  assert.equal(app.elements.get("photo-status").textContent, "Выбрано: screenshot.png");
  assert.equal(app.elements.get("photo-scan").disabled, false);
  assert.equal(app.elements.get("photo-preview").src, "blob:screenshot.png");
});

function chooseCorrectAnswer(document, elements) {
  const options = document.querySelectorAll(".answer-option");
  for (const option of options) {
    option.click();
    if (elements.get("answer-feedback").textContent.startsWith("Верно!")) return;
  }
  assert.fail("Среди вариантов ответа не нашёлся правильный ответ");
}

test("все буквы алфавита имеют по 20 разных слов с подменой", () => {
  const { inspectLessons } = createApp();
  const curriculum = inspectLessons();

  assert.equal(curriculum.length, 39);
  for (const lesson of curriculum) {
    assert.equal(lesson.words.length, 20, `${lesson.capital}: количество слов`);
    assert.equal(new Set(lesson.words.map((word) => word.translation)).size, 20, `${lesson.capital}: уникальность слов`);
    for (const word of lesson.words) {
      assert.notEqual(word.mixed, word.translation, `${lesson.capital}: слово ${word.translation} не заменено`);
      assert.match(word.mixed, /[Ա-Ֆա-ֆևու]/u);
    }
  }
});

test("карточки всех букв показывают слово с картинки без лишнего описания", () => {
  const { inspectLessons, elements } = createApp();
  const curriculum = inspectLessons();

  for (const lesson of curriculum) {
    assert.equal(lesson.illustrationCaption, lesson.translation, `${lesson.capital}: подпись совпадает со словом на картинке`);
    assert.equal(lesson.description, "", `${lesson.capital}: лишнее описание убрано`);
  }
  assert.equal(elements.get("pronounce-note").textContent, "аист");
  assert.equal(elements.get("letter-visual-caption").textContent, "аист");
  assert.equal(elements.get("letter-description").classes.has("hidden"), true);
  assert.doesNotMatch(htmlSource, /слово-подсказка/i);
});

test("чтение проходит буквы по блокам, затем объединяет блоки", () => {
  const { inspectReading } = createApp();
  const { letters, alphabet, blocks, steps } = inspectReading();
  assert.equal(alphabet.length, 39);
  assert.equal(blocks.length, 10);
  assert.deepEqual(blocks.map((block) => block.letters.length), [4, 4, 4, 4, 4, 4, 4, 4, 4, 3]);
  assert.equal(steps.length, 96);
  assert.equal(steps.filter((step) => step.level === "block").length, 30);
  assert.equal(steps.filter((step) => step.level === "cumulative").length, 27);
  assert.equal(new Set(steps.filter((step) => step.level === "cumulative").map((step) => step.speechText)).size, 27);

  for (const [index, step] of alphabet.entries()) {
    assert.equal(step.letter, letters[index], `буква ${index + 1} следует алфавиту`);
    assert.equal(step.transcription.length > 0, true, `для ${step.letter} есть транскрипция`);
    assert.match(step.word, /[Ա-Ֆա-ֆևու]/u, `слово ${step.word} содержит армянскую букву`);
  }

  const allowedForms = (values) => {
    const forms = new Set(values.map((letter) => letter.toLocaleLowerCase("hy-AM")));
    if (forms.has("և") || forms.has("եվ")) { forms.add("և"); forms.add("ե"); forms.add("վ"); }
    return forms;
  };
  for (const step of steps) {
    const graphemes = step.text.toLocaleLowerCase("hy-AM").match(/ու|և|[ա-ֆ]/gu) || [];
    const learned = allowedForms(step.letters);
    for (const grapheme of graphemes) {
      assert.ok(learned.has(grapheme), `в примере ${step.blockNumber} нет будущей буквы ${grapheme}`);
    }
  }
});

test("новая серия перелистывается назад и сохраняет прогресс отдельно от уроков", () => {
  const { elements, storage } = createApp();
  assert.equal(elements.get("reading-step-count").textContent, "БЛОК 1 · БУКВА 1/4");
  assert.equal(elements.get("reading-previous").disabled, true);
  elements.get("reading-next").click();
  assert.equal(elements.get("reading-step-count").textContent, "БЛОК 1 · БУКВА 2/4");
  assert.equal(storage.get("ayb-reading-series-v3"), "1");
  elements.get("reading-previous").click();
  assert.equal(elements.get("reading-step-count").textContent, "БЛОК 1 · БУКВА 1/4");
  assert.equal(storage.get("ayb-reading-series-v3"), "0");

  for (let step = 0; step < 4; step += 1) elements.get("reading-next").click();
  assert.equal(elements.get("reading-step-count").textContent, "БЛОК 1 · ПРЕДЛОЖЕНИЕ 1/3");

  const restored = createApp(null, null, null, null, 12);
  assert.equal(restored.elements.get("reading-step-count").textContent, "БЛОК 3 · БУКВА 3/4");
});

test("первый урок показывает слово, скрывает подсказку и позволяет листать без ответа", () => {
  const { elements, document } = createApp();
  const firstWord = elements.get("exercise-word").textContent;

  assert.equal(elements.get("letter-capital").textContent, "Ա");
  assert.match(elements.get("exercise-count").textContent, /1 ИЗ 20/);
  assert.match(firstWord, /Ա/);
  assert.equal(elements.get("answer-panel").classes.has("hidden"), true);
  assert.equal(elements.get("next-button").disabled, false);
  assert.equal(elements.get("exercise-answer").classes.has("hidden"), true);
  assert.equal(document.querySelectorAll(".lesson-row")[1].disabled, false);

  elements.get("next-button").click();
  assert.match(elements.get("exercise-count").textContent, /2 ИЗ 20/);
});

test("можно выбрать любую букву и открыть её слова", () => {
  const { elements, selectLetter } = createApp();
  selectLetter(2);

  assert.equal(elements.get("letter-capital").textContent, "Գ");
  assert.match(elements.get("exercise-word").textContent, /Գ/);
  assert.match(elements.get("exercise-count").textContent, /1 ИЗ 20/);
});

test("раздел Буквы показывает весь алфавит и открывает карточку выбранной буквы", () => {
  const { elements, document } = createApp();
  assert.equal((elements.get("alphabet-letter-grid").innerHTML.match(/class="alphabet-letter"/g) || []).length, 39);
  elements.get("mobile-letters-nav").listeners.click({ preventDefault() {} });
  assert.equal(elements.get("letters").classes.has("hidden"), false);
  assert.equal(elements.get("lessons").classes.has("hidden"), true);

  document.querySelectorAll(".alphabet-letter")[38].click();
  assert.equal(elements.get("letter-capital").textContent, "Ֆ");
  assert.equal(elements.get("letter-lower").textContent, "ֆ");
  assert.equal(elements.get("letters").classes.has("hidden"), true);
  assert.equal(elements.get("lessons").classes.has("hidden"), false);
});

test("позиция в словах сохраняется отдельно для каждой выбранной буквы", () => {
  const { elements, selectLetter } = createApp();
  selectLetter(2);
  elements.get("next-button").click();
  selectLetter(0);
  selectLetter(2);

  assert.equal(elements.get("letter-capital").textContent, "Գ");
  assert.match(elements.get("exercise-count").textContent, /2 ИЗ 20/);
});

test("подборка по нескольким буквам заменяет их в словах и предложениях", () => {
  const { inspectPracticeExamples } = createApp();
  const examples = inspectPracticeExamples([0, 1]);

  assert.ok(examples.words.length > 0);
  assert.ok(examples.sentences.length > 0);
  assert.ok(examples.words.some((word) => word.source.toLowerCase().includes("б") && word.source.toLowerCase().includes("а")));
  assert.ok(examples.words.some((word) => word.mixed.includes("learned-letter")));
  assert.ok(examples.sentences.some((sentence) => sentence.mixed.includes("learned-letter")));
});

test("слова и предложения в практике можно листать вперёд и назад", () => {
  const { elements, inspectPracticePages } = createApp();
  const firstWord = elements.get("practice-words").innerHTML;
  const firstSentence = elements.get("practice-sentences").innerHTML;
  assert.equal(elements.get("practice-word-previous").disabled, true);
  assert.equal(elements.get("practice-sentence-previous").disabled, true);

  elements.get("practice-word-next").click();
  elements.get("practice-sentence-next").click();
  assert.notEqual(elements.get("practice-words").innerHTML, firstWord);
  assert.notEqual(elements.get("practice-sentences").innerHTML, firstSentence);
  assert.deepEqual(inspectPracticePages(), { words: 1, sentences: 1 });

  elements.get("practice-word-previous").click();
  elements.get("practice-sentence-previous").click();
  assert.equal(elements.get("practice-words").innerHTML, firstWord);
  assert.equal(elements.get("practice-sentences").innerHTML, firstSentence);
  assert.deepEqual(inspectPracticePages(), { words: 0, sentences: 0 });
});

test("подсказки практики по словам и предложениям скрыты до нажатия", () => {
  const { document, elements } = createApp();
  const hints = document.querySelectorAll(".practice-hint");
  document.getElementById("practice-word-answer");
  document.getElementById("practice-sentence-answer");
  assert.equal(hints.length, 2);
  assert.equal(elements.get("practice-word-answer").classes.has("hidden"), true);
  assert.equal(elements.get("practice-sentence-answer").classes.has("hidden"), true);

  hints[0].click();
  hints[1].click();
  assert.equal(elements.get("practice-word-answer").classes.has("hidden"), false);
  assert.equal(elements.get("practice-sentence-answer").classes.has("hidden"), false);
  assert.equal(hints[0].attributes["aria-expanded"], "true");
  assert.equal(hints[1].attributes["aria-expanded"], "true");
});

test("разговорник пополнен словами и фразами по трём уровням и темам", () => {
  const { inspectPhrasebook } = createApp();
  const { phrasebook, phrasebookCategories } = inspectPhrasebook();

  assert.equal(phrasebook.length, 67);
  assert.equal(phrasebookCategories.length, 15);
  for (const category of phrasebookCategories) {
    assert.ok(phrasebook.some((phrase) => phrase.category === category), category);
  }
  assert.deepEqual(new Set(phrasebook.map((phrase) => phrase.level)), new Set(["beginner", "intermediate", "advanced"]));
  for (const phrase of phrasebook) {
    assert.match(phrase.armenian, /[Ա-Ֆա-ֆևու]/u);
    assert.ok(phrase.pronunciation);
    assert.ok(phrase.translation);
    assert.ok(["word", "phrase"].includes(phrase.kind));
  }
});

test("разговорник листается, перевод скрыт и категории переключаются", () => {
  const { elements } = createApp();
  assert.match(elements.get("phrase-count").textContent, /1 ИЗ 6/);
  assert.equal(elements.get("phrase-previous").disabled, true);
  assert.equal(elements.get("phrase-translation").classes.has("hidden"), true);

  elements.get("phrase-next").click();
  assert.match(elements.get("phrase-count").textContent, /2 ИЗ 6/);
  elements.get("phrase-previous").click();
  assert.match(elements.get("phrase-count").textContent, /1 ИЗ 6/);

  elements.get("phrase-translation-toggle").click();
  assert.equal(elements.get("phrase-translation").classes.has("hidden"), false);
  assert.equal(elements.get("phrase-translation-toggle").attributes["aria-expanded"], "true");

  elements.get("phrase-category").listeners.change({ target: { value: "В кафе" } });
  assert.match(elements.get("phrase-count").textContent, /В КАФЕ · 1 ИЗ 5/);
  assert.equal(elements.get("phrase-armenian").textContent, "Ջուր։");
  assert.equal(elements.get("phrase-translation").classes.has("hidden"), true);

  elements.get("phrase-level").listeners.change({ target: { value: "advanced" } });
  assert.match(elements.get("phrase-count").textContent, /В КАФЕ · ПОКА НЕТ ЗАПИСЕЙ/);
  assert.equal(elements.get("phrase-next").disabled, true);
});

test("при выборе темы без записей на текущем уровне уровень выбирается автоматически", () => {
  const { elements } = createApp();
  assert.equal(elements.get("phrase-level").value, "beginner");

  elements.get("phrase-category").listeners.change({ target: { value: "Обмен валюты" } });

  assert.equal(elements.get("phrase-level").value, "advanced");
  assert.match(elements.get("phrase-count").textContent, /ОБМЕН ВАЛЮТЫ · 1 ИЗ 1/);
  assert.equal(elements.get("phrase-level-badge").textContent, "ПРОДВИНУТЫЙ");
  assert.match(elements.get("phrase-armenian").textContent, /փոխանակել/u);
});

test("пользователь может создать тему и сохранить своё слово в ней", () => {
  const { elements, document, storage, inspectPhrasebook } = createApp();
  document.getElementById("custom-category-name").value = "Моя поездка";
  elements.get("add-custom-category").click();
  assert.deepEqual(JSON.parse(storage.get("ayb-custom-phrasebook-categories-v1")), ["Моя поездка"]);

  elements.get("custom-phrase-category").value = "Моя поездка";
  document.getElementById("custom-phrase-kind").value = "word";
  document.getElementById("custom-phrase-level").value = "intermediate";
  document.getElementById("custom-phrase-armenian").value = "Ճանապարհ";
  document.getElementById("custom-phrase-pronunciation").value = "Chanaparh";
  document.getElementById("custom-phrase-translation").value = "Дорога";
  elements.get("add-custom-phrase").click();

  const { phrasebook, phrasebookCategories } = inspectPhrasebook();
  assert.ok(phrasebookCategories.includes("Моя поездка"));
  assert.deepEqual(phrasebook.at(-1), {
    category: "Моя поездка", armenian: "Ճանապարհ", pronunciation: "Chanaparh",
    translation: "Дорога", level: "intermediate", kind: "word", custom: true
  });
  assert.equal(JSON.parse(storage.get("ayb-custom-phrasebook-v1")).length, 1);
  assert.equal(elements.get("phrase-armenian").textContent, "Ճանապարհ");
});

test("свои темы и слова восстанавливаются из локального хранилища", () => {
  const entry = {
    category: "Мой дом", armenian: "Տուն", pronunciation: "Tun", translation: "Дом",
    level: "beginner", kind: "word", custom: true
  };
  const { inspectPhrasebook } = createApp(null, null, [entry], ["Мой дом"]);
  const { phrasebook, phrasebookCategories } = inspectPhrasebook();
  assert.ok(phrasebookCategories.includes("Мой дом"));
  assert.equal(phrasebook.at(-1).translation, "Дом");
});

test("кнопка установки появляется по событию браузера, а сервис-воркер регистрируется", async () => {
  const { elements, windowListeners, serviceWorkerRegistrations } = createApp();
  let prompted = false;
  let prevented = false;

  assert.deepEqual(serviceWorkerRegistrations, ["./sw.js"]);
  windowListeners.beforeinstallprompt({
    preventDefault: () => { prevented = true; },
    prompt: async () => { prompted = true; },
    userChoice: Promise.resolve({ outcome: "accepted" })
  });

  assert.equal(prevented, true);
  assert.equal(elements.get("install-app-button").classes.has("hidden"), false);
  await elements.get("install-app-button").click();
  assert.equal(prompted, true);
  assert.equal(elements.get("install-app-button").classes.has("hidden"), true);
});

test("кнопка назад возвращает к предыдущему примеру и блокируется в начале курса", () => {
  const { elements } = createApp();
  assert.equal(elements.get("previous-button").disabled, true);

  elements.get("next-button").click();
  assert.match(elements.get("exercise-count").textContent, /2 ИЗ 20/);
  assert.equal(elements.get("previous-button").disabled, false);
  elements.get("previous-button").click();
  assert.match(elements.get("exercise-count").textContent, /1 ИЗ 20/);
});

test("нажатие на подсказку показывает исходное русское слово", () => {
  const { elements, document, inspectLessons } = createApp();
  const correct = inspectLessons()[0].words[0].translation;
  assert.equal(elements.get("exercise-hint").textContent, "Подсказка");
  elements.get("exercise-hint").click();
  assert.equal(elements.get("exercise-answer").classes.has("hidden"), false);
  assert.equal(elements.get("exercise-answer").textContent, `Исходное слово: ${correct}`);
  assert.equal(elements.get("exercise-hint").attributes["aria-expanded"], "true");
});

test("после двадцати слов открывается общий урок, и только затем следующая буква", () => {
  const { elements, storage } = createApp();

  for (let exercise = 1; exercise <= 20; exercise += 1) {
    assert.match(elements.get("exercise-count").textContent, new RegExp(`${exercise} ИЗ 20`));
    elements.get("next-button").click();
  }

  assert.match(elements.get("lesson-count").textContent, /ОБЩИЙ УРОК · 1\/20/);
  assert.equal(elements.get("letter-capital").textContent, "Ա");
  assert.equal(elements.get("sentence-card").classes.has("hidden"), false);
  assert.match(elements.get("sentence-mixed").innerHTML, /class="learned-letter">Ա<\/span>/);
  assert.equal(JSON.parse(storage.get("ayb-course-v4")).phase, "review");

  const reviewedSentences = new Set();
  for (let exercise = 0; exercise < 20; exercise += 1) {
    assert.match(elements.get("lesson-count").textContent, new RegExp(`ОБЩИЙ УРОК · ${exercise + 1}/20`));
    assert.equal(elements.get("answer-panel").classes.has("hidden"), true);
    assert.equal(elements.get("next-button").disabled, false);
    reviewedSentences.add(elements.get("sentence-mixed").innerHTML);
    elements.get("next-button").click();
  }

  assert.equal(reviewedSentences.size, 20);
  assert.equal(elements.get("letter-capital").textContent, "Բ");
  assert.match(elements.get("lesson-count").textContent, /БУКВА 02 · СЛОВО 1\/20/);
  assert.deepEqual(JSON.parse(storage.get("ayb-course-v4")).mastered, [0]);
});

test("общий урок заменяет только уже изученные буквы", () => {
  const progress = JSON.stringify({ current: 1, phase: "review", wordIndex: 19, reviewIndex: 0, mastered: [0] });
  const { elements } = createApp(progress);

  assert.match(elements.get("sentence-mixed").innerHTML, /class="learned-letter">(?:Բ|բ)<\/span>/);
  assert.match(elements.get("sentence-mixed").innerHTML, /class="learned-letter">ա<\/span>/);
  assert.doesNotMatch(elements.get("sentence-mixed").innerHTML, /class="learned-letter">(?:Դ|դ)<\/span>/);
  assert.equal(elements.get("answer-panel").classes.has("hidden"), true);
});

test("общее повторение использует только уже изученные буквы", () => {
  const { inspectLessons, inspectReview } = createApp();
  const curriculum = inspectLessons();
  const reviews = inspectReview();

  assert.equal(reviews.length, curriculum.length);
  reviews.forEach((review, letterIndex) => {
    assert.equal(review.sentences.length, 20);
    assert.equal(new Set(review.sentences).size, 20);
    const knownLetters = new Set(curriculum.slice(0, letterIndex + 1).map((lesson) => lesson.lower));
    if (knownLetters.has("և") || knownLetters.has("եվ")) { knownLetters.add("և"); knownLetters.add("ե"); knownLetters.add("վ"); }
    for (const mixedSentence of review.mixed) {
      const armenianLetters = mixedSentence.toLocaleLowerCase("hy-AM").match(/ու|և|[ա-ֆ]/gu) || [];
      for (const letter of armenianLetters) {
        assert.ok(knownLetters.has(letter), `в повторе для ${curriculum[letterIndex].capital} появилась будущая буква ${letter}`);
      }
    }
  });

  const educationalText = reviews[0].sentences.join(" ");
  assert.match(educationalText, /Месроп Маштоц/);
  assert.match(educationalText, /тридцать девять букв/);
  assert.match(educationalText, /слева направо/);
  assert.match(educationalText, /индоевропейскую языковую семью/);
  assert.match(educationalText, /восточная и западная литературные формы/);
  assert.match(educationalText, /вопросительный знак/);
  assert.doesNotMatch(educationalText, /Я учу букву/u);
  assert.doesNotMatch(educationalText, /[Ա-Ֆա-ֆևու]/u, "факты остаются русскими предложениями");

  const allReviewSentences = reviews.flatMap((review) => review.sentences);
  assert.equal(new Set(allReviewSentences).size, 20);
  reviews.forEach((review) => assert.equal(new Set(review.sentences).size, 20));
});

test("последнее упражнение алфавита завершает курс", () => {
  const progress = JSON.stringify({ current: 38, phase: "review", wordIndex: 19, reviewIndex: 19, mastered: Array.from({length: 38}, (_, index) => index) });
  const { elements } = createApp(progress);

  elements.get("next-button").click();

  assert.match(elements.get("lesson-count").textContent, /УПРАЖНЕНИЕ 1\/20 · ПРИВЕТСТВИЯ/);
  assert.equal(elements.get("letter-card").classes.has("hidden"), true);
  assert.match(elements.get("exercise-word").textContent, /Բարև/);
  assert.match(elements.get("lesson-list").innerHTML, /Приветствия/);
});

test("состояние урока сохраняется после перезагрузки", () => {
  const first = createApp();
  first.elements.get("next-button").click();

  const restored = createApp(first.storage.get("ayb-course-v4"));
  assert.match(restored.elements.get("exercise-count").textContent, /2 ИЗ 20/);
  assert.equal(restored.elements.get("letter-capital").textContent, "Ա");
});

test("после алфавита открываются 20 упражнений, сгруппированных по темам", () => {
  const { elements, document, inspectTopics } = createApp(null, JSON.stringify({
    current: 38, phase: "complete", mastered: Array.from({length: 39}, (_, index) => index)
  }));
  const { topicExercises, topicCategories } = inspectTopics();

  assert.equal(elements.get("lesson-count").textContent, "УПРАЖНЕНИЕ 1/20 · ПРИВЕТСТВИЯ");
  assert.equal(topicExercises.length, 20);
  assert.equal(topicCategories.length, 6);
  assert.equal((elements.get("lesson-list").innerHTML.match(/class="topic-row/g) || []).length, 6);
  for (const exercise of topicExercises) {
    assert.match(exercise.armenian, /[Ա-Ֆա-ֆևու]/u);
    assert.ok(exercise.pronunciation);
    assert.ok(exercise.translation);
  }
  assert.equal(document.querySelectorAll(".answer-option").length, 3);
});

test("базовые слова и фразы завершаются после двадцатого правильного ответа", () => {
  const progress = JSON.stringify({ current: 38, phase: "topics", topicIndex: 0, mastered: Array.from({length: 39}, (_, index) => index) });
  const { elements, document } = createApp(progress);

  for (let exercise = 1; exercise <= 20; exercise += 1) {
    assert.match(elements.get("exercise-count").textContent, new RegExp(`УПРАЖНЕНИЕ ${exercise} ИЗ 20`));
    chooseCorrectAnswer(document, elements);
    elements.get("next-button").click();
  }

  assert.equal(elements.get("lesson-count").textContent, "КУРС ЗАВЕРШЁН");
  assert.equal(elements.get("progress-fill").style.width, "100%");
  assert.equal(elements.get("completion-card").classes.has("hidden"), false);
});
