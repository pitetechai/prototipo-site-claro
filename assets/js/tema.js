/* Tema claro (padrão) ou escuro. A escolha fica salva no navegador do visitante. */
(function () {
  var CHAVE = 'lc_tema';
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
