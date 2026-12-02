# Fase 01.2 · Integración, publicación y certificación técnica

**FASE 01 — INTEGRADA Y PUBLICADA, PENDIENTE DE APROBACIÓN FINAL DEL RESPONSABLE DEL PROYECTO.**

La revisión se realizó el 2 de diciembre de 2026. El responsable confirmó escritorio, móviles físicos, teclado, zoom al 200 %, lector de pantalla, Lighthouse, fotografías, Google Sheets y URL CSV, y configuración institucional de EmailJS. También confirmó expresamente revocación del token histórico, rotación de la URL privada de Google Calendar, alta de `GOOGLE_CALENDAR_ICS_URL`, revisión de exposición y actividad, y comprobación de orígenes de EmailJS cuando aplica. Esas acciones de cuenta se registran como confirmadas por el responsable.

## Estado de Git y alcance

| Referencia | Antes | Integración y publicación |
| --- | --- | --- |
| `origin/main` | `c35f4248bae23d1d6652b610056ed55f23f86ee7` | `ffb8ecb04fbeae8e00cbe294495467398b49eece` por fast-forward. Este documento es el commit de cierre posterior, exclusivamente documental. |
| `origin/gh-pages` | `614fb3199d44ec0a3d3719c83c5de6ac3e894ef1` | `e27462eb9ce54f1a67d2cad20ff7e7034d0eb47a`, descendiente directo del anterior. |
| Rama de auditoría | `ffb8ecb`, limpia | Conservada en `ffb8ecb`. |
| Checkout original | `main` local en `c35f424`, diez cambios | Se conservaron commit, worktree y los diez archivos. La rama remota avanzó desde un worktree separado. |

Se integraron los hallazgos tratados en las fases 01 y 01.1: retiro de credenciales del navegador y script, manejo seguro de entradas de Actions, parches de Angular, navegación y accesibilidad, SEO, recursos WebP y rutas diferidas. La versión contiene 37 eventos, tooltip con ratón y toque, CSV directo de la hoja aprobada, refresco cada 60 segundos, EmailJS institucional, inscripciones ocultas y reactivables, y configuración reconciliada de Prettier. Véase [reconciliación](FASE-01-RECONCILIACION.md).

## Validación técnica final

- Node 24.14.0, npm 11.19.1. Instalación limpia en un worktree separado después de un bloqueo de Windows sobre esbuild en el anterior.
- Compilación de producción con cinco rutas prerenderizadas. Bundle inicial de 324.99 kB y transferencia estimada de 91.33 kB, iguales a la Fase 01.1. Reducción del 15.05 % frente a los 382.57 kB iniciales.
- 13 pruebas Angular, 2 del parser ICS, TypeScript y `git diff --check` aprobados.
- Edge verificó las cinco rutas en ocho anchos de 320 a 1920 px y orientación horizontal. Calendario con ratón, teclado y toque, noticias reales, fallos simulados, refresco y detención al navegar. EmailJS recibió exclusivamente respuestas de prueba interceptadas.
- `npm audit` reportó 10 avisos moderados y 1 alto de desarrollo. `npm audit --omit=dev` dio cero. No quedaron avisos críticos.
- La búsqueda por patrones no detectó coincidencias en 42 archivos de código y 43 del artefacto local. La prueba de sincronización sin secreto devolvió código 1 y conservó el hash del JSON. La sincronización real no se ejecutó.
- Los workflows usan ejecución manual o programada. No se encontró un disparador de publicación por push a `main` en los workflows versionados. Se ejecutó un simulacro y una publicación mediante angular-cli-ghpages con `--no-notfound`, sin force push ni cambios DNS. El builder emitió un aviso interno sobre `--no-silent`.

## Lighthouse 13.6.0

Una navegación por perfil sobre Inicio en el artefacto local. Los valores de laboratorio dependen de la máquina, la emulación y las integraciones externas.

| Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Móvil | 78 | 95 | 100 | 100 | 5.2 s | 0 |
| Escritorio | 98 | 96 | 100 | 100 | 1.2 s | 0 |

Oportunidades de mantenimiento: contraste de la fecha de noticias, dimensiones explícitas en imágenes, entrega de imágenes, caché, JavaScript sin uso al cargar Inicio y LCP móvil. Estas mediciones no son una certificación WCAG.

## Producción

Antes de publicar, el certificado se validó con TLS y las cinco rutas respondían HTTP 200. El artefacto anterior omitía `robots.txt`, y su JavaScript principal todavía contenía el valor histórico retirado. Tras la propagación, las cinco páginas y los ocho archivos JavaScript coincidieron byte por byte con el candidato. La URL del bundle anterior respondió HTTP 404 y el análisis de los ocho JS actuales no detectó credenciales. El JSON publicado contiene los 37 eventos y coincide con el artefacto. El sitemap, robots y 404 propio coinciden al normalizar finales de línea. La ruta inexistente respondió HTTP 404. El certificado HTTPS se validó, con vigencia hasta el 4 de febrero de 2027 (UTC).

Edge en escritorio y móvil emulado comprobó navegación directa, recarga, noticias, galería, menú y tooltips, recursos principales y enlaces de WhatsApp y Facebook. Se comprobó la URL del iframe de Maps y el botón de indicaciones, sin enviar formulario ni iniciar comunicaciones. No se detectaron errores de aplicación en esos recorridos. No se certificó la desaparición de copias antiguas en cachés de terceros.

## Respaldo y recuperación

- El ZIP `aresti-respaldo-local-fase012.zip` está en el directorio local GitHub, fuera del repositorio. Incluye los diez archivos modificados y `SHA256.json`. SHA-256: `289dd04c9a74b93a1a57b23ba2e431040fad58da1ba7867f3614cc5552febbd6`. Se validaron la estructura y cada entrada. Para recuperar, extraer en una carpeta aparte, verificar los hashes del manifiesto y aplicar por archivo tras comparar, conservando el checkout original.
- El ZIP local `aresti-artefacto-seguro-ffb8ecb.zip` contiene el directorio `browser` del candidato, verificado antes de publicar. SHA-256: `aa314f17fa9b001dd8ec47b540d2d71cfa0e1d15673851f682d35ed3a84d5c39`. Ante una regresión posterior, compilar de nuevo `ffb8ecb` en un worktree limpio o extraer el ZIP verificado, revisar que la incidencia no esté presente en esa versión y publicar el artefacto seguro por el procedimiento de Pages mediante un commit descendiente. Si el problema afecta a `ffb8ecb`, preparar una corrección incremental, validarla y publicarla.
- No restaurar `614fb319` como rollback automático: sirvió la versión que contenía el token histórico. El historial se preservó. Los clones y cachés históricos se gestionan conforme a la [guía operativa](GUIA-OPERATIVA-SEGURIDAD.md).

## Sincronización y mantenimiento

`npm run sync-calendar` requiere la URL privada como variable de entorno. Revisa el JSON generado y su diff en un entorno autorizado. En Actions, **Actualizar calendario** se ejecuta a medianoche UTC o mediante ejecución manual. Usa el secreto del repositorio, valida la respuesta y puede hacer commit y push si cambia el JSON. Una ejecución real remota requiere autorización específica. Mantener parches, vigilar el aviso alto de desarrollo, revisar los avisos de Lighthouse y repetir validaciones al cambiar contenido o integraciones.

Producción: [Instituto Gabriel Aresti](https://institutogabrielaresti.edu.mx/).
