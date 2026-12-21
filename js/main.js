const menuButton = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

if (menuButton && primaryNav) {
  document.documentElement.classList.remove('no-js');

  const mobileViewport = window.matchMedia('(max-width: 720px)');

  const setMenuOpen = (isOpen) => {
    primaryNav.classList.toggle('is-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    if (!isOpen) {
      primaryNav.querySelectorAll('.nav-dropdown[open]').forEach((dropdown) => {
        dropdown.open = false;
      });
    }
  };

  menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  primaryNav.addEventListener('click', (event) => {
    if (mobileViewport.matches && event.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;

    const openDropdown = primaryNav.querySelector('details[open]');
    if (openDropdown) {
      openDropdown.open = false;
      openDropdown.querySelector('summary').focus();
      return;
    }

    if (menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  mobileViewport.addEventListener('change', (event) => {
    if (!event.matches) setMenuOpen(false);
  });
}
