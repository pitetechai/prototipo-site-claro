/* Origem dos contatos: acrescenta "(ref: <local do site>)" à mensagem de cada botão de WhatsApp,
   para o escritório saber de qual seção, artigo ou botão veio cada conversa. Sem cookies, sem dados pessoais. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SCOrigem = factory();
})(this, function () {
  var WA = /^https:\/\/(wa\.me|api\.whatsapp\.com)\//i;
  var JA_TEM = /\(ref: [^)]+\)\s*$/;

  function limpa(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-{2,}/g, '-').replace(/^-+|-+$/g, '');
  }

  function curta(s) { return limpa(s).slice(0, 40).replace(/-+$/, ''); }

  function comOrigem(href, origem) {
    href = String(href || '');
    if (!WA.test(href)) return href;
    var partes = href.split('?');
    var base = partes[0];
    var params = (partes[1] || '').split('&').filter(Boolean);
    var i = -1;
    for (var k = 0; k < params.length; k++) if (/^text=/.test(params[k])) { i = k; break; }
    var texto = 'Olá!';
    if (i >= 0) {
      try { texto = decodeURIComponent(params[i].slice(5).replace(/\+/g, ' ')); } catch (e) { texto = params[i].slice(5); }
    }
    if (JA_TEM.test(texto)) return href;
    var o = curta(origem) || 'site';
    var novo = 'text=' + encodeURIComponent(texto + ' (ref: ' + o + ')');
    if (i >= 0) params[i] = novo; else params.push(novo);
    return base + '?' + params.join('&');
  }

  function descobrirOrigem(info) {
    var path = String((info && info.pathname) || '');
    var m = path.match(/^\/artigos\/([^/]+)/);
    if (m) return curta('artigo-' + m[1]) || 'artigo';
    var sec = curta(info && info.secaoId);
    if (!sec) return 'site';
    if (sec === 'inicio' && typeof info.slide === 'number') return 'inicio-slide-' + (info.slide + 1);
    return sec;
  }

  function etiquetar(a) {
    var sec = a.closest('[id]');
    var slideEl = a.closest('.carousel-slide');
    var slide;
    if (slideEl) slide = Array.prototype.indexOf.call(document.querySelectorAll('.carousel-slide'), slideEl);
    var secaoId = a.classList.contains('whatsapp-btn') ? 'botao-flutuante' : (sec ? sec.id : '');
    var novo = comOrigem(a.getAttribute('href'), descobrirOrigem({ pathname: location.pathname, secaoId: secaoId, slide: slide }));
    if (novo !== a.getAttribute('href')) a.setAttribute('href', novo);
  }

  if (typeof document !== 'undefined') {
    var todos = function () { Array.prototype.forEach.call(document.querySelectorAll('a[href*="wa.me/"]'), etiquetar); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', todos); else todos();
    // Botões criados depois (ex.: conteúdo de artigos): etiqueta no clique, antes de navegar.
    ['click', 'auxclick', 'touchstart'].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href*="wa.me/"]') : null;
        if (a) etiquetar(a);
      }, true);
    });
  }

  return { comOrigem: comOrigem, descobrirOrigem: descobrirOrigem };
});
