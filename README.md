# Ратибор Шугаев — личный сайт

Менторство для инженеров и консалтинг для команд. Статический сайт на Astro 7.5.1: русская и английская версии, выбранная редакционная композиция B, адаптивная вёрстка и CSS-анимации с поддержкой reduced motion. Итоговые страницы не загружают клиентский JavaScript.

## Локальный запуск

```sh
npm ci
npm run dev
```

Открыть http://localhost:4321/ru/ или http://localhost:4321/en/.

Astro требует Node.js 22.23.4 или новее. Команды проекта запускают закреплённую версию через npm exec, без изменения системного Node. При первом запуске нужен доступ к npm. Кэш проекта задан в `.npmrc`: `~/.cache/personal-site-npm`, чтобы не использовать существующий кэш с проблемными правами.

## Проверки и сборка для Pages

```sh
npm run verify
SITE_BASE=/personal-site/ npm run verify
SITE_BASE=/personal-site/ npm run preview
```

`verify` собирает HTML и проверяет обе локали, ссылки, якоря, ресурсы, метаданные и отсутствие кода прототипа в публикации. После prefixed-сборки локальный адрес preview содержит `/personal-site/ru/` и `/personal-site/en/`. Порт печатается при запуске preview.

Проверка интерфейса через установленный Microsoft Edge (открывается видимое окно, браузеры не скачиваются):

```sh
UI_BASE_URL=http://localhost:4322/personal-site/ npm run test:edge
```

Сначала запустить preview на соответствующем порту. Проверки сохраняют скриншоты и результат в `.superpowers/sdd/2026-12-12-editorial-landing/edge/`.

## Обновление содержания

- `src/content/site.ts` — тексты обеих локалей, форматы и подписи ссылок.
- `src/content/offer.ts` — RU/EN-условия договора; при изменении обновлять дату редакции и сохранять согласованную клиентом копию.
- `src/components/SiteHeader.astro`, `SiteFooter.astro` — общие навигация и футер с годом сборки.
- `src/components/Landing.astro` — структура страницы.
- `src/layouts/SiteLayout.astro` — метаданные и языковые альтернативы.
- `src/styles/global.css` — композиция, адаптивность, фокус и анимации.
- `src/assets/` — портрет, локальный шрифт Manrope и его OFL-лицензия.
- `public/companies/` — официальные логотипы компаний; источники указаны в `docs/verification.md`.
- `src/pages/sitemap.xml.ts` — статическая карта сайта; канонические адреса учитывают `SITE_BASE`.

Стоимость всех форматов согласуется индивидуально. Опыт в разработке — 8+ лет, по уточнению Ратибора. Основная запись — Telegram @ratibordas; Eliquence и GetMentor доступны как дополнительные варианты. На статическом сайте нет формы заявок, cookies и аналитики; переписка и обработка обращений происходят отдельно.

Оферты доступны на `/ru/offer/` и `/en/offer/`. Юридические основания, ограничения и порядок оформления Заказа — в [docs/service-terms-notes.md](docs/service-terms-notes.md). Отсутствие адреса в опубликованном тексте не освобождает от обязательного раскрытия информации до договора; перед приёмом оплат нужна местная юридическая проверка.

## Публикация на GitHub Pages

Репозиторий: https://github.com/ratibordas/personal-site.git.

Сайт опубликован: [русская версия](https://ratibordas.github.io/personal-site/ru/) · [English](https://ratibordas.github.io/personal-site/en/).

Репозиторий публичный по разрешению пользователя. Первая публикация выполнена 13 декабря 2026 года, HTTPS включён. [Успешный запуск workflow](https://github.com/ratibordas/personal-site/actions/runs/49019634035).

Пользователь одобрил готовый сайт, отправку в репозиторий и публикацию 12 декабря 2026 года. Workflow запускается вручную; автоматического деплоя при каждом пуше нет.

Порядок публикации и последующих обновлений:

1. Проверить изменения и отправить их в указанный репозиторий.
2. В репозитории выбрать **Settings → Pages → Source → GitHub Actions**.
3. Запустить вручную workflow **Publish personal site** в Actions. Автоматического деплоя при каждом пуше нет.
4. Проверить обе языковые версии по публичному адресу, ссылки записи и загрузку ресурсов.
5. После подтверждения владения сайтом отправить `/personal-site/sitemap.xml` в Google Search Console и Яндекс Вебмастер. SEO-теги не требуют выдуманных verification-токенов.

Workflow использует закреплённые SHA официальных Actions, отдельные права сборки и публикации и загружает только `dist/`. Подготовлен по [документации GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) и [руководству Astro](https://docs.astro.build/en/guides/deploy/github/).

## Исследование дизайна

`npm run prototype` запускает тот же dev-сервер; `/prototype/?variant=B&lang=ru` открывает три исходных варианта. Пользователь выбрал B. Прототип подключается исключительно dev-интеграцией: его страница, JavaScript и CSS не входят в production build. Исходники сохранены в `prototype/` для истории выбора.

План и концепция находятся в `docs/superpowers/`. Результаты проверок и ограничения — в `docs/verification.md`.
