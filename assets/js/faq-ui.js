// Interface das perguntas frequentes (acordeão), compartilhada entre a home e as páginas de artigo.
(function () {
  function closeAll(container) {
    container.querySelectorAll('.faq-answer').forEach(function (a) { a.classList.remove('open'); a.style.maxHeight = null; });
    container.querySelectorAll('.faq-question').forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-expanded', 'false'); });
  }

  /** Liga o acordeão (uma resposta aberta por vez). Pode ser chamado mais de uma vez no mesmo container. */
  function bindAccordion(container) {
    if (container.dataset.faqBound === '1') return;
    container.dataset.faqBound = '1';
    container.addEventListener('click', function (e) {
      var q = e.target.closest('.faq-question');
      if (!q || !container.contains(q)) return;
      var answer = q.nextElementSibling;
      var wasOpen = answer.classList.contains('open');
      closeAll(container);
      if (!wasOpen) {
        q.classList.add('active');
        q.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 30 + 'px';
      }
    });
  }

  /** Desenha as perguntas no container. A resposta (HTML) sempre passa pelo DOMPurify. */
  function render(container, items, idPrefix) {
    container.replaceChildren();
    items.forEach(function (it, idx) {
      var id = (idPrefix || 'faq-a') + '-' + idx;
      var item = document.createElement('div');
      item.className = 'faq-item';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'faq-question';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', id);
      var span = document.createElement('span');
      span.textContent = it.pergunta;
      var icon = document.createElement('i');
      icon.className = 'fa-solid fa-chevron-down faq-icon';
      btn.appendChild(span);
      btn.appendChild(icon);

      var ans = document.createElement('div');
      ans.className = 'faq-answer';
      ans.id = id;
      ans.innerHTML = window.DOMPurify ? window.DOMPurify.sanitize(it.resposta, { FORBID_ATTR: ['style'] }) : '';

      item.appendChild(btn);
      item.appendChild(ans);
      container.appendChild(item);
    });
    bindAccordion(container);
  }

  window.SCFaqUI = { render: render, bindAccordion: bindAccordion };
})();
