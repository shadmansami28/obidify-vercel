(function () {
  // Site type picker
  const site = document.getElementById('wpSite');
  const typeBtns = document.querySelectorAll('[data-wp-type]');
  if (site && typeBtns.length) {
    const types = {
      business: ['Brightside Co.', 'Plumbing you can trust', 'Book a visit online in 30 seconds.', 'Book now', ['Contact forms', 'SEO plugin', 'Booking calendar', 'Security']],
      blog: ['The Daily Brew', 'Stories worth your coffee', 'New articles every week.', 'Read the latest', ['SEO plugin', 'Newsletter signup', 'Spam filter', 'Caching']],
      store: ['Loom & Co.', 'Handmade goods, delivered', 'Free shipping on orders over $50.', 'Shop now', ['WooCommerce', 'Payment gateways', 'Inventory', 'Order emails']],
      portfolio: ['Ava Studio', 'Photography with a story', 'Weddings, portraits and events.', 'View gallery', ['Image gallery', 'Image optimisation', 'Contact form', 'Backups']]
    };
    function setType(key) {
      const [brand, head, sub, cta, plugs] = types[key];
      site.dataset.type = key;
      document.getElementById('wpBrand').textContent = brand;
      document.getElementById('wpHead').textContent = head;
      document.getElementById('wpSub').textContent = sub;
      document.getElementById('wpCta').textContent = cta;
      const box = document.getElementById('wpPlugs');
      box.innerHTML = '';
      plugs.forEach(p => { const s = document.createElement('span'); s.textContent = p; box.append(s); });
      typeBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.wpType === key));
    }
    typeBtns.forEach(b => b.addEventListener('click', () => setType(b.dataset.wpType)));
    setType('business');
  }

  // Speed gauge
  const gauge = document.getElementById('wpGauge');
  const speedBtns = document.querySelectorAll('[data-wp-speed]');
  if (gauge && speedBtns.length) {
    const score = document.getElementById('wpScore');
    const load = document.getElementById('wpLoad');
    const verdict = document.getElementById('wpVerdict');
    const states = {
      before: [38, '6.2 s', 'Slow. Large images and heavy plugins make visitors leave before the page appears.'],
      after: [96, '1.1 s', 'Fast. Images are optimised, caching is on and the code is clean.']
    };
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cur = 38;
    function paint(v) {
      cur = v;
      gauge.style.setProperty('--p', v);
      gauge.style.setProperty('--c', v < 50 ? '#e5483b' : v < 90 ? '#f0a020' : '#1f9d55');
      score.textContent = v;
    }
    function animateTo(to) {
      if (reduce) { paint(to); return; }
      const from = cur, start = performance.now();
      function step(now) {
        const t = Math.min((now - start) / 900, 1);
        paint(Math.round(from + (to - from) * t));
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    function showSpeed(key) {
      speedBtns.forEach(b => b.setAttribute('aria-selected', b.dataset.wpSpeed === key));
      load.textContent = states[key][1];
      verdict.textContent = states[key][2];
      animateTo(states[key][0]);
    }
    speedBtns.forEach(b => b.addEventListener('click', () => showSpeed(b.dataset.wpSpeed)));
    paint(38);
    verdict.textContent = states.before[2];
  }
})();