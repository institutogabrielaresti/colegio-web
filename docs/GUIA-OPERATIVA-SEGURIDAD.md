# Guía operativa de seguridad

El 2 de diciembre de 2026, una comprobación de lectura confirmó que el JavaScript servido por el sitio público conserva el token histórico de GitHub. El candidato local ya retiró la escritura desde el navegador. El estado de la credencial y de la URL privada de iCalendar requiere confirmación de sus titulares.

## 1. Revocar el token histórico de GitHub

1. Inicia sesión con la cuenta que emitió el token. Abre **Settings → Developer settings → Personal access tokens** y revisa las secciones de tokens clásicos y fine-grained.
2. Identifícalo por propietario, nombre, fecha y permisos. Revoca o elimina el token afectado en la cuenta titular. El propietario de la organización también puede revocar el acceso de un token fine-grained a la organización. Si GitHub lo revocó automáticamente, verifica el registro de seguridad y registra el estado.
3. Revisa el registro de seguridad, las alertas de secret scanning, las ejecuciones de Actions y los cambios de `main` y `gh-pages` durante la ventana de exposición. Escala al propietario si detectas actividad inesperada.
4. Registra responsable, fecha, alcance y estado de la revocación sin incluir el valor. La publicación editorial del candidato se gestiona en Google Sheets. El workflow interno usa el token automático de Actions.

[Revocación de credenciales de GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/revoking-your-credentials) · [Respuesta a una filtración](https://docs.github.com/en/code-security/tutorials/remediate-leaked-secrets/remediating-a-leaked-secret)

## 2. Rotar la URL privada de Google Calendar

1. En la cuenta propietaria, abre Google Calendar desde un navegador de escritorio. Ve a **Configuración → Configuración de mis calendarios → calendario institucional → Integrar calendario**.
2. En la dirección secreta en formato iCal, elige **Restablecer**. Identifica los consumidores autorizados que dependían de la URL anterior y coordina la actualización. Si la opción no aparece, solicita intervención del administrador de Workspace.
3. Copia la nueva URL directamente al gestor institucional o al formulario de secretos de GitHub. Mantén el valor fuera de repositorios, chats, capturas, tickets y registros.

[Dirección secreta de Google Calendar](https://support.google.com/calendar/answer/37648)

## 3. Configurar GitHub Actions

1. Con permisos administrativos en el repositorio, abre **Settings → Secrets and variables → Actions → Secrets → New repository secret**.
2. Nombra el secreto `GOOGLE_CALENDAR_ICS_URL` y guarda la URL rotada como valor. El workflow lo entrega por entorno al paso que ejecuta `npm run sync-calendar`.
3. Tras aprobar la integración remota, revisa los permisos de rama y ejecuta **Actualizar calendario** únicamente en la rama autorizada. Una ejecución válida puede hacer commit y push del JSON.
4. Confirma el éxito mediante el estado del job y el diff de `src/assets/eventos.json`. Ante un error, verifica el secreto y el acceso al calendario en las consolas correspondientes. La ejecución local sin el secreto comprobó que el script termina con código 1 y deja el JSON intacto.

[Secretos de GitHub Actions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)

## 4. Revisar la configuración de EmailJS

1. Desde el dashboard institucional, verifica en **Email Services** que el servicio integrado pertenece a la cuenta y proveedor esperados. En **Email Templates**, confirma la plantilla, el destinatario y los nombres de las variables del formulario.
2. Abre **Domains** y, si el plan permite lista de orígenes, comprueba que figure `https://institutogabrielaresti.edu.mx`. Agrega otros orígenes solo si el sitio se sirve efectivamente desde ellos. Especifica esquema, host y puerto para entornos autorizados que lo requieran. Si el plan no muestra el control, documenta la limitación.
3. Confirma en la cuenta que el identificador del frontend es la clave pública. Mantén credenciales privadas en sus consolas. Para esta validación usa la interceptación local del POST y las dos respuestas simuladas. Evita el botón de envío de pruebas del proveedor durante esta fase.

[Orígenes permitidos en EmailJS](https://www.emailjs.com/docs/faq/can-i-add-my-domain-to-allowlist/) · [Servicios de correo](https://www.emailjs.com/docs/user-guide/connecting-email-services/)

## 5. Revisar historial y versión publicada

1. Después de revocar y rotar, revisa alertas de seguridad y el historial accesible de todas las ramas, en especial `main` y `gh-pages`. El script histórico de sincronización y la antigua página administrativa son las ubicaciones conocidas. Registra solo rutas, referencias y estados.
2. En **Settings → Pages** y el historial de despliegues, identifica la rama y versión que sirven el dominio institucional. Inspecciona de solo lectura el HTML y los JS enlazados para confirmar si siguen sirviendo la implementación antigua. Repite la revisión después de una publicación autorizada. El reemplazo del artefacto publicado por sí solo no resuelve copias en historial, cachés o clones.
3. Si la institución decide retirar los datos del historial o coordinar la eliminación de copias, acuerda primero alcance, impacto en clones y ramas, responsables y autorización. Esta fase solo documenta ese procedimiento.
