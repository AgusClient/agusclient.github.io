/**
 * Internationalization (i18n) Engine for AClient Landing Page
 * Supported Languages: Español (es), Português (pt), English (en), Русский (ru), Deutsch (de)
 * Auto-detects browser language on first visit; defaults to English (en) if unsupported.
 */

const translations = {
  es: {
    // Meta
    "meta.title": "AClient — Cliente Competitivo para DDNet · Fast Input aXv3",
    "meta.description": "AClient: cliente competitivo open source para DDNet y KoG con 10 motores Fast Input (aXv3 + PCHIP), Team Voice Chat, Music Share, Perfiles y Auto-Updater.",

    // Nav
    "nav.configs": "Configs Players",
    "nav.modtools": "Mod Tools",
    "nav.gameskin": "GameSkin & Glow",
    "nav.philosophy": "Visión",
    "nav.profiles": "Perfiles",
    "nav.updater": "Auto-Updater",
    "nav.anatomy": "Race Stats",
    "nav.ecosystem": "Audio & HUD",
    "nav.sound_lab": "Fast Input",
    "nav.gallery": "Galería",
    "nav.specs": "Módulos",
    "nav.credits": "Créditos",
    "nav.download": "Download",

    // Preloader
    "preloader.status": "CARGANDO CLIENTE",

    // Hero
    "hero.badge": "ACLIENT v2.9 // CÓDIGO ABIERTO · CLIENTE COMPETITIVO PARA DDNET",
    "hero.title1": "MENOS LATENCIA.",
    "hero.title2": "MÁS PRECISIÓN.",
    "hero.desc": "AClient lleva DDNet al siguiente nivel: 10 motores Fast Input (incl. aXv3) + Snap Tap, Team Voice Chat, Group Music Share, Race Stats en vivo, Editor de HUD, FPS Booster O(1) y GameSkins compartidas en la nube.",
    "hero.theme_label": "TEMA DE LA WEB:",
    "hero.btn_racestats": "Ver Race Stats",
    "hero.btn_github": "Código Abierto en GitHub",
    "hero.btn_kofi": "Donar en Ko-fi",
    "hero.btn_discord": "Comunidad Discord",
    "hero.hint_rotate": "Girar en 360°",
    "hero.hud1_label": "Fast Input",
    "hero.hud1_unit": "motores",
    "hero.hud1_sub": "aXv3, aXv2, aX30, AClient, Fast, Mejor, Saiko, Delta, F y Cloud",
    "hero.hud2_label": "Audio Social",
    "hero.hud2_unit": "+ Opus",
    "hero.hud2_sub": "Team Voice Chat y Group Music Share en tiempo real",
    "hero.hud3_label": "Race Stats",
    "hero.hud3_unit": "criterios",
    "hero.hud3_sub": "Ranking estilo F1, Packet Loss HUD y Keystrokes O(1)",
    "hero.hud4_label": "Arquitectura",
    "hero.hud4_unit": "C++20 / Rust",
    "hero.hud4_sub": "FPS Booster, config ac_ aislada y actualizador en 1 clic",

    // Themes
    "theme.default": "Violeta // 01",
    "theme.fuchsia": "Fucsia // 02",
    "theme.azure": "Cian // 03",
    "theme.gold": "Dorado // 04",

    // Marquee
    "marquee.voice": "TEAM VOICE CHAT",
    "marquee.racestats": "RACE STATS EN VIVO",
    "marquee.fps": "FPS BOOSTER O(1)",
    "marquee.editor": "EDITOR DE ASSETS",
    "marquee.profiles": "PERFILES DDNET + KOG",

    // Mod Tools
    "mod.eyebrow": "Mod Tools",
    "mod.title": "MODERACIÓN SIN FRICCIÓN",
    "mod.desc": "Herramientas para moderadores integradas en el cliente: acciones rápidas sobre cualquier jugador y presets listos para sancionar.",
    "mod.card1_title": "Menú de jugador",
    "mod.card1_sub": "Clic en un jugador y actuás al instante",
    "mod.card1_li1": "Asistir, copiar skin y abrir su perfil en DDNet, DDNet Web o KoG Web",
    "mod.card1_li2": "Sección de moderación con <strong>Mutear ID</strong>, <strong>Kickear</strong> y <strong>Banear</strong>",
    "mod.card1_li3": "Todo desde el mismo menú, sin escribir comandos",
    "mod.card2_title": "Pestaña Mod",
    "mod.card2_sub": "Presets editables para cada sanción",
    "mod.card2_li1": "Grabación automática de una demo de 3 minutos al sancionar (kick o ban)",
    "mod.card2_li2": "Presets de <strong>Kick</strong>, <strong>Mute</strong> (duraciones y razones) y <strong>Ban</strong> (duraciones en minutos y razones)",
    "mod.card2_li3": "Opción para moderar a tu Dummy (modo pruebas) y acceso directo al canal de Discord",
    "mod.card2_li4": "Restablecer valores por defecto con un clic",

    // GameSkin Others
    "gameskin.eyebrow": "Innovación y Estética Visual",
    "gameskin.title": "ASSETS COMPARTIDOS Y HOOK GLOW",
    "gameskin.lead": "Históricamente en Teeworlds y DDNet, las armas, ganchos y entities fueron siempre texturas locales estáticas. <span class=\"highlight\">AClient es el primer cliente en la historia del juego en implementar GameSkins Compartidas y Entities Remotas</span> en tiempo real, sumando además efectos como Hook Glow.",
    "gameskin.chip1": "Pionero en DDNet / Teeworlds",
    "gameskin.chip2": "GameSkins en la Nube",
    "gameskin.chip3": "Entities Remotas en Vivo",
    "gameskin.chip4": "Hook Glow Dinámico",
    "gameskin.f1_badge": "Creación e Innovación de AClient",
    "gameskin.f1_title": "GameSkins Compartidas (GameSkinOthers)",
    "gameskin.f1_desc": "Donde antes todos los jugadores compartían obligatoriamente la misma textura local, AClient introdujo la sincronización en la nube: cada tee muestra sus propias armas, gancho y martillo personalizados en la partida, con descarga automática en caliente.",
    "gameskin.f2_badge": "Primer Cliente en Implementarlo",
    "gameskin.f2_title": "Entities Remotas y Dinámicas",
    "gameskin.f2_desc": "Sincronización de capas de entities entre jugadores en tiempo real. Permite que las entities y tiles reaccionen de forma interactiva y compartida según el hook y las acciones de cada tee en el servidor.",
    "gameskin.f3_badge": "Efecto Visual Competitivo",
    "gameskin.f3_title": "Hook Glow Personalizable",
    "gameskin.f3_desc": "Resplandor luminoso y halo dinámico en el trazado del gancho. Optimiza el seguimiento visual de hooks rápidos en carreras y situaciones de rescate con paleta de colores y brillo ajustables.",
    "gameskin.caption_title": "Sincronización en Tiempo Real",
    "gameskin.caption_sub": "Visualizá las skins y assets de cada jugador conectado a AClient",

    // Vision
    "vision.eyebrow": "Por qué AClient",
    "vision.title": "HECHO PARA QUIEN JUEGA EN SERIO",
    "vision.lead": "Un cliente construido sobre DDNet y TClient que <span class=\"highlight\">pone los datos y el control en tus manos</span>: input, estadísticas, práctica y personalización.",
    "vision.body": "Cada módulo responde a una necesidad real de las carreras: reaccionar con menos retraso, entender cómo corrió cada tee, practicar sin fricción y mantener tu configuración ordenada en un dominio propio, con compatibilidad hacia atrás para tus configs <code>tc_*</code>.",
    "vision.chip1": "100% Código Abierto (Open Source)",
    "vision.chip_base": "Base DDNet 20.1 + TClient",
    "vision.chip2": "Pipeline O(1) C++20 / Rust IPC",
    "vision.chip3": "Actualizador 1-Clic + Config ac_",
    "vision.card_title": "Panel de Entrada",
    "vision.card_sub": "Apuntado Sub-Tick, barra personalizable (10 motores incl. aXv3), Offset Hook A/D, PCHIP y aXv3 a otros",

    // Race Stats
    "stats.eyebrow": "Race Stats",
    "stats.title": "ANALIZÁ CADA CARRERA",
    "stats.desc": "Tocá los puntos de pulso para ver qué hace cada parte del panel.",
    "stats.pin1_tag": "HISTORIAL",
    "stats.pin1_title": "Logs guardados",
    "stats.pin1_desc": "Cada carrera queda registrada con mapa, equipo, tiempo y motivo del guardado (Auto, Finish). Abrila cuando quieras.",
    "stats.pin2_tag": "TABLA EN VIVO",
    "stats.pin2_title": "Stats por jugador",
    "stats.pin2_desc": "Freezes, hammer, muertes, eficiencia, balance y tiempo de cada tee, ordenables según 8 criterios.",
    "stats.pin3_tag": "PERSISTENCIA",
    "stats.pin3_title": "Auto-guardado",
    "stats.pin3_desc": "Guardá antes de /kill o /team, al terminar el mapa, o solo al finalizar. Con duración mínima y límite de logs configurables.",
    "stats.pin4_tag": "COMPARTIR",
    "stats.pin4_title": "Export PNG",
    "stats.pin4_desc": "Exportá el resultado de la carrera como imagen para compartirlo con tu equipo.",

    // Fast Input
    "input.eyebrow": "Fast Input & Snap Tap",
    "input.title": "DIEZ MOTORES, TU ELECCIÓN",
    "input.desc": "Mové el cursor sobre la señal para jugar con la forma de la onda y elegí cualquiera de los 10 motores para escuchar y visualizar su perfil de respuesta.",
    "input.control_label": "MODO DE FAST INPUT (ac_inputs):",
    "input.btn_best": "Mejor",
    "input.chip1": "aXv3: Harmonic PCHIP + RFC 6298 EWMA + Axis Wall-Slide",
    "input.chip2": "Desacoplar Hook / A-D + Offset Hook independiente",
    "input.chip3": "aXv3 a otros + Solo cuando está congelado",
    "input.chip4": "Apuntado Sub-Tick + Snap Tap (auto-bloqueo DDNet / 0xF)",

    // Ecosystem (Audio, HUD & Performance)
    "eco.eyebrow": "Suite v2.9 // Audio, HUD & Motor",
    "eco.title": "AUDIO SOCIAL, HUD & RENDIMIENTO",
    "eco.desc": "Más allá del input: comunicación por voz UDP+Opus, música compartida en salas grupales, HUD totalmente modular, FPS Booster O(1) y herramientas de visualización competitiva.",
    "eco.c1_tag": "UDP + OPUS · BAJA LATENCIA",
    "eco.c1_title": "Team Voice Chat & Salas Privadas",
    "eco.c1_desc": "Hablá dentro del juego sin abrir aplicaciones externas, con filtro exclusivo para tu equipo o salas privadas por invitación.",
    "eco.c1_li1": "<strong>Push-to-Talk o VAD:</strong> umbral de voz y ganancia de micrófono configurables",
    "eco.c1_li2": "<strong>Volumen por jugador persistente:</strong> mute o ganancia individual recordada entre sesiones",
    "eco.c1_li3": "<strong>Indicador HUD + Loopback:</strong> muestra quién está hablando y permite probar tu micrófono",
    "eco.c2_tag": "DYNAMIC ISLAND · SALAS DE MÚSICA",
    "eco.c2_title": "Music Player & Group Music Share",
    "eco.c2_desc": "Isla superior interactiva con portada, letras sincronizadas y transmisión de audio estéreo en vivo 1-a-1 o en salas grupales con amigos.",
    "eco.c2_li1": "<strong>Salas con código e invitaciones:</strong> escuchá música sincronizada con todo tu equipo",
    "eco.c2_li2": "<strong>Control de volumen en ESC (0–200%):</strong> slider directo, rueda del ratón y mute rápido",
    "eco.c2_li3": "<strong>Keybinds multimedia + letras:</strong> visualizador de barras, color dinámico y teclas de Windows",
    "eco.c3_tag": "MODULAR · KEYSTROKES O(1)",
    "eco.c3_title": "Editor de HUD, Keystrokes & Red",
    "eco.c3_desc": "Personalizá cada elemento de la interfaz en vivo arrastrando y escalando módulos, incluyendo la caja del chat y telemetría de red.",
    "eco.c3_li1": "<strong>Editor de HUD interactivo:</strong> arrastrá RaceStats, Music Player y chat (40%–200%)",
    "eco.c3_li2": "<strong>Keystrokes teclado + mouse (O(1)):</strong> estilos <strong>DDNet</strong>, <strong>Minecraft</strong> y <strong>Clásico</strong>",
    "eco.c3_li3": "<strong>Packet Loss HUD, Frametime & Velocímetro:</strong> diagnóstico en tiempo real sin caídas de FPS",
    "eco.c4_tag": "OPENGL + VULKAN · OPTIMIZADOR",
    "eco.c4_title": "FPS Booster, Hitbox Real & Aspect Ratio",
    "eco.c4_desc": "Exprimí cada frame con recorte inteligente de renderizado y herramientas visuales diseñadas para precisión milimétrica.",
    "eco.c4_li1": "<strong>FPS Booster & FPS Fog (ac_optimizer):</strong> suprime partículas/quads pesados sin tocar sonidos ni Discord",
    "eco.c4_li2": "<strong>Hitbox Real + Motion Blur:</strong> centro exacto de colisión (LUT O(1)) y mezcla de frames Vulkan/OpenGL",
    "eco.c4_li3": "<strong>Aspect Ratio & Fondos MP4/GIF:</strong> presets 4:3 a 21:9 con Black Bars/Stretched y fondos animados",

    // Profiles Hub (DDNet + KoG)
    "profiles.eyebrow": "Perfiles DDNet & KoG.tw",
    "profiles.title": "TU PROGRESO Y EL DE TU EQUIPO EN VIVO",
    "profiles.desc": "Consultá estadísticas completas de DDNet y KoG dentro del cliente, o activá el modo Equipo para detectar automáticamente qué mapas incompletos tienen en común.",
    "profiles.tab_individual": "Perfil Individual",
    "profiles.tab_team": "Modo Equipo (Cooperativo)",
    "profiles.h1_tag": "DDNET + KOG.TW",
    "profiles.h1_title": "Rank, puntos y horas reales",
    "profiles.h1_desc": "Puntos totales, ranking global, temporada, PvP y tiempo jugado con caché inteligente y enlaces directos a la web.",
    "profiles.h2_tag": "MODO EQUIPO",
    "profiles.h2_title": "Detectar equipo en 1 clic",
    "profiles.h2_desc": "Detecta automáticamente a los miembros de tu equipo actual o sumá jugadores para listar los mapas pendientes en común.",
    "profiles.h3_tag": "DIFICULTADES",
    "profiles.h3_title": "Barras de progreso exactas",
    "profiles.h3_desc": "Porcentaje y conteo en Solo, Easy, Main, Hard, Insane, Extreme y Moderate, con orden A–Z y buscador al instante.",
    "profiles.h4_tag": "HISTORIAL",
    "profiles.h4_title": "Compañeros y tiempos récord",
    "profiles.h4_desc": "Revisá tus mejores tiempos por mapa, cuántas veces terminaste cada uno y tu lista de compañeros frecuentes.",

    // Auto-Updater & Configs Sync
    "updater.eyebrow": "Actualizaciones & Sincronización",
    "updater.title": "AUTO-UPDATER & SYNC DE CONFIGS",
    "updater.desc": "Mantené AClient siempre al día desde el juego, elegí entre versiones estables o pre-releases, y sincronizá tu sensibilidad, resolución y Hz con la web de Configs Players.",
    "updater.c1_tag": "DISCORD · AUTO-SYNC",
    "updater.c1_title": "Configuraciones de jugadores",
    "updater.c1_desc": "Detecta tu sensibilidad, distancia máxima, resolución y tasa de refresco (Hz), y puede enviar tu config a la página automáticamente al iniciar.",
    "updater.c1_cta": "Explorar Configs Players →",
    "updater.c2_tag": "1 CLIC · GITHUB RELEASES",
    "updater.c2_title": "In-Game Auto-Updater",
    "updater.c2_desc": "Buscá actualizaciones, activá pre-releases de prueba y elegí cualquier versión específica para instalar o reinstalar al instante.",
    "updater.c3_tag": "CHANGELOG IN-GAME",
    "updater.c3_title": "Noticias y Notas de Versiones",
    "updater.c3_desc": "Consultá el historial de cambios de cada release y pre-release directamente dentro del menú sin abrir el navegador.",

    // Gallery
    "gallery.eyebrow": "En acción",
    "gallery.title": "GALERÍA",
    "gallery.card1_tag": "PERFILES",
    "gallery.card1_title": "Equipos y mapas pendientes",
    "gallery.card1_desc": "Buscá jugadores en DDNet o KoG, detectá tu equipo, votá dificultades en 1 clic y mirá qué mapas les faltan en común.",
    "gallery.card2_tag": "FPS BOOSTER",
    "gallery.card2_title": "Optimizer & Timer 0.5ms",
    "gallery.card2_desc": "FPS Fog dinámico (% Zoom), recorte de partículas y quads, prioridad de Windows/Discord, Timer 0.5ms y Menu FPS Pacing.",
    "gallery.card3_tag": "MODERACIÓN",
    "gallery.card3_title": "Presets de kick, mute y ban",
    "gallery.card3_desc": "Razones y duraciones listas para usar, botón directo al canal de Discord y demo automática de 3 minutos al sancionar.",
    "gallery.card4_tag": "SKINS & DUMMY",
    "gallery.card4_title": "Control total de skins",
    "gallery.card4_desc": "Descargá skins solo en freeze, activá GameSkins de otros, usá prefijos rápidos, base de datos integrada y ajuste HSL.",

    // Modules
    "modules.eyebrow": "Módulos · Suite Completa",
    "modules.title": "TODO LO QUE INCLUYE",
    "modules.filter_all": "Todos (16)",
    "modules.filter_input": "Input & Rendimiento",
    "modules.filter_audio": "Audio & Social",
    "modules.filter_visuals": "Visuales & HUD",
    "modules.filter_tools": "Utilidades & Mod",
    "modules.spec1_title": "Fast Input & Snap Tap",
    "modules.spec1_badge": "10 motores · aXv3",
    "modules.spec1_desc": "10 motores con barra personalizable (lápiz): aXv3 (Harmonic PCHIP + EWMA), aXv2, aX30, AClient, Fast, Mejor, Saiko, Delta, F y Cloud. Apuntado Sub-Tick, desacoplamiento Hook/A-D con Offset Hook, interpolación PCHIP/Linear/Cúbica, aXv3 a otros (solo congelado) y Snap Tap con auto-bloqueo DDNet/0xF.",
    "modules.spec2_title": "Team Voice Chat",
    "modules.spec2_badge": "UDP + Opus",
    "modules.spec2_desc": "Chat de voz integrado con Push-to-Talk o VAD configurable, modo solo equipo o salas privadas por invitación, filtro AClient, ganancia de micrófono, loopback de prueba, indicador HUD y volumen persistente por jugador.",
    "modules.spec3_title": "Music Player & Group Share",
    "modules.spec3_badge": "Salas + Letras",
    "modules.spec3_desc": "Dynamic Island con carátula, color adaptativo, visualizador y letras sincronizadas; keybinds multimedia, música compartida 1-a-1 o en grupo con códigos de sala e invitaciones y slider 0–200% en ESC.",
    "modules.spec4_title": "Race Stats & Mini Statboard",
    "modules.spec4_badge": "8 criterios · F1",
    "modules.spec4_desc": "Saves (hammer/hook), freezes, lasts, muertes, eficiencia y precisión de hook; ranking animado estilo F1, miniaturas de skins, cálculo en segundo plano, opción de conservar tras /kill y Export PNG.",
    "modules.spec5_title": "Editor de HUD, Keystrokes & Red",
    "modules.spec5_badge": "DDNet / MC / Clásico",
    "modules.spec5_desc": "Editor interactivo drag-and-drop de HUD, caja de chat redimensionable (40–200%), Keystrokes O(1) teclado+ratón en 3 estilos, Packet Loss HUD, monitor de frametime en ms y velocímetro digital.",
    "modules.spec6_title": "FPS Booster & Arquitectura O(1)",
    "modules.spec6_badge": "FPS Fog + Rust IPC",
    "modules.spec6_desc": "Interruptor ac_optimizer con supresión real de partículas conservando sonidos, recorte de quads y alto detalle, FPS Fog por tiles o zoom, prioridad Windows/Discord y pipeline C++20/Rust sin allocaciones por frame.",
    "modules.spec7_title": "GameSkins, Entities & Single Assets",
    "modules.spec7_badge": "Pionero AClient",
    "modules.spec7_desc": "Primer cliente en sincronizar armas y ganchos en vivo y packs de entities al hookear. Logo AClient en Tab, limitador de descarga KB/s, opción de descargar skins solo en freeze y Single Assets independientes.",
    "modules.spec8_title": "Hook Glow, Hitbox Real & Motion Blur",
    "modules.spec8_badge": "OpenGL + Vulkan",
    "modules.spec8_desc": "Iluminación y modo Rainbow RGB en bloques hookeados, punto de Hitbox Real con LUT en compilación, Motion Blur por mezcla de frames, tema Dark-Glass, gradientes en nameplates y Modo Focus.",
    "modules.spec9_title": "Aspect Ratio & Fondos Multimedia",
    "modules.spec9_badge": "4:3–21:9 · MP4/GIF",
    "modules.spec9_desc": "Relación de aspecto personalizada (4:3, 16:10, 5:4, 16:9, 21:9 o libre) con Black Bars o Stretched sin recrear swapchain, más imágenes, GIFs animados o videos MP4/WebM como fondo de menú o partida.",
    "modules.spec10_title": "Fast Practice & Equipos",
    "modules.spec10_badge": "Ghost 0–100%",
    "modules.spec10_desc": "Mundo local con fidelidad de Fast Input incluso estando en freeze, fantasma regulable, auto /spec, /tp, /save, /load, /back, auto team lock, /invite friends y /team last compatible con hasta 128 equipos.",
    "modules.spec11_title": "Chat Inteligente & Traductor",
    "modules.spec11_badge": "Click-to-Translate",
    "modules.spec11_desc": "Traducción automática o por clic en cada mensaje, invitaciones de equipo clickeables en chat, historial scrolleable hasta 512 líneas, Silent Typing, auto-respuesta AFK y alertas al descongelarte o cambiar de tile.",
    "modules.spec12_title": "Perfiles DDNet + KoG",
    "modules.spec12_badge": "Modo Cooperativo",
    "modules.spec12_desc": "Consultá perfiles de DDNet y KoG.tw dentro del cliente con caché inteligente y protección ante Cloudflare, visor por dificultades, botón Votar Dif en 1 clic y comparación cooperativa de mapas pendientes.",
    "modules.spec13_title": "Mod Tools & Reproductor de Demos",
    "modules.spec13_badge": "Auto-Demo 3 min",
    "modules.spec13_desc": "Menú contextual y scoreboard para Mute, Kick y Ban con presets editables, arma de moderación tc_mod_weapon, auto-preservación de 3 minutos en demos/replays/ y reproductor con marcadores de corte.",
    "modules.spec14_title": "Editor de Assets, Skin Stealer & Audio",
    "modules.spec14_badge": "HSLA + 4 fusiones",
    "modules.spec14_desc": "Lienzo dual donante/resultado para Entities, Game, HUD, Particles, Emoticons y Extras (TeeLike, Screen, Multiply, Overlay) con recarga en caliente, Skin Stealer en 1 clic y reemplazo de sonidos del juego.",
    "modules.spec15_title": "Amigos, Ajedrez 1v1 & Binds",
    "modules.spec15_badge": "[AC-CHESS] + PGN",
    "modules.spec15_desc": "Pestaña Friends in-game (+ Friends Widget de Windows), Ajedrez 1v1 en el mismo servidor con flechas tácticas, 10 aperturas y registro PGN, además de Bindwheel radial, Bindchat y Warlist en O(1).",
    "modules.spec16_title": "Actualizador, Sync & Integraciones",
    "modules.spec16_badge": "1 Clic + Configs",
    "modules.spec16_desc": "Actualizador integrado de <code>DDNet.exe</code> desde GitHub Releases en 1 clic, auto-sync de Configs Players, Discord Rich Presence, scripts ChaiScript <code>.chai</code> y ajustes <code>ac_*</code> aislados con soporte <code>tc_*</code>.",

    // Credits
    "credits.eyebrow": "AGRADECIMIENTOS // COMUNIDAD",
    "credits.title": "CRÉDITOS Y RECONOCIMIENTO",
    "credits.desc": "AClient se construye gracias a innovaciones y desarrollos de la comunidad de DDNet y Teeworlds.",
    "credits.nova_badge": "Live HUD",
    "credits.nova_desc": "Creador original del overlay de estadísticas en vivo que contabiliza freezes, muertes y saves en tiempo real durante la carrera.",
    "credits.bestclient_badge": "HUD & Visuals",
    "credits.bestclient_desc": "Creadores del Music Player HUD, Hitbox Real, Snap Tap, Keystrokes HUD, Editor de HUD modular, Editor de Game Assets HSLA y base de Fast Practice adaptados y optimizados en AClient.",
    "credits.ddnet_badge": "Core Engine",
    "credits.ddnet_desc": "Motor base oficial de DDNet 20.1 sobre el que se apoya toda la física de juego, conectividad Vulkan/OpenGL y seguridad de red.",
    "credits.tclient_badge": "Competitive Mod",
    "credits.tclient_desc": "Inspiración y base modular para configuraciones competitivas avanzadas, Bindwheel, Warlist, traducción y utilidades de práctica.",

    // CTA
    "cta.title": "PROBÁ ACLIENT EN TU PRÓXIMA CARRERA",
    "cta.desc": "Todo el poder de DDNet 20.1 con Fast Input aXv3, Team Voice Chat, Music Share, FPS Booster O(1) y las herramientas que te faltaban.",
    "cta.chip_os": "100% Código Abierto",
    "cta.chip_tc": "Configs tc_* compatibles",
    "cta.box_title": "CLIENTE",
    "cta.box_sub": "COMPETITIVO",

    // Footer
    "footer.desc": "Cliente competitivo, social y de alto rendimiento O(1) para DDNet, creado por y para la comunidad.",
    "footer.col1": "Explorar",
    "footer.col2": "Funciones",
    "footer.col3": "Comunidad",
    "footer.nav_home": "Inicio",
    "footer.get_aclient": "Obtener AClient",
    "footer.bottom": "AClient · Proyecto de código abierto de la comunidad, basado en DDNet 20.1 y TClient.",
    "footer.clock": "HORA LOCAL:",

    // FAQ
    "nav.faq": "Preguntas frecuentes",
    "faq.eyebrow": "DUDAS FRECUENTES // GUÍA RÁPIDA",
    "faq.title": "PREGUNTAS FRECUENTES",
    "faq.desc": "Todo lo que necesitás saber sobre instalación, Fast Input aXv3, Voice Chat, Music Share, FPS Booster y configuraciones.",
    "faq.q1": "¿Qué es AClient y en qué se diferencia de DDNet oficial y TClient?",
    "faq.a1": "AClient es un cliente competitivo de código abierto sobre DDNet 20.1 y TClient con optimizaciones O(1) C++20/Rust. Incluye 10 motores Fast Input (aXv3, aXv2, aX30, AClient, Fast, Mejor, Saiko, Delta, F y Cloud) + Snap Tap, Team Voice Chat UDP+Opus, Group Music Share, Race Stats en vivo, Editor de HUD, FPS Booster, Hitbox Real, GameSkins compartidas y actualizador en 1 clic.",
    "faq.q2": "¿AClient es gratis, código abierto y seguro de usar?",
    "faq.a2": "Sí, AClient es 100% gratuito y de código abierto: todo el código fuente y los ejecutables compilados se publican públicamente en GitHub (github.com/AgusClient/AClient) para que cualquier jugador pueda auditarlo o compilarlo.",
    "faq.q3": "¿Cómo instalo AClient en Windows sin perder mi configuración actual?",
    "faq.a3": "Descargá AClient-windows-vX.Y.Z.zip o DDNet.exe desde los releases oficiales de AClient. AClient guarda sus propios ajustes en un dominio aislado (settings_aclient.cfg en AppData), mantiene compatibilidad con binds tc_* y permite actualizar con 1 clic desde Ajustes → AClient.",
    "faq.q4": "¿Qué es Fast Input y cuál de los 10 motores me conviene elegir?",
    "faq.a4": "Fast Input reduce el retraso percibido mediante predicción de entrada. AClient ofrece 10 motores (aXv3 con Harmonic PCHIP + EWMA + Packet Loss, aXv2, aX30, AClient, Fast, Mejor, Saiko, Delta, F y Cloud) además de desacoplamiento Hook/A-D y Snap Tap sub-tick. Se recomienda empezar por aXv3 o aXv2 y ajustar según tu ping.",
    "faq.q5": "¿Cómo funcionan las GameSkins compartidas (GameSkinOthers) y Entities remotas?",
    "faq.a5": "AClient sincroniza en la nube las armas, el gancho y el martillo personalizados de cada jugador conectado al cliente, descargándolos en caliente con limitador de velocidad KB/s configurable. Además permite Entities remotas al hookear, Single Assets y Hook Glow con modo Rainbow RGB.",
    "faq.q6": "¿Cómo puedo ver o subir configuraciones en Configs Players?",
    "faq.a6": "Entrá a la sección Configs Players para explorar sensibilidad, DPI, cl_mouse_max_distance, resolución y Hz de jugadores verificados, y descargar archivos .cfg al instante. Podés subir o editar la tuya iniciando sesión con Discord o con auto-sync desde AClient.",
    "faq.q7": "¿Cómo funcionan Team Voice Chat y Group Music Share dentro del juego?",
    "faq.a7": "El chat de voz funciona por UDP + Opus con Push-to-Talk o VAD, modo solo equipo o salas privadas y volumen individual guardado. Group Music Share transmite música estéreo en vivo 1-a-1 o por salas con código e invitaciones, con slider de volumen 0–200% directo en el menú ESC.",
    "faq.q8": "¿Qué mejora el FPS Booster (ac_optimizer) y el Editor de HUD?",
    "faq.a8": "El optimizador ac_optimizer suprime partículas y capas pesadas conservando los sonidos, aplica FPS Fog por área de cámara y prioriza el proceso del juego sin degradar Discord. El Editor de HUD te deja arrastrar y escalar en vivo RaceStats, Music Player, Keystrokes y la caja del chat (40–200%)."
  },

  pt: {
    // Meta
    "meta.title": "AClient // Cliente Competitivo para DDNet · Fast Input & Race Stats",
    "meta.description": "AClient: cliente competitivo para DDNet e Teeworlds com Fast Input (8 motores incl. aXv2), Configs Players, GameSkins compartilhadas, Hook Glow e Race Stats.",

    // Nav
    "nav.configs": "Configs Players",
    "nav.modtools": "Mod Tools",
    "nav.gameskin": "GameSkin & Glow",
    "nav.philosophy": "Visão",
    "nav.anatomy": "Race Stats",
    "nav.sound_lab": "Fast Input",
    "nav.gallery": "Galeria",
    "nav.specs": "Módulos",
    "nav.credits": "Créditos",
    "nav.download": "Download",

    // Preloader
    "preloader.status": "CARREGANDO CLIENTE",

    // Hero
    "hero.badge": "ACLIENT // CÓDIGO ABERTO · CLIENTE COMPETITIVO PARA DDNET",
    "hero.title1": "MENOS LATÊNCIA.",
    "hero.title2": "MAIS PRECISÃO.",
    "hero.desc": "O AClient leva o DDNet ao próximo nível: motores de Fast Input, Race Stats ao vivo com ranking animado, ferramentas de treino, editor de assets e um menu pensado para jogadores competitivos.",
    "hero.theme_label": "TEMA DO SITE:",
    "hero.btn_racestats": "Ver Race Stats",
    "hero.btn_github": "Código Aberto no GitHub",
    "hero.btn_kofi": "Apoiar no Ko-fi",
    "hero.btn_discord": "Comunidade Discord",
    "hero.hint_rotate": "Girar em 360°",
    "hero.hud1_label": "Fast Input",
    "hero.hud1_unit": "motores",
    "hero.hud1_sub": "aXv3, aXv2, Fast, Melhor, Saiko, Delta, F e Cloud",
    "hero.hud2_label": "Race Stats",
    "hero.hud2_unit": "critérios",
    "hero.hud2_sub": "Ranking ao vivo estilo F1 com animações",
    "hero.hud3_label": "Editor de Assets",
    "hero.hud3_unit": "fusões",
    "hero.hud3_sub": "TeeLike, Screen, Multiply e Overlay",
    "hero.hud4_label": "Configuração",
    "hero.hud4_unit": "própria",
    "hero.hud4_sub": "settings_aclient.cfg isolado no AppData",

    // Themes
    "theme.default": "Violeta // 01",
    "theme.fuchsia": "Fúcsia // 02",
    "theme.azure": "Ciano // 03",
    "theme.gold": "Dourado // 04",

    // Marquee
    "marquee.racestats": "RACE STATS AO VIVO",
    "marquee.editor": "EDITOR DE ASSETS",
    "marquee.profiles": "PERFIS DDNET + KOG",

    // Mod Tools
    "mod.eyebrow": "Mod Tools",
    "mod.title": "MODERAÇÃO SEM FRICÇÃO",
    "mod.desc": "Ferramentas para moderadores integradas ao cliente: ações rápidas em qualquer jogador e predefinições prontas para punição.",
    "mod.card1_title": "Menu do jogador",
    "mod.card1_sub": "Clique em um jogador e aja instantaneamente",
    "mod.card1_li1": "Assistir, copiar skin e abrir perfil no DDNet, DDNet Web ou KoG Web",
    "mod.card1_li2": "Seção de moderação com <strong>Mutar ID</strong>, <strong>Kickar</strong> e <strong>Banir</strong>",
    "mod.card1_li3": "Tudo a partir do mesmo menu, sem digitar comandos",
    "mod.card2_title": "Aba Mod",
    "mod.card2_sub": "Predefinições editáveis para cada punição",
    "mod.card2_li1": "Gravação automática de demo de 3 minutos ao punir (kick ou ban)",
    "mod.card2_li2": "Presets de <strong>Kick</strong>, <strong>Mute</strong> (durações e motivos) e <strong>Ban</strong> (durações em minutos e motivos)",
    "mod.card2_li3": "Opção para moderar seu Dummy (modo de teste) e atalho para o Discord",
    "mod.card2_li4": "Restaurar valores padrão com um clique",

    // GameSkin Others
    "gameskin.eyebrow": "Inovação e Estética Visual",
    "gameskin.title": "ASSETS COMPARTILHADOS E HOOK GLOW",
    "gameskin.lead": "Historicamente no Teeworlds e DDNet, armas, ganchos e entities sempre foram texturas locais estáticas. <span class=\"highlight\">O AClient é o primeiro cliente na história do jogo a implementar GameSkins Compartilhadas e Entities Remotas</span> em tempo real, além de efeitos como Hook Glow.",
    "gameskin.chip1": "Pioneiro no DDNet / Teeworlds",
    "gameskin.chip2": "GameSkins na Nuvem",
    "gameskin.chip3": "Entities Remotas ao Vivo",
    "gameskin.chip4": "Hook Glow Dinâmico",
    "gameskin.f1_badge": "Criação e Inovação do AClient",
    "gameskin.f1_title": "GameSkins Compartilhadas (GameSkinOthers)",
    "gameskin.f1_desc": "Onde antes todos os jogadores compartilhavam compulsoriamente a mesma textura local, o AClient introduziu sincronização em nuvem: cada tee exibe suas próprias armas, gancho e martelo personalizados na partida, com download automático.",
    "gameskin.f2_badge": "Primeiro Cliente a Implementar",
    "gameskin.f2_title": "Entities Remotas e Dinâmicas",
    "gameskin.f2_desc": "Sincronização de camadas de entities entre jogadores em tempo real. Permite que entities e tiles reajam interativamente e de forma compartilhada de acordo com o gancho e ações de cada tee no servidor.",
    "gameskin.f3_badge": "Efeito Visual Competitivo",
    "gameskin.f3_title": "Hook Glow Personalizável",
    "gameskin.f3_desc": "Brilho luminoso e halo dinâmico na trajetória do gancho. Otimiza o acompanhamento visual de hooks rápidos em corridas e resgates com cores e intensidade configuráveis.",
    "gameskin.caption_title": "Sincronização em Tempo Real",
    "gameskin.caption_sub": "Visualize as skins e assets de cada jogador conectado ao AClient",

    // Vision
    "vision.eyebrow": "Por que o AClient",
    "vision.title": "FEITO PARA QUEM JOGA A SÉRIO",
    "vision.lead": "Um cliente construído sobre DDNet e TClient que <span class=\"highlight\">coloca os dados e o controle nas suas mãos</span>: input, estatísticas, treino e personalização.",
    "vision.body": "Cada módulo atende a uma necessidade real de corrida: reagir com menos atraso, entender o desempenho de cada tee, treinar sem atrito e manter sua configuração organizada em um domínio próprio, compatível com configs <code>tc_*</code>.",
    "vision.chip1": "100% Código Aberto (Open Source)",
    "vision.chip_base": "Baseado em DDNet / TClient",
    "vision.chip2": "Configuração ac_ isolada",
    "vision.chip3": "Scripts ChaiScript",
    "vision.card_title": "Painel de Entrada",
    "vision.card_sub": "Apuntado Sub-Tick, barra personalizável (10 motores incl. aXv3), Offset Hook A/D, PCHIP e aXv3 em outros",

    // Race Stats
    "stats.eyebrow": "Race Stats",
    "stats.title": "ANALISE CADA CORRIDA",
    "stats.desc": "Toque nos pontos de pulso para ver o que cada parte do painel faz.",
    "stats.pin1_tag": "HISTÓRICO",
    "stats.pin1_title": "Logs salvos",
    "stats.pin1_desc": "Cada corrida fica registrada com mapa, equipe, tempo e motivo do salvamento (Auto, Finish). Abra quando quiser.",
    "stats.pin2_tag": "TABELA AO VIVO",
    "stats.pin2_title": "Stats por jogador",
    "stats.pin2_desc": "Freezes, hammer, mortes, eficiência, saldo e tempo de cada tee, ordenáveis por 8 critérios.",
    "stats.pin3_tag": "PERSISTÊNCIA",
    "stats.pin3_title": "Auto-salvamento",
    "stats.pin3_desc": "Salve antes de /kill ou /team, ao terminar o mapa, ou apenas ao finalizar. Com duração mínima e limite de logs ajustáveis.",
    "stats.pin4_tag": "COMPARTILHAR",
    "stats.pin4_title": "Exportar PNG",
    "stats.pin4_desc": "Exporte o resultado da corrida como imagem para compartilhar com sua equipe.",

    // Fast Input
    "input.eyebrow": "Fast Input",
    "input.title": "OITO MOTORES, SUA ESCOLHA",
    "input.desc": "Mova o cursor sobre o sinal para modular a onda e selecione um motor para ver a frequência mudar. É uma ilustração: cada motor ajusta a rapidez de resposta do seu input.",
    "input.control_label": "MODO DE FAST INPUT:",
    "input.btn_best": "Melhor",

    // Gallery
    "gallery.eyebrow": "Em ação",
    "gallery.title": "GALERIA",
    "gallery.card1_tag": "PERFIS",
    "gallery.card1_title": "Equipes e mapas pendentes",
    "gallery.card1_desc": "Procure jogadores no DDNet ou KoG, detecte sua equipe e veja quais mapas faltam em comum, filtrados por dificuldade.",
    "gallery.card2_tag": "JOGADORES",
    "gallery.card2_title": "Menu rápido",
    "gallery.card2_desc": "Assistir, copiar skin, abrir perfis no DDNet e KoG, e ações de moderação em um clique.",
    "gallery.card3_tag": "MODERAÇÃO",
    "gallery.card3_title": "Presets de kick, mute e ban",
    "gallery.card3_desc": "Motivos e durações prontas para uso, com gravação automática de demo ao punir.",
    "gallery.card4_tag": "RACE STATS",
    "gallery.card4_title": "Resultados de cada run",
    "gallery.card4_desc": "Compare jogadores em uma única tabela e exporte como imagem.",

    // Modules
    "modules.eyebrow": "Módulos",
    "modules.title": "TUDO O QUE ESTÁ INCLUSO",
    "modules.spec1_title": "Fast Input",
    "modules.spec1_badge": "8 motores",
    "modules.spec1_desc": "10 motores com barra personalizável: aXv3 (Harmonic PCHIP + EWMA), aXv2, aX30, AClient, Fast, Melhor, Saiko, Delta, F e Cloud. Sub-tick aiming, desacoplamento Hook/A-D com Offset Hook, interpolação (PCHIP, 1:1, Cúbica), aXv3 para outros tees e Snap Tap.",
    "modules.spec2_title": "Race Stats & HUD",
    "modules.spec2_badge": "8 critérios",
    "modules.spec2_desc": "Detecção de saves (hammer e hook), ranking animado estilo F1, HUD configurável em escala, posição e opacidade, e histórico com auto-salvamento.",
    "modules.spec3_title": "Fast Practice & Equipes",
    "modules.spec3_badge": "Ghost 0–100%",
    "modules.spec3_desc": "Modo fantasma regulável, auto /spec para o original, auto team lock com atraso configurável e atalhos /invite all e /invite friends.",
    "modules.spec4_title": "Editor de Game Assets",
    "modules.spec4_badge": "HSLA + 4 fusões",
    "modules.spec4_desc": "Tela dupla doadora/resultado para Entities, Game, HUD, Particles, Emoticons e Extras. Reescalonamento bilinear, colorização e exportação PNG com recarga em tempo real.",
    "modules.spec5_title": "Chat & Alertas",
    "modules.spec5_badge": "Silent Typing",
    "modules.spec5_desc": "Oculte seu balão ao digitar ou os de terceiros, controle o echo local e receba avisos em segundo plano ao descongelar ou se mover estando AFK.",
    "modules.spec6_title": "Integrações",
    "modules.spec6_badge": "Discord + ChaiScript",
    "modules.spec6_desc": "Discord Rich Presence com mapa e status, scripts .chai para macros, personalização estética (trails, rainbow, mascotes) e configuração própria <code>ac_</code>.",
    "modules.spec7_title": "Skin Stealer",
    "modules.spec7_badge": "Copiar skins",
    "modules.spec7_desc": "Copie a skin de qualquer jogador com apenas um clique.",
    "modules.spec8_title": "Sons do jogo",
    "modules.spec8_badge": "Som ao seu gosto",
    "modules.spec8_desc": "Altere os sons do jogo para os que você preferir.",
    "modules.spec9_title": "GameSkins & Entities Remotas",
    "modules.spec9_badge": "Pioneiro AClient",
    "modules.spec9_desc": "Primeiro cliente no Teeworlds/DDNet a sincronizar armas e ganchos individuais ao vivo e camadas de entities remotas dinâmicas.",
    "modules.spec10_title": "Hook Glow",
    "modules.spec10_badge": "Glow Dinâmico",
    "modules.spec10_desc": "Brilho luminoso e halo configurável no traçado do gancho, melhorando a visibilidade e a estética em cada disparo.",

    // Credits
    "credits.eyebrow": "AGRADECIMENTOS // COMUNIDADE",
    "credits.title": "CRÉDITOS E RECONHECIMENTO",
    "credits.desc": "O AClient é construído graças às inovações e desenvolvimentos da comunidade de DDNet e Teeworlds.",
    "credits.nova_badge": "Live HUD",
    "credits.nova_desc": "Criador original do overlay de estatísticas em tempo real que contabiliza freezes, mortes e resgates (saves) durante a corrida.",
    "credits.bestclient_badge": "Graphic Suite",
    "credits.bestclient_desc": "Criadores do editor de assets integrado com tela dupla e modos de mesclagem HSLA (TeeLike, Screen, Multiply e Overlay).",
    "credits.ddnet_badge": "Core Engine",
    "credits.ddnet_desc": "Motor base oficial do DDNet no qual toda a física do jogo, conectividade e segurança de rede se apoiam.",
    "credits.tclient_badge": "Competitive Mod",
    "credits.tclient_desc": "Inspiração e base modular para configurações competitivas avançadas, integrações e ferramentas de treino.",

    // CTA
    "cta.title": "EXPERIMENTE O ACLIENT NA SUA PRÓXIMA CORRIDA",
    "cta.desc": "Todo o poder do DDNet com as ferramentas que faltavam. Junte-se à comunidade e fique por dentro das novidades.",
    "cta.chip_os": "100% Código Aberto",
    "cta.chip_tc": "Configs tc_* compatíveis",
    "cta.box_title": "CLIENTE",
    "cta.box_sub": "COMPETITIVO",

    // Footer
    "footer.desc": "Cliente competitivo e de treino avançado para DDNet, criado pela e para a comunidade.",
    "footer.col1": "Explorar",
    "footer.col2": "Recursos",
    "footer.col3": "Comunidade",
    "footer.nav_home": "Início",
    "footer.get_aclient": "Obter AClient",
    "footer.bottom": "AClient · Projeto de código aberto comunitário, baseado em DDNet e TClient.",
    "footer.clock": "HORA LOCAL:",

    // FAQ
    "nav.faq": "Perguntas Frequentes",
    "faq.eyebrow": "DÚVIDAS FREQUENTES // GUIA RÁPIDO",
    "faq.title": "PERGUNTAS FREQUENTES",
    "faq.desc": "Tudo o que você precisa saber sobre instalação, Fast Input, compatibilidade com DDNet e configs de jogadores.",
    "faq.q1": "O que é o AClient e qual a diferença para o DDNet oficial e o TClient?",
    "faq.a1": "O AClient é um cliente competitivo de código aberto para DDNet e Teeworlds baseado em DDNet e TClient. Ele adiciona 8 motores de Fast Input (incluindo aXv3 e aXv2), GameSkins compartilhadas em tempo real (GameSkinOthers), Entities remotas, Hook Glow, Race Stats ao vivo estilo F1, editor integrado de assets HSLA e ferramentas de treino e moderação.",
    "faq.q2": "O AClient é gratuito, open source e seguro?",
    "faq.a2": "Sim, o AClient é 100% gratuito e de código aberto: todo o código-fonte e os lançamentos são publicados no GitHub (github.com/AgusClient/AClient) para que qualquer jogador possa auditar ou compilar.",
    "faq.q3": "Como instalar o AClient no Windows sem perder minha configuração atual?",
    "faq.a3": "Baixe o DDNet.exe nos lançamentos oficiais do AClient e coloque o executável na sua pasta do DDNet. O AClient salva suas próprias opções em um arquivo isolado (settings_aclient.cfg no AppData) mantendo compatibilidade com seus binds e configs tc_*.",
    "faq.q4": "O que é Fast Input e qual dos 8 motores devo escolher?",
    "faq.a4": "O Fast Input reduz o atraso percebido entre seus comandos e a resposta na tela por meio de predição de entrada. O AClient inclui 8 motores (aXv3, aXv2, Fast, Melhor, Saiko, Delta, F e Cloud) com margem/offset de predição, compensação adaptativa de jitter e interpolação (HE, 1:1, Cúbica). Recomendamos começar por aXv3 ou aXv2 e ajustar conforme seu ping.",
    "faq.q5": "Como funcionam as GameSkins compartilhadas (GameSkinOthers) e Entities remotas?",
    "faq.a5": "O AClient sincroniza na nuvem as armas, o gancho e o martelo personalizados de cada jogador conectado ao cliente, baixando tudo ao vivo durante a partida, além de camadas de Entities remotas e Hook Glow personalizável.",
    "faq.q6": "Como ver ou enviar configurações em Configs Players?",
    "faq.a6": "Acesse a página Configs Players para ver sensibilidade, DPI, cl_mouse_max_distance, resolução e Hz de jogadores verificados. Você pode enviar ou atualizar sua própria config entrando com Discord ou direto pelo AClient."
  },

  en: {
    // Meta
    "meta.title": "AClient — Competitive DDNet Client · Fast Input aXv3",
    "meta.description": "AClient: open-source competitive client for DDNet & KoG featuring 10 Fast Input engines (aXv3 + PCHIP), Team Voice Chat, Music Share, Profiles & Auto-Updater.",

    // Nav
    "nav.configs": "Player Configs",
    "nav.modtools": "Mod Tools",
    "nav.gameskin": "GameSkin & Glow",
    "nav.philosophy": "Vision",
    "nav.profiles": "Profiles",
    "nav.updater": "Auto-Updater",
    "nav.anatomy": "Race Stats",
    "nav.ecosystem": "Audio & HUD",
    "nav.sound_lab": "Fast Input",
    "nav.gallery": "Gallery",
    "nav.specs": "Modules",
    "nav.credits": "Credits",
    "nav.download": "Download",

    // Preloader
    "preloader.status": "LOADING CLIENT",

    // Hero
    "hero.badge": "ACLIENT v2.9 // OPEN SOURCE · COMPETITIVE CLIENT FOR DDNET",
    "hero.title1": "LESS LATENCY.",
    "hero.title2": "MORE PRECISION.",
    "hero.desc": "AClient takes DDNet further: 10 Fast Input engines (incl. aXv3) + Snap Tap, Team Voice Chat, Group Music Share, live Race Stats, HUD Editor, O(1) FPS Booster, and cloud-shared GameSkins.",
    "hero.theme_label": "WEB THEME:",
    "hero.btn_racestats": "View Race Stats",
    "hero.btn_github": "Open Source on GitHub",
    "hero.btn_kofi": "Support on Ko-fi",
    "hero.btn_discord": "Discord Community",
    "hero.hint_rotate": "Rotate in 360°",
    "hero.hud1_label": "Fast Input",
    "hero.hud1_unit": "engines",
    "hero.hud1_sub": "aXv3, aXv2, aX30, AClient, Fast, Best, Saiko, Delta, F & Cloud",
    "hero.hud2_label": "Social Audio",
    "hero.hud2_unit": "+ Opus",
    "hero.hud2_sub": "Real-time Team Voice Chat & Group Music Share",
    "hero.hud3_label": "Race Stats",
    "hero.hud3_unit": "criteria",
    "hero.hud3_sub": "F1-style ranking, Packet Loss HUD & O(1) Keystrokes",
    "hero.hud4_label": "Architecture",
    "hero.hud4_unit": "C++20 / Rust",
    "hero.hud4_sub": "FPS Booster, isolated ac_ config & 1-click updater",

    // Themes
    "theme.default": "Violet // 01",
    "theme.fuchsia": "Fuchsia // 02",
    "theme.azure": "Cyan // 03",
    "theme.gold": "Golden // 04",

    // Marquee
    "marquee.voice": "TEAM VOICE CHAT",
    "marquee.racestats": "LIVE RACE STATS",
    "marquee.fps": "FPS BOOSTER O(1)",
    "marquee.editor": "ASSETS EDITOR",
    "marquee.profiles": "DDNET + KOG PROFILES",

    // Mod Tools
    "mod.eyebrow": "Mod Tools",
    "mod.title": "FRICTIONLESS MODERATION",
    "mod.desc": "In-client moderator tools: quick actions on any player and configurable punishment presets.",
    "mod.card1_title": "Player menu",
    "mod.card1_sub": "Click on any player and act instantly",
    "mod.card1_li1": "Spectate, copy skin, and open profiles on DDNet, DDNet Web, or KoG Web",
    "mod.card1_li2": "Moderation section with <strong>Mute ID</strong>, <strong>Kick</strong>, and <strong>Ban</strong>",
    "mod.card1_li3": "Everything right from the menu without typing console commands",
    "mod.card2_title": "Mod tab",
    "mod.card2_sub": "Editable presets for every sanction",
    "mod.card2_li1": "Auto-record a 3-minute demo upon punishment (kick or ban)",
    "mod.card2_li2": "Presets for <strong>Kick</strong>, <strong>Mute</strong> (durations & reasons), and <strong>Ban</strong> (durations in minutes & reasons)",
    "mod.card2_li3": "Option to moderate your Dummy (test mode) and shortcut to the Discord channel",
    "mod.card2_li4": "Reset to default values with one click",

    // GameSkin Others
    "gameskin.eyebrow": "Visual Innovation & Aesthetics",
    "gameskin.title": "SHARED ASSETS & HOOK GLOW",
    "gameskin.lead": "Historically in Teeworlds and DDNet, weapons, hooks, and entities were always static local textures. <span class=\"highlight\">AClient is the first client in the game's history to implement Shared GameSkins and Remote Entities</span> in real time, alongside visual effects like Hook Glow.",
    "gameskin.chip1": "DDNet / Teeworlds Pioneer",
    "gameskin.chip2": "Cloud GameSkins",
    "gameskin.chip3": "Live Remote Entities",
    "gameskin.chip4": "Dynamic Hook Glow",
    "gameskin.f1_badge": "Created & Innovated by AClient",
    "gameskin.f1_title": "Shared GameSkins (GameSkinOthers)",
    "gameskin.f1_desc": "Where every player previously had to see the exact same local texture, AClient introduced cloud synchronization: each tee displays their own custom weapons, hook, and hammer live in-game with hot-reloaded downloads.",
    "gameskin.f2_badge": "First Client to Implement It",
    "gameskin.f2_title": "Remote & Dynamic Entities",
    "gameskin.f2_desc": "Real-time entity layer synchronization across players. Allows entities and tiles to react interactively and collaboratively based on each tee's hook and actions on the server.",
    "gameskin.f3_badge": "Competitive Visual Effect",
    "gameskin.f3_title": "Customizable Hook Glow",
    "gameskin.f3_desc": "Luminous glow and dynamic halo along the hook trajectory. Enhances visual tracking of fast hooks during races and tight saves with adjustable palette and intensity.",
    "gameskin.caption_title": "Real-Time Synchronization",
    "gameskin.caption_sub": "See the custom skins and assets of every player connected to AClient",

    // Vision
    "vision.eyebrow": "Why AClient",
    "vision.title": "BUILT FOR SERIOUS PLAYERS",
    "vision.lead": "A client crafted on DDNet and TClient that <span class=\"highlight\">puts telemetry and control in your hands</span>: input, stats, practice, and visual customization.",
    "vision.body": "Every module solves a real racing demand: lower input latency, analyze team performance, practice friction-free, and keep your config cleanly isolated in a dedicated domain with backward compatibility for <code>tc_*</code> binds.",
    "vision.chip1": "100% Open Source",
    "vision.chip_base": "DDNet 20.1 + TClient Base",
    "vision.chip2": "O(1) C++20 / Rust IPC Pipeline",
    "vision.chip3": "1-Click Updater + ac_ Config",
    "vision.card_title": "Input Panel",
    "vision.card_sub": "Sub-Tick Aiming, customizable engine bar (10 modes incl. aXv3), Hook/A-D Offset, PCHIP & aXv3 on others",

    // Race Stats
    "stats.eyebrow": "Race Stats",
    "stats.title": "ANALYZE EVERY RUN",
    "stats.desc": "Click or tap pulse nodes to inspect each component of the interface.",
    "stats.pin1_tag": "HISTORY",
    "stats.pin1_title": "Saved run logs",
    "stats.pin1_desc": "Every race is logged with map, team, time, and save reason (Auto, Finish). Open and review anytime.",
    "stats.pin2_tag": "LIVE TABLE",
    "stats.pin2_title": "Per-player stats",
    "stats.pin2_desc": "Freezes, hammers, deaths, efficiency, balance, and time for each tee, sortable across 8 criteria.",
    "stats.pin3_tag": "PERSISTENCE",
    "stats.pin3_title": "Auto-save",
    "stats.pin3_desc": "Save before /kill or /team, on map finish, or only on completion. Configurable minimum duration and log limits.",
    "stats.pin4_tag": "SHARE",
    "stats.pin4_title": "Export PNG",
    "stats.pin4_desc": "Export complete run stats as a clean image to share with your team.",

    // Fast Input
    "input.eyebrow": "Fast Input & Snap Tap",
    "input.title": "TEN ENGINES, YOUR CHOICE",
    "input.desc": "Move your cursor across the signal to modulate the wave and pick any of the 10 engines to hear and visualize its responsiveness profile.",
    "input.control_label": "FAST INPUT ENGINE (ac_inputs):",
    "input.btn_best": "Best",
    "input.chip1": "aXv3: Harmonic PCHIP + RFC 6298 EWMA + Axis Wall-Slide",
    "input.chip2": "Hook / A-D Split + independent Hook Offset",
    "input.chip3": "aXv3 input others + Only When Frozen",
    "input.chip4": "Sub-Tick Aiming + Snap Tap (DDNet / 0xF auto-lock)",

    // Ecosystem
    "eco.eyebrow": "Suite v2.9 // Audio, HUD & Engine",
    "eco.title": "SOCIAL AUDIO, HUD & PERFORMANCE",
    "eco.desc": "Beyond input: UDP+Opus voice chat, group music sharing rooms, a fully modular HUD, O(1) FPS Booster, and competitive visual overlays.",
    "eco.c1_tag": "UDP + OPUS · LOW LATENCY",
    "eco.c1_title": "Team Voice Chat & Private Rooms",
    "eco.c1_desc": "Talk in-game with zero external apps, featuring team-only filtering or private rooms by invitation.",
    "eco.c1_li1": "<strong>Push-to-Talk or VAD:</strong> configurable voice threshold and mic gain",
    "eco.c1_li2": "<strong>Persistent per-player volume:</strong> individual mute and gain saved across sessions",
    "eco.c1_li3": "<strong>HUD Indicator + Loopback:</strong> shows active speakers and lets you test your mic",
    "eco.c2_tag": "DYNAMIC ISLAND · MUSIC ROOMS",
    "eco.c2_title": "Music Player & Group Music Share",
    "eco.c2_desc": "Top Dynamic Island with album art, synced lyrics, and live stereo audio streaming 1-to-1 or in group rooms with friends.",
    "eco.c2_li1": "<strong>Room codes & invites:</strong> listen to synced music with your whole team",
    "eco.c2_li2": "<strong>ESC Volume Slider (0–200%):</strong> direct slider, scroll wheel support, and quick mute",
    "eco.c2_li3": "<strong>Media keybinds + lyrics:</strong> bar visualizer, adaptive art colors, and Windows media keys",
    "eco.c3_tag": "MODULAR · O(1) KEYSTROKES",
    "eco.c3_title": "HUD Editor, Keystrokes & Network",
    "eco.c3_desc": "Drag and scale every HUD widget live, including a corner-resizable chat box and real-time network telemetry.",
    "eco.c3_li1": "<strong>Interactive HUD Editor:</strong> position RaceStats, Music Player, and chat (40%–200%)",
    "eco.c3_li2": "<strong>Keyboard + Mouse Keystrokes (O(1)):</strong> <strong>DDNet</strong>, <strong>Minecraft</strong>, and <strong>Classic</strong> styles",
    "eco.c3_li3": "<strong>Packet Loss HUD, Frametime & Speedometer:</strong> live diagnostics with zero FPS drop",
    "eco.c4_tag": "OPENGL + VULKAN · OPTIMIZER",
    "eco.c4_title": "FPS Booster, Real Hitbox & Aspect Ratio",
    "eco.c4_desc": "Squeeze every frame with smart render culling and visual tools built for pixel-accurate precision.",
    "eco.c4_li1": "<strong>FPS Booster & FPS Fog (ac_optimizer):</strong> culls heavy particles/quads while keeping audio and Discord priority",
    "eco.c4_li2": "<strong>Real Hitbox + Motion Blur:</strong> exact collision dot (O(1) LUT) and Vulkan/OpenGL frame blending",
    "eco.c4_li3": "<strong>Aspect Ratio & MP4/GIF Backgrounds:</strong> 4:3 to 21:9 Black Bars/Stretched presets and animated media backgrounds",

    // Profiles Hub (DDNet + KoG)
    "profiles.eyebrow": "DDNet & KoG.tw Profiles",
    "profiles.title": "TRACK YOUR PROGRESS & TEAM LIVE",
    "profiles.desc": "Browse complete DDNet and KoG stats right inside the client, or switch to Team Mode to automatically find unfinished maps your squad shares.",
    "profiles.tab_individual": "Individual Profile",
    "profiles.tab_team": "Team Mode (Co-op)",
    "profiles.h1_tag": "DDNET + KOG.TW",
    "profiles.h1_title": "Rank, points & real hours",
    "profiles.h1_desc": "Total points, global rank, season & PvP scores, and playtime with smart caching and 1-click web profile links.",
    "profiles.h2_tag": "TEAM MODE",
    "profiles.h2_title": "1-click team detection",
    "profiles.h2_desc": "Auto-detect your current in-game teammates or add players manually to filter common unfinished maps.",
    "profiles.h3_tag": "DIFFICULTIES",
    "profiles.h3_title": "Exact progress bars",
    "profiles.h3_desc": "Completion ratios across Solo, Easy, Main, Hard, Insane, Extreme, and Moderate with A–Z sorting and instant search.",
    "profiles.h4_tag": "HISTORY",
    "profiles.h4_title": "Teammates & best times",
    "profiles.h4_desc": "Check your personal best finish times, completion counts per map, and most frequent teammates.",

    // Auto-Updater & Configs Sync
    "updater.eyebrow": "Updates & Sync",
    "updater.title": "AUTO-UPDATER & CONFIG SYNC",
    "updater.desc": "Keep AClient up to date from inside the game, toggle stable or pre-release builds, and sync your sensitivity, resolution, and Hz to Player Configs.",
    "updater.c1_tag": "DISCORD · AUTO-SYNC",
    "updater.c1_title": "Player Configurations",
    "updater.c1_desc": "Auto-detects mouse sensitivity, max distance, resolution, and monitor Hz, with optional auto-upload on game launch.",
    "updater.c1_cta": "Browse Player Configs →",
    "updater.c2_tag": "1-CLICK · GITHUB RELEASES",
    "updater.c2_title": "In-Game Auto-Updater",
    "updater.c2_desc": "Check for updates, enable pre-release test builds, and pick any version to install or reinstall in one click.",
    "updater.c3_tag": "IN-GAME CHANGELOG",
    "updater.c3_title": "News & Release Notes",
    "updater.c3_desc": "Read release notes and changelogs for every build directly inside the AClient menu.",

    // Gallery
    "gallery.eyebrow": "In action",
    "gallery.title": "GALLERY",
    "gallery.card1_tag": "PROFILES",
    "gallery.card1_title": "Teams & missing maps",
    "gallery.card1_desc": "Look up players on DDNet or KoG, auto-detect your active team, vote difficulties in 1 click, and see unfinished maps in common.",
    "gallery.card2_tag": "FPS BOOSTER",
    "gallery.card2_title": "Optimizer & 0.5ms Timer",
    "gallery.card2_desc": "Dynamic zoom FPS Fog, particle and quad culling, Windows/Discord priority, 0.5ms timer resolution, and Menu FPS Pacing.",
    "gallery.card3_tag": "MODERATION",
    "gallery.card3_title": "Kick, mute & ban presets",
    "gallery.card3_desc": "Editable reasons and durations, 1-click Discord channel shortcut, and automatic 3-minute demo recording.",
    "gallery.card4_tag": "SKINS & DUMMY",
    "gallery.card4_title": "Full skin control",
    "gallery.card4_desc": "Download skins only while frozen, enable shared GameSkins, quick skin prefixes, built-in skin database, and HSL color sliders.",

    // Modules
    "modules.eyebrow": "Modules · Complete Suite",
    "modules.title": "EVERYTHING INCLUDED",
    "modules.filter_all": "All (16)",
    "modules.filter_input": "Input & Performance",
    "modules.filter_audio": "Audio & Social",
    "modules.filter_visuals": "Visuals & HUD",
    "modules.filter_tools": "Tools & Mod",
    "modules.spec1_title": "Fast Input & Snap Tap",
    "modules.spec1_badge": "10 engines · aXv3",
    "modules.spec1_desc": "10 engines with customizable bar selector: aXv3 (Harmonic PCHIP + EWMA), aXv2, aX30, AClient, Fast, Best, Saiko, Delta, F, and Cloud. Sub-Tick Aiming, Hook/A-D decoupling with Hook Offset, PCHIP/Linear/Cubic interpolation, aXv3 for others (frozen-only option), and Snap Tap with DDNet/0xF auto-lock.",
    "modules.spec2_title": "Team Voice Chat",
    "modules.spec2_badge": "UDP + Opus",
    "modules.spec2_desc": "In-game voice chat with Push-to-Talk or configurable VAD, team-only or invite-only private rooms, AClient filter, mic gain, loopback test, HUD indicator, and persistent per-player volume.",
    "modules.spec3_title": "Music Player & Group Share",
    "modules.spec3_badge": "Rooms + Lyrics",
    "modules.spec3_desc": "Dynamic Island with album art, adaptive colors, visualizer, and synced lyrics; media keybinds, 1-to-1 and group music rooms with invite codes, and 0–200% volume slider in ESC.",
    "modules.spec4_title": "Race Stats & Mini Statboard",
    "modules.spec4_badge": "8 criteria · F1",
    "modules.spec4_desc": "Hammer/hook saves, freezes, lasts, deaths, efficiency, and hook accuracy; F1-style animated ranking, tee skin thumbnails, background calculation, keep-on-kill option, and PNG export.",
    "modules.spec5_title": "HUD Editor, Keystrokes & Net",
    "modules.spec5_badge": "DDNet / MC / Classic",
    "modules.spec5_desc": "Interactive drag-and-drop HUD editor, corner-resizable chat box (40–200%), O(1) keyboard+mouse Keystrokes in 3 styles, Packet Loss HUD, ms frametime monitor, and digital speedometer.",
    "modules.spec6_title": "FPS Booster & O(1) Architecture",
    "modules.spec6_badge": "FPS Fog + Rust IPC",
    "modules.spec6_desc": "ac_optimizer master switch culling particles while preserving audio, quad/high-detail skipping, tile/zoom FPS Fog, Windows/Discord priority control, and zero-alloc C++20/Rust pipeline.",
    "modules.spec7_title": "GameSkins, Entities & Single Assets",
    "modules.spec7_badge": "AClient Pioneer",
    "modules.spec7_desc": "First client to sync custom weapons and hooks live and remote entity packs on hook. AClient Tab logo, KB/s download limiter, frozen-only skin downloads, and standalone Single Assets.",
    "modules.spec8_title": "Hook Glow, Real Hitbox & Motion Blur",
    "modules.spec8_badge": "OpenGL + Vulkan",
    "modules.spec8_desc": "Glow and RGB Rainbow mode on hooked blocks, compile-time LUT Real Hitbox dot, Vulkan/OpenGL frame-blend Motion Blur, Dark-Glass UI theme, nameplate gradients, and Focus Mode.",
    "modules.spec9_title": "Aspect Ratio & Media Backgrounds",
    "modules.spec9_badge": "4:3–21:9 · MP4/GIF",
    "modules.spec9_desc": "Custom aspect ratio presets (4:3, 16:10, 5:4, 16:9, 21:9, or free) with Black Bars or Stretched without swapchain rebuilds, plus images, GIFs, or MP4/WebM videos as backgrounds.",
    "modules.spec10_title": "Fast Practice & Teams",
    "modules.spec10_badge": "Ghost 0–100%",
    "modules.spec10_desc": "Local simulation matching your Fast Input even while frozen, adjustable ghost, auto /spec, /tp, /save, /load, /back, auto team lock, /invite friends, and /team last up to 128 teams.",
    "modules.spec11_title": "Smart Chat & Translator",
    "modules.spec11_badge": "Click-to-Translate",
    "modules.spec11_desc": "Auto or click-to-translate per message, clickable team invites directly in chat, 512-line scrollable history, Silent Typing, AFK auto-reply, and unfreeze/tile-change desktop alerts.",
    "modules.spec12_title": "DDNet + KoG Profiles",
    "modules.spec12_badge": "Co-op Mode",
    "modules.spec12_desc": "Browse DDNet and KoG.tw player profiles in-game with smart caching and Cloudflare cooldown protection, difficulty filter, 1-click difficulty voting, and co-op missing maps comparison.",
    "modules.spec13_title": "Mod Tools & Demo Player",
    "modules.spec13_badge": "3-min Auto-Demo",
    "modules.spec13_desc": "Scoreboard & player menu actions for Mute, Kick, and Ban with editable presets, tc_mod_weapon, automatic 3-minute replay saving in demos/replays/, and enhanced demo slice markers.",
    "modules.spec14_title": "Assets Editor, Skin Stealer & Audio",
    "modules.spec14_badge": "HSLA + 4 blend modes",
    "modules.spec14_desc": "Dual donor/result canvas for Entities, Game, HUD, Particles, Emotes, and Extras (TeeLike, Screen, Multiply, Overlay) with live hot-reload, 1-click Skin Stealer, and custom game sounds.",
    "modules.spec15_title": "Friends, 1v1 Chess & Binds",
    "modules.spec15_badge": "[AC-CHESS] + PGN",
    "modules.spec15_desc": "In-game Friends tab (+ Windows Friends Widget), 1v1 server Chess with tactical arrows, 10 openings, and PGN logs, plus radial Bindwheel, Bindchat, and O(1) Warlist.",
    "modules.spec16_title": "Updater, Sync & Integrations",
    "modules.spec16_badge": "1-Click + Configs",
    "modules.spec16_desc": "1-click built-in GitHub Releases updater for <code>DDNet.exe</code>, Player Configs auto-sync, Discord Rich Presence, <code>.chai</code> ChaiScript macros, and isolated <code>ac_*</code> settings supporting <code>tc_*</code>.",

    // Credits
    "credits.eyebrow": "ACKNOWLEDGEMENTS // COMMUNITY",
    "credits.title": "CREDITS & ATTRIBUTION",
    "credits.desc": "AClient is built on the shoulders of innovators across the DDNet and Teeworlds competitive communities.",
    "credits.nova_badge": "Live HUD",
    "credits.nova_desc": "Original author of the real-time race stats overlay tracking freezes, deaths, and saves during runs.",
    "credits.bestclient_badge": "HUD & Visuals",
    "credits.bestclient_desc": "Creators of Music Player HUD, Real Hitbox, Snap Tap, Keystrokes HUD, modular HUD Editor, HSLA Assets Editor, and the Fast Practice foundation adapted and optimized in AClient.",
    "credits.ddnet_badge": "Core Engine",
    "credits.ddnet_desc": "Official DDNet 20.1 core engine powering movement physics, Vulkan/OpenGL rendering, and network security.",
    "credits.tclient_badge": "Competitive Mod",
    "credits.tclient_desc": "Inspiration and architectural base for competitive cvars, Bindwheel, Warlist, translation, and practice utilities.",

    // CTA
    "cta.title": "TRY ACLIENT IN YOUR NEXT RUN",
    "cta.desc": "All the power of DDNet 20.1 with Fast Input aXv3, Team Voice Chat, Music Share, O(1) FPS Booster, and the tools you were missing.",
    "cta.chip_os": "100% Open Source",
    "cta.chip_tc": "Compatible tc_* configs",
    "cta.box_title": "CLIENT",
    "cta.box_sub": "COMPETITIVE",

    // Footer
    "footer.desc": "Competitive, social, and O(1) high-performance client for DDNet, crafted by and for the community.",
    "footer.col1": "Explore",
    "footer.col2": "Features",
    "footer.col3": "Community",
    "footer.nav_home": "Home",
    "footer.get_aclient": "Get AClient",
    "footer.bottom": "AClient · Community open-source project based on DDNet 20.1 and TClient.",
    "footer.clock": "LOCAL TIME:",

    // FAQ
    "nav.faq": "FAQ",
    "faq.eyebrow": "COMMON QUESTIONS // QUICK GUIDE",
    "faq.title": "FREQUENTLY ASKED QUESTIONS",
    "faq.desc": "Everything about installation, Fast Input aXv3, Voice Chat, Music Share, FPS Booster, and Player Configs.",
    "faq.q1": "What is AClient and how is it different from official DDNet and TClient?",
    "faq.a1": "AClient is a free, open-source competitive client built on DDNet 20.1 and TClient with O(1) C++20/Rust optimizations. It adds 10 Fast Input engines (aXv3, aXv2, aX30, AClient, Fast, Best, Saiko, Delta, F, and Cloud) + Snap Tap, UDP+Opus Team Voice Chat, Group Music Share, live Race Stats, HUD Editor, FPS Booster, Real Hitbox, Shared GameSkins, and a 1-click updater.",
    "faq.q2": "Is AClient free, open source, and safe to use?",
    "faq.a2": "Yes. AClient is 100% free and open source. All source code and Windows releases are publicly available on GitHub (github.com/AgusClient/AClient) so anyone in the community can inspect or compile it.",
    "faq.q3": "How do I install AClient on Windows without losing my existing DDNet settings?",
    "faq.a3": "Download AClient-windows-vX.Y.Z.zip or DDNet.exe from the latest official AClient GitHub release. AClient isolates its own cvars inside settings_aclient.cfg in AppData, stays compatible with tc_* configs, and lets you update in 1 click from Settings → AClient.",
    "faq.q4": "What is Fast Input and which of the 10 engines should I choose?",
    "faq.a4": "Fast Input lowers perceived latency using input prediction. AClient offers 10 engines (aXv3 with Harmonic PCHIP + EWMA + Packet Loss, aXv2, aX30, AClient, Fast, Best, Saiko, Delta, F, and Cloud) plus Hook/A-D split and sub-tick Snap Tap. Most players start with aXv3 or aXv2 and tune for their ping.",
    "faq.q5": "How do Shared GameSkins (GameSkinOthers) and Remote Entities work?",
    "faq.a5": "AClient syncs custom weapons, hooks, and hammers in the cloud with a configurable KB/s bandwidth limiter, alongside Remote Entities on hook, standalone Single Assets, and RGB Rainbow Hook Glow.",
    "faq.q6": "How do I browse or submit settings in Player Configs?",
    "faq.a6": "Open Player Configs to explore verified sensitivity, DPI, cl_mouse_max_distance, resolution, and Hz settings and download .cfg files instantly. Submit or update yours via Discord or AClient startup auto-sync.",
    "faq.q7": "How do Team Voice Chat and Group Music Share work in-game?",
    "faq.a7": "Voice Chat runs over UDP + Opus with Push-to-Talk or VAD, team-only or private rooms, and saved per-player volume. Group Music Share streams live stereo music 1-to-1 or in room-code groups with a 0–200% volume slider right in the ESC menu.",
    "faq.q8": "What do the FPS Booster (ac_optimizer) and HUD Editor improve?",
    "faq.a8": "ac_optimizer culls heavy particles and layers while keeping sounds intact, applies camera-area FPS Fog, and prioritizes DDNet without throttling Discord. The HUD Editor lets you drag and resize RaceStats, Music Player, Keystrokes, and the chat box (40–200%) live."
  },

  ru: {
    // Meta
    "meta.title": "AClient // Соревновательный клиент для DDNet · Fast Input и Race Stats",
    "meta.description": "AClient: соревновательный клиент для DDNet и Teeworlds с Fast Input (8 движков, включая aXv2), конфигами игроков, общими GameSkin, Hook Glow и Race Stats.",

    // Nav
    "nav.configs": "Конфиги игроков",
    "nav.modtools": "Mod Tools",
    "nav.gameskin": "GameSkin & Glow",
    "nav.philosophy": "Идея",
    "nav.anatomy": "Race Stats",
    "nav.sound_lab": "Fast Input",
    "nav.gallery": "Галерея",
    "nav.specs": "Модули",
    "nav.credits": "Авторы",
    "nav.download": "Скачать",

    // Preloader
    "preloader.status": "ЗАГРУЗКА КЛИЕНТА",

    // Hero
    "hero.badge": "ACLIENT // ОТКРЫТЫЙ КОД · СОРЕВНОВАТЕЛЬНЫЙ КЛИЕНТ ДЛЯ DDNET",
    "hero.title1": "МЕНЬШЕ ЗАДЕРЖКА.",
    "hero.title2": "ВЫШЕ ТОЧНОСТЬ.",
    "hero.desc": "AClient выводит DDNet на новый уровень: движки Fast Input, живой Race Stats с анимированным рейтингом, инструменты тренировки, редактор ассетов и меню для соревновательной игры.",
    "hero.theme_label": "ТЕМА САЙТА:",
    "hero.btn_racestats": "Смотреть Race Stats",
    "hero.btn_github": "Исходный код на GitHub",
    "hero.btn_kofi": "Поддержать на Ko-fi",
    "hero.btn_discord": "Сообщество Discord",
    "hero.hint_rotate": "Вращать на 360°",
    "hero.hud1_label": "Fast Input",
    "hero.hud1_unit": "движков",
    "hero.hud1_sub": "aXv3, aXv2, Fast, Best, Saiko, Delta, F и Cloud",
    "hero.hud2_label": "Race Stats",
    "hero.hud2_unit": "критериев",
    "hero.hud2_sub": "Живой рейтинг в стиле F1 со вспышками обгонов",
    "hero.hud3_label": "Редактор ассетов",
    "hero.hud3_unit": "режима",
    "hero.hud3_sub": "TeeLike, Screen, Multiply и Overlay",
    "hero.hud4_label": "Конфигурация",
    "hero.hud4_unit": "своя",
    "hero.hud4_sub": "изолированный settings_aclient.cfg в AppData",

    // Themes
    "theme.default": "Фиолетовый // 01",
    "theme.fuchsia": "Фуксия // 02",
    "theme.azure": "Циан // 03",
    "theme.gold": "Золотой // 04",

    // Marquee
    "marquee.racestats": "RACE STATS В РЕАЛЬНОМ ВРЕМЕНИ",
    "marquee.editor": "РЕДАКТОР АССЕТОВ",
    "marquee.profiles": "ПРОФИЛИ DDNET + KOG",

    // Mod Tools
    "mod.eyebrow": "Mod Tools",
    "mod.title": "МОДЕРАЦИЯ БЕЗ ЛИШНИХ ДЕЙСТВИЙ",
    "mod.desc": "Встроенные инструменты модератора: быстрые действия над любым игроком и готовые пресеты наказаний.",
    "mod.card1_title": "Меню игрока",
    "mod.card1_sub": "Нажмите на игрока и действуйте мгновенно",
    "mod.card1_li1": "Наблюдать, скопировать скин и открыть профиль на DDNet, DDNet Web или KoG Web",
    "mod.card1_li2": "Раздел модерации с <strong>Mute ID</strong>, <strong>Kick</strong> и <strong>Ban</strong>",
    "mod.card1_li3": "Всё прямо из меню, без ввода консольных команд",
    "mod.card2_title": "Вкладка Mod",
    "mod.card2_sub": "Редактируемые пресеты для каждого наказания",
    "mod.card2_li1": "Автоматическая запись 3-минутной демки при кике или бане",
    "mod.card2_li2": "Пресеты для <strong>Kick</strong>, <strong>Mute</strong> (длительность и причины) и <strong>Ban</strong> (минуты и причины)",
    "mod.card2_li3": "Режим теста на Dummy и быстрый переход в канал Discord",
    "mod.card2_li4": "Сброс настроек по умолчанию в один клик",

    // GameSkin Others
    "gameskin.eyebrow": "Визуальные инновации",
    "gameskin.title": "ОБЩИЕ АССЕТЫ И HOOK GLOW",
    "gameskin.lead": "Исторически в Teeworlds и DDNet оружие, хук и entities всегда были статичными локальными текстурами. <span class=\"highlight\">AClient — первый клиент в истории игры с общими GameSkins и удалёнными Entities</span> в реальном времени, а также эффектом Hook Glow.",
    "gameskin.chip1": "Пионер в DDNet / Teeworlds",
    "gameskin.chip2": "Облачные GameSkins",
    "gameskin.chip3": "Удалённые Entities",
    "gameskin.chip4": "Динамический Hook Glow",
    "gameskin.f1_badge": "Разработка и инновация AClient",
    "gameskin.f1_title": "Общие GameSkins (GameSkinOthers)",
    "gameskin.f1_desc": "Раньше все игроки видели одну и ту же локальную текстуру. AClient добавил облачную синхронизацию: каждый ти показывает своё оружие, хук и молот с автоматической загрузкой на лету.",
    "gameskin.f2_badge": "Впервые в клиенте",
    "gameskin.f2_title": "Удалённые и динамические Entities",
    "gameskin.f2_desc": "Синхронизация слоёв entities между игроками в реальном времени. Позволяет тайлам и entities интерактивно реагировать на хук и действия каждого игрока на сервере.",
    "gameskin.f3_badge": "Соревновательный эффект",
    "gameskin.f3_title": "Настраиваемый Hook Glow",
    "gameskin.f3_desc": "Свечение и динамический ореол вдоль линии хука. Улучшает видимость быстрых хуков в гонках и сложных сейвах с настраиваемыми цветами и яркостью.",
    "gameskin.caption_title": "Синхронизация в реальном времени",
    "gameskin.caption_sub": "Смотрите кастомные скины и ассеты каждого игрока с AClient",

    // Vision
    "vision.eyebrow": "Почему AClient",
    "vision.title": "СОЗДАН ДЛЯ СЕРЬЁЗНОЙ ИГРЫ",
    "vision.lead": "Клиент на базе DDNet и TClient, который <span class=\"highlight\">даёт вам полный контроль и данные</span>: ввод, статистика, тренировка и кастомизация.",
    "vision.body": "Каждый модуль решает реальную задачу в гонках: снижение задержки ввода, анализ игры команды, удобная тренировка и изолированный конфиг с обратной совместимостью для биндов <code>tc_*</code>.",
    "vision.chip1": "100% Open Source",
    "vision.chip_base": "На базе DDNet / TClient",
    "vision.chip2": "Изолированный конфиг ac_",
    "vision.chip3": "Скрипты ChaiScript",
    "vision.card_title": "Панель ввода",
    "vision.card_sub": "Sub-Tick прицеливание, настраиваемая панель (10 движков с aXv3), Offset хука A/D, PCHIP и aXv3 для других",

    // Race Stats
    "stats.eyebrow": "Race Stats",
    "stats.title": "АНАЛИЗИРУЙТЕ КАЖДЫЙ ЗАБЕГ",
    "stats.desc": "Нажимайте на точки пульсации, чтобы узнать, за что отвечает каждая часть панели.",
    "stats.pin1_tag": "ИСТОРИЯ",
    "stats.pin1_title": "Сохранённые логи",
    "stats.pin1_desc": "Каждый забег сохраняется с картой, командой, временем и причиной сохранения (Auto, Finish). Открывайте в любой момент.",
    "stats.pin2_tag": "ЖИВАЯ ТАБЛИЦА",
    "stats.pin2_title": "Статистика игроков",
    "stats.pin2_desc": "Фризы, молоты, смерти, эффективность, баланс и время каждого ти с сортировкой по 8 критериям.",
    "stats.pin3_tag": "АВТОСОХРАНЕНИЕ",
    "stats.pin3_title": "Авто-запись",
    "stats.pin3_desc": "Сохранение перед /kill или /team, на финише карты или только при прохождении. Настраиваемая длительность и лимит логов.",
    "stats.pin4_tag": "ПОДЕЛИТЬСЯ",
    "stats.pin4_title": "Экспорт в PNG",
    "stats.pin4_desc": "Экспортируйте итоги забега в виде изображения, чтобы поделиться с командой.",

    // Fast Input
    "input.eyebrow": "Fast Input",
    "input.title": "ВОСЕМЬ ДВИЖКОВ НА ВЫБОР",
    "input.desc": "Проведите курсором по волне, чтобы изменить сигнал, и выберите движок для сравнения отклика. Интерактивная визуализация скорости реакции ввода.",
    "input.control_label": "РЕЖИМ FAST INPUT:",
    "input.btn_best": "Лучший",

    // Gallery
    "gallery.eyebrow": "В действии",
    "gallery.title": "ГАЛЕРЕЯ",
    "gallery.card1_tag": "ПРОФИЛИ",
    "gallery.card1_title": "Команды и непройденные карты",
    "gallery.card1_desc": "Ищите игроков в DDNet или KoG, определяйте свою команду и смотрите общие непройденные карты по сложности.",
    "gallery.card2_tag": "ИГРОКИ",
    "gallery.card2_title": "Быстрое меню",
    "gallery.card2_desc": "Наблюдение, копирование скина, открытие профилей DDNet и KoG и действия модерации в один клик.",
    "gallery.card3_tag": "МОДЕРАЦИЯ",
    "gallery.card3_title": "Пресеты kick, mute и ban",
    "gallery.card3_desc": "Готовые причины и сроки наказаний с автоматической записью 3-минутной демки.",
    "gallery.card4_tag": "RACE STATS",
    "gallery.card4_title": "Результаты забега",
    "gallery.card4_desc": "Сравнивайте игроков команды в одной таблице и сохраняйте как картинку.",

    // Modules
    "modules.eyebrow": "Модули",
    "modules.title": "ВСЁ УЖЕ ВКЛЮЧЕНО",
    "modules.spec1_title": "Fast Input",
    "modules.spec1_badge": "8 движков",
    "modules.spec1_desc": "10 движков с настраиваемой панелью: aXv3 (Harmonic PCHIP + EWMA), aXv2, aX30, AClient, Fast, Best, Saiko, Delta, F и Cloud. Sub-tick aiming, разделение Hook/A-D с Offset хука, интерполяция (PCHIP, 1:1, Cubic), aXv3 для других ти (только в заморозке) и Snap Tap.",
    "modules.spec2_title": "Race Stats & HUD",
    "modules.spec2_badge": "8 критериев",
    "modules.spec2_desc": "Определение сейвов (молот и хук), анимированный рейтинг в стиле F1, настройка масштаба, позиции и прозрачности HUD и автосохранение истории.",
    "modules.spec3_title": "Fast Practice и команды",
    "modules.spec3_badge": "Ghost 0–100%",
    "modules.spec3_desc": "Настраиваемая прозрачность призрака, авто /spec на оригинал, авто-блокировка команды с задержкой и команды /invite all и /invite friends.",
    "modules.spec4_title": "Редактор Game Assets",
    "modules.spec4_badge": "HSLA + 4 режима",
    "modules.spec4_desc": "Двойной холст донор/результат для Entities, Game, HUD, Particles, Emoticons и Extras. Билинейное масштабирование, перекраска HSLA и экспорт PNG с горячей перезагрузкой.",
    "modules.spec5_title": "Чат и уведомления",
    "modules.spec5_badge": "Silent Typing",
    "modules.spec5_desc": "Скрывайте свой или чужой индикатор набора, управляйте локальным эхом и получайте фоновые уведомления при разморозке или движении в AFK.",
    "modules.spec6_title": "Интеграции",
    "modules.spec6_badge": "Discord + ChaiScript",
    "modules.spec6_desc": "Discord Rich Presence с картой и статусом, скрипты .chai для макросов, визуальные эффекты (следы, радуга, питомцы) и отдельный конфиг <code>ac_</code>.",
    "modules.spec7_title": "Skin Stealer",
    "modules.spec7_badge": "Копировать скины",
    "modules.spec7_desc": "Копируйте скин любого игрока в один клик.",
    "modules.spec8_title": "Звуки игры",
    "modules.spec8_badge": "Свой звук",
    "modules.spec8_desc": "Заменяйте игровые звуки на любые по своему вкусу.",
    "modules.spec9_title": "Общие GameSkins и Entities",
    "modules.spec9_badge": "Пионер AClient",
    "modules.spec9_desc": "Первый клиент в Teeworlds/DDNet с живой синхронизацией индивидуального оружия, хуков и динамических слоёв entities.",
    "modules.spec10_title": "Hook Glow",
    "modules.spec10_badge": "Динамический Glow",
    "modules.spec10_desc": "Настраиваемое свечение и ореол вдоль линии хука для лучшей читаемости и стиля при каждом выстреле.",

    // Credits
    "credits.eyebrow": "БЛАГОДАРНОСТИ // СООБЩЕСТВО",
    "credits.title": "АВТОРЫ И БЛАГОДАРНОСТИ",
    "credits.desc": "AClient создан благодаря разработкам и идеям соревновательного сообщества DDNet и Teeworlds.",
    "credits.nova_badge": "Live HUD",
    "credits.nova_desc": "Оригинальный автор живого оверлея статистики, отслеживающего фризы, смерти и сейвы во время забега.",
    "credits.bestclient_badge": "Graphic Suite",
    "credits.bestclient_desc": "Создатели встроенного редактора ассетов с двойным холстом и режимами смешивания HSLA (TeeLike, Screen, Multiply, Overlay).",
    "credits.ddnet_badge": "Core Engine",
    "credits.ddnet_desc": "Официальный движок DDNet, обеспечивающий физику движения, сетевой код и честную игру.",
    "credits.tclient_badge": "Competitive Mod",
    "credits.tclient_desc": "Вдохновение и модульная база для продвинутых соревновательных настроек, интеграций и тренировочных инструментов.",

    // CTA
    "cta.title": "ПОПРОБУЙТЕ ACLIENT В СЛЕДУЮЩЕМ ЗАБЕГЕ",
    "cta.desc": "Вся мощь DDNet и инструменты, которых вам не хватало. Присоединяйтесь к сообществу и следите за обновлениями.",
    "cta.chip_os": "100% Open Source",
    "cta.chip_tc": "Совместимость с tc_*",
    "cta.box_title": "КЛИЕНТ",
    "cta.box_sub": "СОРЕВНОВАТЕЛЬНЫЙ",

    // Footer
    "footer.desc": "Соревновательный клиент и инструменты тренировки для DDNet, созданные сообществом и для сообщества.",
    "footer.col1": "Разделы",
    "footer.col2": "Функции",
    "footer.col3": "Сообщество",
    "footer.nav_home": "Главная",
    "footer.get_aclient": "Скачать AClient",
    "footer.bottom": "AClient · Открытый проект сообщества на базе DDNet и TClient.",
    "footer.clock": "МЕСТНОЕ ВРЕМЯ:",

    // FAQ
    "nav.faq": "Вопросы (FAQ)",
    "faq.eyebrow": "ЧАСТЫЕ ВОПРОСЫ // ГАЙД",
    "faq.title": "ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ",
    "faq.desc": "Всё об установке, движках Fast Input, совместимости с DDNet и конфигах игроков.",
    "faq.q1": "Что такое AClient и чем он отличается от официального DDNet и TClient?",
    "faq.a1": "AClient — бесплатный соревновательный клиент с открытым исходным кодом для DDNet и Teeworlds на базе DDNet и TClient. Он добавляет 8 движков Fast Input (включая aXv3 и aXv2), общие GameSkin в реальном времени (GameSkinOthers), удалённые Entities, Hook Glow, живой HUD Race Stats в стиле F1, встроенный редактор ассетов HSLA и инструменты тренировки и модерации.",
    "faq.q2": "Является ли AClient бесплатным и безопасным?",
    "faq.a2": "Да, AClient на 100% бесплатен и имеет открытый исходный код: весь код и релизы доступны на GitHub (github.com/AgusClient/AClient).",
    "faq.q3": "Как установить AClient на Windows, не потеряв старые настройки?",
    "faq.a3": "Скачайте DDNet.exe из последнего релиза AClient и поместите в папку DDNet. Клиент хранит свои настройки отдельно в settings_aclient.cfg в AppData и сохраняет совместимость с конфигами DDNet и tc_*.",
    "faq.q4": "Что такое Fast Input и какой из 8 движков выбрать?",
    "faq.a4": "Fast Input снижает ощущаемую задержку ввода с помощью предикции. В AClient есть 8 движков (aXv3, aXv2, Fast, Best, Saiko, Delta, F и Cloud) с настройкой запаса предикции, адаптивной компенсацией джиттера и интерполяцией. Большинству игроков лучше начать с aXv3 или aXv2.",
    "faq.q5": "Как работают общие GameSkin (GameSkinOthers) и удалённые Entities?",
    "faq.a5": "AClient синхронизирует пользовательские скины оружия и хука каждого игрока через облако в реальном времени с автоматической подгрузкой, а также поддерживает слои удалённых Entities и настраиваемый Hook Glow.",
    "faq.q6": "Как посмотреть или добавить свой конфиг в «Конфиги игроков»?",
    "faq.a6": "Откройте раздел «Конфиги игроков», чтобы посмотреть чувствительность, DPI, cl_mouse_max_distance, разрешение и Гц проверенных игроков. Добавить или обновить свой конфиг можно через Discord или прямо из AClient."
  },

  de: {
    // Meta
    "meta.title": "AClient // Kompetitiver DDNet-Client · Fast Input & Race Stats",
    "meta.description": "AClient: kompetitiver Client für DDNet und Teeworlds mit Fast Input (8 Engines inkl. aXv2), Spieler-Configs, geteilten GameSkins, Hook Glow und Race Stats.",

    // Nav
    "nav.configs": "Spieler-Configs",
    "nav.modtools": "Mod Tools",
    "nav.gameskin": "GameSkin & Glow",
    "nav.philosophy": "Vision",
    "nav.anatomy": "Race Stats",
    "nav.sound_lab": "Fast Input",
    "nav.gallery": "Galerie",
    "nav.specs": "Module",
    "nav.credits": "Credits",
    "nav.download": "Download",

    // Preloader
    "preloader.status": "CLIENT WIRD GELADEN",

    // Hero
    "hero.badge": "ACLIENT // OPEN SOURCE · KOMPETITIVER CLIENT FÜR DDNET",
    "hero.title1": "WENIGER LATENZ.",
    "hero.title2": "MEHR PRÄZISION.",
    "hero.desc": "AClient hebt DDNet auf das nächste Level: Fast-Input-Engines, Live-Race-Stats mit animiertem Ranking, Trainings-Tools, Asset-Editor und ein Menü für kompetitive Spieler.",
    "hero.theme_label": "WEB-THEME:",
    "hero.btn_racestats": "Race Stats ansehen",
    "hero.btn_github": "Open Source auf GitHub",
    "hero.btn_kofi": "Auf Ko-fi unterstützen",
    "hero.btn_discord": "Discord-Community",
    "hero.hint_rotate": "Um 360° drehen",
    "hero.hud1_label": "Fast Input",
    "hero.hud1_unit": "Engines",
    "hero.hud1_sub": "aXv3, aXv2, Fast, Best, Saiko, Delta, F und Cloud",
    "hero.hud2_label": "Race Stats",
    "hero.hud2_unit": "Kriterien",
    "hero.hud2_sub": "Live-F1-Ranking mit Überhol-Animationen",
    "hero.hud3_label": "Asset-Editor",
    "hero.hud3_unit": "Modi",
    "hero.hud3_sub": "TeeLike, Screen, Multiply und Overlay",
    "hero.hud4_label": "Konfiguration",
    "hero.hud4_unit": "isoliert",
    "hero.hud4_sub": "eigene settings_aclient.cfg in AppData",

    // Themes
    "theme.default": "Violett // 01",
    "theme.fuchsia": "Fuchsia // 02",
    "theme.azure": "Cyan // 03",
    "theme.gold": "Gold // 04",

    // Marquee
    "marquee.racestats": "LIVE RACE STATS",
    "marquee.editor": "ASSET-EDITOR",
    "marquee.profiles": "DDNET + KOG PROFILE",

    // Mod Tools
    "mod.eyebrow": "Mod Tools",
    "mod.title": "REIBUNGSLOSE MODERATION",
    "mod.desc": "Integrierte Moderatoren-Werkzeuge: Schnellaktionen für jeden Spieler und konfigurierbare Straf-Presets.",
    "mod.card1_title": "Spielermenü",
    "mod.card1_sub": "Spieler anklicken und sofort handeln",
    "mod.card1_li1": "Zuschauen, Skin kopieren und Profile auf DDNet, DDNet Web oder KoG Web öffnen",
    "mod.card1_li2": "Moderationsbereich mit <strong>Mute ID</strong>, <strong>Kick</strong> und <strong>Ban</strong>",
    "mod.card1_li3": "Alles direkt im Menü ohne Konsolenbefehle",
    "mod.card2_title": "Mod-Tab",
    "mod.card2_sub": "Bearbeitbare Presets für jede Maßnahme",
    "mod.card2_li1": "Automatische 3-Minuten-Demoaufnahme bei Kick oder Ban",
    "mod.card2_li2": "Presets für <strong>Kick</strong>, <strong>Mute</strong> (Dauer & Gründe) und <strong>Ban</strong> (Minuten & Gründe)",
    "mod.card2_li3": "Option zum Moderieren des eigenen Dummys (Testmodus) und Discord-Direktlink",
    "mod.card2_li4": "Standardwerte mit einem Klick zurücksetzen",

    // GameSkin Others
    "gameskin.eyebrow": "Visuelle Innovation & Ästhetik",
    "gameskin.title": "GETEILTE ASSETS & HOOK GLOW",
    "gameskin.lead": "In Teeworlds und DDNet waren Waffen, Hooks und Entities historisch immer statische lokale Texturen. <span class=\"highlight\">AClient ist der erste Client in der Geschichte des Spiels mit geteilten GameSkins und Remote-Entities</span> in Echtzeit sowie Effekten wie Hook Glow.",
    "gameskin.chip1": "Pionier in DDNet / Teeworlds",
    "gameskin.chip2": "Cloud-GameSkins",
    "gameskin.chip3": "Live-Remote-Entities",
    "gameskin.chip4": "Dynamischer Hook Glow",
    "gameskin.f1_badge": "Entwickelt von AClient",
    "gameskin.f1_title": "Geteilte GameSkins (GameSkinOthers)",
    "gameskin.f1_desc": "Wo früher jeder Spieler dieselbe lokale Textur sehen musste, bietet AClient Cloud-Synchronisation: Jeder Tee zeigt seine eigenen Waffen, Hooks und Hämmer live im Spiel mit automatischem Download.",
    "gameskin.f2_badge": "Weltweit erster Client",
    "gameskin.f2_title": "Remote- & Dynamische Entities",
    "gameskin.f2_desc": "Echtzeit-Synchronisation von Entity-Ebenen zwischen Spielern. Entities und Tiles reagieren interaktiv und gemeinsam auf Hook und Aktionen jedes Tees auf dem Server.",
    "gameskin.f3_badge": "Kompetitiver Effekt",
    "gameskin.f3_title": "Anpassbarer Hook Glow",
    "gameskin.f3_desc": "Leuchtender Schein und dynamischer Halo entlang des Hooks. Verbessert die Sichtbarkeit schneller Hooks bei Rennen und knappen Saves mit frei wählbaren Farben.",
    "gameskin.caption_title": "Echtzeit-Synchronisation",
    "gameskin.caption_sub": "Sieh die individuellen Skins und Assets jedes verbundenen AClient-Spielers",

    // Vision
    "vision.eyebrow": "Warum AClient",
    "vision.title": "GEMACHT FÜR AMBITIONIERTE SPIELER",
    "vision.lead": "Ein Client auf Basis von DDNet und TClient, der <span class=\"highlight\">Daten und Kontrolle in deine Hände legt</span>: Input, Statistiken, Training und Personalisierung.",
    "vision.body": "Jedes Modul löst ein echtes Problem im Rennen: weniger Eingabeverzögerung, klare Teamanalyse, flüssiges Training und eine sauber getrennte Konfiguration mit Rückwärtskompatibilität für <code>tc_*</code>-Binds.",
    "vision.chip1": "100% Open Source",
    "vision.chip_base": "Basiert auf DDNet / TClient",
    "vision.chip2": "Isolierte ac_-Konfiguration",
    "vision.chip3": "ChaiScript-Engine",
    "vision.card_title": "Input-Panel",
    "vision.card_sub": "Sub-Tick-Aiming, anpassbare Engine-Leiste (10 Modi inkl. aXv3), Hook/A-D-Offset, PCHIP & aXv3 für andere",

    // Race Stats
    "stats.eyebrow": "Race Stats",
    "stats.title": "ANALYSIERE JEDEN RUN",
    "stats.desc": "Klicke auf die Markierungspunkte, um die Funktion jedes Bereichs zu sehen.",
    "stats.pin1_tag": "VERLAUF",
    "stats.pin1_title": "Gespeicherte Logs",
    "stats.pin1_desc": "Jeder Run wird mit Map, Team, Zeit und Grund (Auto, Finish) gespeichert und ist jederzeit abrufbar.",
    "stats.pin2_tag": "LIVE-TABELLE",
    "stats.pin2_title": "Spieler-Statistiken",
    "stats.pin2_desc": "Freezes, Hammer, Tode, Effizienz, Balance und Zeit pro Tee, sortierbar nach 8 Kriterien.",
    "stats.pin3_tag": "AUTO-SPEICHERN",
    "stats.pin3_title": "Automatisches Speichern",
    "stats.pin3_desc": "Speichere vor /kill oder /team, beim Ziel oder nur bei Abschluss. Mindestdauer und Log-Limit frei einstellbar.",
    "stats.pin4_tag": "TEILEN",
    "stats.pin4_title": "PNG-Export",
    "stats.pin4_desc": "Exportiere das Run-Ergebnis als sauberes Bild, um es mit deinem Team zu teilen.",

    // Fast Input
    "input.eyebrow": "Fast Input",
    "input.title": "ACHT ENGINES, DEINE WAHL",
    "input.desc": "Bewege den Mauszeiger über die Welle, um das Signal zu verformen, und wähle eine Engine zum Vergleichen. Eine interaktive Visualisierung der Eingabereaktion.",
    "input.control_label": "FAST-INPUT-ENGINE:",
    "input.btn_best": "Best",

    // Gallery
    "gallery.eyebrow": "In Aktion",
    "gallery.title": "GALERIE",
    "gallery.card1_tag": "PROFILE",
    "gallery.card1_title": "Teams & fehlende Maps",
    "gallery.card1_desc": "Suche Spieler auf DDNet oder KoG, erkenne dein Team automatisch und filtere gemeinsam fehlende Maps nach Schwierigkeit.",
    "gallery.card2_tag": "SPIELER",
    "gallery.card2_title": "Schnellmenü",
    "gallery.card2_desc": "Zuschauen, Skin kopieren, Web-Profile öffnen und Moderationsaktionen mit einem Klick.",
    "gallery.card3_tag": "MODERATION",
    "gallery.card3_title": "Kick-, Mute- & Ban-Presets",
    "gallery.card3_desc": "Fertige Gründe und Laufzeiten inklusive automatischer 3-Minuten-Demoaufnahme.",
    "gallery.card4_tag": "RACE STATS",
    "gallery.card4_title": "Run-Ergebnisse",
    "gallery.card4_desc": "Vergleiche Teamkollegen direkt in einer Tabelle und exportiere sie als Grafik.",

    // Modules
    "modules.eyebrow": "Module",
    "modules.title": "ALLES ENTHALTEN",
    "modules.spec1_title": "Fast Input",
    "modules.spec1_badge": "8 Engines",
    "modules.spec1_desc": "10 Engines mit anpassbarer Leiste: aXv3 (Harmonic PCHIP + EWMA), aXv2, aX30, AClient, Fast, Best, Saiko, Delta, F und Cloud. Sub-Tick-Aiming, Hook/A-D-Trennung mit Hook-Offset, Interpolation (PCHIP, 1:1, Kubisch), aXv3 für andere Tees (nur eingefroren) und Snap Tap.",
    "modules.spec2_title": "Race Stats & HUD",
    "modules.spec2_badge": "8 Kriterien",
    "modules.spec2_desc": "Hammer- & Hook-Save-Erkennung, animiertes F1-Ranking, anpassbare HUD-Größe, Position und Transparenz plus Auto-Save-Verlauf.",
    "modules.spec3_title": "Fast Practice & Teams",
    "modules.spec3_badge": "Ghost 0–100%",
    "modules.spec3_desc": "Einstellbare Ghost-Transparenz, Auto-/spec zum Original, zeitgesteuertes Auto-Team-Lock sowie /invite all und /invite friends.",
    "modules.spec4_title": "Game Assets Editor",
    "modules.spec4_badge": "HSLA + 4 Modi",
    "modules.spec4_desc": "Doppel-Canvas (Quelle/Ergebnis) für Entities, Game, HUD, Particles, Emotes und Extras. Bilineare Skalierung, HSLA-Färbung und PNG-Export mit Hot-Reload.",
    "modules.spec5_title": "Chat & Hinweise",
    "modules.spec5_badge": "Silent Typing",
    "modules.spec5_desc": "Verstecke deine oder fremde Tipp-Blasen, steuere lokales Echo und erhalte Benachrichtigungen beim Entfrieren oder bei Bewegung im AFK-Modus.",
    "modules.spec6_title": "Integrationen",
    "modules.spec6_badge": "Discord + ChaiScript",
    "modules.spec6_desc": "Discord Rich Presence mit Map & Status, .chai-Skripte für Makros, visuelle Extras (Trails, Rainbow, Pets) und eigene <code>ac_</code>-Konfiguration.",
    "modules.spec7_title": "Skin Stealer",
    "modules.spec7_badge": "Skins kopieren",
    "modules.spec7_desc": "Kopiere den Skin eines beliebigen Spielers mit nur einem Klick.",
    "modules.spec8_title": "Spiel-Audio",
    "modules.spec8_badge": "Eigene Sounds",
    "modules.spec8_desc": "Tausche Spielgeräusche ganz nach deinem Geschmack aus.",
    "modules.spec9_title": "Geteilte GameSkins & Entities",
    "modules.spec9_badge": "AClient-Pionier",
    "modules.spec9_desc": "Erster Client in Teeworlds/DDNet mit Live-Synchronisation individueller Waffen, Hooks und dynamischer Remote-Entities.",
    "modules.spec10_title": "Hook Glow",
    "modules.spec10_badge": "Dynamischer Glow",
    "modules.spec10_desc": "Konfigurierbares Leuchten entlang der Hook-Linie für bessere Übersicht und Optik bei jedem Schuss.",

    // Credits
    "credits.eyebrow": "DANKSAGUNG // COMMUNITY",
    "credits.title": "CREDITS & ANERKENNUNG",
    "credits.desc": "AClient entsteht dank der Innovationen und Entwicklungen aus der DDNet- und Teeworlds-Community.",
    "credits.nova_badge": "Live HUD",
    "credits.nova_desc": "Ursprünglicher Autor des Live-Statistik-Overlays für Freezes, Tode und Saves während des Runs.",
    "credits.bestclient_badge": "Graphic Suite",
    "credits.bestclient_desc": "Entwickler des integrierten Asset-Editors mit Doppel-Canvas und HSLA-Mischmodi (TeeLike, Screen, Multiply, Overlay).",
    "credits.ddnet_badge": "Core Engine",
    "credits.ddnet_desc": "Offizielle DDNet-Engine als Grundlage für Physik, Netcode und fairen Wettbewerb.",
    "credits.tclient_badge": "Competitive Mod",
    "credits.tclient_desc": "Inspiration und modulare Basis für kompetitive Einstellungen, Integrationen und Trainingsfunktionen.",

    // CTA
    "cta.title": "TESTE ACLIENT BEI DEINEM NÄCHSTEN RUN",
    "cta.desc": "Die volle Power von DDNet mit den Werkzeugen, die dir gefehlt haben. Tritt der Community bei und bleib auf dem Laufenden.",
    "cta.chip_os": "100% Open Source",
    "cta.chip_tc": "Kompatible tc_*-Configs",
    "cta.box_title": "CLIENT",
    "cta.box_sub": "KOMPETITIV",

    // Footer
    "footer.desc": "Kompetitiver Trainings- und Race-Client für DDNet, entwickelt von und für die Community.",
    "footer.col1": "Entdecken",
    "footer.col2": "Funktionen",
    "footer.col3": "Community",
    "footer.nav_home": "Start",
    "footer.get_aclient": "AClient holen",
    "footer.bottom": "AClient · Open-Source-Community-Projekt auf Basis von DDNet und TClient.",
    "footer.clock": "ORTSZEIT:",

    // FAQ
    "nav.faq": "FAQ",
    "faq.eyebrow": "HÄUFIGE FRAGEN // KURZANLEITUNG",
    "faq.title": "HÄUFIG GESTELLTE FRAGEN",
    "faq.desc": "Alles über Installation, Fast-Input-Engines, DDNet-Kompatibilität und Spieler-Configs.",
    "faq.q1": "Was ist AClient und wie unterscheidet er sich von offiziellem DDNet und TClient?",
    "faq.a1": "AClient ist ein kostenloser Open-Source-Wettkampfclient für DDNet und Teeworlds auf Basis von DDNet und TClient. Er bietet 8 Fast-Input-Engines (inkl. aXv3 und aXv2), geteilte Echtzeit-GameSkins (GameSkinOthers), Remote Entities, anpassbares Hook Glow, ein Live-Race-Stats-HUD im F1-Stil, einen integrierten HSLA-Asset-Editor sowie Trainings- und Moderationstools.",
    "faq.q2": "Ist AClient kostenlos, Open Source und sicher?",
    "faq.a2": "Ja, AClient ist zu 100 % kostenlos und Open Source. Der komplette Quellcode und alle Windows-Releases sind öffentlich auf GitHub (github.com/AgusClient/AClient) einsehbar.",
    "faq.q3": "Wie installiere ich AClient unter Windows, ohne meine Einstellungen zu verlieren?",
    "faq.a3": "Lade DDNet.exe aus dem aktuellen AClient-Release herunter und lege die Datei in deinen DDNet-Ordner. AClient speichert eigene Einstellungen isoliert in settings_aclient.cfg (AppData) und bleibt mit bestehenden DDNet- und tc_*-Configs kompatibel.",
    "faq.q4": "Was ist Fast Input und welche der 8 Engines sollte ich nutzen?",
    "faq.a4": "Fast Input reduziert die wahrgenommene Eingabeverzögerung durch Input-Prediction. AClient bietet 8 Engines (aXv3, aXv2, Fast, Best, Saiko, Delta, F und Cloud) samt Prediction-Margin, adaptiver Jitter-Kompensation und Interpolation. Für die meisten Spieler sind aXv3 oder aXv2 der beste Startpunkt.",
    "faq.q5": "Wie funktionieren geteilte GameSkins (GameSkinOthers) und Remote Entities?",
    "faq.a5": "AClient synchronisiert individuelle Waffen- und Hook-Skins jedes Spielers in Echtzeit über die Cloud mit automatischem Nachladen, ergänzt durch Remote-Entities-Ebenen und konfigurierbares Hook Glow.",
    "faq.q6": "Wie finde oder teile ich Einstellungen in Spieler-Configs?",
    "faq.a6": "Im Bereich Spieler-Configs findest du verifizierte Angaben zu Sensitivität, DPI, cl_mouse_max_distance, Auflösung und Hz. Eigene Configs lassen sich per Discord-Login oder direkt aus AClient heraus einreichen."
  }
};

