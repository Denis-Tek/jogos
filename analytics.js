(() => {
  const GA_MEASUREMENT_ID = 'G-ER281C4NCJ';

  // Helper global seguro: funciona mesmo offline, em localhost ou com AdBlocker
  window.trackEvent = function (eventName, params = {}) {
    if (!eventName || typeof window.gtag !== 'function') return;
    window.gtag('event', eventName, params);
  };

  // Evita inicializar o GA4 duas vezes na mesma página
  if (window.__gaInitialized) return;
  window.__gaInitialized = true;

  const isProduction = window.location.hostname === 'denis-tek.github.io';
  if (!isProduction || !navigator.onLine) return;

  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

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
})();