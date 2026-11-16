// Hero picture: shows only when the image file exists, then adds a gentle parallax.
// The slow zoom, entrance and light sweep are CSS. All movement stops for "reduce motion".
(function () {
  var art = document.querySelector('.hero-art');
  var img = art && art.querySelector('.hero-art-img');
  var hero = document.querySelector('.hero');
  if (!art || !img || !hero) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function reveal() {
    art.hidden = false;
    hero.classList.add('has-art');
    void art.offsetWidth; // let the browser paint the start state, then fade in
    art.classList.add('in');
    if (!reduce) startParallax();
  }

  if (img.complete && img.naturalWidth > 0) reveal();
  else img.addEventListener('load', reveal, { once: true });
  // If the file is missing, the panel simply stays hidden and the hero looks as before.

  function startParallax() {
    var frame = art;
    var visible = true, tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }, { threshold: 0 }).observe(hero);

    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * -12;
      ty = ((e.clientY - r.top) / r.height - 0.5) * -8;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    hero.addEventListener('pointerleave', function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(tick); });

    window.addEventListener('scroll', function () {
      if (!visible) return;
      var y = Math.min(window.scrollY, 400) * 0.05;
      frame.style.setProperty('--scroll-y', y.toFixed(1) + 'px');
    }, { passive: true });

    function tick() {
      raf = 0;
      if (document.hidden || !visible) return;
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
      frame.style.setProperty('--px', cx.toFixed(2) + 'px');
      frame.style.setProperty('--py', cy.toFixed(2) + 'px');
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) raf = requestAnimationFrame(tick);
    }
  }
})();
