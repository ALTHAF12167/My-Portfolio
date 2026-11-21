(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Menu */
  var navMenu = document.getElementById('nav-menu');
  var navToggle = document.getElementById('nav-toggle');
  var navClose = document.getElementById('nav-close');
  if (navToggle) navToggle.addEventListener('click', function () { navMenu.classList.add('show-menu'); });
  if (navClose) navClose.addEventListener('click', function () { navMenu.classList.remove('show-menu'); });
  document.querySelectorAll('.nav__link, .nav__contact').forEach(function (a) {
    a.addEventListener('click', function () { navMenu.classList.remove('show-menu'); });
  });

  /* Header and scroll-up on scroll */
  var header = document.getElementById('header');
  var up = document.getElementById('scroll-up');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    header.classList.toggle('scroll-header', y >= 20);
    up.classList.toggle('show-scroll', y >= 350);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Active link */
  var links = {};
  document.querySelectorAll('.nav__link').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && links[e.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('active-link'); });
          links[e.target.id].classList.add('active-link');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(links).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }

  /* Typed role */
  var typed = document.getElementById('typed');
  if (typed && !reduce) {
    var roles = ['IT Systems & Network Specialist'];
    var r = 0, i = roles[0].length, deleting = true;
    (function tick() {
      var word = roles[r];
      if (deleting) { i--; } else { i++; }
      typed.textContent = word.slice(0, i);
      var delay = deleting ? 55 : 95;
      if (!deleting && i === word.length) { deleting = true; delay = 2200; }
      else if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
      setTimeout(tick, delay);
    })();
    /* first pass: hold the full text for a moment before erasing */
    typed.textContent = roles[0];
  }

  /* Copy buttons */
  function wire(btnId, valId) {
    var btn = document.getElementById(btnId);
    var val = document.getElementById(valId);
    if (!btn || !val) return;
    btn.addEventListener('click', function () {
      var text = val.textContent.trim();
      var original = btn.innerHTML;
      function flash(label) {
        btn.textContent = label;
        setTimeout(function () { btn.innerHTML = original; }, 1600);
      }
      function fallback() {
        var range = document.createRange();
        range.selectNodeContents(val);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        flash('Sel.');
      }
      try {
        navigator.clipboard.writeText(text).then(function () { flash('Done'); }, fallback);
      } catch (e) { fallback(); }
    });
  }
  wire('copy-email', 'email-val');
  wire('copy-phone', 'phone-val');
})();
