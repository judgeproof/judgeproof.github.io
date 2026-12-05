/* App motion: smooth scrolling, a sliding pill under the menu, and page transitions.
   Everything is skipped for people who prefer reduced motion. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var main = document.getElementById('main');

  /* Smooth scrolling */
  var lenis = null;
  if (window.Lenis && !reduce) {
    lenis = window.lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9, smoothWheel: true, allowNestedScroll: true });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
  }

  /* Page transitions: old page fades out, new page slides up and fades in */
  window.PageMotion = {
    go: function (render) {
      if (reduce || !main) { render(); return; }
      main.classList.remove('pt-in');
      main.classList.add('pt-out');
      setTimeout(function () {
        render();
        if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
        main.classList.remove('pt-out');
        void main.offsetWidth;
        main.classList.add('pt-in');
      }, 140);
    }
  };
  if (main) main.addEventListener('animationend', function () { main.classList.remove('pt-in'); });

  /* Sliding pill in the menu */
  var nav = document.getElementById('siteNav');
  if (!nav) return;
  var glider = document.createElement('span');
  glider.className = 'sb-glider'; glider.setAttribute('aria-hidden', 'true');
  nav.insertBefore(glider, nav.firstChild);
  nav.classList.add('has-glider');
  var links = [].slice.call(nav.querySelectorAll('a'));
  var hover = null;

  function current() { return nav.querySelector('a[aria-current="page"]'); }
  function place() {
    var a = hover || current();
    links.forEach(function (l) { l.classList.toggle('glide-on', l === a); });
    if (!a || !a.offsetWidth) { glider.style.opacity = 0; return; }
    glider.style.width = a.offsetWidth + 'px';
    glider.style.height = a.offsetHeight + 'px';
    glider.style.transform = 'translate(' + a.offsetLeft + 'px,' + a.offsetTop + 'px)';
    glider.style.opacity = 1;
  }
  links.forEach(function (a) {
    a.addEventListener('mouseenter', function () { hover = a; place(); });
    a.addEventListener('focus', function () { hover = a; place(); });
    a.addEventListener('blur', function () { hover = null; place(); });
  });
  nav.addEventListener('mouseleave', function () { hover = null; place(); });
  new MutationObserver(place).observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  window.addEventListener('resize', place);
  var sb = document.getElementById('sidebar');
  if (sb) sb.addEventListener('transitionend', place);
  new MutationObserver(function () { setTimeout(place, 240); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  place();
  setTimeout(place, 300);
})();
