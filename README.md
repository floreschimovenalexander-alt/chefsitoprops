# Chefsito Props

Creado por Alexander Flores.

App web de picks de básquet que se instala desde un enlace. Solo para mayores de 18 años.

- `index.html`, `sw.js`, `manifest.webmanifest`, `iconos/`: la app.
- `datos/`: lo que lee la app. Lo escribe el robot; no hace falta tocarlo.
- `manual/AAAA-MM-DD.json`: picks elegidos a mano. Mandan sobre los automáticos de ese día.
- `robot/robot.mjs`: baja los partidos de ESPN, calcula las probabilidades, elige los picks automáticos y califica los del día anterior.
- `.github/workflows/datos.yml`: corre el robot varias veces al día y publica el sitio.

Para probar el robot: `node robot/robot.mjs` (Node 20 o más nuevo).
