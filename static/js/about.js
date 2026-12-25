(function () {
  // Beliefs rotator
  const quote = document.getElementById('abQuote');
  const dots = document.getElementById('abDots');
  if (quote && dots) {
    const lines = [
      'We keep things simple and honest. If you do not need something, we will tell you.',
      'We build for the long term: clean code, clear documents and no lock-in.',
      'We measure success by your results, not by the hours we bill.'
    ];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0, timer;
    const buttons = lines.map((_, k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Show belief ' + (k + 1));
      b.addEventListener('click', () => { show(k); restart(); });
      dots.append(b);
      return b;
    });
    function show(k) {
      i = k;
      quote.classList.add('fade');
      setTimeout(() => {
        quote.textContent = lines[k];
        quote.classList.remove('fade');
      }, reduce ? 0 : 250);
      buttons.forEach((b, n) => b.setAttribute('aria-current', n === k));
    }
    function restart() {
      clearInterval(timer);
      if (!reduce) timer = setInterval(() => show((i + 1) % lines.length), 4500);
    }
    buttons[0].setAttribute('aria-current', 'true');
    restart();
  }

  // Timeline. This is sample text: replace it with your real story.
  const years = document.getElementById('abYears');
  const event = document.getElementById('abEvent');
  if (years && event) {
    const data = [
      ['2020', 'We got started', 'A small team with a simple idea: build useful software and websites, and explain everything in plain language.'],
      ['2022', 'First AI projects', 'We began adding chatbots and automations for clients, and saw how many hours a small workflow could save.'],
      ['2024', 'A growing team', 'More clients and more skills joined us in design, development and marketing.'],
      ['2026', 'Everything under one roof', 'Websites, software, AI, automation and digital marketing, all handled by one team.']
    ];
    const btns = [];
    function show(k) {
      btns.forEach((b, n) => b.setAttribute('aria-selected', n === k));
      event.querySelector('h3').textContent = data[k][1];
      event.querySelector('p').textContent = data[k][2];
    }
    data.forEach((d, k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', 'false');
      b.textContent = d[0];
      b.addEventListener('click', () => show(k));
      btns.push(b);
      years.append(b);
    });
    show(data.length - 1);
  }
})();