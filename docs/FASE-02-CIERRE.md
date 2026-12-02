# Fase 02.1 · Integración, publicación y cierre

**FASE 02 — INTEGRADA Y PUBLICADA, PENDIENTE DE APROBACIÓN FINAL DEL RESPONSABLE DEL PROYECTO.**

## Publicación y alcance

El 2 de diciembre de 2026, el responsable aprobó la evolución visual y funcional, aceptó las mediciones móviles y autorizó integrar y publicar el candidato `aeef3cd`. Se publicó el mismo código, sin agregar funcionalidades ni cambiar el diseño aprobado. Se conservan los tres commits de la Fase 02 y se añade este commit documental.

| Referencia | Antes | Después |
| --- | --- | --- |
| `origin/main` | `8d274c66e16cc7251bd9f1b498134cb970a344e0` | Fast-forward a `aeef3cda16725f7f20a59f4abbd988d15a03bd70`, seguido del commit que añade este informe. |
| `origin/gh-pages` | `e27462eb9ce54f1a67d2cad20ff7e7034d0eb47a` | `7042b1585a7c198fe53a9bb5bcfd7ae0bea0edf7`, descendiente directo. |
| Checkout original | `main` en `c35f424`, diez archivos modificados | El mismo commit y los mismos diez hashes. |
| Rama candidata | `feature/fase-02-evolucion-visual-institucional`, `aeef3cd` | Conservada, limpia. |

Se usó un worktree nuevo desde el candidato. Los workflows versionados de calendario y noticias solo se disparan por cron o manualmente, según corresponda. El simulacro y la publicación normal se hicieron con Angular CLI Pages y `--no-notfound`. No se modificaron DNS, secretos, ramas anteriores ni worktrees existentes.

La portada conserva la fachada a color, el acceso a informes, los tres niveles, las nueve alianzas y la campaña de inscripciones oculta y reactivable. El logotipo local de Google for Education conserva colores, proporciones, texto alternativo y enlace oficial en el bloque de tecnología educativa. Se mantuvieron el menú, la galería accesible, el calendario, tooltip de ratón y toque, eventos múltiples, CSV de noticias con refresco a los 60 s, contraste de las fechas, EmailJS institucional, Google Maps, WhatsApp, Facebook y metadatos. [Implementación de la Fase 02](FASE-02-IMPLEMENTACION.md)

## Verificación técnica

- `npm ci`, compilación de producción, 13 pruebas Angular, 2 del parser ICS, TypeScript y `git diff --check` completados. Cinco rutas prerenderizadas. Bundle inicial de **327.67 kB** y transferencia estimada de 92.13 kB, iguales al candidato aprobado. Frente a la Fase 01 de 324.99 kB, el incremento bruto es 0.82 %.
- Edge recorrió cinco rutas en 320, 360, 390, 430, 768, 1024, 1366 y 1920 px, y el calendario en 667 × 375. Pasaron navegación, galería, logo, pausa de alianzas, salto al contenido, calendario, noticias reales, refresco y errores simulados. EmailJS pasó con respuestas interceptadas de éxito y error. No se envió correo.
- `npm audit` reportó 10 avisos moderados y 1 alto de desarrollo, sin críticos. `npm audit --omit=dev` reportó cero. La búsqueda de patrones encontró cero coincidencias en fuentes y artefacto.
- Build y publicación conservaron base `/`, CNAME, HTTPS, 404 propio, sitemap y robots. El builder imprimió un aviso interno sobre `--no-silent`.

## Lighthouse

Lighthouse 13.6.0 en Edge headless, Inicio, perfiles móvil predeterminado y escritorio, throttling simulado. Se hicieron tres navegaciones por perfil tanto en el build local servido por HTTP como en el dominio público. Los tiempos de LCP, FCP y Speed Index se reportan en segundos, TBT en ms y CLS es adimensional.

| Entorno | Perfil | Corrida | Rend. | Acc. | BP | SEO | LCP | FCP | TBT | CLS | Speed Index |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Local | Móvil | 1 | 99 | 100 | 100 | 100 | 1.61 | 0.91 | 80 | 0.000 | 0.91 |
| Local | Móvil | 2 | 87 | 100 | 96 | 100 | 3.70 | 0.96 | 167 | 0.000 | 1.26 |
| Local | Móvil | 3 | 88 | 100 | 100 | 100 | 3.78 | 0.88 | 92 | 0.000 | 0.88 |
| Local | Móvil | Mediana | 88 | 100 | 100 | 100 | 3.70 | 0.91 | 92 | 0.000 | 0.91 |
| Local | Escritorio | 1 | 100 | 100 | 100 | 100 | 0.82 | 0.25 | 6 | 0.000 | 0.25 |
| Local | Escritorio | 2 | 100 | 100 | 100 | 100 | 0.81 | 0.27 | 4 | 0.000 | 0.27 |
| Local | Escritorio | 3 | 99 | 100 | 100 | 100 | 0.90 | 0.26 | 6 | 0.000 | 0.26 |
| Local | Escritorio | Mediana | 100 | 100 | 100 | 100 | 0.82 | 0.26 | 6 | 0.000 | 0.26 |
| Producción | Móvil | 1 | 94 | 100 | 100 | 100 | 2.53 | 0.89 | 193 | 0.000 | 0.89 |
| Producción | Móvil | 2 | 97 | 100 | 100 | 100 | 1.13 | 1.02 | 208 | 0.000 | 1.15 |
| Producción | Móvil | 3 | 98 | 100 | 100 | 100 | 1.81 | 0.76 | 144 | 0.000 | 0.76 |
| Producción | Móvil | Mediana | 97 | 100 | 100 | 100 | 1.81 | 0.89 | 193 | 0.000 | 0.89 |
| Producción | Escritorio | 1 | 100 | 100 | 100 | 100 | 0.60 | 0.24 | 5 | 0.000 | 0.27 |
| Producción | Escritorio | 2 | 100 | 100 | 100 | 100 | 0.59 | 0.27 | 10 | 0.000 | 0.27 |
| Producción | Escritorio | 3 | 100 | 100 | 100 | 100 | 0.58 | 0.25 | 3 | 0.000 | 0.27 |
| Producción | Escritorio | Mediana | 100 | 100 | 100 | 100 | 0.59 | 0.25 | 5 | 0.000 | 0.27 |

