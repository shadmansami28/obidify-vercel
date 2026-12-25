(function () {
  // Live search over the article cards
  const search = document.getElementById('rsSearch');
  const cards = [...document.querySelectorAll('[data-rs-card]')];
  const none = document.getElementById('rsNone');
  if (search && cards.length) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      cards.forEach(c => {
        const hit = !q || c.dataset.rsCard.includes(q);
        c.hidden = !hit;
        if (hit) shown++;
      });
      if (none) none.hidden = shown > 0;
    });
  }

  // FAQ: expand / collapse all
  const toggle = document.getElementById('rsToggleAll');
  if (toggle) {
    const items = document.querySelectorAll('#faq details');
    toggle.addEventListener('click', () => {
      const open = toggle.textContent === 'Expand all';
      items.forEach(d => { d.open = open; });
      toggle.textContent = open ? 'Collapse all' : 'Expand all';
    });
  }

  // Reading progress bar on article pages
  const bar = document.getElementById('rsProgress');
  const article = document.getElementById('rsArticle');
  if (bar && article) {
    function update() {
      const r = article.getBoundingClientRect();
      const total = Math.max(r.height - window.innerHeight * 0.6, 1);
      const done = Math.min(Math.max(-r.top, 0), total);
      bar.style.width = (done / total * 100) + '%';
    }
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  }
})();