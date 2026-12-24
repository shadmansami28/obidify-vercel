(function () {
  const paper = document.getElementById('dpPaper');
  const out = document.getElementById('dpOut');
  const run = document.getElementById('dpRun');
  const reset = document.getElementById('dpReset');
  if (!paper || !out || !run || !reset) return;

  const fields = [...paper.querySelectorAll('.dp-f')];
  const hint = 'Press the button to extract the data.';
  let timers = [];

  function clearAll() {
    timers.forEach(clearTimeout);
    timers = [];
    paper.classList.remove('scan');
    fields.forEach(f => f.classList.remove('hit'));
    out.innerHTML = '';
    const em = document.createElement('em');
    em.textContent = hint;
    out.append(em);
    run.disabled = false;
  }

  run.addEventListener('click', () => {
    clearAll();
    run.disabled = true;
    out.innerHTML = '';
    paper.classList.add('scan');
    fields.forEach((f, i) => {
      timers.push(setTimeout(() => {
        f.classList.add('hit');
        const line = document.createElement('div');
        const key = document.createElement('span');
        key.className = 'k';
        key.textContent = f.dataset.f + ': ';
        line.append(key, document.createTextNode(f.textContent));
        out.append(line);
      }, 700 + i * 600));
    });
    timers.push(setTimeout(() => {
      paper.classList.remove('scan');
      const ok = document.createElement('div');
      ok.className = 'k';
      ok.textContent = '✓ Checked and sent to accounting';
      out.append(ok);
      run.disabled = false;
    }, 700 + fields.length * 600 + 300));
  });

  reset.addEventListener('click', clearAll);
})();