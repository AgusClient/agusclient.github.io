/**
 * AClient // Anime.js v4 Choreography Engine
 * Implementado siguiendo BowTiedSwan/animejs-skills (Anime.js v4.5.0)
 * APIs: createScope, createTimeline, animate, splitText, createDrawable,
 * createMotionPath, morphTo, createDraggable, createSpring, createAnimatable,
 * onScroll, stagger, createTimer, engine.
 */

(function () {
  'use strict';

  const animeLib = window.anime;
  if (!animeLib) {
    window.AClientAnimations = {
      init() {},
      animateThemeSwitch() {},
      animateHotspotOpen(el) { if (el) el.style.opacity = '1'; },
      animateHotspotClose(el) { if (el) el.style.opacity = '0'; },
      animateProfilePanel(el) { if (el) el.style.opacity = '1'; },
      animateAccordionToggle(item, open) {
        if (!item) return;
        item.classList.toggle('open', open);
      },
      animateEnginePulse() {}
    };
    return;
  }

  const {
    animate,
    createTimeline,
    createAnimatable,
    createDraggable,
    createScope,
    createSpring,
    onScroll,
    createDrawable,
    createMotionPath,
    morphTo,
    splitText,
    stagger,
    engine
  } = animeLib;

  engine.pauseOnDocumentHidden = true;

  let splitInstances = [];
  let isReducedMotion = false;
  let draggableCore = null;
  let heroLoopAnims = [];
  let heroInView = true;

  function revertHeroSplits() {
    splitInstances.forEach((sp) => {
      try {
        if (sp && typeof sp.revert === 'function') sp.revert();
      } catch (_) {}
    });
    splitInstances = [];
  }

  function runHeroTitleSplit(immediate) {
    revertHeroSplits();
    const titleTargets = document.querySelectorAll('.hero-title .char-reveal');
    if (!titleTargets.length || isReducedMotion) return;

    const allChars = [];
    titleTargets.forEach((el) => {
      const sp = splitText(el, { words: true, chars: true });
      splitInstances.push(sp);
      if (sp.chars && sp.chars.length) {
        allChars.push(...sp.chars);
      }
    });

    if (allChars.length) {
      animate(allChars, {
        translateY: immediate ? ['35%', '0%'] : ['110%', '0%'],
        opacity: [0, 1],
        duration: immediate ? 420 : 680,
        delay: stagger(immediate ? 10 : 20),
        ease: 'outExpo'
      });
    }
  }

  function setupHeroEntrance() {
    if (isReducedMotion) return;

    const tl = createTimeline({
      defaults: { ease: 'outExpo' }
    });

    tl.add('.site-header', {
      translateY: [-20, 0],
      opacity: [0, 1],
      duration: 600
    })
      .add('.hero-meta-badge', {
        translateY: [16, 0],
        opacity: [0, 1],
        duration: 500
      }, '<+=120')
      .call(() => runHeroTitleSplit(false), '<+=60')
      .add('.hero-description', {
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 600
      }, '<+=240')
      .add('.hero-cta-group a', {
        translateY: [18, 0],
        opacity: [0, 1],
        duration: 520,
        delay: stagger(75)
      }, '<+=120')
      .add('.theme-switcher-bar', {
        translateY: [16, 0],
        opacity: [0, 1],
        duration: 500
      }, '<+=140')
      .add('.hero-hud-bar .hud-item', {
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 550,
        delay: stagger(80)
      }, '<+=120');

    // Contadores numéricos del HUD inferior
    document.querySelectorAll('.hud-count[data-count]').forEach((el) => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      if (Number.isNaN(target)) return;
      const counter = { val: 0 };
      animate(counter, {
        val: target,
        duration: 950,
        delay: 450,
        ease: 'outExpo',
        onUpdate: () => {
          el.textContent = String(Math.round(counter.val));
        }
      });
    });

    // Escuchar cambios de idioma para revertir y volver a dividir el H1 sin romper texto
    document.addEventListener('aclient:beforelangchange', revertHeroSplits);
    document.addEventListener('aclient:langchange', () => {
      runHeroTitleSplit(true);
    });
  }

  function setupHeroKineticScene() {
    if (isReducedMotion) return;

    // 1. Dibujo de anillos SVG con createDrawable
    const drawables = createDrawable('#hero-kinetic-svg .svg-draw-ring');
    if (drawables && drawables.length) {
      animate(drawables, {
        draw: ['0 0', '0 1'],
        duration: 1500,
        delay: stagger(150),
        ease: 'inOutQuad'
      });
    }

    // 2. Rotación orbital continua (pausada automáticamente fuera del viewport)
    heroLoopAnims = [];
    heroLoopAnims.push(
      animate('.kinetic-ring-spin-slow', {
        rotate: '1turn',
        duration: 30000,
        ease: 'linear',
        loop: true
      }),
      animate('.kinetic-ring-spin-reverse', {
        rotate: '-1turn',
        duration: 22000,
        ease: 'linear',
        loop: true
      })
    );

    // 3. Nodos sobre trayectorias con createMotionPath
    const path1 = document.querySelector('#orbit-path-1');
    const path2 = document.querySelector('#orbit-path-2');
    if (path1) {
      heroLoopAnims.push(
        animate('.orbit-node-1', {
          ...createMotionPath('#orbit-path-1'),
          duration: 10000,
          ease: 'linear',
          loop: true
        })
      );
    }
    if (path2) {
      heroLoopAnims.push(
        animate('.orbit-node-2', {
          ...createMotionPath('#orbit-path-2'),
          duration: 14000,
          ease: 'linear',
          loop: true
        })
      );
    }

    // 4. Morphing continuo del núcleo SVG con morphTo
    const morphCore = document.querySelector('#hero-morph-core');
    if (morphCore) {
      const morphTl = createTimeline({
        loop: true,
        alternate: true,
        defaults: { duration: 2800, ease: 'inOutSine' }
      });
      morphTl
        .add('#hero-morph-core', { d: morphTo('#morph-shape-b') })
        .add('#hero-morph-core', { d: morphTo('#morph-shape-c') }, '+=400');
      heroLoopAnims.push(morphTl);
    }

    // 5. Medallón central arrastrable con retorno elástico Spring
    const coreEl = document.querySelector('.kinetic-core-draggable');
    if (coreEl) {
      draggableCore = createDraggable(coreEl, {
        container: '.kinetic-core-bounds',
        releaseEase: createSpring({ stiffness: 220, damping: 16 }),
        onGrab: () => {
          animate(coreEl, {
            scale: 1.09,
            duration: 220,
            ease: 'outBack'
          });
        },
        onRelease: (self) => {
          animate(coreEl, {
            scale: 1,
            duration: 360,
            ease: createSpring({ stiffness: 260, damping: 16 })
          });
          // Retorno suave al centro tras soltar
          animate(self, {
            x: 0,
            y: 0,
            duration: 650,
            ease: createSpring({ stiffness: 210, damping: 15 })
          });
        }
      });
    }

    // 6. Píldoras de telemetría flotantes
    heroLoopAnims.push(
      animate('.telemetry-pill', {
        translateY: [-5, 5],
        duration: 2600,
        delay: stagger(350),
        alternate: true,
        loop: true,
        ease: 'inOutSine'
      })
    );

    // Pausar animaciones continuas del Hero cuando sale del viewport
    const heroSection = document.querySelector('#hero');
    if (heroSection && 'IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        heroInView = entry.isIntersecting;
        heroLoopAnims.forEach((anim) => {
          if (!anim) return;
          if (heroInView) {
            if (typeof anim.play === 'function') anim.play();
          } else if (typeof anim.pause === 'function') {
            anim.pause();
          }
        });
      }, { threshold: 0.01 });
      heroObserver.observe(heroSection);
    }
  }

  function setupScrollEffects() {
    if (isReducedMotion) return;

    // Barra superior de progreso sincronizada con el scroll
    const progressEl = document.querySelector('.scroll-progress-bar');
    if (progressEl) {
      animate(progressEl, {
        scaleX: [0, 1],
        ease: 'linear',
        autoplay: onScroll({
          target: document.body,
          enter: 'top top',
          leave: 'bottom bottom',
          sync: true
        })
      });
    }

    // Parallax ambiental sobre orbes
    animate('.ambient-orb-1', {
      translateY: [0, 140],
      ease: 'linear',
      autoplay: onScroll({
        target: document.body,
        enter: 'top top',
        leave: 'bottom bottom',
        sync: 0.6
      })
    });

    animate('.ambient-orb-2', {
      translateY: [0, -160],
      ease: 'linear',
      autoplay: onScroll({
        target: document.body,
        enter: 'top top',
        leave: 'bottom bottom',
        sync: 0.6
      })
    });

    // Parallax en tarjeta de Visión
    const visionCard = document.querySelector('#visionVisualCard');
    if (visionCard) {
      animate(visionCard, {
        translateY: [28, -28],
        ease: 'linear',
        autoplay: onScroll({
          target: '#philosophy',
          sync: 0.45
        })
      });
    }

    // Footer massive text reveal sincronizado
    const footerMassive = document.querySelector('.footer-massive-text');
    if (footerMassive) {
      animate(footerMassive, {
        translateY: [32, 0],
        opacity: [0.35, 1],
        ease: 'outQuad',
        autoplay: onScroll({
          target: '#footer',
          enter: 'bottom top',
          leave: 'bottom bottom',
          sync: 0.4
        })
      });
    }

    // Divisor Hook Glow SVG dibujado al entrar en sección #gameskin
    const hookGlowPath = document.querySelector('.hook-glow-path');
    if (hookGlowPath) {
      const drawableLine = createDrawable(hookGlowPath);
      animate(drawableLine, {
        draw: ['0 0', '0 1'],
        duration: 1200,
        ease: 'outExpo',
        autoplay: onScroll({
          target: '#gameskin',
          enter: 'bottom-=40 top',
          repeat: false
        })
      });
    }

    // Scroll reveals por sección con salvaguarda para secciones ya visibles o saltos por ancla
    const revealConfigs = [
      { section: '#gameskin', items: '#gameskin .feature-card-item, #gameskin .gameskin-frame', staggerMs: 90, from: 'first' },
      { section: '#sound-lab', items: '#sound-lab .wave-canvas, #sound-lab .tone-button', staggerMs: 40, from: 'first' },
      { section: '#philosophy', items: '#philosophy .philosophy-sticky-content, #philosophy .visual-card-frame', staggerMs: 100, from: 'first' },
      { section: '#profiles-hub', items: '#profiles-hub .profiles-hub-stage, #profiles-hub .profile-mini-card', staggerMs: 75, from: 'first' },
      { section: '#ecosystem', items: '#ecosystem .eco-card', staggerMs: 80, from: 'first' },
      { section: '#updater-sync', items: '#updater-sync .updater-sync-frame, #updater-sync .updater-mini-card', staggerMs: 80, from: 'first' },
      { section: '#modtools', items: '#modtools .mod-column', staggerMs: 110, from: 'first' },
      { section: '#gallery', items: '#gallery .bento-card', staggerMs: 80, from: 'center' },
      { section: '#specs', items: '#specs .spec-tile', staggerMs: 45, from: 'first' },
      { section: '#credits', items: '#credits .credit-card', staggerMs: 75, from: 'first' },
      { section: '#faq', items: '#faq .faq-item', staggerMs: 55, from: 'first' },
      { section: '#reserve', items: '#reserve .reservation-banner', staggerMs: 0, from: 'first' }
    ];

    const revealed = new Set();
    const cfgBySectionEl = new Map();

    function triggerSectionReveal(cfg) {
      if (revealed.has(cfg.section)) return;
      revealed.add(cfg.section);
      const targets = document.querySelectorAll(cfg.items);
      if (!targets.length) return;

      animate(targets, {
        translateY: [18, 0],
        opacity: [0, 1],
        duration: 520,
        delay: cfg.staggerMs ? stagger(cfg.staggerMs, { from: cfg.from }) : 0,
        ease: 'outExpo'
      });
    }

    const revealObserver = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const cfg = cfgBySectionEl.get(entry.target);
            if (cfg) {
              triggerSectionReveal(cfg);
              revealObserver.unobserve(entry.target);
            }
          });
        }, { rootMargin: '0px 0px -24px 0px', threshold: 0.01 })
      : null;

    revealConfigs.forEach((cfg) => {
      const secEl = document.querySelector(cfg.section);
      if (!secEl) return;

      // Si ya está en viewport o arriba al cargar, revelar inmediatamente
      const rect = secEl.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 || !revealObserver) {
        triggerSectionReveal(cfg);
        return;
      }

      // Pre-ocultar suavemente solo cuando está por debajo del viewport
      document.querySelectorAll(cfg.items).forEach((el) => {
        el.style.opacity = '0';
      });

      cfgBySectionEl.set(secEl, cfg);
      revealObserver.observe(secEl);
    });

    // Respaldo ligero solo para saltos por ancla (#specs, #faq, etc.)
    window.addEventListener('hashchange', () => {
      revealConfigs.forEach((cfg) => {
        if (revealed.has(cfg.section)) return;
        const secEl = document.querySelector(cfg.section);
        if (secEl && secEl.getBoundingClientRect().top < window.innerHeight * 1.05) {
          triggerSectionReveal(cfg);
          if (revealObserver) revealObserver.unobserve(secEl);
        }
      });
    });
  }

  function setupMarquee() {
    const track = document.querySelector('.marquee-track');
    const container = document.querySelector('.marquee-container');
    if (!track || isReducedMotion) return;

    const marqueeAnim = animate(track, {
      translateX: ['0%', '-50%'],
      duration: 28000,
      ease: 'linear',
      loop: true
    });

    if (container && marqueeAnim) {
      container.addEventListener('mouseenter', () => {
        marqueeAnim.playbackRate = 0.25;
      });
      container.addEventListener('mouseleave', () => {
        marqueeAnim.playbackRate = 1;
      });

      if ('IntersectionObserver' in window) {
        const marqueeObserver = new IntersectionObserver((entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting) marqueeAnim.play();
          else marqueeAnim.pause();
        }, { threshold: 0.01 });
        marqueeObserver.observe(container);
      }
    }
  }

  function setupPointerInteractions(isFinePointer) {
    if (!isFinePointer || isReducedMotion) return;

    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    const spotlight = document.querySelector('.mouse-spotlight');

    const dotAnim = cursorDot
      ? createAnimatable(cursorDot, { translateX: 15, translateY: 15, ease: 'outQuad' })
      : null;
    const ringAnim = cursorRing
      ? createAnimatable(cursorRing, { translateX: 75, translateY: 75, ease: 'outExpo' })
      : null;
    const spotAnim = spotlight
      ? createAnimatable(spotlight, { translateX: 110, translateY: 110, ease: 'outQuad' })
      : null;

    // Tilt sutil de la escena cinética del hero
    const kineticStage = document.querySelector('#heroKineticStage');
    const stageTilt = kineticStage
      ? createAnimatable(kineticStage, { rotateX: 160, rotateY: 160, ease: 'outQuad' })
      : null;

    let viewportW = window.innerWidth || 1440;
    let viewportH = window.innerHeight || 900;
    window.addEventListener('resize', () => {
      viewportW = window.innerWidth || 1440;
      viewportH = window.innerHeight || 900;
    }, { passive: true });

    let pointerX = viewportW / 2;
    let pointerY = viewportH / 2;
    let pointerRaf = null;

    function flushPointerFrame() {
      pointerRaf = null;
      if (dotAnim) {
        dotAnim.translateX(pointerX);
        dotAnim.translateY(pointerY);
      }
      if (ringAnim) {
        ringAnim.translateX(pointerX);
        ringAnim.translateY(pointerY);
      }
      if (spotAnim) {
        spotAnim.translateX(pointerX);
        spotAnim.translateY(pointerY);
      }
      if (stageTilt && heroInView) {
        const nx = (pointerX / viewportW - 0.5) * 2;
        const ny = (pointerY / viewportH - 0.5) * 2;
        stageTilt.rotateY(nx * 7);
        stageTilt.rotateX(-ny * 7);
      }
    }

    window.addEventListener('mousemove', (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (pointerRaf === null) {
        pointerRaf = requestAnimationFrame(flushPointerFrame);
      }
    }, { passive: true });

    // 3D Bento Card Tilt usando createAnimatable con rect cacheado + coalescencia rAF
    document.querySelectorAll('.bento-card').forEach((card) => {
      const cardTilt = createAnimatable(card, {
        rotateX: 140,
        rotateY: 140,
        scale: 140,
        ease: 'outQuad'
      });

      let cardRect = null;
      let cardX = 0;
      let cardY = 0;
      let cardRaf = null;

      function applyCardTilt() {
        cardRaf = null;
        if (!cardRect || !cardRect.width || !cardRect.height) return;
        const px = (cardX - cardRect.left) / cardRect.width - 0.5;
        const py = (cardY - cardRect.top) / cardRect.height - 0.5;
        cardTilt.rotateX(-py * 12);
        cardTilt.rotateY(px * 12);
        cardTilt.scale(1.015);
      }

      card.addEventListener('mouseenter', () => {
        cardRect = card.getBoundingClientRect();
      }, { passive: true });

      card.addEventListener('mousemove', (e) => {
        if (!cardRect) cardRect = card.getBoundingClientRect();
        cardX = e.clientX;
        cardY = e.clientY;
        if (cardRaf === null) {
          cardRaf = requestAnimationFrame(applyCardTilt);
        }
      }, { passive: true });

      card.addEventListener('mouseleave', () => {
        if (cardRaf !== null) {
          cancelAnimationFrame(cardRaf);
          cardRaf = null;
        }
        cardRect = null;
        cardTilt.rotateX(0);
        cardTilt.rotateY(0);
        cardTilt.scale(1);
      });
    });
  }

  window.AClientAnimations = {
    init() {
      const scope = createScope({
        mediaQueries: {
          mobile: '(max-width: 768px)',
          reduced: '(prefers-reduced-motion: reduce)',
          finePointer: '(pointer: fine)'
        }
      });

      scope.add(({ matches }) => {
        isReducedMotion = Boolean(matches.reduced);
        setupHeroEntrance();
        setupHeroKineticScene();
        setupScrollEffects();
        setupMarquee();
        setupPointerInteractions(Boolean(matches.finePointer));
      });
    },

    animateThemeSwitch(swatchEl) {
      if (isReducedMotion) return;
      if (swatchEl) {
        const siblings = Array.from(document.querySelectorAll('.finish-swatch')).filter((el) => el !== swatchEl);
        if (siblings.length) {
          animate(siblings, { scale: 1, duration: 240, ease: 'outQuad' });
        }
        animate(swatchEl, {
          scale: [1, 1.22, 1.08],
          duration: 420,
          ease: createSpring({ stiffness: 280, damping: 14 })
        });
      }
      const coreEl = document.querySelector('.kinetic-core-draggable');
      if (coreEl) {
        animate(coreEl, {
          scale: [1, 1.07, 1],
          rotate: ['0deg', '12deg', '0deg'],
          duration: 560,
          ease: 'outExpo'
        });
      }
    },

    animateHotspotOpen(tooltipEl) {
      if (!tooltipEl) return;
      if (isReducedMotion) {
        tooltipEl.style.opacity = '1';
        tooltipEl.style.transform = 'translateX(-50%) translateY(0)';
        return;
      }
      animate(tooltipEl, {
        opacity: [0, 1],
        translateY: [12, 0],
        scale: [0.92, 1],
        duration: 340,
        ease: 'outBack'
      });
    },

    animateHotspotClose(tooltipEl) {
      if (!tooltipEl) return;
      if (isReducedMotion) {
        tooltipEl.style.opacity = '0';
        return;
      }
      animate(tooltipEl, {
        opacity: 0,
        translateY: 8,
        scale: 0.96,
        duration: 200,
        ease: 'outQuad'
      });
    },

    animateProfilePanel(panelEl) {
      if (!panelEl) return;
      if (isReducedMotion) {
        panelEl.style.opacity = '1';
        panelEl.style.transform = 'none';
        return;
      }
      animate(panelEl, {
        opacity: [0, 1],
        translateY: [12, 0],
        duration: 360,
        ease: 'outExpo'
      });
    },

    animateAccordionToggle(itemEl, open) {
      if (!itemEl) return;
      const wrap = itemEl.querySelector('.faq-answer-wrap');
      const icon = itemEl.querySelector('.faq-icon');
      const btn = itemEl.querySelector('.faq-question');
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');

      if (!wrap) {
        itemEl.classList.toggle('open', open);
        return;
      }

      if (isReducedMotion) {
        itemEl.classList.toggle('open', open);
        wrap.style.height = open ? 'auto' : '0px';
        wrap.style.opacity = open ? '1' : '0';
        return;
      }

      if (open) {
        itemEl.classList.add('open');
        const targetHeight = wrap.scrollHeight;
        animate(wrap, {
          height: [0, targetHeight],
          opacity: [0, 1],
          duration: 380,
          ease: 'outQuart',
          onComplete: () => {
            wrap.style.height = 'auto';
          }
        });
        if (icon) {
          animate(icon, {
            rotate: [0, 45],
            duration: 280,
            ease: 'outBack'
          });
        }
      } else {
        const currentHeight = wrap.scrollHeight;
        animate(wrap, {
          height: [currentHeight, 0],
          opacity: [1, 0],
          duration: 280,
          ease: 'outQuad',
          onComplete: () => {
            itemEl.classList.remove('open');
          }
        });
        if (icon) {
          animate(icon, {
            rotate: [45, 0],
            duration: 260,
            ease: 'outQuad'
          });
        }
      }
    },

    animateEnginePulse(buttonEl) {
      if (isReducedMotion) return;
      if (buttonEl) {
        animate(buttonEl, {
          scale: [1, 1.1, 1],
          duration: 360,
          ease: createSpring({ stiffness: 300, damping: 14 })
        });
      }
      const telemetryCard = document.querySelector('#engineTelemetry');
      if (telemetryCard) {
        animate(telemetryCard, {
          scale: [1, 1.03, 1],
          duration: 320,
          ease: 'outQuad'
        });
      }
    },

    animateSpecFilter(visibleTiles) {
      if (isReducedMotion || !visibleTiles || !visibleTiles.length) return;
      animate(visibleTiles, {
        opacity: [0, 1],
        translateY: [14, 0],
        scale: [0.97, 1],
        duration: 360,
        delay: stagger(28),
        ease: 'outExpo'
      });
    }
  };
})();
