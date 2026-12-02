const { test } = require('node:test');
const assert = require('node:assert/strict');
const { parseCalendar } = require('./google-calendar-sync');

test('reads CRLF, folded lines and all-day event titles', () => {
  const data = [
    'BEGIN:VCALENDAR', 'BEGIN:VEVENT', 'DTSTART;VALUE=DATE:20240229',
    'SUMMARY:Reunión\\, sesión', ' general', 'END:VEVENT',
    'BEGIN:VEVENT', 'DTSTART;VALUE=DATE:20240229', 'SUMMARY:Actividad', 'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  assert.deepEqual(parseCalendar(data), { eventos: [
    { fecha: '2024-02-29', titulo: 'Reunión, sesióngeneral' },
    { fecha: '2024-02-29', titulo: 'Actividad' },
  ] });
});

test('recognizes empty calendars and rejects an invalid response', () => {
  assert.deepEqual(parseCalendar('BEGIN:VCALENDAR\nEND:VCALENDAR'), { eventos: [] });
  assert.throws(() => parseCalendar('<html>503</html>'));
});
