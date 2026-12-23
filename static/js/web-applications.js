// Animate the mock dashboard bars on load
const browser = document.querySelector('.browser');
if (browser) requestAnimationFrame(() => setTimeout(() => browser.classList.add('go'), 150));

// Tech stack tabs (with left/right arrow keys)
document.querySelectorAll('[data-tabs]').forEach(box => {
  const tabs = [...box.querySelectorAll('[role="tab"]')];
  const panels = [...box.querySelectorAll('[data-panel]')];
  const select = tab => {
    tabs.forEach(t => t.setAttribute('aria-selected', t === tab));
    panels.forEach(p => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
    tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length]);
      if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length]);
    });
  });
});