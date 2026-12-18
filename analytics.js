(() => {
  const isProduction = window.location.hostname === 'denis-tek.github.io';
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  // =========================================================================
  // GOOGLE ANALYTICS 4 (GA4) — Produção e Online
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
})();