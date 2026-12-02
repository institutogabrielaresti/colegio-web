import { procesarNoticias } from './noticias';

describe('procesarNoticias', () => {
  it('keeps multiline fields and quotes, rejects incomplete dates and puts recent news first', () => {
    const csv = 'titulo,descripcion,fecha\r\n' +
      'Primera,Texto,2024-02-29\r\n' +
      'Inválida,Texto,2025-02-29\r\n' +
      '"Aviso, actualización","Línea uno\nLínea ""dos""",2026-01-01\r\n' +
      'Incompleta,,2026-02-01\r\n';
    const noticias = procesarNoticias(csv);
    expect(noticias.map(({ titulo }) => titulo)).toEqual(['Aviso, actualización', 'Primera']);
    expect(noticias[0].descripcion).toBe('Línea uno\nLínea "dos"');
  });
  it('returns an empty list for an empty sheet and rejects malformed responses', () => {
    expect(procesarNoticias('titulo,descripcion,fecha\n')).toEqual([]);
    expect(() => procesarNoticias('<!doctype html>')).toThrow();
    expect(() => procesarNoticias('titulo,descripcion\n"sin cierre')).toThrow();
  });
});
