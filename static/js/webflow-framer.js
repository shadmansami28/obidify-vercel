(function () {
  // Responsive preview
  const frame = document.getElementById('wbfFrame');
  const sizeBtns = document.querySelectorAll('[data-wbf-size]');
  if (frame && sizeBtns.length) {
    const caps = { desktop: 'Desktop · 1440 px', tablet: 'Tablet · 820 px', mobile: 'Mobile · 390 px' };
    const cap = document.getElementById('wbfCap');
    sizeBtns.forEach(b => b.addEventListener('click', () => {
      const s = b.dataset.wbfSize;
      frame.dataset.size = s;
      cap.textContent = caps[s];
      sizeBtns.forEach(x => x.setAttribute('aria-selected', x === b));
    }));
  }

  // Webflow vs Framer
  const tools = document.querySelectorAll('[data-wbf-tool]');
  const best = document.getElementById('wbfBest');
  if (tools.length && best) {
    const data = {
      webflow: [
        'Content-rich sites with a blog or case studies, and teams that need detailed control over layout and CMS.',
        'Powerful CMS, advanced layout control, interactions and a strong editor for marketing teams.',
        'You need a very simple one-page site, or you want the cheapest possible option.'
      ],
      framer: [
        'Marketing sites, landing pages and portfolios where design polish and speed to launch matter most.',
        'Fast to design in, beautiful animations out of the box, and easy for designers to update.',
        'You need a very large content database or complex membership features.'
      ]
    };
    function show(key) {
      tools.forEach(b => b.setAttribute('aria-selected', b.dataset.wbfTool === key));
      best.textContent = data[key][0];
      document.getElementById('wbfStrong').textContent = data[key][1];
      document.getElementById('wbfThink').textContent = data[key][2];
    }
    tools.forEach(b => b.addEventListener('click', () => show(b.dataset.wbfTool)));
    show('webflow');
  }
})();