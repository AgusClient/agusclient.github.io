/**
 * Main Application Script for AClient Showcase (Anime.js v4 Edition)
 * Handles i18n, Theme Switcher, Hotspots, Harmonic Waveform Canvas (createTimer + animate state),
 * FAQ Accordion, Header Scroll State, and Footer World Clock.
 */

document.addEventListener('DOMContentLoaded', () => {
  const i18n = new window.I18nManager();
  i18n.init();
  window.i18n = i18n;

  const audio = new window.LuxuryAudioEngine();

  if (window.AClientAnimations) {
    window.AClientAnimations.init();
  }

  const animeLib = window.anime || {};
  const { animate, createTimer, onScroll } = animeLib;

  /* ==========================================================================
     1. HEADER SCROLL STATE
     ========================================================================== */
  const header = document.querySelector('.site-header');
  if (header) {
    let isScrolled = false;
    window.addEventListener('scroll', () => {
      const next = window.scrollY > 45;
      if (next !== isScrolled) {
        isScrolled = next;
        header.classList.toggle('scrolled', next);
      }
    }, { passive: true });
  }

  /* ==========================================================================
     2. THEME SWITCHER (Automático según el día + override manual del día)
     ========================================================================== */
  const swatches = document.querySelectorAll('.finish-swatch');
  const activeFinishName = document.querySelector('.active-name');

  const finishNames = {
    default: 'Violeta // 01',
    fuchsia: 'Fucsia // 02',
    azure: 'Cian // 03',
    gold: 'Dorado // 04'
  };

  function getThemeColors() {
    const styles = getComputedStyle(document.documentElement);
    return {
      primary: styles.getPropertyValue('--accent-primary').trim() || '#8b5cf6',
      secondary: styles.getPropertyValue('--accent-secondary').trim() || '#ec4899',
      tertiary: styles.getPropertyValue('--accent-tertiary').trim() || '#06b6d4'
    };
  }

  function applyTheme(theme, clickedSwatch, persistManual) {
    const normalized = window.AClientTheme
      ? window.AClientTheme.applyToDocument(theme)
      : (finishNames[theme] ? theme : 'default');

    swatches.forEach((s) => s.classList.toggle('active', s.getAttribute('data-finish') === normalized));

    if (!window.AClientTheme) {
      if (normalized === 'default') {
        document.documentElement.removeAttribute('data-theme');
      } else {
        document.documentElement.setAttribute('data-theme', normalized);
      }
    }

    if (persistManual) {
      if (window.AClientTheme) {
        window.AClientTheme.saveManualChoice(normalized);
      } else {
        try {
          localStorage.setItem('aclient_theme', normalized);
        } catch (_) {}
      }
    }

    if (activeFinishName) {
      const translated = window.i18n ? window.i18n.getTranslation(`theme.${normalized}`) : '';
      activeFinishName.textContent = translated || finishNames[normalized] || 'Custom';
    }

    document.dispatchEvent(new CustomEvent('aclient:themechange', { detail: { theme: normalized } }));

    if (clickedSwatch && window.AClientAnimations) {
      window.AClientAnimations.animateThemeSwitch(clickedSwatch);
    }
  }

  const initialTheme = window.AClientTheme
    ? window.AClientTheme.resolveInitialTheme()
    : 'default';

  applyTheme(initialTheme, null, false);

  swatches.forEach((swatch) => {
    swatch.addEventListener('click', () => {
      const theme = swatch.getAttribute('data-finish') || 'default';
      applyTheme(theme, swatch, true);
    });
  });

  /* ==========================================================================
     3. PERFILES DDNET & KOG INTERACTIVE TABS
     ========================================================================== */
  const profileTabBtns = Array.from(document.querySelectorAll('.profiles-tab-btn'));
  const profilePanels = Array.from(document.querySelectorAll('.profiles-panel'));

  function activateProfileTab(tabKey, playSound) {
    profileTabBtns.forEach((btn) => {
      const isMatch = btn.getAttribute('data-profile-tab') === tabKey;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    profilePanels.forEach((panel) => {
      const isMatch = panel.getAttribute('data-profile-panel') === tabKey;
      panel.classList.toggle('active', isMatch);
      panel.hidden = !isMatch;
      if (isMatch && window.AClientAnimations && window.AClientAnimations.animateProfilePanel) {
        window.AClientAnimations.animateProfilePanel(panel);
      }
    });

    if (playSound && window.audioEngine) {
      window.audioEngine.playClick(tabKey === 'team' ? 620 : 520);
    }
  }

  profileTabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-profile-tab');
      if (key && !btn.classList.contains('active')) {
        activateProfileTab(key, true);
      }
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + profileTabBtns.length) % profileTabBtns.length;
        const nextBtn = profileTabBtns[nextIdx];
        if (nextBtn) {
          nextBtn.focus();
          activateProfileTab(nextBtn.getAttribute('data-profile-tab'), true);
        }
      }
    });
  });

  /* ==========================================================================
     4. FAST INPUT WAVE LAB (Driven by Anime.js createTimer + animate state)
     ========================================================================== */
  const waveCanvas = document.getElementById('waveCanvas');
  if (waveCanvas) {
    const ctx = waveCanvas.getContext('2d');
    const telemetryName = document.getElementById('telemetryEngineName');
    const telemetryFreq = document.getElementById('telemetryFreq');
    const telemetryLatency = document.getElementById('telemetryLatency');

    let waveWidth = (waveCanvas.width = Math.min(waveCanvas.offsetWidth || 800, 1400));
    let waveHeight = (waveCanvas.height = waveCanvas.offsetHeight || 240);

    const waveState = {
      freq: 0.008,
      amp: 36,
      speed: 0.032,
      phase: 0,
      latency: 0.12
    };

    let waveGradient = null;
    function rebuildWaveGradient() {
      const colors = getThemeColors();
      const grad = ctx.createLinearGradient(0, 0, waveWidth, 0);
      grad.addColorStop(0, colors.primary);
      grad.addColorStop(0.5, colors.tertiary);
      grad.addColorStop(1, colors.secondary);
      waveGradient = grad;
    }

    rebuildWaveGradient();
    document.addEventListener('aclient:themechange', () => {
      rebuildWaveGradient();
      renderWaveFrame();
    });

    function renderWaveFrame() {
      ctx.clearRect(0, 0, waveWidth, waveHeight);

      ctx.beginPath();
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = waveGradient || '#8b5cf6';

      for (let x = 0; x <= waveWidth; x += 4) {
        const y =
          waveHeight / 2 +
          Math.sin(x * waveState.freq + waveState.phase) * waveState.amp +
          Math.sin(x * (waveState.freq * 0.5) + waveState.phase * 0.5) * (waveState.amp * 0.38);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.beginPath();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      for (let x = 0; x <= waveWidth; x += 4) {
        const y =
          waveHeight / 2 +
          Math.cos(x * (waveState.freq * 1.5) - waveState.phase * 1.2) * (waveState.amp * 0.62);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      waveState.phase += waveState.speed;
    }

    renderWaveFrame();

    if (typeof createTimer === 'function') {
      const waveTimer = createTimer({
        loop: true,
        autoplay: false,
        onUpdate: renderWaveFrame
      });

      const soundLabSection = document.getElementById('sound-lab');
      if (soundLabSection && 'IntersectionObserver' in window) {
        const waveObserver = new IntersectionObserver((entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting) waveTimer.play();
          else waveTimer.pause();
        }, { threshold: 0.01 });
        waveObserver.observe(soundLabSection);
      } else if (typeof onScroll === 'function') {
        onScroll({
          target: '#sound-lab',
          enter: 'bottom top',
          leave: 'top bottom',
          onEnter: () => waveTimer.play(),
          onLeave: () => waveTimer.pause()
        });
      } else {
        waveTimer.play();
      }
    }

    let canvasRect = null;
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        waveWidth = waveCanvas.width = Math.min(waveCanvas.offsetWidth || 800, 1400);
        waveHeight = waveCanvas.height = waveCanvas.offsetHeight || 240;
        canvasRect = null;
        rebuildWaveGradient();
        renderWaveFrame();
      }, 120);
    }, { passive: true });

    if (window.matchMedia('(pointer: fine)').matches) {
      waveCanvas.addEventListener('mouseenter', () => {
        canvasRect = waveCanvas.getBoundingClientRect();
      }, { passive: true });

      waveCanvas.addEventListener('mouseleave', () => {
        canvasRect = null;
      }, { passive: true });

      waveCanvas.addEventListener('mousemove', (e) => {
        if (!canvasRect) canvasRect = waveCanvas.getBoundingClientRect();
        const x = e.clientX - canvasRect.left;
        const y = e.clientY - canvasRect.top;
        waveState.freq = 0.005 + (x / Math.max(canvasRect.width, 1)) * 0.022;
        waveState.amp = 18 + ((canvasRect.height - y) / Math.max(canvasRect.height, 1)) * 62;
      }, { passive: true });
    }

    const toneButtons = document.querySelectorAll('.tone-button');
    toneButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const engineName = btn.getAttribute('data-engine') || btn.textContent.trim();
        const freqHz = parseFloat(btn.getAttribute('data-freq') || '440');
        const targetWave = parseFloat(btn.getAttribute('data-wave') || '0.012');
        const targetAmp = parseFloat(btn.getAttribute('data-amp') || '45');
        const targetSpeed = parseFloat(btn.getAttribute('data-speed') || '0.04');
        const targetLatency = parseFloat(btn.getAttribute('data-latency') || '0.10');

        toneButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        if (telemetryName) telemetryName.textContent = engineName;
        if (telemetryFreq) telemetryFreq.textContent = `${Math.round(freqHz)} Hz`;

        if (typeof animate === 'function') {
          animate(waveState, {
            freq: targetWave,
            amp: targetAmp,
            speed: targetSpeed,
            latency: targetLatency,
            duration: 600,
            ease: 'outExpo',
            onUpdate: () => {
              if (telemetryLatency) {
                telemetryLatency.textContent = `${waveState.latency.toFixed(2)} ms`;
              }
            }
          });
        } else {
          waveState.freq = targetWave;
          waveState.amp = targetAmp;
          waveState.speed = targetSpeed;
          waveState.latency = targetLatency;
          if (telemetryLatency) telemetryLatency.textContent = `${targetLatency.toFixed(2)} ms`;
        }

        audio.playTone(freqHz, 1.1);
        if (window.AClientAnimations) {
          window.AClientAnimations.animateEnginePulse(btn);
        }
      });
    });
  }

  /* ==========================================================================
     5. SPECS CATEGORY FILTER
     ========================================================================== */
  const specFilterBtns = document.querySelectorAll('.spec-filter-btn');
  const specTiles = document.querySelectorAll('.spec-tile[data-category]');
  if (specFilterBtns.length && specTiles.length) {
    specFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';
        specFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));

        const visibleTiles = [];
        specTiles.forEach((tile) => {
          const cat = tile.getAttribute('data-category');
          const match = filter === 'all' || cat === filter;
          tile.classList.toggle('is-hidden', !match);
          if (match) {
            tile.style.opacity = '1';
            visibleTiles.push(tile);
          }
        });

        if (window.AClientAnimations && typeof window.AClientAnimations.animateSpecFilter === 'function') {
          window.AClientAnimations.animateSpecFilter(visibleTiles);
        }
      });
    });
  }

  /* ==========================================================================
     6. FAQ ACCORDION (Anime.js height + opacity)
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    const wrap = item.querySelector('.faq-answer-wrap');
    if (wrap && item.classList.contains('open')) {
      wrap.style.height = 'auto';
      wrap.style.opacity = '1';
    }
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      if (window.AClientAnimations) {
        window.AClientAnimations.animateAccordionToggle(item, !isOpen);
      } else {
        item.classList.toggle('open', !isOpen);
        questionBtn.setAttribute('aria-expanded', String(!isOpen));
      }
    });
  });

  /* ==========================================================================
     6. LIVE WORLD CLOCK IN FOOTER (Anime.js createTimer)
     ========================================================================== */
  const timeEl = document.getElementById('live-time');
  function updateWorldClock() {
    if (timeEl && !document.hidden) {
      timeEl.textContent = new Date().toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    }
  }
  if (timeEl) {
    updateWorldClock();
    if (typeof createTimer === 'function') {
      createTimer({
        duration: 1000,
        loop: true,
        onLoop: updateWorldClock
      });
    } else {
      setInterval(updateWorldClock, 1000);
    }
  }
});
