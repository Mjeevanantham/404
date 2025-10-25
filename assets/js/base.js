/* 404 Templates Library - Base JS
   Built by Jeeva • MIT License
   Purpose: Small helpers for better UX/accessibility. */

(function () {
  // Back button support for any element with [data-back]
  document.querySelectorAll('[data-back]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (window.history.length > 1) window.history.back();
      else window.location.href = '/';
    });
  });

  // Set year in any element with .js-year
  var yearEl = document.querySelector('.js-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Respect reduced motion
  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('reduce-motion');
    }
  } catch (_) {}
})();

