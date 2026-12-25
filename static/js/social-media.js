(function () {
  // Weekly calendar
  const days = document.getElementById('smmDays');
  if (days) {
    const week = [
      ['Mon', 'Instagram', 'educational', 'Educational', '3 mistakes to avoid when buying a sofa', 'A swipeable carousel that helps people and shows your expertise.'],
      ['Tue', 'Facebook', 'community', 'Community', 'Question of the week', 'A simple question that gets customers talking in the comments.'],
      ['Wed', 'Instagram', 'behind', 'Behind the scenes', 'How our products are made', 'A 20-second reel of your team at work. People love seeing the real story.'],
      ['Thu', 'LinkedIn', 'educational', 'Educational', 'What we learned from 100 customers', 'A short post with one clear lesson and a takeaway.'],
      ['Fri', 'Instagram', 'promo', 'Promotional', 'Weekend offer', 'A clear offer with a deadline and a link to shop.'],
      ['Sat', 'TikTok', 'behind', 'Behind the scenes', 'Pack an order with us', 'A quick, relaxed video that feels human, not polished.'],
      ['Sun', 'Facebook', 'community', 'Community', 'Customer of the week', 'Share a happy customer photo and say thank you.']
    ];
    const plat = document.getElementById('smmPlat');
    const title = document.getElementById('smmTitle');
    const text = document.getElementById('smmText');
    const type = document.getElementById('smmType');
    const btns = [];
    function select(i) {
      const [, p, , t, ti, tx] = week[i];
      plat.textContent = p;
      title.textContent = ti;
      text.textContent = tx;
      type.textContent = 'Content type: ' + t;
      btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    }
    week.forEach((d, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'smm-day';
      b.dataset.t = d[2];
      b.setAttribute('aria-pressed', 'false');
      b.append(document.createTextNode(d[0]), document.createElement('i'));
      b.addEventListener('click', () => select(i));
      btns.push(b);
      days.append(b);
    });
    select(0);
  }

  // Platform guide
  const platBtns = document.querySelectorAll('[data-smm-plat]');
  const box = document.getElementById('smmPlatBox');
  if (platBtns.length && box) {
    const data = {
      instagram: ['Instagram', 'Best for visual brands: food, fashion, beauty, home, travel and creators. Reels bring the most new people.', ['Reels', 'Carousels', 'Stories', 'Influencer posts']],
      facebook: ['Facebook', 'Best for local businesses and communities, and for reaching an older audience. Groups and events work very well.', ['Local reach', 'Groups', 'Events', 'Messenger replies']],
      linkedin: ['LinkedIn', 'Best for B2B, services and recruiting. Share expertise, case studies and company news to win trust with decision makers.', ['Thought leadership', 'Company page', 'Employee posts', 'Lead gen']],
      tiktok: ['TikTok', 'Best for reaching younger audiences with short, honest videos. Trends and personality matter more than polish.', ['Short videos', 'Trends', 'Creators', 'Product demos']]
    };
    function show(key) {
      platBtns.forEach(b => b.setAttribute('aria-selected', b.dataset.smmPlat === key));
      box.querySelector('h3').textContent = data[key][0];
      box.querySelector('p').textContent = data[key][1];
      const chips = box.querySelector('.chips');
      chips.innerHTML = '';
      data[key][2].forEach(t => { const s = document.createElement('span'); s.textContent = t; chips.append(s); });
    }
    platBtns.forEach(b => b.addEventListener('click', () => show(b.dataset.smmPlat)));
    show('instagram');
  }
})();