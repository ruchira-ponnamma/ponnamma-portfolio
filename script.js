const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('#nav-links');

function setMenuOpen(open) {
  if (!menuToggle || !navLinks) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? 'Close' : 'Menu';
  navLinks.classList.toggle('open', open);
}

menuToggle?.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
