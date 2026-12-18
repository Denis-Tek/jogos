(() => {
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  // =========================================================================
  // AJUSTE DE VIEWPORT EM MODO PWA (STANDALONE)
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