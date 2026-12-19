import de from './locales/de.ts';
import ru from './locales/ru.ts';

export const whatsapp = 'https://wa.me/491753591969';
export const instagramDirect = 'https://ig.me/m/imt.balanse';
export const instagramProfile = 'https://www.instagram.com/imt.balanse/';

export const languages = { de: 'Deutsch', uk: 'Українська', ru: 'Русский' };

const copy = {
  de: [de.booking_intro, de.booking_name, de.booking_phone, de.booking_service, de.booking_date, de.booking_time, de.booking_note, de.booking_reply_language, de.booking_flexible],
  uk: ['Вітаю, Ірино! Хочу записатися на масаж.', 'Ім’я', 'Мобільний номер', 'Масаж', 'Бажана дата', 'Бажаний час', 'Повідомлення', 'Мова', 'Будь-який час'],
  ru: [ru.booking_intro, ru.booking_name, ru.booking_phone, ru.booking_service, ru.booking_date, ru.booking_time, ru.booking_note, ru.booking_reply_language, ru.booking_flexible],
} as const;

export const services = {
  classic: { de: de.service_classic, uk: 'Класичний масаж', ru: ru.service_classic, minutes: 60, price: 70 },
  sport: { de: de.service_sport, uk: 'Спортивний масаж', ru: ru.service_sport, minutes: 60, price: 70 },
  cellulite: { de: de.service_cellulite, uk: 'Антицелюлітний масаж', ru: ru.service_cellulite, minutes: 60, price: 70 },
  hiro: { de: de.service_hiro, uk: 'Хіромасаж', ru: ru.service_hiro, minutes: 60, price: 70 },
  cupping: { de: de.service_cupping, uk: 'Баночний масаж', ru: ru.service_cupping, minutes: 60, price: 70 },
  ear: { de: de.service_ear, uk: 'Вушні свічки та масаж вух', ru: ru.service_ear, minutes: 50, price: 60 },
  back: { de: de.service_back, uk: 'Масаж спини', ru: ru.service_back, minutes: 30, price: 40 },
  leg: { de: de.service_leg, uk: 'Масаж ніг', ru: ru.service_leg, minutes: 30, price: 40 },
  head: { de: de.service_head, uk: 'Масаж голови та шиї', ru: ru.service_head, minutes: 30, price: 40 },
  child: { de: de.service_child, uk: 'Розслаблювальний дитячий масаж', ru: ru.service_child, minutes: 30, price: 20 },
};

export const serviceGroups = [
  { titleKey: 'group_full_body', ids: ['classic', 'sport', 'cellulite', 'hiro', 'cupping'] },
  { titleKey: 'group_ear', ids: ['ear'] },
  { titleKey: 'group_partial', ids: ['back', 'leg', 'head'] },
  { titleKey: 'group_child', ids: ['child'] },
] as const satisfies readonly { titleKey: string; ids: readonly (keyof typeof services)[] }[];

export function detectLanguage(message: string): keyof typeof languages | undefined {
  const words = message.toLowerCase().match(/\p{L}+/gu) ?? [];
  const text = words.join(' ');
  // ponytail: short and mixed Cyrillic stays undecided when there is no clear signal.
  const ukrainian = /[іїєґ]/u.test(text) || words.some(word => /^(привіт|вітаю|дякую|бажаю|можна|записатися|сьогодні|масаж|потрібно)$/u.test(word));
  const russian = /[ыэъё]/u.test(text) || words.some(word => /^(привет|здравствуйте|спасибо|пожалуйста|записаться|сегодня|массаж|нужно|запись)$/u.test(word));
  if (ukrainian && !russian) return 'uk';
  if (russian && !ukrainian) return 'ru';
  if (!/\p{Script=Cyrillic}/u.test(text) && /[a-zäöüß]/iu.test(text)) return 'de';
}

export function buildBookingMessage(data: FormData, language: keyof typeof languages) {
  const [intro, name, phone, service, date, time, note, replyLanguage, flexible] = copy[language];
  const value = (key: string) => String(data.get(key) ?? '').trim();
  const massage = services[value('service') as keyof typeof services]?.[language];
  const schedule = value('time');
  const message = value('message');
  const dateLabel = value('date').split('-').reverse().join('.');
  return [
    intro, ...(message ? ['', `${note}: ${message}`] : []), '', `${name}: ${value('name')}`, `${phone}: ${value('phone')}`,
    `${service}: ${massage}`, `${date}: ${dateLabel}`,
    `${time}: ${schedule === 'flexible' ? flexible : language === 'de' ? schedule : schedule.replace(/ Uhr$/, '')}`, `${replyLanguage}: ${languages[language]}`,
  ].join('\n');
}

export function buildSmsLink(message: string, isIOS: boolean) {
  return `sms:+491753591969${isIOS ? '&' : '?'}body=${encodeURIComponent(message)}`;
}
