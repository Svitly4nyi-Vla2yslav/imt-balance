import { changeLocale, locale, t } from './locales';

export function LanguageSwitch() {
  return (
    <select aria-label={t('site_language')} value={locale} onChange={event => changeLocale(event.target.value)}
      style={{ maxWidth: '100%', minHeight: 44, padding: '4px 6px', border: '1px solid currentColor', borderRadius: 8, background: '#171310', color: '#f5dcad', fontSize: 16 }}>
      <option value="de" lang="de">DE</option>
      <option value="ru" lang="ru">RU</option>
    </select>
  );
}
