// That Others May Ride: small helpers. No libraries.

// Google Ads "Purchase" conversion: fires when a Donate button that goes to Zeffy is clicked.
// (Same code and conversion ID as the old Squarespace site.)
document.addEventListener('click', function (e) {
  var link = e.target.closest && e.target.closest('a[href*="zeffy.com"]');
  if (link && typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      'send_to': 'AW-18342433990/GtMgCNuMueAcEMaprapE',
      'value': 1.0,
      'currency': 'USD'
    });
  }
}, true);

// Phone menu open/close
(function () {
  var btn = document.querySelector('.menu-toggle');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var open = document.body.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', open);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { document.body.classList.remove('menu-open'); btn.setAttribute('aria-expanded', false); }
  });
})();

// Photo lightbox: any link inside .grid opens its full-size photo
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.grid a'));
  if (!links.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<img alt=""><button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
    '<button class="lb-next" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(box);
  var img = box.querySelector('img'), i = 0, touchX = null;

  function show(n) {
    i = (n + links.length) % links.length;
    img.src = links[i].href;
    img.alt = (links[i].querySelector('img') || {}).alt || '';
  }
  function open(n) { show(n); box.classList.add('open'); document.body.style.overflow = 'hidden'; box.querySelector('.lb-close').focus(); }
  function close() { box.classList.remove('open'); document.body.style.overflow = ''; links[i].focus(); }

  links.forEach(function (a, n) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(n); });
  });
  box.querySelector('.lb-close').onclick = close;
  box.querySelector('.lb-prev').onclick = function () { show(i - 1); };
  box.querySelector('.lb-next').onclick = function () { show(i + 1); };
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  box.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
    touchX = null;
  });
})();

// Contact page: show the result after a newsletter signup (?subscribed=1 or ?subscribed=error)
(function () {
  var msg = document.getElementById('signup-msg');
  var state = new URLSearchParams(location.search).get('subscribed');
  if (!msg || !state) return;
  msg.textContent = state === '1'
    ? 'Thank you! You’re signed up for TOMR news and updates.'
    : 'Sorry, that didn’t go through. Please email us at thatothersmayride@gmail.com.';
  msg.hidden = false;
})();
