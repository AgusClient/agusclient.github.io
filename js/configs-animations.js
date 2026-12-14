/**
 * Configs Players // Anime.js v4 Choreography
 * Mantiene la misma estética, velocidad de cursor y sistema de scopes de la landing.
 */

(function () {
  'use strict';

  const animeLib = window.anime;
  if (!animeLib) {
    window.ConfigsAnimations = {
      init() {},
      animateCards() {},
      openModal(el) { if (el) el.classList.remove('hidden'); },
      closeModal(el) { if (el) el.classList.add('hidden'); },
      animateLike() {},
      animateThemeSwitch() {},
      onBeforeLangChange() {},
      onAfterLangChange() {}
    };
    return;
  }

  const {
    animate,
    createTimeline,
    createAnimatable,
    createScope,
    createSpring,
    onScroll,
    createDrawable,
    splitText,
    stagger,
    engine
  } = animeLib;

  engine.pauseOnDocumentHidden = true;

  let isReducedMotion = false;
  let titleSplit = null;

  function revertTitleSplit() {
    try {
      if (titleSplit && typeof titleSplit.revert === 'function') {
        titleSplit.revert();
      }
    } catch (_) {}
    titleSplit = null;
  }

  function animateTitle(immediate) {
    revertTitleSplit();
    const titleEl = document.querySelector('.configs-title');
    if (!titleEl || isReducedMotion) return;

    titleSplit = splitText(titleEl, { words: true, chars: true });
    if (titleSplit && titleSplit.chars && titleSplit.chars.length) {
      animate(titleSplit.chars, {
        translateY: immediate ? ['35%', '0%'] : ['95%', '0%'],
        opacity: [0, 1],
        duration: immediate ? 360 : 580,
        delay: stagger(immediate ? 10 : 18),
        ease: 'outExpo'
      });
    }
  }

  function setupEntrance() {
    if (isReducedMotion) return;

    const tl = createTimeline({
      defaults: { ease: 'outExpo' }
    });

    tl.add('.configs-eyebrow', {
      translateY: [14, 0],
      opacity: [0, 1],
      duration: 460
    })
      .call(() => animateTitle(false), '<+=60')
      .add('.configs-subtitle', {
        translateY: [16, 0],
        opacity: [0, 1],
        duration: 500
      }, '<+=180')
      .add('.configs-theme-bar', {
        translateY: [14, 0],
        opacity: [0, 1],
        duration: 440
      }, '<+=100')
      .add('.configs-toolbar', {
        translateY: [16, 0],
        opacity: [0, 1],
        duration: 480
      }, '<+=80');

    const hookPath = document.querySelector('.configs-hook-path');
    if (hookPath) {
      animate(createDrawable(hookPath), {
        draw: ['0 0', '0 1'],
        duration: 1100,
        delay: 220,
        ease: 'outExpo'
      });
    }
  }

  function setupScrollProgress() {
    if (isReducedMotion) return;
    const bar = document.querySelector('.scroll-progress-bar');
    if (bar) {
      animate(bar, {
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
  }

  function setupFastCursor(isFinePointer) {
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

    let pointerX = 0;
    let pointerY = 0;
    let pointerRaf = 0;

    function flushCursorFrame() {
      pointerRaf = 0;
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
    }

    window.addEventListener('mousemove', (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!pointerRaf) {
        pointerRaf = requestAnimationFrame(flushCursorFrame);
      }
    }, { passive: true });
  }

  window.ConfigsAnimations = {
    init() {
      const scope = createScope({
        mediaQueries: {
          reduced: '(prefers-reduced-motion: reduce)',
          finePointer: '(pointer: fine)'
        }
      });

      scope.add(({ matches }) => {
        isReducedMotion = Boolean(matches.reduced);
        setupEntrance();
        setupScrollProgress();
        setupFastCursor(Boolean(matches.finePointer));
      });
    },

    animateCards(isFilterUpdate) {
      if (isReducedMotion) return;
      const cards = document.querySelectorAll('#configsContainer .player-card');
      if (!cards.length) return;

      // Animar hasta 24 primeras tarjetas con stagger para mantener fluidez instantánea
      const animatedSubset = Array.from(cards).slice(0, 24);
      animate(animatedSubset, {
        translateY: [isFilterUpdate ? 10 : 18, 0],
        opacity: [0, 1],
        duration: isFilterUpdate ? 300 : 440,
        delay: stagger(isFilterUpdate ? 16 : 30),
        ease: 'outExpo'
      });
    },

    openModal(backdropEl) {
      if (!backdropEl) return;
      backdropEl.classList.remove('hidden');
      if (isReducedMotion) return;

      const box = backdropEl.querySelector('.auth-modal');
      const tl = createTimeline();
      tl.add(backdropEl, {
        opacity: [0, 1],
        duration: 220,
        ease: 'outQuad'
      });
      if (box) {
        tl.add(box, {
          translateY: [18, 0],
          scale: [0.95, 1],
          opacity: [0, 1],
          duration: 300,
          ease: 'outBack'
        }, '<');
      }
    },

    closeModal(backdropEl) {
      if (!backdropEl || backdropEl.classList.contains('hidden')) return;
      if (isReducedMotion) {
        backdropEl.classList.add('hidden');
        return;
      }

      const box = backdropEl.querySelector('.auth-modal');
      const tl = createTimeline({
        onComplete: () => {
          backdropEl.classList.add('hidden');
          backdropEl.style.opacity = '';
          if (box) {
            box.style.opacity = '';
            box.style.transform = '';
          }
        }
      });

      if (box) {
        tl.add(box, {
          translateY: [0, 10],
          scale: [1, 0.96],
          opacity: [1, 0],
          duration: 180,
          ease: 'outQuad'
        });
      }
      tl.add(backdropEl, {
        opacity: [1, 0],
        duration: 180,
        ease: 'outQuad'
      }, '<');
    },

    animateLike(btnEl) {
      if (!btnEl || isReducedMotion) return;
      animate(btnEl, {
        scale: [1, 1.18, 1],
        duration: 360,
        ease: createSpring({ stiffness: 320, damping: 14 })
      });
    },

    animateThemeSwitch(swatchEl) {
      if (!swatchEl || isReducedMotion) return;
      const siblings = Array.from(document.querySelectorAll('.finish-swatch')).filter((el) => el !== swatchEl);
      if (siblings.length) {
        animate(siblings, { scale: 1, duration: 240, ease: 'outQuad' });
      }
      animate(swatchEl, {
        scale: [1, 1.22, 1.08],
        duration: 400,
        ease: createSpring({ stiffness: 280, damping: 14 })
      });
    },

    onBeforeLangChange() {
      revertTitleSplit();
    },

    onAfterLangChange() {
      animateTitle(true);
    }
  };
})();
