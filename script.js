
  // Real USD/PEN rate from API
  function fetchDollarRate() {
    return fetch('https://api.exchangerate.host/latest?base=USD&symbols=PEN')
      .then(response => response.json())
      .then(data => {
        if (data && data.rates && typeof data.rates.PEN === 'number') {
          return data.rates.PEN;
        }
        throw new Error('No rate data');
      });
  }

  function updateRates() {
    fetchDollarRate().catch(() => null).then(apiRate => {
      const baseRate = apiRate || 3.54;
      const buy = parseFloat((baseRate - 0.015).toFixed(3));
      const sell = parseFloat((baseRate + 0.015).toFixed(3));
      document.getElementById('rate-buy').textContent = buy.toFixed(3);
      document.getElementById('rate-sell').textContent = sell.toFixed(3);
      const now = new Date();
      document.getElementById('rate-time').textContent =
        'Actualizado: ' + now.toLocaleTimeString('es-PE', {hour:'2-digit',minute:'2-digit',second:'2-digit'});
      const inp = parseFloat(document.getElementById('calc-input').value) || 0;
      document.getElementById('calc-result').textContent =
        'S/. ' + (inp * buy).toLocaleString('es-PE', {minimumFractionDigits:2,maximumFractionDigits:2});
    });
  }

  document.getElementById('calc-input').addEventListener('input', function() {
    const buyRate = parseFloat(document.getElementById('rate-buy').textContent);
    const val = parseFloat(this.value) || 0;
    document.getElementById('calc-result').textContent =
      'S/. ' + (val * buyRate).toLocaleString('es-PE', {minimumFractionDigits:2,maximumFractionDigits:2});
  });

  updateRates();
  setInterval(updateRates, 15000);

  // FAQ accordion
  function toggleFaq(btn) {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  }

  // Smooth nav highlight on scroll
  const sections = document.querySelectorAll('section[id], div[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 80;
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollY && sec.offsetTop + sec.offsetHeight > scrollY) {
        document.querySelectorAll('.nav-links a').forEach(a => {
          a.style.color = a.getAttribute('href') === '#' + sec.id
            ? 'var(--gold)' : '';
        });
      }
    });
  });
