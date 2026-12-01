/* Faixa de transição do nome: aparece até a data em data-ate ou até o visitante fechar. */
(function () {
  var el = document.getElementById('avisoNome');
  if (!el) return;
  var CHAVE = 'lc_aviso_nome';
  function lido() { try { return localStorage.getItem(CHAVE) === '1'; } catch (e) { return false; } }
  function gravar() { try { localStorage.setItem(CHAVE, '1'); } catch (e) { /* sem armazenamento */ } }
  var ate = new Date(el.getAttribute('data-ate') + 'T23:59:59');
  if (isNaN(ate.getTime()) || new Date() > ate || lido()) return;
  el.hidden = false;
  var b = document.getElementById('avisoFechar');
  if (b) b.addEventListener('click', function () { el.hidden = true; gravar(); });
})();
