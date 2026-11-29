# C4 КИБЕР АРЕНА

В репозитории два независимых сайта:

- `docs/` — основной сайт клуба.
- `club-landing/` — отдельный статичный инфо-сайт с меню бара, медиа, помощью и правилами.
- Корневое приложение — Next.js-исходник основного сайта.

## GitHub Pages

Workflow `.github/workflows/deploy.yml` публикует оба сайта при push в `main`.
В настройках репозитория выберите `Settings → Pages → Build and deployment → Source → GitHub Actions`.

После успешного workflow основной сайт доступен по адресу
`https://sosadsvenski.github.io/c4arena/`, а отдельный инфо-сайт — по адресу
`https://sosadsvenski.github.io/c4arena/club-landing/`.

## Разработка Next.js-приложения

```bash
npm install
npm run dev
npm run build
npm start
```

Для редактирования контента корневого приложения используйте `data/config.ts`.
