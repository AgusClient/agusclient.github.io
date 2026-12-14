/**
 * Resolves all [data-aclient-download] anchors to the latest AClient Windows .zip
 * release from GitHub Releases, falling back cleanly to the static href on error.
 */
(function () {
  const LATEST_API = 'https://api.github.com/repos/AgusClient/AClient/releases/latest';
  const RELEASES_API = 'https://api.github.com/repos/AgusClient/AClient/releases?per_page=5';
  const CACHE_KEY = 'aclient_latest_zip_v1';
  const CACHE_TTL_MS = 10 * 60 * 1000;

  function pickZipAsset(release) {
    if (!release || !Array.isArray(release.assets)) return null;
    const winZip = release.assets.find((a) => /windows.*\.zip$/i.test(a.name) && a.browser_download_url);
    const anyZip = winZip || release.assets.find((a) => /\.zip$/i.test(a.name) && a.browser_download_url);
    return anyZip ? { url: anyZip.browser_download_url, name: anyZip.name } : null;
  }

  function applyDownloadTarget(asset) {
    if (!asset || !asset.url) return;
    const links = document.querySelectorAll('a[data-aclient-download]');
    links.forEach((link) => {
      link.href = asset.url;
      if (asset.name) {
        link.setAttribute('download', asset.name);
        link.title = asset.name;
      }
    });
  }

  function readCachedAsset() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.url && parsed.name && Date.now() - parsed.ts < CACHE_TTL_MS) {
        return { url: parsed.url, name: parsed.name };
      }
    } catch (_) {
      /* sessionStorage unavailable */
    }
    return null;
  }

  function writeCachedAsset(asset) {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ url: asset.url, name: asset.name, ts: Date.now() }));
    } catch (_) {
      /* sessionStorage unavailable */
    }
  }

  async function fetchJson(url) {
    const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  async function resolveLatestZip() {
    const links = document.querySelectorAll('a[data-aclient-download]');
    if (!links.length) return;

    const cached = readCachedAsset();
    if (cached) {
      applyDownloadTarget(cached);
      return;
    }

    try {
      let asset = null;
      try {
        const latest = await fetchJson(LATEST_API);
        asset = pickZipAsset(latest);
      } catch (_) {
        /* fallback to releases list */
      }

      if (!asset) {
        const list = await fetchJson(RELEASES_API);
        if (Array.isArray(list)) {
          for (const rel of list) {
            if (rel && !rel.draft) {
              asset = pickZipAsset(rel);
              if (asset) break;
            }
          }
        }
      }

      if (asset) {
        writeCachedAsset(asset);
        applyDownloadTarget(asset);
      }
    } catch (_) {
      /* keep static fallback .zip href */
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', resolveLatestZip, { once: true });
  } else {
    resolveLatestZip();
  }
})();
