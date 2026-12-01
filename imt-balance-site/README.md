# IMT Balance — React TypeScript

Сайт перенесено на Vite, React і TypeScript. Кожен елемент інтерфейсу оформлений іменованим styled-компонентом у `HomePage.styled.ts` або `LegalPage.styled.ts` у форматі `export const Name = styled.tag`. У `styles.ts` залишені тільки глобальні змінні, reset і keyframes. Окремих CSS/Stylus-файлів і ручних `className` немає.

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
