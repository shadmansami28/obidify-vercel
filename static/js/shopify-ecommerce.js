(function () {
  // Store demo: add to cart + boosters
  const togs = document.getElementById('shTogs');
  if (togs) {
    const boosters = [
      ['One-page fast checkout', 0.6],
      ['Product upsells', 0.4],
      ['Abandoned-cart emails', 0.5],
      ['Reviews and trust badges', 0.3]
    ];
    const base = 1.8;
    const rate = document.getElementById('shRate');
    const bar = document.getElementById('shBar');
    function update() {
      let sum = base;
      togs.querySelectorAll('button').forEach((b, i) => { if (b.getAttribute('aria-pressed') === 'true') sum += boosters[i][1]; });
      rate.textContent = sum.toFixed(1) + '%';
      bar.style.width = Math.round(sum / 4 * 100) + '%';
    }
    boosters.forEach(([label]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => {
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
        update();
      });
      togs.append(b);
    });
    update();

    const add = document.getElementById('shAdd');
    const cart = document.getElementById('shCart');
    const count = document.getElementById('shCount');
    let n = 0, t;
    add.addEventListener('click', () => {
      count.textContent = ++n;
      cart.classList.remove('bump');
      void cart.offsetWidth;
      cart.classList.add('bump');
      add.textContent = 'Added ✓';
      clearTimeout(t);
      t = setTimeout(() => { add.textContent = 'Add to cart'; }, 1200);
    });
  }

  // Platform picker
  const needs = document.querySelectorAll('[data-sh-need]');
  const result = document.getElementById('shResult');
  if (needs.length && result) {
    const data = {
      easy: ['Shopify', 'The quickest way to a working store. Hosting, security and checkout are handled for you, so you can focus on selling.', ['Fast launch', 'Hosting included', 'Large app store', 'Built-in checkout']],
      control: ['WooCommerce (WordPress)', 'You own everything and can change anything. A good fit if you already use WordPress or want to avoid platform fees.', ['Full control', 'No platform fee', 'Huge plugin choice', 'Great for content and SEO']],
      custom: ['Custom or headless store', 'For special pricing rules, complex products, B2B portals or very high traffic. We build exactly what your business needs.', ['Tailored workflows', 'Any integration', 'Highest flexibility', 'Built to scale']]
    };
    function show(key) {
      needs.forEach(b => b.setAttribute('aria-selected', b.dataset.shNeed === key));
      result.querySelector('h3').textContent = data[key][0];
      result.querySelector('p').textContent = data[key][1];
      const chips = result.querySelector('.chips');
      chips.innerHTML = '';
      data[key][2].forEach(t => { const s = document.createElement('span'); s.textContent = t; chips.append(s); });
    }
    needs.forEach(b => b.addEventListener('click', () => show(b.dataset.shNeed)));
    show('easy');
  }
})();