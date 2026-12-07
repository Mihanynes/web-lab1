# Лабораторная работа 1

Адаптивная страница St Huxley's Community College по образцу https://aabbphd.github.io/instituteWebClasses/mdn_adaptive/

Петров Михаил, М25-501

Откройте `index.html` в браузере, чтобы посмотреть сайт сразу после клонирования.

## Сборка

Для сборки подойдут Node.js 18, 20, 22 и новее. Если установлен `nvm`, можно выполнить `nvm install` и `nvm use` в каталоге проекта, чтобы перейти на Node.js 24 из `.nvmrc`.

```bash
npm ci
npm run build
```

Готовый сайт появится в `dist/`. Для локального просмотра запустите `npm run preview`.
