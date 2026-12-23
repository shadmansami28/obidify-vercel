// Roadmap stages
const stages = [
  { t: '1. Validate', p: 'We test the idea with real users first: interviews, a clickable prototype and a short list of must-have features, so you only build what people will pay for.' },
  { t: '2. Build the MVP', p: 'In about 6 to 12 weeks we build the core product: sign-up, the main feature, subscriptions and an admin panel, on a foundation that can grow.' },
  { t: '3. Launch', p: 'We deploy, set up monitoring and analytics, and help you onboard your first customers. Bugs and feedback get fixed fast.' },
  { t: '4. Scale', p: 'With real usage data we add features, improve speed, harden security and prepare the platform for many more customers.' }
];
const stageBtns = document.querySelectorAll('[data-stage]');
const detail = document.getElementById('roadDetail');
function showStage(i) {
  stageBtns.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  detail.querySelector('h3').textContent = stages[i].t;
  detail.querySelector('p').textContent = stages[i].p;
}
stageBtns.forEach((b, k) => b.addEventListener('click', () => showStage(k)));
showStage(0);

// Revenue calculator
const custInput = document.getElementById('cust');
const priceInput = document.getElementById('price');
function updateCalc() {
  const c = +custInput.value, p = +priceInput.value;
  document.getElementById('custOut').textContent = c.toLocaleString();
  document.getElementById('priceOut').textContent = '$' + p;
  document.getElementById('mrrOut').textContent = '$' + (c * p).toLocaleString();
  document.getElementById('arrOut').textContent = '$' + (c * p * 12).toLocaleString();
}
custInput.addEventListener('input', updateCalc);
priceInput.addEventListener('input', updateCalc);
updateCalc();