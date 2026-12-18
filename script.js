const menuButton = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

if (menuButton && primaryNav) {
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.querySelector('.sr-only').textContent = 'Open navigation';
    primaryNav.classList.remove('is-open');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.querySelector('.sr-only').textContent = isOpen ? 'Open navigation' : 'Close navigation';
    primaryNav.classList.toggle('is-open', !isOpen);
  });

  primaryNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) closeMenu();
  });

  const sectionLinks = [...primaryNav.querySelectorAll('a[href^="#"]')]
    .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(({ section }) => section);
  const header = document.querySelector('.site-header');

  const updateCurrentSection = () => {
    const threshold = (header?.offsetHeight ?? 0) + Math.min(window.innerHeight * 0.15, 100);
    let current = null;

    sectionLinks.forEach((entry) => {
      if (entry.section.getBoundingClientRect().top <= threshold) current = entry;
    });

    const atPageEnd = window.scrollY > 0 &&
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    if (atPageEnd && sectionLinks.length) current = sectionLinks[sectionLinks.length - 1];

    sectionLinks.forEach((entry) => {
      const isCurrent = entry === current;
      entry.link.classList.toggle('is-active', isCurrent);
      if (isCurrent) entry.link.setAttribute('aria-current', 'location');
      else entry.link.removeAttribute('aria-current');
    });
  };

  let scrollFramePending = false;
  const scheduleSectionUpdate = () => {
    if (scrollFramePending) return;
    scrollFramePending = true;
    window.requestAnimationFrame(() => {
      updateCurrentSection();
      scrollFramePending = false;
    });
  };

  window.addEventListener('scroll', scheduleSectionUpdate, { passive: true });
  window.addEventListener('resize', scheduleSectionUpdate);
  window.addEventListener('hashchange', scheduleSectionUpdate);
  window.addEventListener('pageshow', scheduleSectionUpdate);
  scheduleSectionUpdate();
}

const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());
