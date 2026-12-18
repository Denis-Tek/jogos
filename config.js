(() => {
  const VERSION = '0.0.1';

  globalThis.APP_CONFIG = {
    VERSION,
    CACHE_NAME: `denis-tek-jogos-${VERSION}`,
    CORE_ASSETS: [
      './',
      './index.html',
      './jogos.json',
      './manifest.json',
      './config.js',
      './common.js',
      './pwa-fix.js',
      './analytics.js',
      './favicon.ico',
      './icon-192.png',
      './icon-512.png'
    ]
  };
})();