import assert from 'node:assert/strict';
import { buildSmsLink, buildBookingMessage, detectLanguage, serviceGroups, services, whatsapp } from '../src/bookingMessage.ts';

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
  'Здравствуйте, Ирина! Хочу записаться на массаж.', '',
  'Сообщение: Дякую!', '',
  'Имя: Testperson', 'Мобильный номер: +49000', 'Массаж: Спортивный массаж',
  'Желаемая дата: 05.01.2027', 'Желаемое время: Любое время',
  'Язык: Русский',
].join('\n'));
assert.equal(new URL(whatsapp + '?text=' + encodeURIComponent(draft)).searchParams.get('text'), draft);

data.set('time', '13–16 Uhr');
const ukrainian = buildBookingMessage(data, 'uk');
assert.ok(ukrainian.startsWith('Вітаю, Ірино! Хочу записатися на масаж.\n\nПовідомлення: Дякую!\n\nІм’я:'));
assert.ok(ukrainian.includes('Бажаний час: 13–16\n'));
assert.ok(buildBookingMessage(data, 'de').includes('Zeitfenster: 13–16 Uhr'));
const menu = serviceGroups.flatMap(group => [...group.ids]);
assert.deepEqual(menu, Object.keys(services));
assert.deepEqual(menu.map(id => [services[id].minutes, services[id].price]), [
  [60, 70], [60, 70], [60, 70], [60, 70], [60, 70],
  [50, 60], [30, 40], [30, 40], [30, 40], [30, 20],
]);

assert.equal(buildSmsLink('Тест & +', false), 'sms:+491753591969?body=%D0%A2%D0%B5%D1%81%D1%82%20%26%20%2B');
assert.equal(buildSmsLink('Test', true), 'sms:+491753591969&body=Test');
