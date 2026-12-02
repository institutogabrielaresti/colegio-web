# Fase 01 · Implementación

> Este documento registra la Fase 01 inicial. Para el candidato integrado, consulta la [reconciliación de la Fase 01.1](FASE-01-RECONCILIACION.md).

## Cambios verificados en el código

| Área | Archivos | Decisión técnica |
| --- | --- | --- |
| Publicación y secretos | `.github/workflows/`, `scripts/google-calendar-sync*`, `src/app/pages/admin/` | El navegador deja de hacer escrituras con un token. El personal autorizado edita noticias en Google Sheets, y la ruta administrativa guía ese proceso. El workflow del JSON histórico utiliza variables y jq. La descarga iCalendar usa un secreto de Actions, comprueba la respuesta y preserva el archivo previo ante errores. |
| Dependencias | `package.json`, `package-lock.json` | Angular Core 21.2.27 y CLI/Build/SSR 21.2.31. Instalación limpia con nuevo lockfile. Se mantienen TypeScript 5.9 y la configuración de Prettier versionada. |
| Navegación y calendario | `src/app/components/navbar/`, `src/app/pages/calendario/` | Carga de eventos al abrir, cuadrícula desde lunes, fecha escolar en America/Monterrey, múltiples eventos por fecha y activación por ratón, touch o teclado. Tooltip limitado al viewport. El iframe se ajusta a la pantalla. |
| Noticias e inicio | `src/app/pages/inicio/` | CSV publicado directamente sin CodeTabs. Se preservan comillas y saltos de línea, se descartan fechas inválidas y entradas incompletas y se ordenan las tres más recientes. Estados de carga, sin resultados y error. El formato actual de la hoja no incluye imágenes. |
| Contacto | `src/app/pages/contacto/` | Validación de correo y espacios, etiquetas visibles, mensajes accesibles y bloqueo de envío duplicado. Se mantiene la configuración EmailJS versionada. |
| Galería, pie y estilos | `src/app/pages/nosotros/`, `src/app/components/footer/`, `src/app/app.html`, `src/styles.css` | Galería con teclado, pausa, diálogo nativo, foco visible y movimiento reducido. Se nombran enlaces icónicos y se añade acceso al contenido por teclado. |
| SEO y Pages | `src/app/app.routes.ts`, `src/app/app.config.ts`, `src/app/metadatos.ts`, `src/index.html`, `src/sitemap.xml`, `public/404.html`, `public/robots.txt` | Rutas secundarias diferidas, metadatos prerenderizados, canónicas, datos School y exclusión de indexación de `/admin/`. Se mantiene CNAME y base `/`. |
| Medios y pruebas | Siete WebP en `src/assets/`, specs Angular y prueba Node de ICS | WebP con calidad 90 y dimensiones originales. Se conservan las rutas PNG existentes. Se reparan los specs y se cubren días de la semana, bisiestos, CSV e ICS. |

## Antes y después

| Métrica | Checkout original | Rama de auditoría |
| --- | --- | --- |
| Bundle inicial de navegador | 382.57 kB | 322.35 kB (−15.7 %) |
| Transferencia estimada del bundle | 100.87 kB | 90.50 kB (−10.3 %) |
| CSS global | 615 B | 1.20 kB |
| Rutas prerenderizadas | 5 | 5 |
| Presupuesto inicial y de componentes | 500 kB aviso / 1 MB error; 4 kB aviso / 8 kB error | Los mismos límites |
| Fotos de inicio referenciadas | 768,920 bytes | 70,464 bytes |
| Fotos de galería referenciadas | 4,474,166 bytes | 389,352 bytes |
| Auditoría npm del lockfile | 54 avisos en el lockfile del commit | 11 avisos de desarrollo: 10 moderados, 1 alto, 0 críticos. Sin avisos en `--omit=dev`. |
| Vitest | 7 errores de imports al compilar | 9 archivos, 13 pruebas aprobadas |
| Parser ICS | Sin pruebas | 2 pruebas aprobadas |

Las métricas son de Angular CLI y los tamaños en disco de las imágenes se comparan archivo por archivo. Los PNG heredados se mantienen para compatibilidad de URLs, por lo que el menor peso de descarga por página no implica un artefacto completo más liviano. No se midieron Core Web Vitals en campo.

## Verificación

- Compilación de producción, Vitest, pruebas Node de ICS, TypeScript y `git diff --check` ejecutados localmente.
- Edge automatizado abrió las cinco rutas y verificó navegación, metadatos, galería, recursos locales sin HTTP ≥400 y ausencia de desbordamiento horizontal a 320, 360, 390, 430, 768, 1024, 1366 y 1920 px. Validó tooltips de ratón/teclado y toque emulado, cierre, varios títulos y salto de año, con una prueba horizontal adicional a 667 × 375 px. El CSV publicado produjo noticias visibles en Edge y se verificaron las variantes simuladas de error y respuesta vacía. El formulario respondió a HTTP 200/500 simulados. El HTML de 404 está presente en el artefacto.
- El correo se probó con respuestas simuladas. La sincronización se probó con ICS sintético y el sitio público se consultó solo por HTTP de lectura.
- No existe objetivo de lint en el repositorio. Se conservó la configuración de Prettier y no se aplicó formato masivo.

- Pages se verificó con `--dry-run`, que confirmó el artefacto, CNAME y 404 sin publicar. El builder emitió un aviso por `--no-silent` obsoleto.
- Sin el secreto, `npm run sync-calendar` devolvió código 1 y conservó el hash del JSON. La búsqueda por patrones no encontró credenciales en el código actual ni en el artefacto de navegador.

## Decisiones y pendientes

- La rama parte de `c35f424`. Antes de integrarla, reconciliar la configuración EmailJS institucional, el ocultamiento de inscripciones, OpenSheet, el JSON de eventos, las ediciones del menú y Prettier del checkout original. La rama conserva las variantes de `c35f424`.
- Revocar el token de GitHub, rotar la URL privada del calendario y crear `GOOGLE_CALENDAR_ICS_URL` en los secretos de Actions. Los commits históricos y la versión publicada requieren revisión operativa.
- El parser ICS conserva el contrato de fecha inicial para eventos de día completo. Eventos con hora, repeticiones y rangos requieren una decisión de producto. El calendario incrustado sigue mostrando el contenido proporcionado por Google Calendar.
- Se aplazaron servicios adicionales, cambios mayores, retirada de archivos con URLs históricas y rediseño estructural. El aviso alto que queda afecta a `tar` de la cadena de herramientas. En la revisión no había un parche posterior en su misma serie publicada.
- Falta validación en dispositivos físicos, con lectores de pantalla, y revisión de contenidos y permisos de uso de fotografías.
