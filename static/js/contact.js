(function () {
  const topic = document.getElementById('id_topic');
  const msg = document.getElementById('id_message');

  // Quick-pick topic buttons, built from the form's own options
  const box = document.getElementById('ctQuick');
  if (box && topic) {
    const opts = [...topic.options].filter(o => o.value);
    const label = document.createElement('p');
    label.textContent = 'Quick pick';
    const row = document.createElement('div');
    const buttons = opts.map(o => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = o.textContent;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => { topic.value = o.value; sync(); });
      row.append(b);
      return [b, o.value];
    });
    function sync() { buttons.forEach(([b, v]) => b.setAttribute('aria-pressed', topic.value === v)); }
    topic.addEventListener('change', sync);
    box.append(label, row);
    box.hidden = false;
    sync();
  }

  // Message character counter
  if (msg) {
    const max = msg.maxLength > 0 ? msg.maxLength : 3000;
    const count = document.createElement('small');
    count.className = 'ct-count';
    msg.insertAdjacentElement('afterend', count);
    const update = () => { count.textContent = msg.value.length + ' / ' + max; };
    msg.addEventListener('input', update);
    update();
  }

  // Copy email button
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = 'Copied!';
      } catch (e) {
        btn.textContent = 'Press Ctrl+C';
      }
      setTimeout(() => { btn.textContent = 'Copy'; }, 1500);
    });
  });
})();