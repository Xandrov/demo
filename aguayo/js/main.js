// Aguayo Insurance Solutions — prototype interactivity (no backend; demo-only)
document.addEventListener('DOMContentLoaded', () => {

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  }

  // Quote modal open/close
  const overlay = document.getElementById('quoteModal');
  const openers = document.querySelectorAll('[data-open-quote]');
  const closers = document.querySelectorAll('[data-close-quote]');
  openers.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    overlay.classList.add('open');
    const type = btn.getAttribute('data-open-quote');
    if (type) setActiveQuoteTab(type);
  }));
  closers.forEach(btn => btn.addEventListener('click', () => overlay.classList.remove('open')));
  if (overlay) overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.classList.remove('open'); });

  // Quote tabs (works for both modal and embedded widgets)
  function setActiveQuoteTab(type) {
    document.querySelectorAll('.quote-tabs').forEach(tabGroup => {
      const tabs = tabGroup.querySelectorAll('.quote-tab');
      tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === type));
      const widget = tabGroup.closest('.quote-card');
      if (widget) {
        widget.querySelectorAll('.quote-panel').forEach(p => {
          p.style.display = (p.dataset.panel === type) ? 'block' : 'none';
        });
      }
    });
  }
  document.querySelectorAll('.quote-tab').forEach(tab => {
    tab.addEventListener('click', () => setActiveQuoteTab(tab.dataset.tab));
  });

  // Demo form submit -> success state (no real backend in this prototype)
  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const card = form.closest('.quote-card') || form.parentElement;
      const success = card.querySelector('.quote-success');
      if (success) {
        form.style.display = 'none';
        success.classList.add('show');
      } else {
        form.reset();
        alert('Thanks — this is a design prototype, so no data is actually sent. In the live build this connects to your quoting workflow.');
      }
    });
  });

  // FAQ / accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // Active nav link highlight
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
});