function detectBrowserLanguage() {
  const docDefault = document.documentElement.getAttribute('data-default-lang');
  if (docDefault && translations[docDefault]) {
    return docDefault;
  }

  const saved = localStorage.getItem('aclient_lang');
  if (saved && translations[saved]) {
    return saved;
  }

  const langs = (Array.isArray(navigator.languages) && navigator.languages.length > 0)
    ? navigator.languages
    : [navigator.language || navigator.userLanguage || 'en'];

  for (const entry of langs) {
    if (!entry) continue;
    const code = String(entry).toLowerCase().split('-')[0];
    if (translations[code]) {
      return code;
    }
  }
  return 'en';
}

class I18nManager {
  constructor() {
    this.initialDocLang = document.documentElement.getAttribute('data-default-lang') || document.documentElement.lang || 'es';
    this.currentLang = detectBrowserLanguage();
    this.needsDomSync = false;
  }

  init() {
    this.setupDropdown();
    this.applyLanguage(this.currentLang);
  }

  setupDropdown() {
    const toggleBtn = document.getElementById('langToggleBtn');
    const menu = document.getElementById('langMenu');
    const options = document.querySelectorAll('.lang-option');

    if (!toggleBtn || !menu) return;

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = menu.classList.contains('active');
      if (isOpen) {
        menu.classList.remove('active');
        toggleBtn.setAttribute('aria-expanded', 'false');
      } else {
        menu.classList.add('active');
        toggleBtn.setAttribute('aria-expanded', 'true');
      }
    });

    document.addEventListener('click', () => {
      menu.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });

    options.forEach(opt => {
      opt.addEventListener('click', () => {
        const lang = opt.getAttribute('data-lang');
        if (lang && translations[lang]) {
          this.setLanguage(lang);
        }
      });
    });
  }

  setLanguage(lang) {
    if (!translations[lang]) return;
    this.currentLang = lang;
    localStorage.setItem('aclient_lang', lang);
    this.applyLanguage(lang);
  }

  applyLanguage(lang) {
    document.documentElement.lang = lang;
    const dict = translations[lang];
    if (!dict) return;

    if (dict['meta.title']) {
      document.title = dict['meta.title'];
    }
    if (dict['meta.description']) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', dict['meta.description']);
      }
    }

    // Update current lang indicator
    const currentCode = document.getElementById('currentLangCode');
    if (currentCode) {
      currentCode.textContent = lang.toUpperCase();
    }

    // Update active state in menu options
    const options = document.querySelectorAll('.lang-option');
    options.forEach(opt => {
      if (opt.getAttribute('data-lang') === lang) {
        opt.classList.add('active');
      } else {
        opt.classList.remove('active');
      }
    });

    if (!this.needsDomSync && lang === this.initialDocLang) {
      document.dispatchEvent(new CustomEvent('aclient:langchange', { detail: { lang } }));
      return;
    }
    this.needsDomSync = true;

    document.dispatchEvent(new CustomEvent('aclient:beforelangchange', { detail: { lang } }));

    // Translate all elements with data-i18n
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = dict[key] || translations.en[key] || translations.es[key];
      if (val) {
        el.textContent = val;
      }
    });

    // Translate elements with HTML (data-i18n-html)
    const htmlElements = document.querySelectorAll('[data-i18n-html]');
    htmlElements.forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const val = dict[key] || translations.en[key] || translations.es[key];
      if (val) {
        el.innerHTML = val;
      }
    });

    // Translate active theme label if present
    const activeFinish = document.querySelector('.finish-swatch.active');
    if (activeFinish) {
      const finishKey = activeFinish.getAttribute('data-finish') || 'default';
      const activeNameEl = document.querySelector('.active-name');
      if (activeNameEl && dict[`theme.${finishKey}`]) {
        activeNameEl.textContent = dict[`theme.${finishKey}`];
      }
    }

    document.dispatchEvent(new CustomEvent('aclient:langchange', { detail: { lang } }));
  }

  getTranslation(key) {
    const dict = translations[this.currentLang] || translations.en;
    return dict[key] || '';
  }
}

