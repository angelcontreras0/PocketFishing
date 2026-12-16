# Pocket Fishing

[Jugar en el navegador](https://angelcontreras0.github.io/PocketFishing/)

Un juego de pesca para ratos libres en el Lago Trébol. Funciona en computadora y teléfono. Para jugar en local, abre `index.html` o sirve este directorio con cualquier servidor de archivos estáticos.

## En el muelle

1. Mantén el botón de lanzamiento o la barra espaciadora. Suelta en la franja dorada para conseguir una bonificación. Un toque rápido lanza al centro del lago.
2. Cuando la boya se hunda y aparezca la exclamación, vuelve a pulsar.
3. Mantén para recoger y suelta cuando el pez tire. Llena la barra azul antes de que el sedal se rompa. Puedes activar el modo relajado en Ajustes.
4. Guarda la captura, véndela o devuélvela al agua por experiencia. Si cambias de pestaña durante la pesca, la partida se pausa. Esc abre la pausa o cierra la ventana activa.

## Progreso

El diario incluye 12 especies, pistas sobre sus hábitats y récords de peso. Cambia el cebo y la distancia del lance para encontrar peces distintos. Pulsa el nombre del lago para alternar entre día y noche. La tienda vende equipo y cebos permanentes. Los retos ofrecen monedas extra.

El progreso se guarda en el navegador en `pocketFishing.v2`. Si aún no existe, se importa la partida anterior de GitHub Pages desde `pocketFishing.v1` sin borrar ese registro. Las capturas antiguas conservan su valor base y no cuentan para récords de peso. Los datos no se sincronizan entre dispositivos.

## Archivos

- `game.js` gestiona la partida, los controles, el audio, los menús y el guardado.
- `lake.js` dibuja el agua, el sedal y los movimientos de la caña.
- `sprites.js` contiene las ilustraciones vectoriales de los pescadores y la interfaz.
- `art/` contiene el escenario, las capturas y la tipografía Nunito con su licencia OFL.

No se requieren bibliotecas externas ni un proceso de compilación.
