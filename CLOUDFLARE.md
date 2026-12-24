# Публикация на Cloudflare Pages через GitHub

Основные разделы приложения — статический сайт. Фото-перевод добавляет Cloudflare Pages Function, которая вызывает Google Cloud Vision и Cloud Translation. Отдельная база данных не нужна: добавленные слова пока сохраняются локально в браузере.

## Локальная настройка фото-перевода

1. В Google Cloud Console создай проект и включи **Cloud Vision API** и **Cloud Translation API**. Для вызовов нужен проект с подключённым биллингом.
2. Создай API key и ограничь его этими двумя API. Не вставляй ключ в `app.js`, HTML или Git.
3. В корне проекта создай локальный файл `.dev.vars` со строкой:

   ```text
   GOOGLE_CLOUD_API_KEY=твой_ключ
   ```

   Этот файл уже исключён из Git.
4. Запусти `node scripts/dev-server.mjs`, открой <http://127.0.0.1:8788/> и выбери раздел **Фото-перевод**. Разреши браузеру доступ к камере или загрузи фотографию. Если установлен npm, можно использовать `npm run dev`.

Локальный сервер сжимает снимок в браузере и отправляет его только через `functions/api/scan.js`. Серверная функция вызывает Vision OCR с подсказкой армянского (`hy`), а затем Cloud Translation с переводом на русский (`ru`). Снимок не сохраняется приложением. Проверь распознанный текст и перевод перед сохранением слов. API-ключ и действительный Google Cloud проект необходимы для проверки реального распознавания; без них можно запустить интерфейс, но запрос вернёт подсказку о недостающем ключе.

## Сборка

Из корня проекта выполните:

```sh
npm run build
```

Скрипт запускает тесты и собирает публикуемые файлы в `dist/`. Сборка включает HTML, CSS, JavaScript, manifest, service worker и иконки. Папка `dist/` исключена из Git: Cloudflare создаёт её при сборке из исходников.

## Публикация через GitHub

1. Отправьте репозиторий в GitHub. Для этой рабочей версии используйте отдельную ветку `photo-ocr-translation-local`, не меняя production-ветку.
2. В Cloudflare откройте **Workers & Pages → Create application → Pages → Connect to Git** и подключите GitHub.
3. Выберите репозиторий и production-ветку `main`. Включите Preview deployments для остальных веток.
4. Укажите настройки:

| Поле | Значение |
| --- | --- |
| Root directory | `/` |
| Framework preset | `None` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variables | Не требуются для сборки статических файлов |

Для Pages с Git-интеграцией не задавай отдельную команду развёртывания: после сборки Cloudflare Pages сам публикует `dist` и Functions из `functions/`. Не используй `npx wrangler preview` в поле deploy command — это команда Workers Preview, для которой требуется отдельная Wrangler-конфигурация `previews`, а этот проект собран как Pages. Если в логе появляется строка `Executing user deploy command`, проверь тип проекта и удали эту команду из настроек сборки/деплоя; подключи репозиторий через Git integration именно к Cloudflare Pages.

После подключения проекта открой **Settings → Variables and Secrets** и добавь секрет `GOOGLE_CLOUD_API_KEY` со значением API key. Функции берут его из `context.env`; ключ не включается в собранные клиентские файлы.

Создай D1 database для лимитов через **Workers & Pages → D1 SQL Database → Create database**, например `armenian-abv-limits`. В базе выполни SQL из `migrations/0001_scan_limits.sql`. Затем в Pages project открой **Settings → Bindings → Add → D1 database**, укажи variable name `SCAN_LIMITS_DB` и выбери эту базу. Добавь binding для Preview и Production и повторно разверни проект. Без D1 binding `/api/scan` закрыт ответом 503.

Маршрут атомарно ограничивает запросы: 5 в минуту и 30 в сутки на IP, а также 100 сканирований в сутки на весь проект. Глобальный дневной предел не даёт расходовать Vision без ограничений; счётчик D1 сбрасывается в полночь UTC. После превышения API отвечает `429` и сообщает время повтора.

Для Cloud Translation API дополнительно выставь конечную квоту по символам в день: открой Google Cloud Console → **IAM & Admin → Quotas & System Limits**, выбери Cloud Translation API и найди `Characters sent to general model per project per day`. По умолчанию эта квота не ограничена. Для стартового лимита в 100 снимков можно задать 1 200 000 символов в день: один снимок может отправить до примерно 11 000 символов с распознанным текстом и отдельными словами. Настрой также квоту запросов в минуту.

У Vision API в текущих стандартных квотах есть лимит запросов и распознавания в минуту, но отдельная ежедневная квота OCR не указана. Глобальный предел 100 сканирований в D1 поэтому служит дневным потолком вызовов Vision. Уменьши его в `functions/scan-rate-limit.mjs`, если хочешь более низкий максимум.

Каталог `functions/` должен оставаться в корне проекта рядом с `dist/`: Cloudflare Pages обнаруживает Pages Functions из корня проекта, а не из каталога статических файлов. Для этой ветки используй Preview deployment; не переключай production branch на неё до проверки.

Добавь `GOOGLE_CLOUD_API_KEY` отдельно и для Preview, и для Production environment Cloudflare. Выбери тип **Secret / Encrypt**. Не храни ключ в GitHub Secrets: он нужен исполняемой Pages Function, поэтому должен быть именно Cloudflare runtime secret. Ограничь сам Google API key только Vision API и Translation API.

После первой сборки Cloudflare выдаст HTTPS-адрес `*.pages.dev`. Новые коммиты в production-ветке будут запускать новую публикацию; остальные ветки можно использовать для preview deployments.

## Что проверить после публикации

- Главную страницу, все разделы и мобильную вёрстку.
- Фото-перевод с Google Cloud credentials в локальном `.dev.vars` или в секрете Cloudflare Pages.
- PWA manifest, иконки, установку на главный экран и работу service worker.
- Прогресс курса и пользовательские записи: сейчас они хранятся в браузере на конкретном устройстве и не синхронизируются между устройствами.
