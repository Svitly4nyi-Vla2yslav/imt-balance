# IMT Balance

Responsive premium massage website for IMT Balance in Hildesheim, built with React, TypeScript, Vite and styled-components.

## Language and booking behavior

The interface defaults to German and can be switched to Russian. The booking form does not submit customer details to an application backend: it prepares a localized request and opens WhatsApp, Instagram Direct or the device's SMS composer, where the visitor reviews and sends the message.

To preview locally:

```bash
cd imt-balance-site
npm install
npm run dev
```

## Check and preview a production build

From `imt-balance-site/`, run:

```bash
npm run build
npm run preview
```

The build checks TypeScript before generating `imt-balance-site/dist/`. Open the URL printed by Vite to review the built site locally. This does not deploy it.
