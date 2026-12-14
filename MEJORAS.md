# Mejoras

- 2026-12-03: el calor actual se muestra en el título de la pestaña (🔥 1.2K · Fogata Master), para seguir la partida desde otra pestaña sin volver al juego.
- 2026-12-04: el botón de sonido ahora dice qué va a hacer ("Activar sonido" / "Silenciar") y expone aria-pressed, en vez de un tooltip fijo que no cambiaba con el estado.
- 2026-12-05: el contador de fósforos del HUD usa singular cuando queda uno ("1 fósforo"), en vez de "1 fósforos".
- 2026-12-06: el menú de Ajustes lista los atajos de teclado (B, S, C, A, M, Esc), que antes no se podían descubrir; se oculta en pantallas chicas/touch.
- 2026-12-07: el botón ✕ de los paneles (tienda, construir, cenizas) ahora tiene tooltip "Cerrar (Esc)", coherente con los demás botones que muestran su atajo.
- 2026-12-08: la pantalla "Créditos" pasa a ser "Acerca de" (también accesible desde la pausa), con la versión (v1.1.0), el crédito a Tiniebla Studio y un changelog desplegable de novedades (js/data/changelog.js), para cumplir la regla de que todas las apps tengan acerca de, estudio y changelog.
- 2026-12-09: el título de la pestaña muestra 💨 en vez de 🔥 cuando la fogata no está dando calor, para enterarse desde otra pestaña de que hay que volver a prenderla.
- 2026-12-10: el audio se suspende cuando la pestaña queda oculta y se reanuda al volver (v1.1.1), para que la fogata no siga sonando de fondo mientras se trabaja en otra pestaña.
- 2026-12-11: el botón "Acerca de" muestra una etiqueta NUEVO (y "Novedades de la vX") cuando la versión cambió desde la última vez que el jugador lo abrió, y al entrar el changelog arranca desplegado (v1.1.2). Así las novedades se descubren sin tener que ir a buscarlas; a un jugador nuevo no se le marca.
- 2026-12-12: opción "Pantalla completa" en Ajustes y atajo F (v1.1.3), listado en los atajos y en el changelog. El juego no tenía forma de ocupar toda la pantalla, lo que más se nota en celulares Android y en notebooks; la fila se oculta donde el navegador no lo permite (iPhone).
- 2026-12-13: en la tienda y en construir, el aviso "faltan 120 🔥" suma cuánto tiempo es al ritmo de calor actual ("· ⏳ ~40 s", "~3 min", "~1 h 20 min") (v1.1.4, en el changelog). Antes había que hacer la cuenta a ojo para decidir si esperar o comprar otra cosa; no se muestra si la fogata no rinde o si faltaría más de un día.
- 2026-12-14: los botones Mercachifle y Construir muestran un puntito encendido cuando hay al menos una compra disponible, y el tooltip dice cuántas ("hay 3 cosas para comprar") (v1.1.5, en el changelog). Antes había que abrir los paneles para enterarse de si ya alcanzaba el calor; el "nuevo" solo avisaba de ítems recién aparecidos, no de que se pudieran pagar.
