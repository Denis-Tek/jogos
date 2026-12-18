(() => {
  const scriptAtual = document.currentScript;
  const BASE = new URL('./', scriptAtual ? scriptAtual.src : window.location.href);

  const modulos = [
    'pwa-fix.js',
    'analytics.js'
    // Para adicionar novos recursos globais no futuro, basta incluir o arquivo aqui.
  ];

  for (const arquivo of modulos) {
    const src = new URL(arquivo, BASE).href;
    if (document.querySelector(`script[src="${src}"]`)) continue;

    const s = document.createElement('script');
    s.src = src;
    s.defer = true; // Preserva a ordem de execução sem bloquear a renderização
    document.head.appendChild(s);
  }
})();
