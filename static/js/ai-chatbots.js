(function () {
  const log = document.getElementById('cbLog');
  const quick = document.getElementById('cbQuick');
  if (!log || !quick) return;

  const qa = [
    ['What are your prices?', 'Plans start at $29 a month, with a free 14-day trial. Want help choosing a plan?'],
    ['Where is my order?', 'Order #4821 left our warehouse this morning and should arrive on Thursday.'],
    ['Can I talk to a person?', 'Of course. I have sent this chat and a short summary to our team. They will reply within 10 minutes.']
  ];

  function add(text, who) {
    const d = document.createElement('div');
    d.className = 'cb-msg ' + who;
    d.textContent = text;
    log.append(d);
    log.scrollTop = log.scrollHeight;
  }

  function typing() {
    const d = document.createElement('div');
    d.className = 'cb-msg bot cb-typing';
    d.innerHTML = '<i></i><i></i><i></i>';
    log.append(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function setBusy(busy) {
    quick.querySelectorAll('button').forEach(b => { b.disabled = busy; });
  }

  function ask(q, a) {
    setBusy(true);
    add(q, 'me');
    const t = typing();
    setTimeout(() => { t.remove(); add(a, 'bot'); setBusy(false); }, 900);
  }

  function start() {
    log.innerHTML = '';
    add('Hi! I am Obi. Tap a question below to see how I answer.', 'bot');
  }

  qa.forEach(([q, a]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = q;
    b.addEventListener('click', () => ask(q, a));
    quick.append(b);
  });

  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'cb-reset';
  reset.textContent = 'Start over';
  reset.addEventListener('click', start);
  quick.append(reset);

  start();
})();