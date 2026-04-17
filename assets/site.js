// Metova — shared site behavior (mobile nav + small enhancements)
(function () {
  'use strict';

  function init() {
    setupMobileNav();
    setupHeaderScrollState();
  }

  function setupMobileNav() {
    var btn = document.querySelector('[data-mobile-nav-open]');
    var menu = document.querySelector('[data-mobile-nav]');
    var closeBtn = document.querySelector('[data-mobile-nav-close]');
    if (!btn || !menu) return;

    function open() {
      menu.classList.add('open');
      document.body.classList.add('no-scroll');
      btn.setAttribute('aria-expanded', 'true');
      var firstLink = menu.querySelector('a, button');
      if (firstLink) firstLink.focus();
    }
    function close() {
      menu.classList.remove('open');
      document.body.classList.remove('no-scroll');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }

    btn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', close);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) close();
    });
  }

  function setupHeaderScrollState() {
    var nav = document.querySelector('[data-nav-root]');
    if (!nav) return;
    var last = 0;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y > 20) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
      last = y;
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
