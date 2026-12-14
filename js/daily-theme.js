/**
 * AClient Daily Theme Rotator
 * Automatically rotates through the 4 site themes based on the local calendar day,
 * while preserving a manual user pick for the remainder of the current day.
 * Loaded in <head> before CSS paint to prevent any flash of the wrong accent color.
 */
(function () {
  'use strict';

  var THEMES = ['default', 'fuchsia', 'azure', 'gold'];
  var THEME_COLORS = {
    default: '#8b5cf6',
    fuchsia: '#f43f5e',
    azure: '#00f5d4',
    gold: '#fbbf24'
  };

  function getTodayKey() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function getDailyTheme() {
    var now = new Date();
    var dayNumber = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    return THEMES[((dayNumber % THEMES.length) + THEMES.length) % THEMES.length];
  }

  function isValidTheme(theme) {
    return THEMES.indexOf(theme) !== -1;
  }

  function resolveInitialTheme() {
    try {
      var savedDay = localStorage.getItem('aclient_theme_day');
      var savedTheme = localStorage.getItem('aclient_theme');
      if (savedDay === getTodayKey() && isValidTheme(savedTheme)) {
        return savedTheme;
      }
    } catch (_) {}
    return getDailyTheme();
  }

  function applyToDocument(theme) {
    var normalized = isValidTheme(theme) ? theme : 'default';
    if (normalized === 'default') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', normalized);
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && THEME_COLORS[normalized]) {
      metaTheme.setAttribute('content', THEME_COLORS[normalized]);
    }
    return normalized;
  }

  function saveManualChoice(theme) {
    var normalized = isValidTheme(theme) ? theme : 'default';
    try {
      localStorage.setItem('aclient_theme', normalized);
      localStorage.setItem('aclient_theme_day', getTodayKey());
    } catch (_) {}
  }

  window.AClientTheme = {
    THEMES: THEMES,
    THEME_COLORS: THEME_COLORS,
    getTodayKey: getTodayKey,
    getDailyTheme: getDailyTheme,
    resolveInitialTheme: resolveInitialTheme,
    applyToDocument: applyToDocument,
    saveManualChoice: saveManualChoice
  };

  applyToDocument(resolveInitialTheme());
})();
