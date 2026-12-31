// Google Analytics 4: visitas e cliques nos botões da Lava.top.
(function () {
  var GA_ID = 'G-B6DNSMGZXH';

  // Só envia dados no site publicado: abrir a prévia no computador não conta como visita.
  if (location.hostname === 'svet-transformacii.github.io') {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  // Página do livro: topo, final ou barra_fixa; em dólar e euro, com a moeda junto (topo_dolar, final_euro).
  // Livro dos vídeos anteriores: livro_antigo, livro_antigo_dolar, livro_antigo_euro.
  function botaoLivro(link) {
    if (link.closest('.earlier')) {
      return 'livro_antigo' + (/currency=EUR/.test(link.href) ? '_euro' : /currency=USD/.test(link.href) ? '_dolar' : '');
    }
    if (link.matches('.cur')) {
      return (link.closest('.final') ? 'final' : 'topo') + (/currency=EUR/.test(link.href) ? '_euro' : '_dolar');
    }
    if (link.closest('#buybar')) return 'barra_fixa';
    if (link.closest('.final')) return 'final';
    if (link.closest('.hero')) return 'topo';
    return 'outro';
  }

  // Página de doação: o valor escolhido (50, 150, 500), principal ou dolar_euro.
  function botaoDoacao(link) {
    var valor = link.querySelector('strong');
    if (valor) return valor.textContent.replace(/\D/g, '') + '_rub';
    if (link.matches('.abroad')) return 'dolar_euro';
    return 'principal';
  }

  function aoClicar(e) {
    // auxclick também dispara com o botão direito; só o do meio abre o link.
    if (e.type === 'auxclick' && e.button !== 1) return;
    var link = e.target.closest && e.target.closest('a[href*="app.lava.top/products/"]');
    if (!link) return;
    var doacao = !!document.querySelector('.amounts');
    gtag('event', doacao ? 'clique_doar' : 'clique_comprar', {
      botao: doacao ? botaoDoacao(link) : botaoLivro(link),
      transport_type: 'beacon'
    });
  }

  document.addEventListener('click', aoClicar, true);
  document.addEventListener('auxclick', aoClicar, true);
})();
