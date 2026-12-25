(function () {
  // Live-looking stats in the hero
  const impEl = document.getElementById('gadImp');
  if (impEl) {
    const clkEl = document.getElementById('gadClk');
    const ctrEl = document.getElementById('gadCtr');
    let imp = 0, clk = 0, ticks = 0;
    function tick() {
      if (++ticks > 24) { imp = 0; clk = 0; ticks = 1; }
      imp += 40 + Math.floor(Math.random() * 50);
      clk += 2 + Math.floor(Math.random() * 4);
      impEl.textContent = imp.toLocaleString();
      clkEl.textContent = clk.toLocaleString();
      ctrEl.textContent = (clk / imp * 100).toFixed(1) + '%';
    }
    tick();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(tick, 1200);
  }

  // Campaign types
  const typeBtns = document.querySelectorAll('[data-gad-type]');
  const panel = document.getElementById('gadType');
  if (typeBtns.length && panel) {
    const types = {
      search: ['Search ads', 'Your ad appears when someone types what you sell. These are the highest-intent clicks.', ['Best for: leads and services', 'Text ads', 'Call and form extensions']],
      shopping: ['Shopping ads', 'Product photos, prices and store names right in the search results.', ['Best for: online stores', 'Product feed', 'Price comparison']],
      display: ['Display ads', 'Banner ads across millions of websites to build awareness and bring visitors back.', ['Best for: awareness', 'Remarketing', 'Image ads']],
      youtube: ['YouTube ads', 'Video ads for people watching related content. Great for showing what you do.', ['Best for: brand and demos', 'Skippable video', 'Audience targeting']],
      pmax: ['Performance Max', 'Google runs your ads across Search, YouTube, Display and Maps from one campaign, guided by your goals.', ['Best for: sales at scale', 'Automated placements', 'Needs good tracking']]
    };
    function show(key) {
      typeBtns.forEach(b => b.setAttribute('aria-selected', b.dataset.gadType === key));
      panel.querySelector('h3').textContent = types[key][0];
      panel.querySelector('p').textContent = types[key][1];
      const chips = panel.querySelector('.chips');
      chips.innerHTML = '';
      types[key][2].forEach(t => { const s = document.createElement('span'); s.textContent = t; chips.append(s); });
    }
    typeBtns.forEach(b => b.addEventListener('click', () => show(b.dataset.gadType)));
    show('search');
  }

  // Results calculator
  const budget = document.getElementById('gadBudget');
  const cpc = document.getElementById('gadCpc');
  const cr = document.getElementById('gadCr');
  if (budget && cpc && cr) {
    function calc() {
      const b = +budget.value, c = +cpc.value, r = +cr.value;
      const clicks = Math.round(b / c);
      const leads = Math.round(clicks * r / 100);
      document.getElementById('gadBudgetOut').textContent = '$' + b.toLocaleString();
      document.getElementById('gadCpcOut').textContent = '$' + c.toFixed(2);
      document.getElementById('gadCrOut').textContent = r + '%';
      document.getElementById('gadClicks').textContent = clicks.toLocaleString();
      document.getElementById('gadLeads').textContent = leads.toLocaleString();
      document.getElementById('gadCpl').textContent = leads ? '$' + (b / leads).toFixed(2) : '–';
    }
    [budget, cpc, cr].forEach(el => el.addEventListener('input', calc));
    calc();
  }
})();