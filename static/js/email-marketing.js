(function () {
  // Subject line tester
  const input = document.getElementById('emSubject');
  if (input) {
    const preview = document.getElementById('emPreview');
    const scoreEl = document.getElementById('emScore');
    const bar = document.getElementById('emBar');
    const tips = document.getElementById('emTips');
    const spam = ['free!!!', 'act now', 'buy now', '100%', 'guarantee', '$$$', 'click here', 'winner', 'urgent'];

    function addTip(text, bad) {
      const li = document.createElement('li');
      if (bad) li.className = 'bad';
      li.textContent = text;
      tips.append(li);
    }

    function evaluate() {
      const s = input.value.trim();
      const lower = s.toLowerCase();
      let score = 40;
      tips.innerHTML = '';
      preview.textContent = s || 'Your subject line appears here';

      if (!s) { scoreEl.textContent = 0; bar.style.width = '0%'; addTip('Type a subject line to see tips.', true); return; }

      if (s.length >= 30 && s.length <= 60) { score += 20; addTip('Good length. It will not be cut off on most phones.'); }
      else if (s.length < 15) { score -= 10; addTip('Very short. Add a little more detail.', true); }
      else if (s.length > 70) { score -= 10; addTip('Too long. Keep it under 60 characters.', true); }
      else { score += 8; addTip('Length is acceptable. Aim for 30 to 60 characters.'); }

      if (/\d/.test(s)) { score += 10; addTip('Numbers help the subject stand out.'); }
      if (/\b(you|your|you're)\b/i.test(s) || /\{name\}/i.test(s)) { score += 10; addTip('Speaks directly to the reader.'); }
      if (s.includes('?')) { score += 5; addTip('A question can spark curiosity.'); }

      const hit = spam.find(w => lower.includes(w));
      if (hit) { score -= 25; addTip('Spam-like wording ("' + hit + '") can send it to the junk folder.', true); }

      const caps = s.split(/\s+/).filter(w => w.length > 2 && w === w.toUpperCase() && /[A-Z]/.test(w)).length;
      if (caps >= 2) { score -= 15; addTip('Too many ALL-CAPS words feels like shouting.', true); }

      if ((s.match(/!/g) || []).length > 1) { score -= 10; addTip('Use at most one exclamation mark.', true); }

      score = Math.max(0, Math.min(100, score));
      scoreEl.textContent = score;
      bar.style.width = score + '%';
      bar.style.background = score < 40 ? '#ff8a7a' : score < 70 ? '#ffc928' : '#6fe39a';
    }
    input.addEventListener('input', evaluate);
    evaluate();
  }

  // Email flows
  const flowBtns = document.querySelectorAll('[data-em-flow]');
  const flowEl = document.getElementById('emFlow');
  if (flowBtns.length && flowEl) {
    const flows = {
      welcome: {
        stat: ['Average open rate', '55%'],
        steps: [['Right away', 'Welcome and a thank-you', 'Say hello and deliver the offer you promised.'], ['Day 2', 'Our story', 'Why you started and what makes you different.'], ['Day 4', 'Best sellers', 'Show what other customers love.'], ['Day 7', 'A reminder to use your offer', 'A gentle nudge before it expires.']]
      },
      cart: {
        stat: ['Carts recovered', '12%'],
        steps: [['1 hour', 'You left something behind', 'Show the exact items with a photo and a button.'], ['1 day', 'Still thinking?', 'Answer common questions about delivery and returns.'], ['3 days', 'A little incentive', 'Free delivery or a small discount to finish the order.']]
      },
      post: {
        stat: ['Repeat purchase lift', '+20%'],
        steps: [['Right away', 'Order confirmed', 'Clear receipt and delivery details.'], ['Delivery day', 'How to get the most from it', 'Tips and care instructions.'], ['Day 10', 'How is it going?', 'Ask for a review.'], ['Day 30', 'You might also like', 'Recommend products that go well together.']]
      },
      win: {
        stat: ['Customers reactivated', '8%'],
        steps: [['After 60 days', 'We miss you', 'A friendly note about what is new.'], ['+5 days', 'Picked for you', 'Recommendations based on past orders.'], ['+10 days', 'One last offer', 'A final offer, or an easy way to unsubscribe.']]
      }
    };
    const statLabel = document.getElementById('emStatLabel');
    const stat = document.getElementById('emStat');

    function make(parent, tag, cls, text) {
      const el = document.createElement(tag);
      if (cls) el.className = cls;
      el.textContent = text;
      parent.append(el);
      return el;
    }

    function show(key) {
      flowBtns.forEach(b => b.setAttribute('aria-selected', b.dataset.emFlow === key));
      flowEl.innerHTML = '';
      flows[key].steps.forEach(([when, title, text]) => {
        const li = make(flowEl, 'li', 'em-step', '');
        make(li, 'span', 'em-when', when);
        make(li, 'h3', '', title);
        make(li, 'p', '', text);
      });
      statLabel.textContent = flows[key].stat[0] + ' (example)';
      stat.textContent = flows[key].stat[1];
    }
    flowBtns.forEach(b => b.addEventListener('click', () => show(b.dataset.emFlow)));
    show('welcome');
  }
})();