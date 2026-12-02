# Fase 02 · Implementación

**FASE 02 — EVOLUCIÓN VISUAL IMPLEMENTADA, PENDIENTE DE VALIDACIÓN DEL RESPONSABLE DEL PROYECTO.**

- `src/styles.css` y `src/app/app.css`: contenedores, escala tipográfica, espaciados, colores, radios, botones y foco. Se mantuvieron azul y dorado institucionales.
- Inicio: hero dividido con fotografía institucional y dos accesos, oferta de preescolar, primaria y secundaria con textos existentes, diferenciadores, vida escolar y tarjetas de noticias con fechas de mayor contraste. `mostrarInscripciones` sigue en `false` y conserva contenido y recursos.
- Alianzas: nueve logotipos existentes, reproducción y pausa y cuadrícula para movimiento reducido. Google for Education usa el logotipo horizontal a color del sitio oficial. Se conserva localmente en WebP sin pérdida, con las mismas dimensiones de 454 × 56, alt y enlace al sitio de Google. Se muestra en una sección diferenciada de tecnología junto a las alianzas, sobre blanco. [Sitio oficial de Google for Education](https://edu.google.com/)
- Nosotros, Contacto, navbar y pie: mismas tipografías y contenedores, foto y galería institucionales, controles de galería de mayor tamaño, menú compacto y WhatsApp de 49 px. Contacto conserva el iframe, los datos y la configuración de correo.
- Rendimiento: se conserva la foto de escritorio de 53,112 bytes y hasta 480 px se sirve una versión de 25,318 bytes con prioridad alta. El logotipo institucional pasa de 338,429 a 12,456 bytes en navegación. Los originales siguen disponibles. Sin fuentes remotas adicionales ni nuevas dependencias.

La lógica de calendario, el JSON con 37 eventos, la fuente y el refresco de noticias, el envío de EmailJS y los workflows se conservaron. Se mantuvieron SEO, sitemap, robots, CNAME y 404 personalizado.

## Comparativa visual

| Vista | Antes | Después |
| --- | --- | --- |
| Inicio 390 px | [Captura](evidencias-fase-02/antes-inicio-390.jpg) | [Captura](evidencias-fase-02/despues-inicio-390.jpg) |
| Inicio 1366 px | [Captura](evidencias-fase-02/antes-inicio-1366.jpg) | [Captura](evidencias-fase-02/despues-inicio-1366.jpg) |

- [Alianzas y tecnología educativa](evidencias-fase-02/despues-alianzas-390.jpg)
- [Nosotros](evidencias-fase-02/despues-nosotros.jpg) y [Contacto](evidencias-fase-02/despues-contacto.jpg)

Resultados y pendientes en la [validación](FASE-02-VALIDACION.md).
