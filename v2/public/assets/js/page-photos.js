// Photo banners for inner-page heroes and call-to-action bands.
// A photo is used only when its file exists; otherwise the teal gradient stays.
(function () {
  var page = document.body.getAttribute('data-page') || '';
  var HERO = {
    about: 'about', solutions: 'solutions', products: 'products', distributors: 'distributors', contact: 'contact',
    careers: 'careers', network: 'network', gallery: 'gallery', news: 'news', privacy: 'privacy', terms: 'privacy',
    'principal-reefco': 'principals', 'principal-lexington': 'principals'
  };
  var CTA = { index: 'dawn-farm', about: 'trust', products: 'trust', solutions: 'flock', distributors: 'aisle', careers: 'aisle' };

  function apply(selector, url) {
    var els = document.querySelectorAll(selector);
    if (!els.length) return;
    var img = new Image();
    img.onload = function () {
      els.forEach(function (el) {
        el.style.setProperty('--photo', 'url("' + url + '")');
        el.classList.add('has-photo');
      });
    };
    img.src = url;
  }

  if (HERO[page]) apply('.page-hero', '/assets/img/pages/' + HERO[page] + '.jpg');
  apply('.cta-band', '/assets/img/cta/' + (CTA[page] || 'dawn-farm') + '.jpg');

  // Animated loops for card photos. The still photo is the first frame of the loop, so the swap is seamless.
  // Loaded only when the card scrolls into view, and never with "reduce motion" or data saver on.
  var ANIMATED = ['heat-stress', 'poor-growth-fcr', 'water-hygiene', 'feed-storage', 'vaccination-care', 'brooding-stage', 'eggs-layers', 'poultry'];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saver = navigator.connection && navigator.connection.saveData;
  if (!reduce && !saver && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var img = e.target; io.unobserve(img);
        var m = (img.getAttribute('src') || '').match(/\/(?:problems|segments)\/([\w-]+)\.jpg$/);
        if (!m || ANIMATED.indexOf(m[1]) < 0) return;
        var url = '/assets/img/anim/' + m[1] + '.webp';
        var pre = new Image();
        pre.onload = function () { img.src = url; };
        pre.src = url;
      });
    }, { rootMargin: '120px' });
    document.querySelectorAll('.card-photo-img, .seg-photo img, .pair-scene').forEach(function (img) { io.observe(img); });
  }
})();
