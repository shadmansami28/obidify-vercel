(function () {
  // Ad preview format
  const ad = document.getElementById('metaAd');
  const fmtBtns = document.querySelectorAll('[data-meta-format]');
  if (ad && fmtBtns.length) {
    fmtBtns.forEach(b => b.addEventListener('click', () => {
      ad.dataset.format = b.dataset.metaFormat;
      fmtBtns.forEach(x => x.setAttribute('aria-selected', x === b));
    }));
  }

  // Audience reach estimator
  const togs = document.getElementById('metaTogs');
  if (togs) {
    const options = [
      ['Age 25–44', 0.45],
      ['Interested in online shopping', 0.35],
      ['Lives in your city', 0.2],
      ['Visited your website', 0.01]
    ];
    const base = 8000000;
    const reach = document.getElementById('metaReach');
    const note = document.getElementById('metaNote');
    function update() {
      let n = base, active = 0;
      togs.querySelectorAll('button').forEach((b, i) => {
        if (b.getAttribute('aria-pressed') === 'true') { n *= options[i][1]; active++; }
      });
      n = Math.max(Math.round(n / 100) * 100, 100);
      reach.textContent = n.toLocaleString();
      note.textContent = active === 0
        ? 'Very broad. Good for awareness, but expensive for sales.'
        : active < 3 ? 'A balanced audience. Good for testing.' : 'Tightly targeted. Great for conversions, but keep the budget realistic.';
    }
    options.forEach(([label]) => {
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
  }

  // Funnel stages
  const stageBtns = document.querySelectorAll('[data-meta-stage]');
  const panel = document.getElementById('metaStage');
  if (stageBtns.length && panel) {
    const stages = {
      aware: ['Awareness: be seen', 'Short videos and eye-catching images that introduce your brand to people who have never heard of you.', ['Video views', 'Reach', 'Brand recall']],
      consider: ['Consideration: build interest', 'Reviews, how-it-works videos and offers for people who engaged with you but have not decided yet.', ['Link clicks', 'Lead forms', 'Messages']],
      convert: ['Conversion: get the sale', 'Product ads and retargeting for people who visited your site, added to cart or nearly bought.', ['Purchases', 'Retargeting', 'Catalog ads']]
    };
    function show(key) {
      stageBtns.forEach(b => b.setAttribute('aria-selected', b.dataset.metaStage === key));
      panel.querySelector('h3').textContent = stages[key][0];
      panel.querySelector('p').textContent = stages[key][1];
      const chips = panel.querySelector('.chips');
      chips.innerHTML = '';
      stages[key][2].forEach(t => { const s = document.createElement('span'); s.textContent = t; chips.append(s); });
    }
    stageBtns.forEach(b => b.addEventListener('click', () => show(b.dataset.metaStage)));
    show('aware');
  }
})();