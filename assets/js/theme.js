/* Theme toggles and helpers for themed templates */
(function () {
  // Bind all [data-back] to history
  document.querySelectorAll('[data-back]').forEach(function (el) {
    el.addEventListener('click', function () { if (history.length > 1) history.back(); else window.location.href = '/'; });
  });

  // Handle theme variant buttons if present
  document.querySelectorAll('[data-theme]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var theme = btn.getAttribute('data-theme');
      document.documentElement.setAttribute('data-theme', theme);
    });
  });
})();

