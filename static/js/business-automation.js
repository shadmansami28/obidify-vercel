(function () {
  // Hero: before / after toggle
  const toggle = document.getElementById('baToggle');
  const list = document.getElementById('baList');
  const saved = document.getElementById('baSaved');
  if (toggle && list && saved) {
    const items = [...list.children];
    let on = false, timers = [];
    function setAuto(state) {
      on = state;
      timers.forEach(clearTimeout);
      timers = [];
      toggle.textContent = on ? '↺ Reset' : '⚡ Automate';
      if (!on) {
        items.forEach(li => { li.classList.remove('auto'); li.querySelector('i').textContent = 'Manual'; });
        saved.textContent = '0 h';
        return;
      }
      let total = 0;
      items.forEach((li, i) => timers.push(setTimeout(() => {
        li.classList.add('auto');
        li.querySelector('i').textContent = 'Automated';
        total += +li.dataset.h;
        saved.textContent = total + ' h';
      }, i * 450)));
    }
    toggle.addEventListener('click', () => setAuto(!on));
  }

  // Department tabs
  const tabs = document.querySelectorAll('[data-ba-tab]');
  const panel = document.getElementById('baPanel');
  if (tabs.length && panel) {
    const data = {
      finance: ['Finance', ['Invoice capture and matching', 'Payment reminders', 'Expense approvals', 'Month-end reports']],
      hr: ['HR', ['New-hire onboarding', 'Leave requests and approvals', 'Interview scheduling', 'Payroll data collection']],
      sales: ['Sales', ['Lead routing and scoring', 'Quote and proposal creation', 'CRM updates after calls', 'Renewal reminders']],
      ops: ['Operations', ['Order processing', 'Stock alerts and reordering', 'Supplier updates', 'Daily status reports']]
    };
    function show(key) {
      tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.baTab === key));
      panel.querySelector('h3').textContent = data[key][0];
      const ul = panel.querySelector('ul');
      ul.innerHTML = '';
      data[key][1].forEach(text => {
        const li = document.createElement('li');
        li.textContent = text;
        ul.append(li);
      });
    }
    tabs.forEach(t => t.addEventListener('click', () => show(t.dataset.baTab)));
    show('finance');
  }

  // Savings calculator
  const tasks = document.getElementById('baTasks');
  const mins = document.getElementById('baMin');
  const cost = document.getElementById('baCost');
  if (tasks && mins && cost) {
    function calc() {
      const t = +tasks.value, m = +mins.value, c = +cost.value;
      const hours = Math.round(t * m / 60 * 52 * 0.8);
      document.getElementById('baTasksOut').textContent = t;
      document.getElementById('baMinOut').textContent = m;
      document.getElementById('baCostOut').textContent = '$' + c;
      document.getElementById('baHours').textContent = hours.toLocaleString();
      document.getElementById('baMoney').textContent = '$' + (hours * c).toLocaleString();
    }
    [tasks, mins, cost].forEach(el => el.addEventListener('input', calc));
    calc();
  }
})();