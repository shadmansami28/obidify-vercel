(function () {
  const scene = document.getElementById('cvScene');
  const cap = document.getElementById('cvCaption');
  const btns = document.querySelectorAll('[data-cv-mode]');
  if (!scene || !cap || !btns.length) return;

  const text = {
    detect: 'Found 3 products in 0.04 seconds.',
    defects: '1 of 3 products flagged: scratch on the surface.',
    ocr: 'Read the lot number on every label: LOT 2487.'
  };
  const order = ['detect', 'defects', 'ocr'];

  function setMode(mode) {
    scene.dataset.mode = mode;
    cap.textContent = text[mode];
    btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.cvMode === mode));
  }

  // Cycle automatically until the visitor picks a mode themselves
  let idx = 0;
  const auto = setInterval(() => { idx = (idx + 1) % order.length; setMode(order[idx]); }, 3500);

  btns.forEach(b => b.addEventListener('click', () => {
    clearInterval(auto);
    setMode(b.dataset.cvMode);
  }));

  setMode('detect');
})();