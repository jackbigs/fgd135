/* Menu button, shared by every page */
(function () {
  const menu = document.getElementById('mobileMenu');
  const burger = document.querySelector('.nav-burger');
  if (!menu || !burger) return;
  function set(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    (open ? menu.querySelector('button') : burger).focus({ preventScroll: true });
  }
  burger.addEventListener('click', () => set(true));
  menu.addEventListener('click', e => { if (e.target.closest('a, button')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) set(false); });
})();
