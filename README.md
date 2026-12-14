# AClient // Recreación con Anime.js v4

Recreación independiente de la landing page oficial de **AClient** (`agusclient.github.io`), construida desde cero como repositorio separado y animada íntegramente con **Anime.js v4.5.0** siguiendo la guía de [`BowTiedSwan/animejs-skills`](https://github.com/BowTiedSwan/animejs-skills).

> El repositorio original (`AgusClient/agusclient.github.io`) permanece intacto; esta versión reemplaza la escena Three.js y los bucles `requestAnimationFrame` manuales por coreografías declarativas de Anime.js v4.

## Cómo ejecutar localmente

```bash
python -m http.server 8765 --directory d:\agente\aclient-animejs
```

Luego abrí `http://localhost:8765` en tu navegador.

## APIs de Anime.js v4 utilizadas

| Módulo / Sección | API de Anime.js v4 | Uso |
|---|---|---|
| Global / Media Queries | `createScope`, `engine` | Respuesta a `prefers-reduced-motion`, `(pointer: fine)` y pausa al ocultar pestaña |
| Hero Entrada & H1 | `createTimeline`, `splitText`, `stagger` | Coreografía escalonada de header, badge, caracteres del H1 (compatible con i18n) y contadores HUD |
| Escena Cinética Hero | `createDrawable`, `createMotionPath`, `morphTo`, `createDraggable`, `createSpring` | Anillos dibujados en vivo, nodos orbitales sobre trayectorias SVG, núcleo morfeable y medallón arrastrable con retorno elástico |
| Scroll Progress & Parallax | `onScroll` | Barra de progreso superior sincronizada (`sync: true`), parallax de orbes/tarjetas y reveals por sección |
| Puntero & Bento 3D | `createAnimatable` | Cursor magnético, spotlight, inclinación 3D del stage hero y tilt de tarjetas `.bento-card` |
| Marquee & Sound Lab | `animate`, `createTimer` | Marquee con `playbackRate` dinámico al hover, onda armónica sincronizada y transición suave entre los 8 motores Fast Input |
| Hotspots & FAQ | `createTimeline`, `animate` | Apertura/cierre animado de tooltips en Race Stats y acordeones de altura fluida en Preguntas Frecuentes |

## Estructura

```text
aclient-animejs/
├── index.html
├── css/style.css
├── assets/images/
└── js/
    ├── vendor/anime.umd.min.js   # Anime.js v4.5.0
    ├── animations.js             # Coreografía Anime.js v4
    ├── audio.js                  # Síntesis Web Audio para Fast Input
    ├── i18n.js                   # Soporte ES / PT / EN / RU / DE
    └── main.js                   # Interacciones, temas, lab y reloj
```
