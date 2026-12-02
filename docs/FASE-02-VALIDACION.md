# Fase 02 · Validación

La publicación y la serie final de Lighthouse se documentan en el [informe de cierre](FASE-02-CIERRE.md). Los resultados de abajo corresponden a la preparación del candidato.

## Pruebas del candidato

- `npm ci`, build de producción con cinco rutas prerenderizadas, 13 pruebas Angular, 2 pruebas del parser ICS, TypeScript y `git diff --check` aprobados.
- Edge comprobó cinco rutas a 320, 360, 390, 430, 768, 1024, 1366 y 1920 px, y el widget táctil en 667 × 375. Pasaron calendario, navegación, galería, logotipo, recursos, noticias reales y respuestas vacías o fallidas simuladas, refresco de 60 s y formulario interceptado HTTP 200/500.
- La prueba a 640 px con fuente raíz al 200 % pasó en las cinco rutas. Es una comprobación de reflujo de texto. El zoom nativo al 200 % y el lector de pantalla requieren validación manual.
- Una comprobación complementaria verificó el salto al contenido con Tab, pausa y reproducción de alianzas, dimensiones de WhatsApp y selección de la imagen del hero en cinco anchos.
- npm audit registró 10 avisos moderados y 1 alto de desarrollo, cero críticos y cero en producción. La búsqueda por patrones en fuentes y artefacto local dio cero coincidencias.
- El simulacro de Pages confirmó artefacto de navegador, CNAME, rama y preservación del 404. El builder mostró el aviso interno `--no-silent`. La fase queda en una rama local. CNAME, robots, sitemap, 404 y el JSON de eventos coinciden byte por byte con el build de referencia.

## Rendimiento

Angular CLI pasó de **324.99 kB / 91.33 kB** estimados a **327.67 kB / 92.13 kB** (+0.82 % de bundle bruto). No se cambiaron presupuestos. La descarga inicial de imágenes se redujo con la variante móvil de fachada y la versión WebP del logotipo de navegación.

Lighthouse 13.6.0, Edge headless, Inicio servido por HTTP local desde el build de producción. Se usaron perfil móvil predeterminado y preset escritorio. Se compara con los valores de laboratorio documentados en la Fase 01.2. El entorno y las integraciones externas pueden producir variaciones.

| Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Móvil, Fase 01 | 78 | 95 | 100 | 100 | 5.2 s | 0 |
| Móvil, Fase 02 | 96 | 100 | 100 | 100 | 2.3 s | 0 |
| Escritorio, Fase 01 | 98 | 96 | 100 | 100 | 1.2 s | 0 |
| Escritorio, Fase 02 | 99 | 100 | 100 | 100 | 0.9 s | 0 |

Una pasada anterior del mismo build obtuvo 86 en móvil (LCP 4.1 s) y 99 en escritorio (LCP 0.8 s). El SEO de escritorio marcó 92 por un fallo transitorio al consultar robots.txt. La consulta directa devolvió HTTP 200 y la repetición dedicada volvió a 100.

Lighthouse identificó la fotografía del hero como LCP del candidato. Su solicitud se descubre en el HTML, tiene prioridad alta y se carga sin diferimiento. La puntuación de accesibilidad automatizada no certifica conformidad WCAG 2.2 AA. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Validación manual pendiente

1. Ejecutar `npm ci` y `npm start` en el worktree `colegio-web-fase02` y abrir `http://localhost:4200/`.
2. Revisar corte y legibilidad del hero, contraste, niveles, CTA y correspondencia de las fotos con la identidad institucional.
3. Probar a 200 % de zoom nativo, con lector de pantalla, y en iOS y Android físicos. Revisar navegación, salto al contenido, foco, calendario y galería.
4. Verificar alianzas con y sin movimiento reducido, enlace oficial de Google y ubicación diferenciada de la marca.
5. Revisar en Contacto el mapa, las indicaciones, el formulario con intercepción de correo y los accesos de WhatsApp y Facebook. Revisar en Inicio que inscripciones permanezca oculta.
6. Comparar los indicadores móvil y escritorio en una sesión dedicada y revisar los resultados antes de autorizar integración o publicación.
