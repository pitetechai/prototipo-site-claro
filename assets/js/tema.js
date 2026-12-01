/* Tema claro (padrão) ou escuro. A escolha do visitante fica salva no navegador (sem cookies).
   Carregado no <head>, antes de o CSS pintar a página, para não piscar. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.LCTema = api; api.iniciar(root.document, root); }
})(this, function () {
  var CHAVE = 'lc_tema';

  function normalizar(v) { return v === 'dark' ? 'dark' : 'light'; }

  /** Capa certa para o tema. par = { escura, clara }; sem clara, usa a escura (e vice-versa). */
  function capaPara(par, tema) {
    if (!par) return null;
    return normalizar(tema) === 'dark' ? (par.escura || par.clara || null) : (par.clara || par.escura || null);
  }

  function ler(storage) { try { return storage && storage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(storage, v) { try { if (storage) storage.setItem(CHAVE, v); } catch (e) { /* sem armazenamento: vale só nesta visita */ } }

  function iniciar(doc, win) {
    if (!doc) return;
    var html = doc.documentElement;
    var storage = null;
    try { storage = win.localStorage; } catch (e) { storage = null; }

    function atual() { return html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

    function trocarCapas() {
      var im = doc.querySelectorAll('img[data-capa-escura], img[data-capa-clara]');
      for (var i = 0; i < im.length; i++) {
        var n = capaPara({ escura: im[i].getAttribute('data-capa-escura'), clara: im[i].getAttribute('data-capa-clara') }, atual());
        if (n && im[i].getAttribute('src') !== n) im[i].setAttribute('src', n);
      }
    }

    function aplicar(t) {
      t = normalizar(t);
      if (t === 'dark') html.setAttribute('data-theme', 'dark'); else html.removeAttribute('data-theme');
      var b = doc.querySelectorAll('.theme-toggle');
      for (var i = 0; i < b.length; i++) {
        b[i].setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
        b[i].setAttribute('aria-label', t === 'dark' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro');
        b[i].setAttribute('title', t === 'dark' ? 'Tema claro' : 'Tema escuro');
      }
      var m = doc.querySelector('meta[name="theme-color"]');
      if (m) m.setAttribute('content', t === 'dark' ? '#0a1118' : '#f6f4ef');
      trocarCapas();
    }

    win.lcTemaAtual = atual;
    win.lcTrocarCapas = trocarCapas;
    aplicar(ler(storage));
    doc.addEventListener('DOMContentLoaded', function () {
      aplicar(ler(storage));
      var b = doc.querySelectorAll('.theme-toggle');
      for (var i = 0; i < b.length; i++) {
        b[i].addEventListener('click', function () {
          var novo = atual() === 'dark' ? 'light' : 'dark';
          gravar(storage, novo);
          aplicar(novo);
        });
      }
    });
  }

  return { CHAVE: CHAVE, normalizar: normalizar, capaPara: capaPara, iniciar: iniciar };
});
