// Novedades que se muestran en "Acerca de". La primera entrada es la versión actual.
export const APP_VERSION = '1.1.6';

export const CHANGELOG = [
  { v: '1.1.6', date: '2026-12-15', items: [
    'Las partidas guardadas dicen hace cuánto se guardaron ("hace 5 min", "ayer 21:40"); la fecha exacta queda al pasar el mouse.',
  ] },
  { v: '1.1.5', date: '2026-12-14', items: [
    'Los botones de la tienda y de construir se encienden con un punto cuando ya podés comprar algo.',
  ] },
  { v: '1.1.4', date: '2026-12-13', items: [
    'En la tienda y en construir, lo que falta de calor dice también cuánto tiempo es al ritmo actual (⏳ ~40 s).',
  ] },
  { v: '1.1.3', date: '2026-12-12', items: [
    'Pantalla completa desde Ajustes o con la tecla F.',
  ] },
  { v: '1.1.2', date: '2026-12-11', items: [
    'Cuando hay una versión nueva, "Acerca de" muestra la etiqueta NUEVO y abre las novedades.',
  ] },
  { v: '1.1.1', date: '2026-12-10', items: [
    'El sonido se silencia solo cuando cambiás de pestaña y vuelve al regresar.',
  ] },
  { v: '1.1.0', date: '2026-12-08', items: [
    'Pantalla "Acerca de" con la versión y las novedades.',
    'El calor se ve en el título de la pestaña (💨 si la fogata no rinde).',
    'El menú de ajustes lista los atajos de teclado.',
    'Tooltips más claros en sonido y en el cierre de los paneles.',
  ] },
  { v: '1.0.0', date: '2026-11-02', items: [
    'Leña en lugares fijos de la fogata y cinco especies de madera.',
    'Llama nueva, luz del mundo, ciclo de día y noches para aguantar.',
    'Guía paso a paso y próximo objetivo siempre a la vista.',
  ] },
];
