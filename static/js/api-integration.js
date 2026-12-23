// Code samples (use \\ for a single backslash inside template literals)
const samples = {
  curl: `curl -X POST https://api.example.com/v1/orders \\
  -H "Authorization: Bearer $API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"customer_id": 1042, "items": [{"sku": "A-100", "qty": 2}]}'`,

  python: `import requests

res = requests.post(
    "https://api.example.com/v1/orders",
    headers={"Authorization": f"Bearer {API_KEY}"},
    json={"customer_id": 1042, "items": [{"sku": "A-100", "qty": 2}]},
    timeout=10,
)
res.raise_for_status()
print(res.json())`,

  js: `const res = await fetch("https://api.example.com/v1/orders", {
  method: "POST",
  headers: {
    "Authorization": "Bearer " + API_KEY,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ customer_id: 1042, items: [{ sku: "A-100", qty: 2 }] }),
});
console.log(await res.json());`
};

const body = document.getElementById('codeBody');
const langTabs = document.querySelectorAll('[data-lang]');
let current = 'curl';

function showCode(lang) {
  current = lang;
  body.textContent = samples[lang];
  langTabs.forEach(t => t.setAttribute('aria-selected', t.dataset.lang === lang));
}
langTabs.forEach(t => t.addEventListener('click', () => showCode(t.dataset.lang)));
showCode('curl');

// Copy button
const copyBtn = document.getElementById('copyBtn');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(samples[current]);
    copyBtn.textContent = 'Copied!';
  } catch (e) {
    copyBtn.textContent = 'Press Ctrl+C';
  }
  setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1500);
});