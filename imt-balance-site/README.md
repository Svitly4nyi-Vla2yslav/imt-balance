# IMT Balance — React TypeScript

Сайт перенесено на Vite, React і TypeScript. Усі стилі знаходяться у `src/styles.ts` та створюються через `styled-components`; окремих CSS/Stylus-файлів і ручних `className` немає.

## Локальний запуск

```bash
npm install
npm run dev
```

## Production-збірка

```bash
npm run build
```

Маршрути `/impressum` і `/datenschutz` віддаються тим самим React-застосунком. Для хостингу потрібен SPA fallback на `index.html`.
