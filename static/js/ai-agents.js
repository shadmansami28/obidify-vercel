(function () {
  const log = document.getElementById('agLog');
  const btns = document.querySelectorAll('[data-ag-task]');
  if (!log || !btns.length) return;

  const tasks = {
    lead: [
      ['think', 'New sign-up: Acme Ltd. I need their size and what they want.'],
      ['tool', 'search_company("Acme Ltd")'],
      ['tool', 'crm.create_contact(name, email, size=120)'],
      ['think', 'Mid-size company asking about automation. Priority: high.'],
      ['tool', 'email.send(intro_draft)'],
      ['done', 'Contact saved, intro email sent, task assigned to sales.']
    ],
    refund: [
      ['think', 'Customer asks for a refund on order #4821, bought 6 days ago.'],
      ['tool', 'orders.get(4821)'],
      ['think', 'Within the 30-day policy and under the $100 auto-approve limit.'],
      ['tool', 'payments.refund(4821, amount=39.00)'],
      ['tool', 'email.send(refund_confirmation)'],
      ['done', 'Refund issued and customer notified. Logged for review.']
    ],
    report: [
      ['think', 'Monday 9am: build last week\'s sales report.'],
      ['tool', 'analytics.query("sales", range="last_7_days")'],
      ['tool', 'crm.query("new_leads", range="last_7_days")'],
      ['think', 'Sales up 12%. Leads from search dropped 8%. Worth flagging.'],
      ['tool', 'slack.post("#team", summary)'],
      ['done', 'Report posted to #team with two suggested actions.']
    ]
  };
  const tags = { think: 'Thinking', tool: 'Action', done: 'Done' };
  let timer;

  function play(key) {
    clearInterval(timer);
    log.innerHTML = '';
    const steps = tasks[key];
    let n = 0;
    function addStep() {
      if (n >= steps.length) { clearInterval(timer); return; }
      const [type, text] = steps[n++];
      const li = document.createElement('li');
      li.className = 'ag-step ' + type;
      const tag = document.createElement('b');
      tag.textContent = tags[type];
      const msg = document.createElement('span');
      msg.textContent = text;
      li.append(tag, msg);
      log.append(li);
      requestAnimationFrame(() => li.classList.add('in'));
    }
    addStep();
    timer = setInterval(addStep, 900);
  }

  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.setAttribute('aria-pressed', x === b));
    play(b.dataset.agTask);
  }));

  play('lead');
})();