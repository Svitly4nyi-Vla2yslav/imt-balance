export const whatsapp = 'https://wa.me/491753591969';
export const instagramDirect = 'https://www.instagram.com/direct/t/18088337870197528/';
export const instagramProfile = 'https://www.instagram.com/imt.balanse/';

export const languages = { de: 'Deutsch', uk: 'Українська', ru: 'Русский' };

const copy = {
  de: ['Hallo Irina! Ich möchte einen Massagetermin anfragen.', 'Name', 'Mobilnummer', 'Massage', 'Wunschdatum', 'Zeitfenster', 'Nachricht', 'Sprache', 'Flexibel'],
  uk: ['Вітаю, Ірино! Хочу записатися на масаж.', 'Ім’я', 'Мобільний номер', 'Масаж', 'Бажана дата', 'Бажаний час', 'Повідомлення', 'Мова', 'Будь-який час'],
  ru: ['Здравствуйте, Ирина! Хочу записаться на массаж.', 'Имя', 'Мобильный номер', 'Массаж', 'Желаемая дата', 'Желаемое время', 'Сообщение', 'Язык', 'Любое время'],
} as const;

export const services = {
  classic: { de: 'Klassische Massage', uk: 'Класичний масаж', ru: 'Классический массаж', minutes: 60, price: 70 },
  sport: { de: 'Sportmassage', uk: 'Спортивний масаж', ru: 'Спортивный массаж', minutes: 60, price: 70 },
  cellulite: { de: 'Anticellulite-Massage', uk: 'Антицелюлітний масаж', ru: 'Антицеллюлитный массаж', minutes: 60, price: 70 },
  hiro: { de: 'Hiro-Massage', uk: 'Хіромасаж', ru: 'Хиромассаж', minutes: 60, price: 70 },
  cupping: { de: 'Schröpfmassage', uk: 'Баночний масаж', ru: 'Баночный массаж', minutes: 60, price: 70 },
  ear: { de: 'Ohrkerzenbehandlung mit Ohrmassage', uk: 'Вушні свічки та масаж вух', ru: 'Ушные свечи и массаж ушей', minutes: 50, price: 60 },
  back: { de: 'Rückenmassage', uk: 'Масаж спини', ru: 'Массаж спины', minutes: 30, price: 40 },
  leg: { de: 'Beinmassage', uk: 'Масаж ніг', ru: 'Массаж ног', minutes: 30, price: 40 },
  head: { de: 'Kopf- und Nackenmassage', uk: 'Масаж голови та шиї', ru: 'Массаж головы и шеи', minutes: 30, price: 40 },
  child: { de: 'Entspannende Kindermassage', uk: 'Розслаблювальний дитячий масаж', ru: 'Расслабляющий детский массаж', minutes: 30, price: 20 },
};

export const serviceGroups = [
  { title: 'Ganzkörpermassagen', ids: ['classic', 'sport', 'cellulite', 'hiro', 'cupping'] },
  { title: 'Ohrkerze & Ohrmassage', ids: ['ear'] },
  { title: 'Teilkörpermassagen', ids: ['back', 'leg', 'head'] },
  { title: 'Kindermassage', ids: ['child'] },
] as const satisfies readonly { title: string; ids: readonly (keyof typeof services)[] }[];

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
