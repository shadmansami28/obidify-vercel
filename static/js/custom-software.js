// Industry tabs
document.querySelectorAll('[data-tabs]').forEach(box => {
  const tabs = [...box.querySelectorAll('[role="tab"]')];
  const panels = [...box.querySelectorAll('[data-panel]')];
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.setAttribute('aria-selected', t === tab));
      panels.forEach(p => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
    });
  });
});