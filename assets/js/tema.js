/* Tema claro (padrão) ou escuro. A escolha fica salva no navegador do visitante. */
(function () {
  var CHAVE = 'lc_tema';
  /* Capas dos artigos: versão clara em assets/capas/claro/, escura em assets/capas/ */
  window.lcCapaTema = function (u) {
    var escuro = document.documentElement.getAttribute('data-theme') === 'dark';
    u = String(u).replace('assets/capas/claro/', 'assets/capas/');
    return escuro ? u : u.replace('assets/capas/', 'assets/capas/claro/');
  };
  function trocarCapas() {
    var im = document.querySelectorAll('img[src*="assets/capas/"]');
    for (var i = 0; i < im.length; i++) {
      var novo = window.lcCapaTema(im[i].getAttribute('src'));
      if (novo !== im[i].getAttribute('src')) im[i].setAttribute('src', novo);
    }
  }
  var html = document.documentElement;
  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) { /* sem armazenamento */ } }
  function aplicar(t) {
    if (t === 'dark') html.setAttribute('data-theme', 'dark'); else html.removeAttribute('data-theme');
    var b = document.querySelectorAll('.theme-toggle');
    for (var i = 0; i < b.length; i++) {
      b[i].setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
      b[i].setAttribute('aria-label', t === 'dark' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro');
      b[i].setAttribute('title', t === 'dark' ? 'Tema claro' : 'Tema escuro');
    }
    trocarCapas();
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#0a1118' : '#f6f4ef');
  }
  aplicar(ler() === 'dark' ? 'dark' : 'light');
  document.addEventListener('DOMContentLoaded', function () {
    aplicar(ler() === 'dark' ? 'dark' : 'light');
    var b = document.querySelectorAll('.theme-toggle');
    for (var i = 0; i < b.length; i++) {
      b[i].addEventListener('click', function () {
        var novo = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        gravar(novo); aplicar(novo);
      });
    }
  });
})();
