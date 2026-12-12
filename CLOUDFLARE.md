# Публикация на Cloudflare Pages через GitLab

Приложение — статический сайт. Для первой публикации ему не нужны Workers API, D1, серверные переменные или база данных.

## Сборка

Из корня проекта выполните:

```sh
npm run build
```

Скрипт запускает тесты и собирает публикуемые файлы в `dist/`. Сборка включает HTML, CSS, JavaScript, manifest, service worker и иконки. Папка `dist/` исключена из Git: Cloudflare создаёт её при сборке из исходников.

## Подключение GitLab к Cloudflare

1. Сначала отправьте ветку `main` в GitLab.
2. В Cloudflare откройте **Workers & Pages → Create application → Pages → Connect to Git** и подключите GitLab.
3. Выберите GitLab-проект и production-ветку `main`.
4. Укажите настройки:

| Поле | Значение |
| --- | --- |
| Root directory | `/` |
| Framework preset | `None` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variables | Не требуются |

После первой сборки Cloudflare выдаст HTTPS-адрес `*.pages.dev`. Новые коммиты в production-ветке будут запускать новую публикацию; остальные ветки можно использовать для preview deployments.

## Что проверить после публикации

- Главную страницу, все разделы и мобильную вёрстку.
- PWA manifest, иконки, установку на главный экран и работу service worker.
- Прогресс курса и пользовательские записи: сейчас они хранятся в браузере на конкретном устройстве и не синхронизируются между устройствами.
