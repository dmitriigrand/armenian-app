# Айб — армянский язык

Статическое PWA-приложение для изучения армянского алфавита, слов и бытовых фраз.

## Локальный запуск

Из корня проекта:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Откройте <http://127.0.0.1:8000/>.

## Проверка и сборка

```sh
npm test
npm run build
```

Сборка создаёт `dist/`, готовую для публикации на Cloudflare Pages.

## Первичная отправка в GitLab

Создайте в GitLab пустой проект без README, затем из корня этой папки добавьте его URL как remote и отправьте ветку `main`:

```sh
git remote add origin https://gitlab.com/ГРУППА/ПРОЕКТ.git
git push -u origin main
```

После подключения remote дальнейшая работа обычно выглядит так:

```sh
git status
git add <файлы>
git commit -m "Краткое описание изменений"
git push
```

Не добавляйте в репозиторий секреты, локальные `.env` / `.dev.vars` или готовую папку `dist/`; они исключены в `.gitignore`.

Настройки публикации на Cloudflare описаны в [CLOUDFLARE.md](CLOUDFLARE.md).
