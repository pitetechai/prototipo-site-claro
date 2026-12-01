(function () {
  var toggle = document.getElementById('menuToggle');
  var drawer = document.getElementById('drawer');
  var backdrop = document.getElementById('drawerBackdrop');
  if (!toggle || !drawer || !backdrop) return;
  var icon = toggle.querySelector('i');

  function setOpen(open) {
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    document.body.classList.toggle('no-scroll', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    drawer.setAttribute('aria-hidden', String(!open));
    if (icon) {
      icon.classList.toggle('fa-bars', !open);
      icon.classList.toggle('fa-xmark', open);
    }
  }

  toggle.addEventListener('click', function () { setOpen(!drawer.classList.contains('open')); });
  backdrop.addEventListener('click', function () { setOpen(false); });
  drawer.querySelectorAll('a, .drawer-close').forEach(function (el) {
    el.addEventListener('click', function () { setOpen(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.classList.contains('open')) { setOpen(false); toggle.focus(); }
  });
})();
