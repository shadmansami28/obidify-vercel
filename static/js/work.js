(function () {
  const grid = document.getElementById('wkGrid');
  if (!grid) return;

  const cards = [...grid.querySelectorAll('.wk-card')];
  const filters = document.querySelectorAll('[data-wk-filter]');
  const count = document.getElementById('wkCount');
  const none = document.getElementById('wkNone');

  // Technology filter
  function showCount(n) {
    count.textContent = 'Showing ' + n + ' project' + (n === 1 ? '' : 's');
  }
  function apply(key) {
    let n = 0;
    cards.forEach(c => {
      const hit = key === 'all' || c.dataset.tech.split('|').includes(key);
      c.hidden = !hit;
      if (hit) n++;
    });
    filters.forEach(b => b.setAttribute('aria-pressed', b.dataset.wkFilter === key));
    showCount(n);
    if (none) none.hidden = n > 0;
  }
  filters.forEach(b => b.addEventListener('click', () => apply(b.dataset.wkFilter)));
  apply('all');

  // Details pop-up with photo carousel
  const dlg = document.getElementById('wkDialog');
  if (!dlg || typeof dlg.showModal !== 'function') return;

  const car = document.getElementById('wkCar');
  const track = document.getElementById('wkTrack');
  const dots = document.getElementById('wkDots');
  const pos = document.getElementById('wkPos');
  const title = document.getElementById('wkDlgTitle');
  const text = document.getElementById('wkDlgText');
  const tags = document.getElementById('wkDlgTags');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let opener = null, index = 0, total = 0, frame = 0;

  function mark(i) {
    index = i;
    [...dots.children].forEach((d, k) => d.setAttribute('aria-current', k === i));
    pos.textContent = (i + 1) + ' / ' + total;
  }

  function go(i, instant) {
    i = (i + total) % total;
    track.scrollTo({ left: i * track.clientWidth, behavior: (reduce || instant) ? 'auto' : 'smooth' });
    mark(i);
  }

  function build(urls, name) {
    total = urls.length;
    track.innerHTML = '';
    dots.innerHTML = '';
    urls.forEach((url, i) => {
      const slide = document.createElement('div');
      slide.className = 'wk-slide';
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-label', (i + 1) + ' of ' + total);
      const img = document.createElement('img');
      img.src = url;
      img.alt = name + ', photo ' + (i + 1);
      slide.append(img);
      track.append(slide);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Show photo ' + (i + 1));
      dot.addEventListener('click', () => go(i));
      dots.append(dot);
    });
    const many = total > 1;
    car.classList.toggle('single', !many);
    dots.hidden = !many;
    mark(0);
  }

  function open(card, trigger) {
    const name = card.querySelector('h3').textContent;
    const main = card.querySelector('.wk-thumb img');
    const urls = [main.currentSrc || main.src];
    card.querySelectorAll('.wk-extra [data-src]').forEach(s => urls.push(s.dataset.src));

    build(urls, name);
    title.textContent = name;
    text.textContent = card.querySelector('.wk-desc').textContent;
    tags.innerHTML = '';
    card.querySelectorAll('.wk-body > .wk-tags span').forEach(s => tags.append(s.cloneNode(true)));

    opener = trigger;
    document.body.style.overflow = 'hidden';
    dlg.showModal();
    track.scrollLeft = 0;
  }

  grid.addEventListener('click', e => {
    const trigger = e.target.closest('.wk-open');
    if (trigger) open(trigger.closest('.wk-card'), trigger);
  });

  document.getElementById('wkPrev').addEventListener('click', () => go(index - 1));
  document.getElementById('wkNext').addEventListener('click', () => go(index + 1));
  document.getElementById('wkClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  // Keep the dots in step when the visitor swipes or scrolls
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const i = Math.round(track.scrollLeft / (track.clientWidth || 1));
      if (i !== index && i >= 0 && i < total) mark(i);
    });
  }, { passive: true });

  // Left / right arrow keys
  dlg.addEventListener('keydown', e => {
    if (total < 2) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
  });

  // Re-align the current photo if the window size changes
  addEventListener('resize', () => { if (dlg.open) go(index, true); });

  dlg.addEventListener('close', () => {
    document.body.style.overflow = '';
    track.innerHTML = '';
    if (opener) opener.focus();
  });
})();