(function () {
  var root = document.documentElement;

  // Thème
  var btn = document.getElementById('theme-toggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.classList.remove('t-dark', 't-light');
    root.classList.add('t-' + theme);
    if (themeMeta) themeMeta.content = theme === 'dark' ? '#1F1A15' : '#F4EFE6';
    if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre');
  }

  if (btn) {
    applyTheme(root.classList.contains('t-dark') ? 'dark' : 'light');
    btn.addEventListener('click', function () {
      var next = root.classList.contains('t-dark') ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Les défilements horizontaux ne prennent le focus clavier que s'ils défilent vraiment.
  var rows = document.querySelectorAll('.row');
  function syncRows() {
    rows.forEach(function (row) {
      if (row.scrollWidth > row.clientWidth) row.setAttribute('tabindex', '0');
      else row.removeAttribute('tabindex');
    });
  }
  syncRows();
  window.addEventListener('resize', syncRows);

  // Compteur de la carte MYAMANA
  var stats = document.querySelector('.stats');
  if (!stats || !('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var rect = stats.getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom > 0) return;

  var numbers = Array.prototype.slice.call(stats.querySelectorAll('[data-count]'));
  var DURATION = 1400;

  function format(n) {
    return String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  }

  numbers.forEach(function (el) { el.textContent = '0'; });

  var observer = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    var start = performance.now();
    (function tick(now) {
      var p = Math.min((now - start) / DURATION, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      numbers.forEach(function (el) {
        el.textContent = format(Math.round(el.getAttribute('data-count') * eased));
      });
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }, { threshold: 0.4 });

  observer.observe(stats);
})();
