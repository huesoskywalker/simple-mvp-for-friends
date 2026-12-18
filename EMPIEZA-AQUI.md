# Empieza aquí

Esta carpeta convierte a Claude en tu programador. Tú describes lo que quieres con tus palabras y Claude lo construye. No necesitas saber programar.

## Preparación (una sola vez)

1. Guarda esta carpeta completa en un lugar fácil de encontrar, como Documentos. No separes lo que hay dentro: contiene una carpeta oculta, `.claude`, que Claude necesita. Los demás archivos son el código de la aplicación y no hace falta que los abras.
2. Instala la aplicación de escritorio de Claude desde https://claude.com/download e inicia sesión con tu plan de pago (el de 20 dólares es suficiente).
3. Abre la pestaña **Code**. Elige **Local**, luego **Open folder…** (abrir carpeta) y selecciona esta carpeta. Si te pregunta si confías en ella, di que sí.
4. Escribe `/start` y responde las preguntas.

Puede que Claude te pida instalar uno o dos programas gratuitos. Te dirá exactamente dónde hacer clic.

## En el día a día

Los comandos están en inglés, pero todo lo demás lo puedes escribir en español.

| Quieres | Escribe |
|---|---|
| Empezar el proyecto | `/start` |
| Agregar o cambiar algo | `/feature` y lo que quieres, por ejemplo `/feature que se puedan guardar favoritos` |
| Mejorar cómo se ve una pantalla | `/design` y lo que no te convence, por ejemplo `/design la página de inicio se ve muy cargada` |
| Que otras personas tengan su cuenta, o usarla desde varios aparatos | `/database` |
| Ver la aplicación | "abre la aplicación" |
| Arreglar un problema | Cuenta qué hiciste, qué esperabas y qué pasó. Una captura de pantalla ayuda. |
| Volver atrás | "deshaz el último cambio" |

## Cómo aprovechar el plan de 20 dólares

- Tu plan tiene un límite de uso que se renueva cada cierto tiempo. Si llegas al límite, espera a que se renueve. Tu trabajo queda guardado en tu computadora.
- Pide una cosa a la vez.
- Abre un chat nuevo para cada función. Claude relee todo el chat con cada mensaje, así que los chats largos gastan tu límite más rápido. No perderá el hilo: el plan está en `PRODUCT.md` y en `plans`.
- Elige **Sonnet** en el menú de modelos para el trabajo diario. Cambia a **Opus** cuando algo sea difícil o Sonnet se trabe.

## Conviene saber

- Claude puede editar los archivos de esta carpeta y ejecutar la aplicación sin preguntarte cada vez. Para otras cosas, como instalar algo nuevo, te pide permiso. Si no entiendes lo que te pide, pregúntale "¿qué hace esto?" antes de aceptar.
- Lo que escribas en la aplicación se guarda en la carpeta `data` de tu computadora. Nadie más lo verá, y si borras esa carpeta se pierde. Para que otras personas tengan su cuenta o la uses desde varios aparatos, escribe `/database`.
- Cada función tiene un plan corto en la carpeta `plans`. Si un chat se corta, abre uno nuevo y escribe `/feature` para continuar donde quedó.
- Nunca pegues contraseñas ni claves secretas en el chat.
