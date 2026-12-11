document.addEventListener('DOMContentLoaded', () => {
  // 1. Menu Hamburger Mobile + Overlay scuro PEC 4
  const header = document.querySelector('.header');
  const burgerBtn = document.querySelector('.header__burger');
  const headerNav = document.querySelector('.header__nav');

  function closeMobileMenu() {
    if (!burgerBtn || !headerNav) return;
    burgerBtn.setAttribute('aria-expanded', 'false');
    headerNav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  }

  if (burgerBtn && headerNav) {
    burgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = burgerBtn.getAttribute('aria-expanded') === 'true';
      burgerBtn.setAttribute('aria-expanded', String(!isOpen));
      headerNav.classList.toggle('is-open', !isOpen);
      document.body.classList.toggle('menu-open', !isOpen);
    });

    // Chiudi menu e overlay toccando fuori dall'header (sull'overlay scuro)
    document.addEventListener('click', (e) => {
      if (headerNav.classList.contains('is-open') && header && !header.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Chiudi anche con il tasto Esc
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && headerNav.classList.contains('is-open')) {
        closeMobileMenu();
      }
    });
  }

  // 2. Dropdown City nell'Header (universale su tutte le pagine)
  const cityBtn = document.getElementById('city-dropdown-btn');
  const cityMenu = document.getElementById('city-dropdown-menu');
  const cityOptions = document.querySelectorAll('#city-dropdown-menu [data-city]');

  if (cityBtn && cityMenu) {
    cityBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = cityBtn.getAttribute('aria-expanded') === 'true';
      cityBtn.setAttribute('aria-expanded', String(!isOpen));
      cityMenu.hidden = isOpen;
    });

    cityOptions.forEach((option) => {
      option.addEventListener('click', () => {
        const chosenCity = option.dataset.city;
        if (!chosenCity) return;

        closeMobileMenu();

        if (!document.getElementById('home-cards-grid')) {
          window.location.href = `index.html?city=${chosenCity}`;
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!cityBtn.contains(e.target) && !cityMenu.contains(e.target)) {
        cityBtn.setAttribute('aria-expanded', 'false');
        cityMenu.hidden = true;
      }
    });
  }
});