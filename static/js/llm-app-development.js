(function () {
  // Typing answer in the hero card
  const out = document.getElementById('llmAnswer');
  const src = document.getElementById('llmSource');
  if (out && src) {
    const text = 'Refunds are available within 30 days of purchase. Digital products can be refunded if they have not been downloaded. Send us your order number and we reply within one business day.';
    function run() {
      let k = 0;
      out.textContent = '';
      src.classList.remove('show');
      const t = setInterval(() => {
        out.textContent = text.slice(0, ++k);
        if (k >= text.length) {
          clearInterval(t);
          src.classList.add('show');
          setTimeout(run, 5000);
        }
      }, 22);
    }
    run();
  }

  // Pipeline explorer
  const btns = document.querySelectorAll('[data-llm-step]');
  const detail = document.getElementById('llmDetail');
  if (!btns.length || !detail) return;

  const steps = [
    ['1. Your documents', 'We collect the content the AI should know: PDFs, web pages, help articles, spreadsheets and database records.'],
    ['2. Chunk and embed', 'Documents are split into small pieces. Each piece is turned into numbers (an embedding) that capture its meaning.'],
    ['3. Search', 'When someone asks a question, we find the few pieces whose meaning is closest to it, using a vector database.'],
    ['4. LLM answers', 'The language model reads the question plus those pieces and writes a clear answer, with the sources it used.'],
    ['5. Check and log', 'We check the answer against safety rules, show the sources, and log everything so quality and cost can be tracked.']
  ];
  function show(i) {
    btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    detail.querySelector('h3').textContent = steps[i][0];
    detail.querySelector('p').textContent = steps[i][1];
  }
  btns.forEach((b, k) => b.addEventListener('click', () => show(k)));
  show(0);
})();