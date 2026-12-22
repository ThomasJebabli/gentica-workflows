(function () {
  var b = document.querySelector('.navpill__burger'), m = document.getElementById('menu');
  if (b && m) {
    var f = function (o) { m.hidden = !o; b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Fermer le menu' : 'Ouvrir le menu'); };
    b.addEventListener('click', function () { f(m.hidden); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) { f(false); b.focus(); } });
    document.addEventListener('pointerdown', function (e) { if (!m.hidden && !e.target.closest('.topbar, .menu-panel')) f(false); });
    m.addEventListener('click', function (e) { if (e.target.closest('a')) f(false); });
  }
  document.querySelectorAll('[data-copier]').forEach(function (x) {
    x.addEventListener('click', function () {
      var t = x.closest('.modele').querySelector('.modele__c').innerText.replace(/[\u00a0\u202f]/g, ' ').trim(), s = x.querySelector('span');
      navigator.clipboard.writeText(t).then(function () { s.textContent = 'Copié'; setTimeout(function () { s.textContent = 'Copier'; }, 1800); });
    });
  });
  document.querySelectorAll('[data-partager]').forEach(function (x) {
    x.addEventListener('click', function () {
      var u = document.querySelector('link[rel=canonical]').href, t = document.querySelector('h1').innerText, s = x.querySelector('span');
      if (navigator.share) navigator.share({ title: t, url: u }).catch(function () {});
      else navigator.clipboard.writeText(u).then(function () { s.textContent = 'Lien copié'; });
    });
  });
  var l = [].slice.call(document.querySelectorAll('.sommaire a'));
  if (l.length && 'IntersectionObserver' in window) {
    var h = l.map(function (a) { return document.getElementById(a.hash.slice(1)); });
    var o = new IntersectionObserver(function () {
      var c = -1; h.forEach(function (x, i) { if (x && x.getBoundingClientRect().top < innerHeight * .34) c = i; });
      l.forEach(function (a, i) { if (i === c) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    }, { rootMargin: '0px 0px -66% 0px', threshold: [0, 1] });
    h.forEach(function (x) { if (x) o.observe(x); });
  }
  var q = document.querySelector('[data-cherche]');
  if (q) {
    var n = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    q.addEventListener('input', function () {
      var v = n(q.value.trim()), r = 0;
      document.querySelectorAll('.lettre').forEach(function (s) {
        var k = 0; s.querySelectorAll('[data-mot]').forEach(function (a) { var ok = !v || n(a.dataset.mot + ' ' + a.innerText).indexOf(v) > -1; a.hidden = !ok; if (ok) k++; });
        s.hidden = !k; r += k;
      });
      document.querySelector('[data-rien]').hidden = r > 0;
    });
  }
})();
