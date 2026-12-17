import assert from 'node:assert/strict';
import { buildBookingMessage, detectLanguage, whatsapp } from '../src/bookingMessage.ts';

assert.equal(detectLanguage('Guten Tag, ich möchte einen Termin.'), 'de');
assert.equal(detectLanguage('Привіт, хочу записатися на масаж.'), 'uk');
assert.equal(detectLanguage('Здравствуйте, хочу записаться на массаж.'), 'ru');
assert.equal(detectLanguage('Хочу'), undefined);
assert.equal(detectLanguage(''), undefined);

const data = new FormData();
for (const [field, value] of Object.entries({
  name: 'Testperson', phone: '+49000', service: 'sport',
  date: '2027-01-05', time: 'flexible', message: 'Дякую!',
})) data.set(field, value);

const draft = buildBookingMessage(data, 'ru');
assert.equal(draft, [
  'Здравствуйте, IMT Balance! Хочу записаться на массаж.', '',
  'Имя: Testperson', 'Мобильный номер: +49000', 'Массаж: Спортивный массаж',
  'Желаемая дата: 05.01.2027', 'Желаемое время: Любое время',
  'Язык: Русский', '', 'Сообщение: Дякую!',
].join('\n'));
assert.equal(new URL(whatsapp + '?text=' + encodeURIComponent(draft)).searchParams.get('text'), draft);
