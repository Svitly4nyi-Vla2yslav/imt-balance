export const whatsapp = 'https://wa.me/491753591969';
export const instagramDirect = 'https://www.instagram.com/direct/t/18088337870197528/';
export const instagramProfile = 'https://www.instagram.com/imt.balanse/';

export const languages = { de: 'Deutsch', uk: 'Українська', ru: 'Русский' };

const copy = {
  de: ['Hallo IMT Balance! Ich möchte einen Massagetermin anfragen.', 'Name', 'Mobilnummer', 'Massage', 'Wunschdatum', 'Zeitfenster', 'Nachricht', 'Sprache', 'Flexibel'],
  uk: ['Вітаю, IMT Balance! Хочу записатися на масаж.', 'Ім’я', 'Мобільний номер', 'Масаж', 'Бажана дата', 'Бажаний час', 'Повідомлення', 'Мова', 'Будь-який час'],
  ru: ['Здравствуйте, IMT Balance! Хочу записаться на массаж.', 'Имя', 'Мобильный номер', 'Массаж', 'Желаемая дата', 'Желаемое время', 'Сообщение', 'Язык', 'Любое время'],
} as const;

export const services = {
  classic: { de: 'Klassische Massage', uk: 'Класичний масаж', ru: 'Классический массаж' },
  sport: { de: 'Sportmassage', uk: 'Спортивний масаж', ru: 'Спортивный массаж' },
  chiro: { de: 'Chiromassage', uk: 'Хіромасаж', ru: 'Хиромассаж' },
  intensive: { de: 'Intensive Massage', uk: 'Інтенсивний масаж', ru: 'Интенсивный массаж' },
};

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
  const dateLabel = value('date').split('-').reverse().join('.');
  return [
    intro, '', `${name}: ${value('name')}`, `${phone}: ${value('phone')}`,
    `${service}: ${massage}`, `${date}: ${dateLabel}`,
    `${time}: ${schedule === 'flexible' ? flexible : schedule}`, `${replyLanguage}: ${languages[language]}`,
    ...(value('message') ? ['', `${note}: ${value('message')}`] : []),
  ].join('\n');
}
