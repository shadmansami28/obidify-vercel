(function () {
  // Before / after slider
  const cmp = document.getElementById('rdCmp');
  const range = document.getElementById('rdRange');
  if (cmp && range) {
    const set = () => cmp.style.setProperty('--pos', range.value + '%');
    range.addEventListener('input', set);
    set();
  }

  // Redesign checklist
  const list = document.getElementById('rdList');
  if (list) {
    const boxes = list.querySelectorAll('input[type="checkbox"]');
    const count = document.getElementById('rdCount');
    const msg = document.getElementById('rdMsg');
    function update() {
      const n = [...boxes].filter(b => b.checked).length;
      count.textContent = n + ' of ' + boxes.length;
      if (n === 0) msg.textContent = 'Tick the statements that sound like your site to see our advice.';
      else if (n <= 2) msg.textContent = 'Your site is mostly fine. A refresh of key pages may be enough.';
      else if (n <= 4) msg.textContent = 'A redesign would likely pay off. Start with your most visited pages.';
      else msg.textContent = 'Your website is probably costing you customers. A full redesign is worth it.';
    }
    boxes.forEach(b => b.addEventListener('change', update));
    update();
  }
})();