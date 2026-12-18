(() => {
  const isProduction = window.location.hostname === 'denis-tek.github.io';
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  // =========================================================================
  // 1. GOOGLE ANALYTICS 4 (GA4) — Produção e Online
  // =========================================================================
  const GA_MEASUREMENT_ID = 'G-ER281C4NCJ';

  if (isProduction && navigator.onLine) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };

    window.gtag('js', new Date());

    // Extrai o nome da pasta do jogo (ex.: /jogos/xadrez/ -> 'xadrez', raiz -> 'launcher')
    const pathParts = window.location.pathname.split('/').filter(Boolean);
    const gameSlug = pathParts.length > 1 ? pathParts[1] : 'launcher';

    window.gtag('config', GA_MEASUREMENT_ID, {
      app_mode: isStandalone ? 'pwa' : 'browser',
      game_slug: gameSlug
    });

    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(gaScript);
  }

  // =========================================================================
  // 2. AJUSTE DE VIEWPORT EM MODO PWA (STANDALONE)
  // =========================================================================
  if (!isStandalone) return;

  function applyViewportFix() {
    const vv = window.visualViewport;
    const realHeight = vv ? Math.round(vv.height) : window.innerHeight;
    if (!realHeight || realHeight <= 0) return;

    const docEl = document.documentElement;
    const body = document.body;

    docEl.style.setProperty('--real-vh', `${realHeight}px`);

	// Ajusta apenas páginas que usam layout em tela cheia (100dvh / overflow hidden)																				  
    const bodyStyle = window.getComputedStyle(body);
    const isFullscreenApp =
      bodyStyle.overflowY === 'hidden' ||
      bodyStyle.overflow === 'hidden' ||
      docEl.style.overflow === 'hidden';

    if (isFullscreenApp) {
      docEl.style.height = `${realHeight}px`;
      docEl.style.maxHeight = `${realHeight}px`;
      body.style.height = `${realHeight}px`;
      body.style.maxHeight = `${realHeight}px`;
      body.style.boxSizing = 'border-box';
      body.style.paddingBottom = 'max(10px, env(safe-area-inset-bottom))';
    }

	// Dispara resize para que Canvas, ResizeObservers e grids recalcularem proporções																					
    window.dispatchEvent(new Event('resize'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyViewportFix, { once: true });
  } else {
    applyViewportFix();
  }

  window.addEventListener('load', () => {
    applyViewportFix();
    requestAnimationFrame(applyViewportFix);
    setTimeout(applyViewportFix, 120);
    setTimeout(applyViewportFix, 320);
  });

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', applyViewportFix);
  }
})();