window.I18nManager = I18nManager;
window.translations = translations;

// Actualizaciones v2.9 para PT, RU y DE (fallback al inglés ya cubierto en applyLanguage)
Object.assign(translations.pt, {
  "nav.profiles": "Perfis",
  "nav.updater": "Auto-Updater",
  "nav.ecosystem": "Áudio & HUD",
  "hero.badge": "ACLIENT v2.9 // CÓDIGO ABERTO · CLIENTE COMPETITIVO PARA DDNET",
  "hero.desc": "O AClient leva o DDNet a outro nível: 10 motores Fast Input (incl. aXv3) + Snap Tap, Team Voice Chat, Group Music Share, Race Stats ao vivo, Editor de HUD, FPS Booster O(1) e GameSkins na nuvem.",
  "hero.hud1_sub": "aXv3, aXv2, aX30, AClient, Fast, Melhor, Saiko, Delta, F e Cloud",
  "hero.hud2_label": "Áudio Social",
  "hero.hud2_unit": "+ Opus",
  "hero.hud2_sub": "Team Voice Chat e Group Music Share em tempo real",
  "hero.hud3_label": "Race Stats",
  "hero.hud3_unit": "critérios",
  "hero.hud3_sub": "Ranking estilo F1, Packet Loss HUD e Keystrokes O(1)",
  "hero.hud4_label": "Arquitetura",
  "hero.hud4_unit": "C++20 / Rust",
  "hero.hud4_sub": "FPS Booster, config ac_ isolada e atualizador em 1 clique",
  "marquee.voice": "TEAM VOICE CHAT",
  "marquee.fps": "FPS BOOSTER O(1)",
  "input.title": "DEZ MOTORES, SUA ESCOLHA",
  "input.chip1": "aXv3: Harmonic PCHIP + RFC 6298 EWMA + Axis Wall-Slide",
  "input.chip2": "Separação Hook / A-D + Offset de Hook independente",
  "input.chip3": "aXv3 em outros + Apenas quando congelado",
  "input.chip4": "Sub-Tick Aiming + Snap Tap (bloqueio DDNet / 0xF)",
  "eco.eyebrow": "Suite v2.9 // Áudio, HUD & Motor",
  "eco.title": "ÁUDIO SOCIAL, HUD & DESEMPENHO",
  "eco.desc": "Muito além do input: chat de voz UDP+Opus, salas de música compartilhada, HUD modular, FPS Booster O(1) e recursos visuais competitivos.",
  "eco.c1_title": "Team Voice Chat & Salas Privadas",
  "eco.c2_title": "Music Player & Group Music Share",
  "eco.c3_title": "Editor de HUD, Keystrokes & Rede",
  "eco.c4_title": "FPS Booster, Hitbox Real & Aspect Ratio",
  "modules.filter_all": "Todos (16)",
  "modules.filter_input": "Input & Desempenho",
  "modules.filter_audio": "Áudio & Social",
  "modules.filter_visuals": "Visuais & HUD",
  "modules.filter_tools": "Utilitários & Mod",
  "modules.spec1_badge": "10 motores · aXv3",
  "faq.q7": "Como funcionam o Team Voice Chat e o Group Music Share no jogo?",
  "faq.q8": "O que o FPS Booster (ac_optimizer) e o Editor de HUD melhoram?"
});

