/**
 * Floating circular Back-to-Top button with scroll-progress ring.
 * Shared across Landing and Configs Players. Uses rAF-coalesced passive scroll.
 */
(function () {
  'use strict';

  function initBackToTop() {
    const btn = document.getElementById('backToTopBtn');
    if (!btn) return;

    const ring = btn.querySelector('.back-to-top-ring-progress');
    const circumference = ring ? 2 * Math.PI * 20 : 0;
    if (ring) {
      ring.style.strokeDasharray = String(circumference);
      ring.style.strokeDashoffset = String(circumference);
    }

    const SHOW_THRESHOLD = 360;
    const isReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isVisible = false;
    let rafId = 0;

    function updateState() {
      rafId = 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      if (ring) {
        ring.style.strokeDashoffset = String(circumference * (1 - progress));
      }

      const shouldShow = scrollY > SHOW_THRESHOLD;
      if (shouldShow !== isVisible) {
        isVisible = shouldShow;
        btn.classList.toggle('is-visible', shouldShow);
        btn.setAttribute('aria-hidden', shouldShow ? 'false' : 'true');
        btn.tabIndex = shouldShow ? 0 : -1;
      }
    }

    function scheduleUpdate() {
      if (!rafId) {
        rafId = requestAnimationFrame(updateState);
      }
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    updateState();

    btn.addEventListener('click', () => {
      if (window.audioEngine && typeof window.audioEngine.playClick === 'function') {
        window.audioEngine.playClick(640);
      }
      if (!isReducedMotion && window.anime && typeof window.anime.animate === 'function') {
        window.anime.animate(btn, {
          scale: [1, 0.88, 1.06, 1],
          duration: 360,
          ease: 'outExpo'
        });
      }
      window.scrollTo({
        top: 0,
        behavior: isReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBackToTop, { once: true });
  } else {
    initBackToTop();
  }
})();
