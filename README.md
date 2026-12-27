# cincoELES.dev

Página de juegos diarios de cincoELES.dev, hecha en Llavallol.

- `index.html`: la página principal con todos los juegos.
- `juegos/`: cada juego en su carpeta (Bajamar, Mochilero, A Ojo, Zombitipeo, Un Día Tranqui, Ladrillito, Misiones del Sol, Agarrá el Micrófono y Vestigio). Agarrá el Micrófono está oculto: sigue en su carpeta, sin tarjeta en la portada.
- `intro/`: la intro del farol que se abre al tocar "Hecho en Llavallol".

Es un sitio estático: no necesita compilar nada. En Vercel, importá el repo con el preset "Other" y sin comando de build.

## Ranking compartido (Upstash Redis)

Fuera de claude.ai, los rankings de Bajamar, Mochilero y Un Día Tranqui se guardan en Upstash Redis a través de `api/cinco-db.js`, que Vercel publica sola como función. Los jugadores reales siempre aparecen arriba de los jugadores inventados que completan la tabla.

1. En Vercel, entrá al proyecto › **Storage** › **Create Database** (o **Marketplace**) › **Upstash** › **Redis**, creala y conectala a este proyecto.
2. Eso agrega las variables `KV_REST_API_URL` y `KV_REST_API_TOKEN` (o `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`, con o sin prefijo). La función las encuentra sola: no hay que copiarlas a mano.
3. Volvé a publicar (Deployments › Redeploy) para que la función las tome.

Sin esa base conectada, los juegos funcionan igual y el ranking simplemente no aparece.

## App para celular (PWA)

- `manifest.webmanifest`, `sw.js` y `img/icon-*.png` hacen que el sitio se pueda instalar como app (ícono 5Ls, pantalla completa).
- `app/instalar.js` (cargado en la portada) muestra el aviso "BAJÁ LA APP" en cada visita desde el celular:
  en Android, botón INSTALAR; en iPhone, cómo hacerlo con Compartir › Agregar a inicio.
- No aparece en la compu ni dentro de la app ya instalada. Para verlo desde la compu: `/?instalar=1`.
- Hace falta HTTPS (Vercel ya lo tiene).

## Avisos de actualización

- La app instalada ofrece activar las notificaciones (`app/avisos.js`). Quien acepta recibe un aviso cuando se publica una versión nueva, aunque la app esté cerrada.
- `api/avisos.js` compara los juegos publicados con los anteriores, arma el texto ("Se actualizaron Zombitipeo y Ladrillito.") y manda el aviso una sola vez por versión.
  Se dispara con la primera visita a la portada después del redeploy, o con el cron diario de `vercel.json` (18 hs de Argentina).
- Usa el mismo Upstash que los rankings. Las claves se crean solas y quedan ahí. No borrar `avisos:claves`: habría que volver a activar los avisos.
- Para ver el cartel desde la compu: `/?avisos=1`.

## Número de versión en las cartas

El número que muestra cada carta de la portada tiene que ser el mismo que muestra el juego adentro (en Vestigio, el de su historial y el de `juegos/vestigio/pc/latest.json`). No llevar una numeración aparte.

## Códigos del footer

"CÓDIGOS" abre un cuadro donde cada código abre una página del sitio que no tiene tarjeta en la portada. La lista está en `CODIGOS`, en `index.html`. El repo es público: un código esconde un link, no lo protege.

Bolita roja en "CÓDIGOS": aparece cuando `depto/version.txt` cambió desde la última visita, y solo en los navegadores que ya entraron con el código. Al actualizar `depto/`, cambiar ese archivo y `V` en `depto/guardado.js` (los dos con el mismo valor).
