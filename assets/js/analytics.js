/* Google Analytics 4 (G-NM6G6MMRWW) só depois do consentimento do visitante (LGPD).
   Sem aceite, nada do Google é carregado e nenhum cookie é criado. */
(function () {
  var ID = 'G-NM6G6MMRWW';
  var CHAVE = 'lc_analytics';

  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) { /* sem armazenamento: pergunta de novo na próxima visita */ } }

  function carregar() {
    if (window.__lcGA) return;
    window.__lcGA = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function aviso() {
    var d = document.createElement('div');
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Aviso de cookies');
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;background:#0f1b2a;color:#e8edf3;border:1px solid #cba358;border-radius:12px;padding:14px 16px;font:14px/1.45 system-ui,Segoe UI,Roboto,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)';
    d.innerHTML = '<p style="margin:0 0 10px">Usamos cookies de medição (Google Analytics) para entender quais conteúdos ajudam mais as pessoas. Você pode recusar sem perder nada no site. <a href="/privacidade.html" style="color:#cba358">Política de privacidade</a></p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-r="sim" style="cursor:pointer;border:0;border-radius:8px;padding:8px 16px;background:#cba358;color:#0f1b2a;font-weight:700">Aceitar</button>' +
      '<button type="button" data-r="nao" style="cursor:pointer;border:1px solid #5a6878;border-radius:8px;padding:8px 16px;background:transparent;color:#e8edf3">Recusar</button></div>';
    d.addEventListener('click', function (e) {
      var r = e.target && e.target.getAttribute && e.target.getAttribute('data-r');
      if (!r) return;
      gravar(r);
      if (r === 'sim') carregar();
      d.remove();
    });
    document.body.appendChild(d);
  }

  function iniciar() {
    var v = ler();
    if (v === 'sim') carregar();
    else if (v !== 'nao') aviso();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
