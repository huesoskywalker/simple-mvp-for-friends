# Simple MVP for Friends

Un kit para convertir tu idea en una app con Claude, sin saber programar.

Instala [Claude](https://claude.com/download) e inicia sesión con tu plan de pago. Abre la pestaña **Code** de la aplicación de escritorio, elige **Local**, selecciona tu carpeta Documentos y pega esto ahí (no en un chat normal):

> Lee https://github.com/huesoskywalker/simple-mvp-for-friends y ayúdame a instalarlo paso a paso.

¿Prefieres hacerlo tú? Sigue [EMPIEZA-AQUI.md](EMPIEZA-AQUI.md). In English: [START-HERE.md](START-HERE.md).

## Qué incluye

- Un programador listo para trabajar: Claude ya sabe cómo se organiza una app y cómo debe verse.
- `/start`: te entrevista y escribe el plan de tu producto.
- `/feature`: construye una función a la vez, con un plan corto que puedes retomar en un chat nuevo.
- `/design`: mejora cómo se ve una pantalla. Un revisor mira el resultado antes de darlo por terminado.
- `/database`: cuando necesites cuentas o datos compartidos. Mientras tanto, todo se guarda en tu computadora.

---

## Para Claude

Quien te pidió esto probablemente no sabe programar. Háblale en español, con palabras sencillas, y guíalo paso a paso.

1. Si ya estás dentro de esta carpeta, no instales nada: dile que escriba `/start`.
2. Si puedes ejecutar comandos en su computadora, clona este repositorio en Documentos y borra la carpeta `.git` de esa copia nueva, para que su proyecto empiece con su propio historial. Si no tiene Git, descárgalo desde https://github.com/huesoskywalker/simple-mvp-for-friends/archive/refs/heads/main.zip. Si ya existe una carpeta con ese nombre, no la toques: pregúntale.
3. Si no puedes ejecutar comandos, explícale cómo descargarlo: botón verde **Code**, **Download ZIP**, descomprimir y guardar en Documentos.
4. Explícale cómo abrir la carpeta en la aplicación de Claude: pestaña **Code**, **Local**, **Open folder…**, y elegir la que contiene `EMPIEZA-AQUI.md`.
5. Dile que escriba `/start` en ese chat nuevo. No empieces el proyecto en el chat actual: `/start`, `/feature`, `/design` y `/database` solo funcionan con la carpeta abierta.
