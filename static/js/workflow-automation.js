(function () {
  const runBtn = document.getElementById('wfRun');
  if (!runBtn) return;

  const nodes = ['wfTrigger', 'wfCheck', 'wfAction'].map(id => document.getElementById(id));
  const result = document.getElementById('wfResult');
  const groups = document.querySelectorAll('[data-wf-group]');
  const minutes = { 'New form submission': 6, 'Invoice is overdue': 10, 'New order placed': 8 };
  let busy = false;

  const choice = g => document.querySelector(`[data-wf-group="${g}"] [aria-pressed="true"]`).textContent;

  function render() {
    nodes[0].querySelector('span').textContent = choice('trigger');
    nodes[2].querySelector('span').textContent = choice('action');
    nodes.forEach(n => n.classList.remove('on', 'done'));
    result.textContent = '';
  }

  groups.forEach(g => g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    if (busy) return;
    g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    render();
  })));

  runBtn.addEventListener('click', () => {
    if (busy) return;
    busy = true;
    runBtn.disabled = true;
    render();
    nodes.forEach((n, i) => {
      setTimeout(() => {
        if (i > 0) nodes[i - 1].classList.replace('on', 'done');
        n.classList.add('on');
      }, i * 800);
    });
    setTimeout(() => {
      nodes[2].classList.replace('on', 'done');
      result.textContent = `Done in 2 seconds. This saves about ${minutes[choice('trigger')]} minutes of manual work each time.`;
      runBtn.disabled = false;
      busy = false;
    }, 2500);
  });

  render();
})();