/**
 * Internationalization (i18n) Engine for AClient Landing Page
 * Supported Languages: Español (es), Português (pt), English (en), Русский (ru), Deutsch (de)
 * Auto-detects browser language on first visit; defaults to English (en) if unsupported.
 */

const translations = {
  es: {
    // Meta
    "meta.title": "AClient // Cliente Competitivo para DDNet · Fast Input & Race Stats",
    "meta.description": "AClient: cliente competitivo para DDNet y Teeworlds con Fast Input (8 motores incl. aXv2), Configs Players, GameSkins compartidas, Hook Glow y Race Stats.",

    // Nav
    "nav.configs": "Configs Players",
    "nav.modtools": "Mod Tools",
    "nav.gameskin": "GameSkin & Glow",
    "nav.philosophy": "Visión",
    "nav.anatomy": "Race Stats",
    "nav.sound_lab": "Fast Input",
    "nav.gallery": "Galería",
    "nav.specs": "Módulos",
    "nav.credits": "Créditos",
    "nav.download": "Download",

    // Preloader
    "preloader.status": "CARGANDO CLIENTE",

    // Hero
    "hero.badge": "ACLIENT // CÓDIGO ABIERTO · CLIENTE COMPETITIVO PARA DDNET",
    "hero.title1": "MENOS LATENCIA.",
    "hero.title2": "MÁS PRECISIÓN.",
    "hero.desc": "AClient lleva DDNet al siguiente nivel: motores de Fast Input, Race Stats en vivo con ranking animado, herramientas de práctica, editor de assets y un menú pensado para jugadores competitivos.",
    "hero.theme_label": "TEMA DE LA WEB:",
    "hero.btn_racestats": "Ver Race Stats",
    "hero.btn_github": "Código Abierto en GitHub",
    "hero.btn_kofi": "Donar en Ko-fi",
    "hero.btn_discord": "Comunidad Discord",
    "hero.hint_rotate": "Girar en 360°",
    "hero.hud1_label": "Fast Input",
    "hero.hud1_unit": "motores",
    "hero.hud1_sub": "aX30, aXv2, Fast, Mejor, Saiko, Delta, F y Cloud",
    "hero.hud2_label": "Race Stats",
    "hero.hud2_unit": "criterios",
    "hero.hud2_sub": "Ranking en vivo estilo F1 con destellos",
    "hero.hud3_label": "Editor de Assets",
    "hero.hud3_unit": "fusiones",
    "hero.hud3_sub": "TeeLike, Screen, Multiply y Overlay",
    "hero.hud4_label": "Configuración",
    "hero.hud4_unit": "propia",
    "hero.hud4_sub": "settings_aclient.cfg aislado en AppData",

    // Themes
    "theme.default": "Violeta // 01",
    "theme.fuchsia": "Fucsia // 02",
    "theme.azure": "Cian // 03",
    "theme.gold": "Dorado // 04",

    // Marquee
    "marquee.racestats": "RACE STATS EN VIVO",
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
    "vision.chip_base": "Basado en DDNet / TClient",
    "vision.chip2": "Configuración ac_ aislada",
    "vision.chip3": "Scripts ChaiScript",
    "vision.card_title": "Panel de Entrada",
    "vision.card_sub": "Modos, offsets, compensación adaptativa, filtro de bordes e interpolación",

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
    "input.eyebrow": "Fast Input",
    "input.title": "OCHO MOTORES, TU ELECCIÓN",
    "input.desc": "Mové el cursor sobre la señal para jugar con la forma de la onda y elegí un motor para ver cómo cambia su ritmo. Es una ilustración: cada motor ajusta cuán rápido responde tu input.",
    "input.control_label": "MODO DE FAST INPUT:",
    "input.btn_best": "Mejor",

    // Gallery
    "gallery.eyebrow": "En acción",
    "gallery.title": "GALERÍA",
    "gallery.card1_tag": "PERFILES",
    "gallery.card1_title": "Equipos y mapas pendientes",
    "gallery.card1_desc": "Buscá jugadores en DDNet o KoG, detectá tu equipo y mirá qué mapas les faltan en común, filtrados por dificultad.",
    "gallery.card2_tag": "JUGADORES",
    "gallery.card2_title": "Menú rápido",
    "gallery.card2_desc": "Asistir, copiar skin, abrir perfiles en DDNet y KoG, y acciones de moderación en un clic.",
    "gallery.card3_tag": "MODERACIÓN",
    "gallery.card3_title": "Presets de kick, mute y ban",
    "gallery.card3_desc": "Razones y duraciones listas para usar, con grabación automática de demo al sancionar.",
    "gallery.card4_tag": "RACE STATS",
    "gallery.card4_title": "Resultados de cada run",
    "gallery.card4_desc": "Compará jugadores en una sola tabla y exportala como imagen.",

    // Modules
    "modules.eyebrow": "Módulos",
    "modules.title": "TODO LO QUE INCLUYE",
    "modules.spec1_title": "Fast Input",
    "modules.spec1_badge": "8 motores",
    "modules.spec1_desc": "aX30, aXv2, Fast, Mejor, Saiko, Delta, F y Cloud. Margen y offset de predicción, compensación adaptativa inteligente, filtro de seguridad de bordes, interpolación (HE, 1:1, Cúbica), sub-tick aiming y control para otros tees.",
    "modules.spec2_title": "Race Stats & HUD",
    "modules.spec2_badge": "8 criterios",
    "modules.spec2_desc": "Detección de saves (hammer y hook), ranking animado estilo F1, HUD configurable en escala, posición y opacidad, e historial con auto-guardado.",
    "modules.spec3_title": "Fast Practice & Equipos",
    "modules.spec3_badge": "Ghost 0–100%",
    "modules.spec3_desc": "Modo fantasma regulable, auto /spec al original, auto team lock con retardo configurable y atajos /invite all e /invite friends.",
    "modules.spec4_title": "Editor de Game Assets",
    "modules.spec4_badge": "HSLA + 4 fusiones",
    "modules.spec4_desc": "Lienzo dual donante/resultado para Entities, Game, HUD, Particles, Emoticons y Extras. Reescalado bilineal, colorización y exportación PNG con recarga en caliente.",
    "modules.spec5_title": "Chat & Alertas",
    "modules.spec5_badge": "Silent Typing",
    "modules.spec5_desc": "Ocultá tu burbuja al escribir o las ajenas, controlá el echo local y recibí avisos en segundo plano al descongelarte o si tu tee se mueve estando AFK.",
    "modules.spec6_title": "Integraciones",
    "modules.spec6_badge": "Discord + ChaiScript",
    "modules.spec6_desc": "Discord Rich Presence con mapa y estado, scripts .chai para macros, personalización estética (trails, rainbow, mascotas) y configuración propia <code>ac_</code>.",
    "modules.spec7_title": "Skin Stealer",
    "modules.spec7_badge": "Copiar skins",
    "modules.spec7_desc": "Copiá la skin de cualquier jugador con un clic.",
    "modules.spec8_title": "Sonidos del juego",
    "modules.spec8_badge": "Sonido a tu gusto",
    "modules.spec8_desc": "Cambiá los sonidos del juego por los que prefieras.",
    "modules.spec9_title": "GameSkins & Entities Remotas",
    "modules.spec9_badge": "Pionero AClient",
    "modules.spec9_desc": "Primer cliente en Teeworlds/DDNet en sincronizar armas y ganchos individuales en vivo y capas de entities remotas dinámicas.",
    "modules.spec10_title": "Hook Glow",
    "modules.spec10_badge": "Glow Dinámico",
    "modules.spec10_desc": "Resplandor luminoso y halo configurable para el trazado del gancho, mejorando la visibilidad y estética en cada tiro.",

    // Credits
    "credits.eyebrow": "AGRADECIMIENTOS // COMUNIDAD",
    "credits.title": "CRÉDITOS Y RECONOCIMIENTO",
    "credits.desc": "AClient se construye gracias a innovaciones y desarrollos de la comunidad de DDNet y Teeworlds.",
    "credits.nova_badge": "Live HUD",
    "credits.nova_desc": "Creador original del overlay de estadísticas en vivo que contabiliza freezes, muertes y saves en tiempo real durante la carrera.",
    "credits.bestclient_badge": "Graphic Suite",
    "credits.bestclient_desc": "Creadores del editor de assets integrado con lienzo dual y modos de fusión HSLA (TeeLike, Screen, Multiply y Overlay).",
    "credits.ddnet_badge": "Core Engine",
    "credits.ddnet_desc": "Motor base oficial de DDNet sobre el que se apoya toda la física de juego, conectividad y seguridad de red.",
    "credits.tclient_badge": "Competitive Mod",
    "credits.tclient_desc": "Inspiración y base modular para configuraciones competitivas avanzadas, integraciones y utilidades de práctica.",

    // CTA
    "cta.title": "PROBÁ ACLIENT EN TU PRÓXIMA CARRERA",
    "cta.desc": "Todo el poder de DDNet con las herramientas que te faltaban. Sumate a la comunidad y mantenete al tanto de las novedades.",
    "cta.chip_os": "100% Código Abierto",
    "cta.chip_tc": "Configs tc_* compatibles",
    "cta.box_title": "CLIENTE",
    "cta.box_sub": "COMPETITIVO",

    // Footer
    "footer.desc": "Cliente competitivo y de práctica avanzada para DDNet, creado por y para la comunidad.",
    "footer.col1": "Explorar",
    "footer.col2": "Funciones",
    "footer.col3": "Comunidad",
    "footer.nav_home": "Inicio",
    "footer.get_aclient": "Obtener AClient",
    "footer.bottom": "AClient · Proyecto de código abierto de la comunidad, basado en DDNet y TClient.",
    "footer.clock": "HORA LOCAL:",

    // FAQ
    "nav.faq": "Preguntas frecuentes",
    "faq.eyebrow": "DUDAS FRECUENTES // GUÍA RÁPIDA",
    "faq.title": "PREGUNTAS FRECUENTES",
    "faq.desc": "Todo lo que necesitás saber sobre instalación, Fast Input, compatibilidad con DDNet y configuraciones de jugadores.",
    "faq.q1": "¿Qué es AClient y en qué se diferencia de DDNet oficial y TClient?",
    "faq.a1": "AClient es un cliente competitivo de código abierto para DDNet y Teeworlds basado en DDNet y TClient. Suma 8 motores de Fast Input (incluidos aX30 y aXv2), GameSkins compartidas en tiempo real (GameSkinOthers), Entities remotas, Hook Glow, Race Stats en vivo estilo F1, editor integrado de assets HSLA y herramientas de práctica y moderación.",
    "faq.q2": "¿AClient es gratis, código abierto y seguro de usar?",
    "faq.a2": "Sí, AClient es 100% gratuito y de código abierto: todo el código fuente y los ejecutables compilados se publican públicamente en GitHub (github.com/AgusClient/AClient) para que cualquier jugador pueda auditarlo o compilarlo.",
    "faq.q3": "¿Cómo instalo AClient en Windows sin perder mi configuración actual?",
    "faq.a3": "Descargá DDNet.exe desde los releases oficiales de AClient y colocá el ejecutable en tu carpeta de DDNet. AClient guarda sus propios ajustes en un dominio aislado (settings_aclient.cfg en AppData) y mantiene compatibilidad hacia atrás con tus configuraciones y binds tc_*.",
    "faq.q4": "¿Qué es Fast Input y cuál de los 8 motores me conviene elegir?",
    "faq.a4": "Fast Input reduce el retraso percibido entre tus clics/teclas y la respuesta en pantalla mediante predicción de entrada. AClient ofrece 8 motores (aX30, aXv2, Fast, Mejor, Saiko, Delta, F y Cloud) más margen y offset de predicción, compensación adaptativa de jitter e interpolación (HE, 1:1, Cúbica). Para la mayoría de los jugadores se recomienda empezar con aX30 o aXv2 y ajustar el margen según tu ping.",
    "faq.q5": "¿Cómo funcionan las GameSkins compartidas (GameSkinOthers) y Entities remotas?",
    "faq.a5": "AClient sincroniza en la nube las armas, el gancho y el martillo personalizados de cada jugador conectado al cliente, descargándolos en caliente durante la partida. Además permite capas de Entities remotas y efectos visuales como Hook Glow personalizable.",
    "faq.q6": "¿Cómo puedo ver o subir configuraciones en Configs Players?",
    "faq.a6": "Entrá a la sección Configs Players para explorar sensibilidad, DPI, cl_mouse_max_distance, resolución y Hz de jugadores verificados. Podés subir o editar tu propia configuración iniciando sesión con Discord o directamente desde AClient."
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
    "hero.hud1_sub": "aX30, aXv2, Fast, Melhor, Saiko, Delta, F e Cloud",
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
    "vision.card_sub": "Modos, offsets, compensação adaptativa, filtro de bordas e interpolação",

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
    "modules.spec1_desc": "aX30, aXv2, Fast, Melhor, Saiko, Delta, F e Cloud. Margem e offset de predição, compensação adaptativa inteligente, filtro de segurança de bordas, interpolação (HE, 1:1, Cúbica), sub-tick aiming e controle para outros tees.",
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
    "faq.a1": "O AClient é um cliente competitivo de código aberto para DDNet e Teeworlds baseado em DDNet e TClient. Ele adiciona 8 motores de Fast Input (incluindo aX30 e aXv2), GameSkins compartilhadas em tempo real (GameSkinOthers), Entities remotas, Hook Glow, Race Stats ao vivo estilo F1, editor integrado de assets HSLA e ferramentas de treino e moderação.",
    "faq.q2": "O AClient é gratuito, open source e seguro?",
    "faq.a2": "Sim, o AClient é 100% gratuito e de código aberto: todo o código-fonte e os lançamentos são publicados no GitHub (github.com/AgusClient/AClient) para que qualquer jogador possa auditar ou compilar.",
    "faq.q3": "Como instalar o AClient no Windows sem perder minha configuração atual?",
    "faq.a3": "Baixe o DDNet.exe nos lançamentos oficiais do AClient e coloque o executável na sua pasta do DDNet. O AClient salva suas próprias opções em um arquivo isolado (settings_aclient.cfg no AppData) mantendo compatibilidade com seus binds e configs tc_*.",
    "faq.q4": "O que é Fast Input e qual dos 8 motores devo escolher?",
    "faq.a4": "O Fast Input reduz o atraso percebido entre seus comandos e a resposta na tela por meio de predição de entrada. O AClient inclui 8 motores (aX30, aXv2, Fast, Melhor, Saiko, Delta, F e Cloud) com margem/offset de predição, compensação adaptativa de jitter e interpolação (HE, 1:1, Cúbica). Recomendamos começar por aX30 ou aXv2 e ajustar conforme seu ping.",
    "faq.q5": "Como funcionam as GameSkins compartilhadas (GameSkinOthers) e Entities remotas?",
    "faq.a5": "O AClient sincroniza na nuvem as armas, o gancho e o martelo personalizados de cada jogador conectado ao cliente, baixando tudo ao vivo durante a partida, além de camadas de Entities remotas e Hook Glow personalizável.",
    "faq.q6": "Como ver ou enviar configurações em Configs Players?",
    "faq.a6": "Acesse a página Configs Players para ver sensibilidade, DPI, cl_mouse_max_distance, resolução e Hz de jogadores verificados. Você pode enviar ou atualizar sua própria config entrando com Discord ou direto pelo AClient."
  },

  en: {
    // Meta
    "meta.title": "AClient // Competitive Client for DDNet · Fast Input & Race Stats",
    "meta.description": "AClient: competitive client for DDNet and Teeworlds featuring Fast Input (8 engines incl. aXv2), Player Configs, shared GameSkins, Hook Glow, and live Race Stats.",

    // Nav
    "nav.configs": "Player Configs",
    "nav.modtools": "Mod Tools",
    "nav.gameskin": "GameSkin & Glow",
    "nav.philosophy": "Vision",
    "nav.anatomy": "Race Stats",
    "nav.sound_lab": "Fast Input",
    "nav.gallery": "Gallery",
    "nav.specs": "Modules",
    "nav.credits": "Credits",
    "nav.download": "Download",

    // Preloader
    "preloader.status": "LOADING CLIENT",

    // Hero
    "hero.badge": "ACLIENT // OPEN SOURCE · COMPETITIVE CLIENT FOR DDNET",
    "hero.title1": "LESS LATENCY.",
    "hero.title2": "MORE PRECISION.",
    "hero.desc": "AClient elevates DDNet to the next level: Fast Input engines, live Race Stats with animated ranking, practice tools, asset editor, and a menu engineered for competitive players.",
    "hero.theme_label": "WEB THEME:",
    "hero.btn_racestats": "View Race Stats",
    "hero.btn_github": "Open Source on GitHub",
    "hero.btn_kofi": "Support on Ko-fi",
    "hero.btn_discord": "Discord Community",
    "hero.hint_rotate": "Rotate in 360°",
    "hero.hud1_label": "Fast Input",
    "hero.hud1_unit": "engines",
    "hero.hud1_sub": "aX30, aXv2, Fast, Best, Saiko, Delta, F, and Cloud",
    "hero.hud2_label": "Race Stats",
    "hero.hud2_unit": "criteria",
    "hero.hud2_sub": "Live F1-style ranking with overtake flashes",
    "hero.hud3_label": "Assets Editor",
    "hero.hud3_unit": "blend modes",
    "hero.hud3_sub": "TeeLike, Screen, Multiply, and Overlay",
    "hero.hud4_label": "Configuration",
    "hero.hud4_unit": "domain",
    "hero.hud4_sub": "isolated settings_aclient.cfg in AppData",

    // Themes
    "theme.default": "Violet // 01",
    "theme.fuchsia": "Fuchsia // 02",
    "theme.azure": "Cyan // 03",
    "theme.gold": "Golden // 04",

    // Marquee
    "marquee.racestats": "LIVE RACE STATS",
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
    "vision.chip_base": "Based on DDNet / TClient",
    "vision.chip2": "Isolated ac_ configuration",
    "vision.chip3": "ChaiScript engine",
    "vision.card_title": "Input Panel",
    "vision.card_sub": "Modes, offsets, adaptive compensation, edge safety filter, and interpolation",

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
    "input.eyebrow": "Fast Input",
    "input.title": "EIGHT ENGINES, YOUR CHOICE",
    "input.desc": "Move your cursor across the signal to modulate the wave and select an engine to observe frequency changes. An interactive visualization of input responsiveness.",
    "input.control_label": "FAST INPUT ENGINE:",
    "input.btn_best": "Best",

    // Gallery
    "gallery.eyebrow": "In action",
    "gallery.title": "GALLERY",
    "gallery.card1_tag": "PROFILES",
    "gallery.card1_title": "Teams & missing maps",
    "gallery.card1_desc": "Look up players on DDNet or KoG, auto-detect your active team, and see unfinished maps in common filtered by difficulty.",
    "gallery.card2_tag": "PLAYERS",
    "gallery.card2_title": "Quick menu",
    "gallery.card2_desc": "Spectate, copy skin, view web profiles, and execute moderation actions in a single click.",
    "gallery.card3_tag": "MODERATION",
    "gallery.card3_title": "Kick, mute & ban presets",
    "gallery.card3_desc": "Configured reasons and durations, complete with automatic 3-minute demo recording.",
    "gallery.card4_tag": "RACE STATS",
    "gallery.card4_title": "Run results",
    "gallery.card4_desc": "Benchmark teammates side-by-side in a single table and export as a graphic.",

    // Modules
    "modules.eyebrow": "Modules",
    "modules.title": "EVERYTHING INCLUDED",
    "modules.spec1_title": "Fast Input",
    "modules.spec1_badge": "8 engines",
    "modules.spec1_desc": "aX30, aXv2, Fast, Best, Saiko, Delta, F, and Cloud. Prediction margin & offset, smart adaptive compensation, boundary safety filter, interpolation (HE, 1:1, Cubic), sub-tick aiming, and independent others' control.",
    "modules.spec2_title": "Race Stats & HUD",
    "modules.spec2_badge": "8 criteria",
    "modules.spec2_desc": "Dual hammer & hook save detection, F1-style animated position ladder, configurable scale, position, and opacity, plus persistent auto-save logging.",
    "modules.spec3_title": "Fast Practice & Teams",
    "modules.spec3_badge": "Ghost 0–100%",
    "modules.spec3_desc": "Adjustable ghost transparency, automatic /spec to original tee, timed auto-team lock, and rapid /invite all and /invite friends macros.",
    "modules.spec4_title": "Game Assets Editor",
    "modules.spec4_badge": "HSLA + 4 blend modes",
    "modules.spec4_desc": "Dual donor/result canvas for Entities, Game, HUD, Particles, Emotes, and Extras. Bilinear resampling, HSLA recoloring, and live hot-reloaded PNG export.",
    "modules.spec5_title": "Chat & Alerts",
    "modules.spec5_badge": "Silent Typing",
    "modules.spec5_desc": "Hide your typing bubble or suppress others' bubbles, filter local echo, and receive desktop alerts when unfreezing or moved while AFK.",
    "modules.spec6_title": "Integrations",
    "modules.spec6_badge": "Discord + ChaiScript",
    "modules.spec6_desc": "Discord Rich Presence with map state, .chai scripting support, visual extras (trails, rainbow, pets), and dedicated <code>ac_</code> settings isolation.",
    "modules.spec7_title": "Skin Stealer",
    "modules.spec7_badge": "Copy skins",
    "modules.spec7_desc": "Copy any player's skin in-game with a single click.",
    "modules.spec8_title": "In-Game Audio",
    "modules.spec8_badge": "Custom soundscape",
    "modules.spec8_desc": "Customize game sounds and sound effects to your exact preference.",
    "modules.spec9_title": "Shared GameSkins & Remote Entities",
    "modules.spec9_badge": "AClient Pioneer",
    "modules.spec9_desc": "First client in Teeworlds/DDNet to synchronize per-player custom weapons and hooks live alongside dynamic remote entity layers.",
    "modules.spec10_title": "Hook Glow",
    "modules.spec10_badge": "Dynamic Glow",
    "modules.spec10_desc": "Configurable luminous glow and halo along the hook trajectory, improving clarity and visual polish on every shot.",

    // Credits
    "credits.eyebrow": "ACKNOWLEDGEMENTS // COMMUNITY",
    "credits.title": "CREDITS & ATTRIBUTION",
    "credits.desc": "AClient is built on the shoulders of innovators across the DDNet and Teeworlds competitive communities.",
    "credits.nova_badge": "Live HUD",
    "credits.nova_desc": "Original author of the real-time race stats overlay tracking freezes, deaths, and saves during runs.",
    "credits.bestclient_badge": "Graphic Suite",
    "credits.bestclient_desc": "Creators of the integrated asset editor featuring dual canvas workflows and HSLA blend modes (TeeLike, Screen, Multiply, Overlay).",
    "credits.ddnet_badge": "Core Engine",
    "credits.ddnet_desc": "Official DDNet core engine powering the movement physics, high-tick netcode, and competitive fairness.",
    "credits.tclient_badge": "Competitive Mod",
    "credits.tclient_desc": "Inspiration and architectural base for advanced competitive cvars, client tooling, and practice features.",

    // CTA
    "cta.title": "TRY ACLIENT IN YOUR NEXT RUN",
    "cta.desc": "All the power of DDNet with the competitive edge you were missing. Join the community and stay tuned for releases.",
    "cta.chip_os": "100% Open Source",
    "cta.chip_tc": "Compatible tc_* configs",
    "cta.box_title": "CLIENT",
    "cta.box_sub": "COMPETITIVE",

    // Footer
    "footer.desc": "Competitive and advanced practice client for DDNet, crafted by and for the community.",
    "footer.col1": "Explore",
    "footer.col2": "Features",
    "footer.col3": "Community",
    "footer.nav_home": "Home",
    "footer.get_aclient": "Get AClient",
    "footer.bottom": "AClient · Community open-source project based on DDNet and TClient.",
    "footer.clock": "LOCAL TIME:",

    // FAQ
    "nav.faq": "FAQ",
    "faq.eyebrow": "COMMON QUESTIONS // QUICK GUIDE",
    "faq.title": "FREQUENTLY ASKED QUESTIONS",
    "faq.desc": "Everything you need to know about installation, Fast Input engines, DDNet compatibility, and Player Configs.",
    "faq.q1": "What is AClient and how is it different from official DDNet and TClient?",
    "faq.a1": "AClient is a free, open-source competitive client for DDNet and Teeworlds built on top of DDNet and TClient. It adds 8 Fast Input engines (including aX30 and aXv2), real-time Shared GameSkins (GameSkinOthers), Remote Entities, customizable Hook Glow, an F1-style live Race Stats HUD, an integrated HSLA Game Assets Editor, plus practice and moderation tools.",
    "faq.q2": "Is AClient free, open source, and safe to use?",
    "faq.a2": "Yes. AClient is 100% free and open source. All source code and Windows releases are publicly available on GitHub (github.com/AgusClient/AClient) so anyone in the community can inspect or compile it.",
    "faq.q3": "How do I install AClient on Windows without losing my existing DDNet settings?",
    "faq.a3": "Download DDNet.exe from the latest official AClient GitHub release and place it in your DDNet directory. AClient isolates its own cvars inside settings_aclient.cfg in AppData while maintaining backward compatibility with existing DDNet and tc_* configs.",
    "faq.q4": "What is Fast Input and which of the 8 engines should I choose?",
    "faq.a4": "Fast Input lowers perceived latency between your mouse/keyboard actions and in-game responsiveness using input prediction. AClient includes 8 engines (aX30, aXv2, Fast, Best, Saiko, Delta, F, and Cloud) with prediction margin/offset, adaptive jitter compensation, boundary clamp, and interpolation modes (HE, 1:1, Cubic). Most competitive players start with aX30 or aXv2 and fine-tune the margin for their ping.",
    "faq.q5": "How do Shared GameSkins (GameSkinOthers) and Remote Entities work?",
    "faq.a5": "AClient synchronizes custom weapons, hooks, and hammers in the cloud so every AClient player displays their own custom game assets live in-game with automatic hot-reloading, alongside Remote Entities layers and customizable Hook Glow.",
    "faq.q6": "How do I browse or submit settings in Player Configs?",
    "faq.a6": "Open the Player Configs directory to explore verified DDNet player settings including sensitivity, DPI, cl_mouse_max_distance, resolution, and monitor refresh rate (Hz). You can submit or update your own config by signing in with Discord or directly from inside AClient."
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
    "hero.hud1_sub": "aX30, aXv2, Fast, Best, Saiko, Delta, F и Cloud",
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
    "vision.card_sub": "Режимы, смещения, адаптивная компенсация, фильтр краёв и интерполяция",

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
    "modules.spec1_desc": "aX30, aXv2, Fast, Best, Saiko, Delta, F и Cloud. Запас и смещение предсказания, адаптивная компенсация, защита краёв, интерполяция (HE, 1:1, Cubic), sub-tick aiming и управление для других ти.",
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
    "faq.a1": "AClient — бесплатный соревновательный клиент с открытым исходным кодом для DDNet и Teeworlds на базе DDNet и TClient. Он добавляет 8 движков Fast Input (включая aX30 и aXv2), общие GameSkin в реальном времени (GameSkinOthers), удалённые Entities, Hook Glow, живой HUD Race Stats в стиле F1, встроенный редактор ассетов HSLA и инструменты тренировки и модерации.",
    "faq.q2": "Является ли AClient бесплатным и безопасным?",
    "faq.a2": "Да, AClient на 100% бесплатен и имеет открытый исходный код: весь код и релизы доступны на GitHub (github.com/AgusClient/AClient).",
    "faq.q3": "Как установить AClient на Windows, не потеряв старые настройки?",
    "faq.a3": "Скачайте DDNet.exe из последнего релиза AClient и поместите в папку DDNet. Клиент хранит свои настройки отдельно в settings_aclient.cfg в AppData и сохраняет совместимость с конфигами DDNet и tc_*.",
    "faq.q4": "Что такое Fast Input и какой из 8 движков выбрать?",
    "faq.a4": "Fast Input снижает ощущаемую задержку ввода с помощью предикции. В AClient есть 8 движков (aX30, aXv2, Fast, Best, Saiko, Delta, F и Cloud) с настройкой запаса предикции, адаптивной компенсацией джиттера и интерполяцией. Большинству игроков лучше начать с aX30 или aXv2.",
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
    "hero.hud1_sub": "aX30, aXv2, Fast, Best, Saiko, Delta, F und Cloud",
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
    "vision.card_sub": "Modi, Offsets, adaptive Kompensation, Rand-Sicherheitsfilter und Interpolation",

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
    "modules.spec1_desc": "aX30, aXv2, Fast, Best, Saiko, Delta, F und Cloud. Vorhersage-Margin & Offset, adaptive Kompensation, Randfilter, Interpolation (HE, 1:1, Kubisch), Sub-Tick-Aiming und Steuerung für andere Tees.",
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
    "faq.a1": "AClient ist ein kostenloser Open-Source-Wettkampfclient für DDNet und Teeworlds auf Basis von DDNet und TClient. Er bietet 8 Fast-Input-Engines (inkl. aX30 und aXv2), geteilte Echtzeit-GameSkins (GameSkinOthers), Remote Entities, anpassbares Hook Glow, ein Live-Race-Stats-HUD im F1-Stil, einen integrierten HSLA-Asset-Editor sowie Trainings- und Moderationstools.",
    "faq.q2": "Ist AClient kostenlos, Open Source und sicher?",
    "faq.a2": "Ja, AClient ist zu 100 % kostenlos und Open Source. Der komplette Quellcode und alle Windows-Releases sind öffentlich auf GitHub (github.com/AgusClient/AClient) einsehbar.",
    "faq.q3": "Wie installiere ich AClient unter Windows, ohne meine Einstellungen zu verlieren?",
    "faq.a3": "Lade DDNet.exe aus dem aktuellen AClient-Release herunter und lege die Datei in deinen DDNet-Ordner. AClient speichert eigene Einstellungen isoliert in settings_aclient.cfg (AppData) und bleibt mit bestehenden DDNet- und tc_*-Configs kompatibel.",
    "faq.q4": "Was ist Fast Input und welche der 8 Engines sollte ich nutzen?",
    "faq.a4": "Fast Input reduziert die wahrgenommene Eingabeverzögerung durch Input-Prediction. AClient bietet 8 Engines (aX30, aXv2, Fast, Best, Saiko, Delta, F und Cloud) samt Prediction-Margin, adaptiver Jitter-Kompensation und Interpolation. Für die meisten Spieler sind aX30 oder aXv2 der beste Startpunkt.",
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
      return;
    }
    this.needsDomSync = true;

    // Translate all elements with data-i18n
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Translate elements with HTML (data-i18n-html)
    const htmlElements = document.querySelectorAll('[data-i18n-html]');
    htmlElements.forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) {
        el.innerHTML = dict[key];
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
  }

  getTranslation(key) {
    const dict = translations[this.currentLang] || translations.en;
    return dict[key] || '';
  }
}

window.I18nManager = I18nManager;
window.translations = translations;