Object.assign(translations.ru, {
  "nav.profiles": "Профили",
  "nav.updater": "Автообновление",
  "nav.ecosystem": "Аудио и HUD",
  "hero.badge": "ACLIENT v2.9 // ОТКРЫТЫЙ КОД · СОРЕВНОВАТЕЛЬНЫЙ КЛИЕНТ ДЛЯ DDNET",
  "hero.hud1_sub": "aXv3, aXv2, aX30, AClient, Fast, Best, Saiko, Delta, F и Cloud",
  "hero.hud2_label": "Аудио и музыка",
  "hero.hud2_unit": "+ Opus",
  "hero.hud2_sub": "Team Voice Chat и Group Music Share в реальном времени",
  "hero.hud3_label": "Race Stats",
  "hero.hud3_unit": "критериев",
  "hero.hud3_sub": "Рейтинг F1, Packet Loss HUD и Keystrokes O(1)",
  "hero.hud4_label": "Архитектура",
  "hero.hud4_unit": "C++20 / Rust",
  "hero.hud4_sub": "FPS Booster, конфиг ac_ и обновление в 1 клик",
  "input.title": "ДЕСЯТЬ ДВИЖКОВ НА ВЫБОР",
  "eco.eyebrow": "Suite v2.9 // Аудио, HUD и движок",
  "eco.title": "ГОЛОСОВОЙ ЧАТ, HUD И ОПТИМИЗАЦИЯ",
  "modules.filter_all": "Все (16)",
  "modules.filter_input": "Ввод и FPS",
  "modules.filter_audio": "Аудио и друзья",
  "modules.filter_visuals": "Графика и HUD",
  "modules.filter_tools": "Утилиты и Mod",
  "modules.spec1_badge": "10 движков · aXv3"
});

