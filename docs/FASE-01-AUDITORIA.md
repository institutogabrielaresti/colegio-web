# Fase 01 · Auditoría técnica

Fecha de revisión: 2 de diciembre de 2026 (México).

## Resumen ejecutivo

El repositorio Angular genera cinco páginas en HTML prerenderizado y un artefacto estático apto para GitHub Pages. Las prioridades son revocar las credenciales históricas, preparar la sincronización segura de calendario y reconciliar la rama de auditoría con las modificaciones locales antes de publicar. La página pública de noticias puede leer directamente el CSV publicado por Google Sheets.

## Estado inicial

| Comprobación | Resultado |
| --- | --- |
| Repositorio | `institutogabrielaresti/colegio-web`; checkout local `colegio-web` |
| Rama y commit | `main`, `c35f4248bae23d1d6652b610056ed55f23f86ee7` |
| Cambios locales | 10 archivos: Prettier, manifiesto y lockfile npm, tres archivos del navbar, Contacto TS, Inicio HTML y TS, datos de calendario |
| Versiones instaladas en checkout original | Node 24.14.0, npm 11.19.1, Angular Core/Build 21.2.0, CLI y SSR 21.2.23, TypeScript 5.9.3, Vitest 4.1.11, RxJS 7.8.2 y EmailJS 4.4.1 |
| Compilación original | Exitosa; 382.57 kB iniciales, 100.87 kB de transferencia estimada, cinco rutas, 12.821 s |
| Pruebas originales | La compilación de pruebas falló por siete imports obsoletos de componentes |
| Dependencias | 54 avisos al instalar desde el lockfile de `c35f424` (5 críticos, 25 altos, 22 moderados, 2 bajos). El checkout local con su lockfile modificado reportó 42. |
| Producción pública | HTTP 200 en Inicio, Nosotros, Contacto y Calendario. HTTP 404 en `robots.txt`. |

La rama `feature/fase-01-auditoria-optimizacion-web` parte del commit anterior en un worktree separado. Los resultados de la compilación original incluyen el trabajo local sin commit y sirven como referencia de operación del checkout. La lista de versiones del checkout original y la auditoría del lockfile de Git corresponden a conjuntos de dependencias diferentes.

## Arquitectura e inventario funcional

| Área | Evidencia en el repositorio |
| --- | --- |
| Aplicación | Componentes standalone, Router, HttpClient, hidratación con repetición de eventos y rutas prerenderizadas. Angular genera un artefacto Node adicional. GitHub Pages sirve `dist/colegio-web/browser`. |
| Inicio | Hero, inscripción 2026–2027 en el commit, CTA de informes, carrusel de alianzas, tarjetas institucionales y tres noticias de Google Sheets. El checkout local oculta la inscripción y cambia la integración a OpenSheet. |
| Nosotros | Historia, misión, visión, equipo directivo, niveles educativos, galería y ampliación de fotos. |
| Contacto y pie | Formulario de EmailJS, mapa, indicaciones, datos de contacto, WhatsApp y Facebook. El checkout local tiene una configuración distinta de servicio EmailJS. |
| Calendario | Widget en navbar, JSON versionado, script de descarga iCalendar y workflow programado. La ruta pública separada incorpora Google Calendar. |
| Administración | Ruta accesible directamente. En el commit inicial trataba de escribir un JSON en `gh-pages`. Inicio lee Google Sheets, por lo que el JSON de administración no alimentaba el sitio visible. |
| Configuración | TypeScript estricto con validación de templates, EditorConfig, Prettier, Vitest y dos workflows. No se encontró objetivo ESLint, carpeta de ambientes ni servicio propio de datos. |
| Publicación | Dominio personalizado en CNAME, base `/`, rama remota rastreada `origin/gh-pages` y builder angular-cli-ghpages. |

## Hallazgos por prioridad

