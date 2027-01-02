# Pruebas de Escenas

Conjunto de “Escenas” predefinidas para verificar si un cambio en el código de “socorro” alteró su comportamiento. Cada “Escena” se ejecuta con el azar y el reloj fijos, y el resultado (posiciones, velocidades, estilos, orden de representación y exportación) se compara con una referencia guardada en la carpeta `referencias`. No es necesario hacer el *build*, porque se utiliza directamente el código de `src`.

Los comandos se ejecutan desde la carpeta de “socorro”. Los nombres de las escenas son los de la tabla de más abajo.

## Ejecutar todas las pruebas

```sh
$ npm run pruebas
```

Por cada escena se muestra `✓` si dio lo mismo que su referencia o `✗` si cambió. En ese caso, se indica en qué cuadro y en qué dato, con el valor esperado y el obtenido:

```
✗ velocidad-compartida
    resumen: cuadro 10, x 617.023 → 618.51, y 54.77 → 54.898
```

El “resumen” suma los datos de todos los actores cada 10 cuadros, el “detalle” muestra los primeros 20 actores en cuatro momentos y la “exportación” es la definición de la escena en JSON.

## Ejecutar una prueba en particular

Después de `--` se escribe el nombre de la escena, o de varias separadas por espacios:

```sh
$ npm run pruebas -- influjo
$ npm run pruebas -- influjo circularia
```

## Ver las escenas en el navegador

```sh
$ npm run pruebas:ver
```

Luego se abre `http://127.0.0.1:4300` y se elige la escena en el menú. También se puede ir directo a una con su nombre, por ejemplo `http://127.0.0.1:4300/#influjo`. Después de modificar el código alcanza con recargar la página. Para terminar se presiona `Ctrl+C` en la terminal. Si el puerto está ocupado, se puede usar otro con `PUERTO=4301 npm run pruebas:ver`.

## Aceptar un cambio y reescribir la referencia

Si una escena cambió y el cambio es el buscado, se reescribe su referencia. Desde ese momento, el nuevo resultado pasa a ser el correcto:

```sh
$ npm run pruebas:actualizar -- influjo      # Sólo la escena indicada (o varias)
$ npm run pruebas:actualizar                 # Todas las escenas
```

Conviene actualizar sólo las escenas que se esperaba que cambiaran y revisar la diferencia antes del *commit*, en el IDE o con `git diff pruebas/referencias`. Si el cambio no era el buscado, no se actualiza nada: se corrige el código y se vuelven a ejecutar las pruebas.

> **Nota**: La comparación no utiliza la librería **p5js** sino un reemplazo que anota las llamadas sin dibujar. Por lo tanto, no detecta lo que depende de **p5js** o de Three.js, como los *shaders*, las texturas o el *canvas*. Para eso están las mismas escenas en el navegador.

# Las Escenas

Las capturas son sólo una ayuda para reconocer cada “Escena”. En el navegador el azar no está fijo, así que lo que se ve no es idéntico.

| Escena | Qué verifica |
| --- | --- |
| **circularia**<br><img src="capturas/circularia.jpg" alt="Captura de circularia" width="240"> | Tres niveles de repartos con un corifeo dentro de un subreparto. Usa gradientes y los métodos `dist`, `lapso`, `ciclo` y `contraciclo`, y los actores cumplen su duración máxima y vuelven a entrar. |
| **dos-corifeos**<br><img src="capturas/dos-corifeos.jpg" alt="Captura de dos-corifeos" width="240"> | Dos repartos y dos corifeos al mismo nivel, sin anidar. Verifica la influencia combinada y los valores calculados con `Variable`. |
| **tres-niveles**<br><img src="capturas/tres-niveles.jpg" alt="Captura de tres-niveles" width="240"> | Tres niveles de repartos, con cientos de actores a la vez. El subreparto intermedio se renueva cada 4,7 segundos. |
| **irradiacion**<br><img src="capturas/irradiacion.jpg" alt="Captura de irradiacion" width="240"> | Un solo reparto de hasta 360 actores que salen del centro. El color y el grandor dependen de la distancia. Copia de la escena de “enseres”. |
| **influjo**<br><img src="capturas/influjo.jpg" alt="Captura de influjo" width="240"> | Un corifeo atrae y otro aleja a los actores de un reparto, unidos por líneas al representador `circularia`. Copia de la escena de “enseres”. |
| **metaactores**<br><img src="capturas/metaactores.jpg" alt="Captura de metaactores" width="240"> | Actores definidos dentro de subrepartos, que deben aparecer en cada copia: el rojo en el segundo nivel, el verde en el tercero y el amarillo con un reparto propio. El violeta está suelto en la escena. |
| **reparto-en-vivo**<br><img src="capturas/reparto-en-vivo.jpg" alt="Captura de reparto-en-vivo" width="240"> | Cambios sobre una escena en marcha. Los actores rojos pertenecen a un reparto que, en el cuadro 100, pasa a estar dentro de otro: deben continuar su camino. |
| **velocidad-compartida**<br><img src="capturas/velocidad-compartida.jpg" alt="Captura de velocidad-compartida" width="240"> | Dos actores definidos con el mismo `Vector` de velocidad. En el cuadro 100 el `Vector` se modifica desde afuera y ambos cambian de rumbo. |
| **ruido**<br><img src="capturas/ruido.jpg" alt="Captura de ruido" width="240"> | Valores distorsionados con ruido. El reparto celeste se desplaza según un `Vector` fijo con ruido y no debe alejarse de su lugar. El actor amarillo define `ruidoVelocidad` sin `ruidoEscala`, y el rojo define las dos. |
| **marea**<br><img src="capturas/marea.jpg" alt="Captura de marea" width="240"> | *Shader* de pantalla completa con Three.js. No tiene actores para comparar, así que sólo se ve en el navegador. Copia de la escena de “enseres”. |

# Cómo añadir una Escena

1. Guardar la definición en la carpeta `escenas`, como un archivo JSON o como un módulo que exporta una función igual a la que recibe `alComenzar`.
2. Incluirla en la lista de `escenas.js`, con sus medidas y la cantidad de cuadros.
3. Crear su referencia con `npm run pruebas:actualizar -- nombre`.
4. Verla con `npm run pruebas:ver`, guardar una captura en la carpeta `capturas` (de unos 480 píxeles de ancho, para que sea liviana) y sumarla a la tabla de arriba.

Las definiciones existentes no se modifican: si cambiaran, su referencia dejaría de servir para comparar.
