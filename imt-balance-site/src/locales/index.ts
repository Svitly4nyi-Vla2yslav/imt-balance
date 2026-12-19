import de from './de';
import ru from './ru';

type LocaleKey = keyof typeof de;
const dictionaries: Record<'de' | 'ru', Record<LocaleKey, string>> = { de, ru };
export const locale = new URLSearchParams(location.search).get('lang') === 'ru' ? 'ru' : 'de';
export const t = (key: LocaleKey) => dictionaries[locale][key];

export function localizedHref(path: string) {
  return locale === 'ru' ? `${path}?lang=ru` : path;
}

export function changeLocale(next: string) {
  const url = new URL(location.href);
  if (next === 'ru') url.searchParams.set('lang', 'ru');
  else url.searchParams.delete('lang');
  location.assign(url);
}