| Código | Evidencia inicial | Intervención o decisión |
| --- | --- | --- |
| P0-01 | Token de escritura de GitHub presente en `src/app/pages/admin/admin.ts`. | Retirar el uso y el valor de la rama, conservar la ruta con instrucciones para el personal. Revocar el token y verificar historial, producción y actividad desde la cuenta titular. |
| P1-01 | URL privada iCalendar en `scripts/google-calendar-sync.js`. Respuesta de error podía reemplazar el JSON existente. | Usar secreto fuera del repo, validar origen, estado y formato, escribir mediante archivo temporal. Rotar la URL y configurar el secreto antes de activar el workflow. |
| P1-02 | Entradas del workflow de noticias se interpolaban en el script de shell. | Pasar entradas mediante variables y argumentos de jq. El workflow sigue limitado al JSON histórico. |
| P1-03 | Avisos críticos y altos en el árbol npm. | Actualizar parches de Angular y resolver el árbol dentro de las versiones compatibles. Quedan avisos de desarrollo. |
| P1-04 | Calendario del commit solo con mouse, mostraba un evento por fecha y tenía una lista adicional. | Activación por tipo de puntero, teclado, múltiples eventos y tooltip ajustado al viewport. |
| P2-01 | CodeTabs agotó 15 s. La hoja de Google publicada devolvió HTTP 200 y CORS `*`. OpenSheet del checkout local también devolvió HTTP 200 y CORS `*`. | Usar directamente el CSV de Google Sheets del commit y validar carga efectiva en navegador. Confirmar cuál variante debe publicarse. |
| P2-02 | Contacto con placeholders sin etiquetas, validación de correo incompleta y alertas nativas. | Añadir labels, validadores, autocomplete y mensajes en el formulario. Confirmar la cuenta EmailJS de publicación y validar dominio permitido. |
| P2-03 | Galería sin teclado completo, foco gestionado manualmente por el usuario y falta de pausa accesible. | Botones reales, diálogo nativo, pausa, reducción de movimiento y foco visible. |
| P2-04 | Iframe de calendario a 800 px, menú y tooltip con riesgo de desborde, y enlaces icónicos sin nombre. | Ajustar el widget y el iframe, nombrar controles y probar tamaños en Edge. |
| P2-05 | Metadatos repetidos, OG en el host anterior y ausencia de robots. | Título, descripción y canónica por ruta, dominio verificado, Schema.org School, robots y 404. |
| P2-06 | Páginas importadas al inicio, imágenes pesadas y temporizadores de Inicio sin uso visible. | Importación diferida, WebP y retiro de contadores sin representación en HTML. |
| P2-07 | Fotos de galería y personal disponibles como archivos públicos. | Confirmar autorizaciones, derechos, vigencia y política de retención, especialmente si aparecen menores. Se conservaron los recursos institucionales. |
| P3-01 | Pruebas de plantilla con imports obsoletos y expectativa de página de bienvenida predeterminada. | Actualizar fixtures y cubrir lógica de calendario, noticias y parser iCalendar. |
| P3-02 | Activos duplicados entre `public` y `src/assets`; integraciones externas sin observabilidad. | Inventariar antes de retirar URLs históricas y monitorizar por separado. |
| P4-01 | Calendario extrae solo fechas iniciales de eventos de día completo; noticias carecen de un campo de imagen. | Proponer soporte para duración y campos de noticias tras confirmar el contrato editorial. |

La revisión de secretos se hizo por contenido y ubicaciones. La clave pública de EmailJS y los identificadores de Google y de EmailJS son configuración cliente. La inspección no verifica permisos de cuentas ni revoca valores previamente publicados.

## Plan de intervención

1. Aislar trabajo de cambios locales y asegurar credenciales y workflows.
2. Corregir calendario, noticias y contacto manteniendo las integraciones del commit auditado.
3. Ajustar interacción, responsive, SEO y carga inicial.
4. Validar compilación, pruebas unitarias y recorrido en navegador con datos de prueba. Contrastar el CSV real y la estructura del artefacto de Pages.
5. Entregar el worktree para revisión de cambios locales, secretos operativos, dispositivos y publicación.

Referencias: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [prerenderizado Angular](https://angular.dev/guide/prerendering), [sitio institucional](https://institutogabrielaresti.edu.mx/).
