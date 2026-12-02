export interface Noticia {
  titulo: string;
  descripcion: string;
  fecha: string;
  fechaVisible: string;
}

const formato = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeZone: 'UTC' });

export function procesarNoticias(csv: string): Noticia[] {
  if (/^\s*</.test(csv)) throw new Error('Formato de noticias inesperado');

  const filas: string[][] = [[]];
  let campo = '';
  let entreComillas = false;
  for (let i = 0; i < csv.length; i++) {
    const caracter = csv[i];
    if (caracter === '"' && entreComillas && csv[i + 1] === '"') {
      campo += '"';
      i++;
    } else if (caracter === '"') {
      entreComillas = !entreComillas;
    } else if (!entreComillas && (caracter === ',' || caracter === '\n' || caracter === '\r')) {
      filas.at(-1)!.push(campo.trim());
      campo = '';
      if (caracter !== ',') filas.push([]);
      if (caracter === '\r' && csv[i + 1] === '\n') i++;
    } else {
      campo += caracter;
    }
  }
  if (entreComillas) throw new Error('CSV de noticias incompleto');
  filas.at(-1)!.push(campo.trim());

  return filas.slice(1).flatMap(([titulo, descripcion, fecha]) => {
    if (!titulo || !descripcion || !/^\d{4}-\d{2}-\d{2}$/.test(fecha ?? '')) return [];
    const fechaUtc = new Date(fecha + 'T00:00:00Z');
    if (Number.isNaN(fechaUtc.getTime()) || fechaUtc.toISOString().slice(0, 10) !== fecha) return [];
    return [{ titulo, descripcion, fecha, fechaVisible: formato.format(fechaUtc) }];
  }).sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 3);
}
