# Fase 01.1 · Reconciliación y estabilización

**FASE 01 — CANDIDATO INTEGRADO, PENDIENTE DE VALIDACIÓN MANUAL Y SEGURIDAD OPERATIVA.**

Revisión del 2 de diciembre de 2026. La conciliación se hizo en `colegio-web-fase01`, rama `feature/fase-01-auditoria-optimizacion-web`, inicialmente limpia en `6621eda`. El checkout `colegio-web` estaba en `main`, en `c35f424`, con los diez cambios sin commit detallados abajo. Se compararon hashes antes y después para verificar que el checkout original conservó el contenido. No hubo merge, push, publicación ni modificaciones remotas.

## Inventario y decisiones

| Archivo local | Decisión |
| --- | --- |
| `.prettierrc` | Incorporadas las preferencias locales conservando el parser Angular para HTML. |
| `package.json` | Las dos copias tenían los mismos scripts. Se conservan las versiones auditadas, incluido Prettier resuelto a 3.10.1 y las autorizaciones de instalación correspondientes a las versiones bloqueadas. |
| `package-lock.json` | Se mantuvo el árbol de la auditoría. El lockfile local se refería al árbol previo. `npm ci` reprodujo el candidato sin regenerarlo. |
| `src/app/components/navbar/navbar.css` | El estilo auditado ya deja vacías las celdas de relleno y conserva los estados visuales, el navbar adaptable y el tooltip acotado. |
| `src/app/components/navbar/navbar.html` | Se conserva el calendario sin lista, con celdas de relleno y etiquetas de navegación. La plantilla auditada ya aplica las decisiones locales. |
| `src/app/components/navbar/navbar.ts` | Se mantiene la implementación auditada. Cubre el desplazamiento a lunes, cambios de año y errores que motivaron los cambios locales y añade zona America/Monterrey, varios eventos y acceso táctil y por teclado. |
| `src/app/pages/contacto/contacto.ts` | Se seleccionó el servicio señalado como institucional en el checkout original. Se mantuvieron plantilla, clave pública, validación, mensajes y protección frente a envíos repetidos. |
| `src/app/pages/inicio/inicio.html` | Inscripciones queda fuera del DOM con `mostrarInscripciones = false`. El contenido, CTA y recursos se conservan para reactivación autorizada. |
| `src/app/pages/inicio/inicio.ts` | Se incorporó el refresco local de noticias cada 60 s. Se detiene al salir de Inicio y no solapa solicitudes. Se mantiene el CSV del candidato y los estados auditados. |
| `src/assets/eventos.json` | Se integraron los 37 eventos reales del checkout original. Se verificó el hash del archivo al copiarlo. Los datos sintéticos solo se usaron en el navegador de prueba y en pruebas del parser. |

## Fuentes de noticias

OpenSheet lee la pestaña `Noticias` por identificador de documento y devuelve JSON. El CSV de la rama usa una URL de publicación de Google y evita el intermediario. Las dos solicitudes devolvieron HTTP 200 con CORS `*` y una noticia idéntica al comparar título, descripción y fecha. Muestra puntual desde esta estación: CSV 224 B y 734 ms, OpenSheet 237 B y 957 ms. Un CSV de Google obtenido por la ruta de consulta del identificador usado por OpenSheet también devolvió esa noticia. Estas mediciones describen una sola consulta.

La equivalencia de los registros observados no demuestra que el enlace de publicación y el identificador de OpenSheet correspondan al mismo documento. Se conserva el CSV ya usado en la rama y su parser existente. El responsable editorial debe abrir la hoja autorizada, verificar la pestaña y su enlace de publicación y confirmar la fuente antes de publicar. No se modificaron datos ni permisos de Sheets.

## Resultados

| Comprobación | Fase 01 | Candidato integrado |
| --- | --- | --- |
| Bundle inicial | 322.35 kB | 324.99 kB (+0.82 %) |
| Transferencia inicial estimada | 90.50 kB | 91.33 kB (+0.92 %) |
| Prerenderizado | 5 rutas | 5 rutas |
| Vitest / Node ICS | 13 / 2 aprobadas | 13 / 2 aprobadas |
| Auditoría npm | 11 avisos de desarrollo, 0 críticos, 0 producción | 11 avisos de desarrollo (10 moderados y 1 alto en `tar`), 0 críticos, 0 producción |

El candidato queda 15.05 % por debajo de los 382.57 kB del checkout original. El pequeño aumento frente a la Fase 01 coincide con incorporar el refresco de noticias a través de RxJS. No se midieron métricas de campo.

- `npm ci`, build de producción, validación TypeScript, parser ICS, Vitest y `git diff --check` completados.
- Edge verificó las cinco rutas en 320, 360, 390, 430, 768, 1024, 1366 y 1920 px, calendario horizontal a 667 × 375, controles de galería y ausencia de la sección de inscripciones.
- La prueba del formulario interceptó EmailJS, comprobó el servicio institucional y simuló HTTP 200 y 500. No se enviaron correos.
- El navegador mostró noticias desde el CSV real y verificó errores y respuestas vacías simuladas. Una prueba con reloj virtual confirmó el refresco a los 60 s y su detención al navegar. En el artefacto se verificaron los 37 eventos reales.
- La sincronización sin secreto devolvió código 1 y conservó el JSON. La revisión de Actions confirmó el secreto solo en el paso de sincronización y el paso de noticias usa variables y `jq --arg`.
- El simulacro de Pages verificó `dist/colegio-web/browser`, rama `gh-pages`, CNAME y 404 propio. El builder informa de su parámetro interno `--no-silent` obsoleto. No se aplicaron cambios.
- La búsqueda de patrones en 42 archivos de código y 43 del artefacto de navegador y servidor no encontró coincidencias. En producción, la comparación de solo lectura confirmó que el JS servido contiene exactamente el token histórico retirado del candidato. Su estado de revocación sigue sin verificar.

## Validación manual y riesgos

Desde el worktree de revisión, ejecutar `npm ci` y `npm start` y abrir `http://localhost:4200/`. Para probar el artefacto estático y seguir la matriz manual, consultar la [guía de validación](FASE-01-VALIDACION.md). Confirmar en cuentas institucionales el servicio y destinatario de EmailJS, el origen autorizado, la hoja editorial y el permiso de las imágenes. Validar calendario, navegación, galería y formulario simulado con dispositivos reales y lectores de pantalla. La revocación del token, la rotación de iCalendar, el secreto de Actions y la revisión de exposición se detallan en la [guía operativa de seguridad](GUIA-OPERATIVA-SEGURIDAD.md).
