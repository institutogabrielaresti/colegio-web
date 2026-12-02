# Fase 02 · Diagnóstico visual

## Punto de partida

El 2 de diciembre de 2026, la rama se creó desde `origin/main` en `8d274c6`. Pages estaba en `e27462e`. La inspección se hizo sobre el artefacto local de la fase anterior y el [informe de cierre](FASE-01-CIERRE.md). El checkout original conservaba diez archivos modificados y sus respaldos.

| Área | Observación | Decisión |
| --- | --- | --- |
| Identidad | Azul `#1f3a56`, dorado `#d4a017`, Arial, escudo en el logotipo y fachada institucional con una capa oscura. | Conservar marca, paleta y fotografías. Usar Georgia del sistema en títulos y Arial en lectura y controles. Mostrar la fachada con su color original. |
| Jerarquía | La portada ocupaba casi toda la primera pantalla y el acceso a los niveles estaba en Nosotros. | Presentar foto y mensaje en una superficie común, adelantar los niveles y ofrecer un CTA de informes junto al enlace de historia. |
| Componentes | Radios, espaciados, sombras y tratamientos de secciones dispersos. | Definir variables y patrones CSS compartidos y mantener decisiones específicas de cada página. |
| Accesibilidad | La fecha de noticias en dorado sobre blanco fallaba contraste. El movimiento automático y los logos duplicados requerían manejo al reducir movimiento. | Oscurecer la fecha, dimensionar controles, conservar foco visible y mostrar las alianzas como cuadrícula con movimiento reducido. |
| Rendimiento | El reporte móvil previo de Lighthouse señaló `section.hero` con la foto WebP de fondo como LCP. La portada formaba parte de dos animaciones al entrar. | Usar una imagen HTML prioritaria, con variante móvil y dimensiones estables, y retirar las animaciones iniciales de página. |
| Contacto y Nosotros | Espaciados y paletas de botones distintos, información lateral con distinto peso visual. | Aplicar la misma retícula y jerarquía a formulario, mapa, presentación, historia y galería. |

## Marca de Google for Education

Google solicita el arte final autorizado sin alteraciones, con espacio suficiente y fondo blanco en la variante a color. La presencia bajo «Alianzas educativas» podía leerse como una relación oficial. Se eligió un bloque separado de tecnología educativa, dentro del mismo conjunto visual y junto al carrusel, que describe el uso confirmado por el instituto. [Guía de marca para escuelas](https://edu.google.com/pdfs/guide/branding-guide-schools-going-google.pdf#page=8) · [Guía de uso a color](https://edu.google.com/pdfs/guide/branding-guide-schools-going-google.pdf#page=10)

## Referencias visuales

- [Inicio antes, 390 px](evidencias-fase-02/antes-inicio-390.jpg) y [1366 px](evidencias-fase-02/antes-inicio-1366.jpg).
- Capturas tomadas en Edge sobre el artefacto local con movimiento reducido.
