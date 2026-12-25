(function () {
  // Search results climb demo
  const list = document.getElementById('seoList');
  if (list) {
    const me = list.querySelector('.me');
    const run = document.getElementById('seoRun');
    const reset = document.getElementById('seoReset');
    const pos = document.getElementById('seoPos');
    const msg = document.getElementById('seoMsg');
    let timer;
    const place = () => [...list.children].indexOf(me) + 1;
    function paint() { pos.textContent = '#' + place(); }
    function climb() {
      const prev = me.previousElementSibling;
      if (!prev) {
        clearInterval(timer);
        msg.textContent = 'You are #1. Most clicks go to the top result.';
        run.disabled = false;
        return;
      }
      list.insertBefore(me, prev);
      me.classList.remove('flash');
      void me.offsetWidth;
      me.classList.add('flash');
      paint();
    }
    run.addEventListener('click', () => {
      clearInterval(timer);
      run.disabled = true;
      msg.textContent = 'Fixing speed, improving pages, earning links…';
      timer = setInterval(climb, 700);
    });
    reset.addEventListener('click', () => {
      clearInterval(timer);
      list.append(me);
      run.disabled = false;
      msg.textContent = '';
      paint();
    });
    paint();
  }

  // Traffic growth chart
  const chart = document.getElementById('seoChart');
  const modeBtns = document.querySelectorAll('[data-seo-mode]');
  if (chart && modeBtns.length) {
    const note = document.getElementById('seoChartNote');
    const data = {
      with: [[100, 140, 220, 340, 480, 650], 'Visitors grow about 6x in six months, and the growth keeps going.'],
      without: [[100, 104, 98, 103, 99, 101], 'Without ongoing SEO, traffic stays flat or slowly drops.']
    };
    const max = 650;
    function show(key) {
      modeBtns.forEach(b => b.setAttribute('aria-selected', b.dataset.seoMode === key));
      chart.innerHTML = '';
      chart.className = 'seo-chart';
      data[key][0].forEach((v, i) => {
        const col = document.createElement('div');
        col.className = 'seo-bar' + (key === 'without' ? ' dim' : '');
        const val = document.createElement('b');
        val.textContent = v;
        const bar = document.createElement('i');
        bar.style.setProperty('--h', '0%');
        const lab = document.createElement('small');
        lab.textContent = 'M' + (i + 1);
        col.append(val, bar, lab);
        chart.append(col);
        requestAnimationFrame(() => requestAnimationFrame(() => bar.style.setProperty('--h', Math.max(v / max * 78, 4) + '%')));
      });
      note.textContent = data[key][1];
    }
    modeBtns.forEach(b => b.addEventListener('click', () => show(b.dataset.seoMode)));
    show('with');
  }

  // SEO areas
  const areaBtns = document.querySelectorAll('[data-seo-area]');
  const panel = document.getElementById('seoArea');
  if (areaBtns.length && panel) {
    const areas = {
      tech: ['Technical SEO', 'Make sure Google can find, read and trust every page.', ['Page speed and Core Web Vitals', 'Mobile-friendly layouts', 'Fixing broken links and errors', 'Sitemaps and crawl settings']],
      onpage: ['On-page SEO', 'Make each page clearly about what people search for.', ['Titles and meta descriptions', 'Headings and page structure', 'Image names and alt text', 'Internal linking']],
      content: ['Content', 'Publish pages that answer real questions better than the competition.', ['Keyword and topic research', 'Blog posts and guides', 'Service and product pages', 'Refreshing old content']],
      links: ['Link building', 'Earn mentions from trusted sites so Google trusts you too.', ['Guest articles and partnerships', 'Business directories', 'PR and brand mentions', 'Removing harmful links']],
      local: ['Local SEO', 'Show up when nearby customers search.', ['Google Business Profile setup', 'Local listings and citations', 'Review collection and replies', 'Location pages']]
    };
    function show(key) {
      areaBtns.forEach(b => b.setAttribute('aria-selected', b.dataset.seoArea === key));
      panel.querySelector('h3').textContent = areas[key][0];
      panel.querySelector('p').textContent = areas[key][1];
      const ul = panel.querySelector('ul');
      ul.innerHTML = '';
      areas[key][2].forEach(t => { const li = document.createElement('li'); li.textContent = t; ul.append(li); });
    }
    areaBtns.forEach(b => b.addEventListener('click', () => show(b.dataset.seoArea)));
    show('tech');
  }
})();