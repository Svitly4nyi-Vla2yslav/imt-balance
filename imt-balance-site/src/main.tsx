import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { locale, t } from './locales';

document.documentElement.lang = locale;
const legalTitle = location.pathname.endsWith('/impressum') ? t('impressum')
  : location.pathname.endsWith('/datenschutz') ? t('datenschutz') : null;
document.title = legalTitle ? `${legalTitle} | IMT Balance` : t('page_title');
document.querySelector('meta[name=description]')?.setAttribute('content', t('page_description'));

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
