(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;
  var status = document.getElementById('formStatus');
  var submitBtn = document.getElementById('formSubmit');
  var phone = document.getElementById('telefone');
  var WHATSAPP = 'https://wa.me/5511983930701';

  /* máscara (11) 98393-0701 / (11) 3939-0701 */
  function maskPhone(v) {
    var d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d.length ? '(' + d : '';
    if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }
  phone.addEventListener('input', function () { phone.value = maskPhone(phone.value); });

  function setStatus(kind, nodeOrText) {
    status.className = 'form-status ' + kind;
    status.replaceChildren();
    if (typeof nodeOrText === 'string') status.textContent = nodeOrText;
    else status.appendChild(nodeOrText);
    status.hidden = false;
  }

  function clearErrors() {
    form.querySelectorAll('.form-group.invalid').forEach(function (g) { g.classList.remove('invalid'); });
    form.querySelectorAll('.field-error').forEach(function (e) { e.remove(); });
  }

  function fieldError(input, msg) {
    var group = input.closest('.form-group');
    group.classList.add('invalid');
    var p = document.createElement('div');
    p.className = 'field-error';
    p.textContent = msg;
    group.appendChild(p);
  }

  function validate() {
    clearErrors();
    var first = null;
    function bad(input, msg) { fieldError(input, msg); if (!first) first = input; }
    var nome = form.elements.nome, email = form.elements.email, tel = form.elements.telefone,
        area = form.elements.area, msg = form.elements.mensagem, ok = form.elements.consentimento;
    if (nome.value.trim().length < 3) bad(nome, 'Informe seu nome completo.');
    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) bad(email, 'Informe um e-mail válido.');
    var digits = tel.value.replace(/\D/g, '');
    if (digits.length < 10) bad(tel, 'Informe o telefone com DDD.');
    if (!area.value) bad(area, 'Escolha uma área.');
    if (msg.value.trim().length < 10) bad(msg, 'Conte um pouco mais (mínimo 10 caracteres).');
    if (!ok.checked) bad(ok, 'É necessário concordar para enviar.');
    if (first) first.focus();
    return !first;
  }

  function errorNode() {
    var span = document.createElement('span');
    span.appendChild(document.createTextNode('Não foi possível enviar agora. Tente novamente ou fale conosco pelo '));
    var a = document.createElement('a');
    a.href = WHATSAPP; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'WhatsApp';
    span.appendChild(a);
    span.appendChild(document.createTextNode('.'));
    return span;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.hidden = true;
    if (!validate()) return;

    var label = submitBtn.querySelector('span');
    var original = label.textContent;
    submitBtn.disabled = true;
    label.textContent = 'Enviando…';

    var body = new URLSearchParams(new FormData(form)).toString();
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        form.reset();
        clearErrors();
        setStatus('ok', 'Mensagem enviada! Retornaremos em breve.');
      })
      .catch(function () { setStatus('error', errorNode()); })
      .then(function () {
        submitBtn.disabled = false;
        label.textContent = original;
      });
  });
})();