La referencia aprobada de Fase 02 fue 96 móvil y 99 escritorio, con LCP de 2.3 y 0.9 s. Otra corrida dio 86 móvil y LCP de 4.1 s. El responsable informó 68 de rendimiento móvil en servidor de desarrollo y 85 en el artefacto optimizado, con 100 en accesibilidad y SEO y 96 en Buenas prácticas. El servidor de desarrollo y el artefacto optimizado cargan recursos de forma distinta. La red, caché, CPU, navegador y recursos externos producen dispersión aun con el mismo código. Las puntuaciones de laboratorio no representan conformidad WCAG ni mediciones de usuarios.

**Causa del 96 en Buenas prácticas.** El detalle compartido por el responsable identifica `errors-in-console` y `net::ERR_CONNECTION_REFUSED` al cargar `google-for-education.webp` desde localhost. Se reprodujo la misma auditoría con ese recurso y tres imágenes de alianzas al ejecutar comprobaciones concurrentes contra el servidor local. La consulta individual devolvió HTTP 200. Al usar el mismo build en un servidor local con una cola mayor, la repetición móvil dio Buenas prácticas 100, con rendimiento 85 y LCP 4.07 s. La identificación de Angular 21.2.27 era informativa y no estaba puntuada. No se modificó el artefacto. La comprobación pública del logo devolvió los mismos bytes.

## Producción y seguridad

El dominio respondió con HTTPS válido. Las cinco páginas, el JSON con 37 eventos, sitemap, robots, CNAME y el 404 propio coincidieron con el artefacto, usando normalización de finales de línea cuando correspondía. El CSS, los ocho JavaScript, los WebP y las imágenes de alianzas coincidieron byte por byte. No apareció el token histórico en los recursos JS probados y su URL anterior devolvió HTTP 404. Edge comprobó escritorio y móvil emulado, enlaces, rutas directas y recarga, noticias, galería, calendario, logotipos, niveles, CTA, formulario en estado inicial, Google Maps y el menú. No se detectaron excepciones de aplicación ni errores de consola atribuibles al origen del sitio durante esos recorridos. La comprobación cubre los recursos de la versión actual.

La sincronización real de Calendar sigue pendiente de autorización específica. No se cambió ningún secreto ni se disparó la sincronización. Se mantiene el seguimiento de la exposición histórica según la [guía operativa](GUIA-OPERATIVA-SEGURIDAD.md).

## Recuperación y mantenimiento

- El artefacto seguro de la Fase 01 está en `aresti-artefacto-seguro-ffb8ecb.zip`, fuera del repositorio. Se verificaron su integridad ZIP y SHA-256 `aa314f17fa9b001dd8ec47b540d2d71cfa0e1d15673851f682d35ed3a84d5c39`.
- Se preservó `aresti-respaldo-local-fase012.zip`, con SHA-256 `289dd04c9a74b93a1a57b23ba2e431040fad58da1ba7867f3614cc5552febbd6`, y el checkout original. Ninguno se tocó durante la publicación.
- Ante una regresión grave, extraer el ZIP seguro en un directorio separado, validar sus rutas y contenido o recompilar `ffb8ecb` desde un worktree limpio. Preparar y verificar un despliegue normal ascendente de ese artefacto en `gh-pages`, conservando CNAME y 404. Confirmar la recuperación por HTTPS y los hashes de los JS. Evitar restaurar versiones anteriores a `e27462e` que contengan credenciales históricas.
- Mantener el seguimiento de los avisos de desarrollo, el LCP móvil, la accesibilidad periódica y las copias históricas de credenciales.

## Lista para aprobación final

- [ ] Confirmar Inicio, oferta, hero y la ubicación diferenciada del logo de Google for Education en el dominio.
- [ ] Confirmar en dispositivo físico menú, calendario, galería, WhatsApp y foco. Revisar zoom y lector de pantalla en una sesión manual.
- [ ] Confirmar formulario y mapa sin enviar correo real durante esta revisión.
- [ ] Registrar la aprobación final. Autorizar por separado una futura sincronización de Calendar si corresponde.
