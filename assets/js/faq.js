(function () {
  var list = document.getElementById('faqList');
  if (!list) return;

  // Acordeão compartilhado (assets/js/faq-ui.js): vale para as perguntas fixas do HTML e para as do banco.
  if (window.SCFaqUI) window.SCFaqUI.bindAccordion(list);

  /* ---------- perguntas cadastradas no painel ---------- */
  function hideSection() {
    var section = document.getElementById('faq');
    if (section) section.hidden = true;
    document.querySelectorAll('a[href="#faq"]').forEach(function (a) {
      var li = a.closest('li');
      (li || a).hidden = true;
    });
  }

  function render(items) { window.SCFaqUI.render(list, items, 'faq-a'); }

  function injectJsonLd(items) {
    var old = document.getElementById('faqLd');
    if (old) old.remove();
    if (!items.length) return;
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.id = 'faqLd';
    s.textContent = JSON.stringify(window.SCFaq.buildJsonLd(items)).replace(/</g, '\\u003c');
    document.head.appendChild(s);
  }

  if (!window.sb || !window.SCFaq || !window.SCFaqUI || !window.DOMPurify) return; // mantém as perguntas fixas do HTML

  window.sb.from('faq').select('id,pergunta,resposta,ordem,criado_em').eq('status', 'publicado')
    .then(function (r) {
      if (r.error) throw r.error;
      var items = window.SCFaq.sortFaq(r.data || []);
      if (!items.length) return hideSection();   // consulta ok e nada publicado: some com a seção
      render(items);
      injectJsonLd(items);
    })
    .catch(function () { /* falha de rede/banco: continuam as perguntas fixas do HTML */ });
})();
