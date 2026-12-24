(function () {
  const line = document.getElementById('crmLine');
  const stats = document.getElementById('crmStats');
  const tabs = document.querySelectorAll('[data-crm-seq]');
  if (!line || !stats || !tabs.length) return;

  const seqs = {
    lead: {
      stats: [['42%', 'average open rate'], ['11%', 'reply rate'], ['3x', 'more meetings booked']],
      mails: [
        ['Day 0', 'Thanks for reaching out', 'A short welcome with one useful resource and what happens next.'],
        ['Day 2', 'Here is how teams like yours do it', 'A mini case study that matches their industry.'],
        ['Day 5', 'Quick question', 'One simple question that is easy to reply to.'],
        ['Day 9', 'Want to chat for 15 minutes?', 'A calendar link to book a call directly.']
      ]
    },
    cart: {
      stats: [['48%', 'average open rate'], ['15%', 'carts recovered'], ['1 hour', 'time to first email']],
      mails: [
        ['1 hour', 'You left something behind', 'A friendly reminder with the exact items and a photo.'],
        ['1 day', 'Still thinking it over?', 'Answers to common questions and delivery details.'],
        ['3 days', 'A little thank-you for coming back', 'A small, time-limited discount to finish the order.']
      ]
    },
    winback: {
      stats: [['35%', 'average open rate'], ['8%', 'customers return'], ['60 days', 'inactive trigger']],
      mails: [
        ['Day 0', 'We miss you', 'A warm note with what is new since their last visit.'],
        ['Day 4', 'Something picked for you', 'Recommendations based on what they bought before.'],
        ['Day 10', 'Is this goodbye?', 'A last friendly offer, or a way to update email preferences.']
      ]
    }
  };

  function add(parent, tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    el.textContent = text;
    parent.append(el);
    return el;
  }

  function show(key) {
    tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.crmSeq === key));
    stats.innerHTML = '';
    line.innerHTML = '';
    seqs[key].stats.forEach(([num, label]) => {
      const box = add(stats, 'div', 'crm-stat');
      add(box, 'strong', '', num);
      add(box, 'span', '', label);
    });
    seqs[key].mails.forEach(([day, subject, text]) => {
      const li = add(line, 'li', 'crm-mail');
      add(li, 'span', 'crm-day', day);
      add(li, 'h3', '', subject);
      add(li, 'p', '', text);
    });
  }

  tabs.forEach(t => t.addEventListener('click', () => show(t.dataset.crmSeq)));
  show('lead');

  // Animated lead score in the hero card
  const bar = document.getElementById('crmScoreBar');
  const num = document.getElementById('crmScoreNum');
  const note = document.getElementById('crmScoreNote');
  if (bar && num && note) {
    const states = [
      [35, 'Opened email 1'],
      [58, 'Clicked the case study'],
      [82, 'Visited the pricing page. Sales notified.']
    ];
    let i = 0;
    function tick() {
      const [score, text] = states[i];
      bar.style.width = score + '%';
      num.textContent = score;
      note.textContent = text;
      i = (i + 1) % states.length;
    }
    tick();
    setInterval(tick, 2600);
  }
})();