Object.assign(translations.de, {
  "nav.profiles": "Profile",
  "nav.updater": "Auto-Updater",
  "nav.ecosystem": "Audio & HUD",
  "hero.badge": "ACLIENT v2.9 // OPEN SOURCE · KOMPETITIVER CLIENT FÜR DDNET",
  "hero.hud1_sub": "aXv3, aXv2, aX30, AClient, Fast, Best, Saiko, Delta, F und Cloud",
  "hero.hud2_label": "Social Audio",
  "hero.hud2_unit": "+ Opus",
  "hero.hud2_sub": "Team Voice Chat & Group Music Share in Echtzeit",
  "hero.hud3_label": "Race Stats",
  "hero.hud3_unit": "Kriterien",
  "hero.hud3_sub": "F1-Ranking, Packet Loss HUD & O(1)-Keystrokes",
  "hero.hud4_label": "Architektur",
  "hero.hud4_unit": "C++20 / Rust",
  "hero.hud4_sub": "FPS Booster, isolierte ac_-Config & 1-Klick-Updater",
  "input.title": "ZEHN ENGINES, DEINE WAHL",
  "eco.eyebrow": "Suite v2.9 // Audio, HUD & Engine",
  "eco.title": "VOICE CHAT, HUD & PERFORMANCE",
  "modules.filter_all": "Alle (16)",
  "modules.filter_input": "Input & Leistung",
  "modules.filter_audio": "Audio & Soziales",
  "modules.filter_visuals": "Optik & HUD",
  "modules.filter_tools": "Tools & Mod",
  "modules.spec1_badge": "10 Engines · aXv3"
});
