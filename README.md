# cincoELES.dev

Página de juegos diarios de cincoELES.dev, hecha en Llavallol.

- `index.html`: la página principal con los cinco juegos.
- `juegos/`: cada juego en su carpeta (Bajamar, Mochilero, A Ojo, Zombitipeo y Un Día Tranqui).
- `intro/`: la intro del farol que se abre al tocar "Hecho en Llavallol".

Es un sitio estático: no necesita compilar nada. En Vercel, importá el repo con el preset "Other" y sin comando de build.

## Ranking compartido (Upstash Redis)

Fuera de claude.ai, los rankings de Bajamar, Mochilero y Un Día Tranqui se guardan en Upstash Redis a través de `api/cinco-db.js`, que Vercel publica sola como función. Los jugadores reales siempre aparecen arriba de los jugadores inventados que completan la tabla.

1. En Vercel, entrá al proyecto › **Storage** › **Create Database** (o **Marketplace**) › **Upstash** › **Redis**, creala y conectala a este proyecto.
2. Eso agrega las variables `KV_REST_API_URL` y `KV_REST_API_TOKEN` (o `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`, con o sin prefijo). La función las encuentra sola: no hay que copiarlas a mano.
3. Volvé a publicar (Deployments › Redeploy) para que la función las tome.

Sin esa base conectada, los juegos funcionan igual y el ranking simplemente no aparece.
