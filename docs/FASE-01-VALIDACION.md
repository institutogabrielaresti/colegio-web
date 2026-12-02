# Fase 01 · Guía de validación

## Estado

**FASE 01 — INTEGRADA Y PUBLICADA, PENDIENTE DE APROBACIÓN FINAL DEL RESPONSABLE DEL PROYECTO.**

Consulta el [informe de cierre](FASE-01-CIERRE.md) para conocer la versión publicada y los resultados de producción. La [reconciliación](FASE-01-RECONCILIACION.md) describe el candidato validado y la [guía operativa](GUIA-OPERATIVA-SEGURIDAD.md) documenta las tareas de seguridad.

## Comandos locales

```powershell
npm ci
npm start
npm run build -- --configuration production
npm test -- --watch=false
node --test scripts/google-calendar-sync.test.js
npx --no-install tsc --noEmit -p tsconfig.app.json
npm audit
npm audit --omit=dev
git diff --check
```

El servidor de desarrollo escucha en `http://localhost:4200/`. Para validar el artefacto estático, usa `python -m http.server 4173 --bind 127.0.0.1 --directory dist/colegio-web/browser` y entra a `http://127.0.0.1:4173/`. Python sirve `/404.html` directamente; Pages lo usa para respuestas HTTP 404.

## Calendario institucional

El comando real es `npm run sync-calendar`. Requiere `GOOGLE_CALENDAR_ICS_URL` en el entorno del proceso o como secreto de Actions. Instala y suministra la URL rotada desde una fuente autorizada sin añadirla al repositorio ni pegarla en un historial compartido. La sincronización lee Google Calendar y escribe `src/assets/eventos.json`. Comprueba el diff del JSON antes de integrarlo. La prueba Node incluida usa datos sintéticos.

## Lista de validación manual

| Comprobación | Acción y resultado esperado |
| --- | --- |
| Inicio y navegación | Abrir cada ruta y recargar directamente. Confirmar hero, sección de inscripciones oculta, alianzas, CTA del hero, pie, foco visible y acceso al contenido con Tab. |
| Calendario en escritorio | Con ratón, pasar por un día con eventos y comprobar títulos, incluidos varios eventos para una fecha. Con teclado, abrir el widget, avanzar con Tab, activar un día con Enter y salir con Escape. |
| Calendario móvil | Abrir el menú y tocar un día marcado. Repetir toque para cerrar, seleccionar otro día y cambiar de mes. Probar horizontal y vertical, días extremos, transición diciembre–enero y accesibilidad del iframe. |
| Fechas | Revisar un mes de 28 días y uno bisiesto, la alineación desde lunes y el resaltado del día actual en el huso escolar. |
| Noticias | Revisar orden, fechas y tarjetas; simular un error HTTP y una hoja vacía en un entorno de prueba. Confirmar con el editor cuál hoja se publicará. |
| Nosotros | Abrir y cerrar la ampliación, confirmar retorno de foco, pausa y recorrido de fotos, y probar movimiento reducido. |
| Contacto | Verificar etiquetas, correo inválido, nivel obligatorio, éxito/error con interceptación en un entorno de pruebas, mapa y destino de indicaciones. Confirmar la cuenta institucional desde su configuración. |
| Accesibilidad | Probar zoom al 200%, contraste, lector de pantalla, teclado y movimiento reducido. Validar en VoiceOver/Safari y Android real si están disponibles. |
| Recursos y SEO | Revisar CNAME, base `/`, ausencia de 404 de recursos, títulos, canónicas, sitemap, robots y respuesta 404 real tras futura publicación. |
| Seguridad | Confirmar revocación, rotación, secreto de Actions, configuración EmailJS y autorización de materiales fotográficos. |

Resoluciones de referencia: 320, 360, 390, 430, 768, 1024, 1366 y 1920 px. La matriz automatizada usa Edge con emulación de pantalla y de entrada. La validación de dispositivos físicos corresponde a la revisión final.

## Publicación con autorización

El repositorio usa `angular-cli-ghpages`. Verifica en la configuración de Pages que la rama fuente sea `gh-pages` y que el dominio siga siendo `institutogabrielaresti.edu.mx`. Tras revisar la compilación y aprobar la publicación, usa el comando siguiente desde el repositorio.

```powershell
npm run build -- --configuration production
npx --no-install ng deploy --no-build --dir=dist/colegio-web/browser --branch=gh-pages --cname=institutogabrielaresti.edu.mx --no-notfound
```

`--no-notfound` preserva el 404 propio incluido en el artefacto. El comando de publicación implica cambios remotos y queda reservado al responsable. Esta fase no ejecutó despliegue.

## Criterios de aceptación

- Compilación de producción y pruebas locales aprobadas.
- Navegación directa y por enlaces, descarga de recursos y ausencia de desbordamiento en la matriz medida.
- Calendario compacto usable con ratón, teclado y toque, y noticias actualizables desde Google Sheets.
- Contacto validado mediante simulación, con confirmación de configuración institucional antes de publicar.
- Credenciales históricas gestionadas, autorizaciones de imágenes revisadas y fuente editorial y EmailJS confirmados por sus responsables.
