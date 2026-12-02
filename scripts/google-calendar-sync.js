const { writeFile, rename, rm } = require('node:fs/promises');
const { randomUUID } = require('node:crypto');

function parseCalendar(data) {
  const lines = data.replace(/\r?\n[ \t]/g, '').trim().split(/\r?\n/);
  if (lines[0] !== 'BEGIN:VCALENDAR' || lines.at(-1) !== 'END:VCALENDAR') {
    throw new Error('Formato de calendario inesperado');
  }

  const eventos = [];
  for (const block of lines.join('\n').matchAll(/^BEGIN:VEVENT\n([\s\S]*?)^END:VEVENT$/gm)) {
    const start = block[1].match(/^DTSTART;VALUE=DATE:(\d{4})(\d{2})(\d{2})$/m);
    const title = block[1].match(/^SUMMARY(?:;[^:\n]+)?:(.+)$/m);
    if (start && title && !/^STATUS:CANCELLED$/m.test(block[1])) {
      eventos.push({
        fecha: start.slice(1).join('-'),
        titulo: title[1].replace(/\\([nN,;\\])/g, (_, letter) =>
          letter.toLowerCase() === 'n' ? '\n' : letter,
        ),
      });
    }
  }
  return { eventos };
}

async function sync() {
  const url = new URL(process.env.GOOGLE_CALENDAR_ICS_URL || '');
  if (url.origin !== 'https://calendar.google.com' || !url.pathname.startsWith('/calendar/ical/')) {
    throw new Error('Origen de calendario inesperado');
  }
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error('Error HTTP en Google Calendar');

  const data = parseCalendar(await response.text());
  const target = './src/assets/eventos.json';
  const temporary = target + '.' + randomUUID() + '.tmp';
  try {
    await writeFile(temporary, JSON.stringify(data, null, 2) + '\n', { flag: 'wx' });
    await rename(temporary, target);
  } finally {
    await rm(temporary, { force: true });
  }
  console.log('Calendario actualizado');
}

module.exports = { parseCalendar };

if (require.main === module) {
  sync().catch(() => {
    console.error('No se pudo actualizar el calendario. Revisa GOOGLE_CALENDAR_ICS_URL y la conexión.');
    process.exitCode = 1;
  });
}
