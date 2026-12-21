(() => {
  'use strict';

  function initCaseStudy() {
    // 1. Reading progress bar + back-to-top button
    let bar = document.querySelector('.cs-progress');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'cs-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);
    }

    let topBtn = document.querySelector('.cs-top-btn');
    if (!topBtn) {
      topBtn = document.createElement('button');
      topBtn.type = 'button';
      topBtn.className = 'cs-top-btn';
      topBtn.setAttribute('aria-label', 'Back to top');
      topBtn.title = 'Back to top';
      topBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      document.body.appendChild(topBtn);
    }

    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const root = document.documentElement;
        const scroll = Math.max(0, window.scrollY || root.scrollTop);
        const max = Math.max(1, root.scrollHeight - window.innerHeight);
        root.style.setProperty('--cs-progress', Math.min(1, scroll / max).toFixed(4));
        topBtn.classList.toggle('is-visible', scroll > 380);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    // 2. Lightbox dialog for real UI screenshots
    let dialog = document.getElementById('cs-lightbox');
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.id = 'cs-lightbox';
      dialog.className = 'cs-lightbox';
      dialog.setAttribute('aria-labelledby', 'cs-lb-title');
      dialog.innerHTML =
        '<header class="cs-lb-head"><strong id="cs-lb-title"></strong><form method="dialog"><button type="submit" class="cs-lb-close" aria-label="Close screenshot">&times;</button></form></header>' +
        '<div class="cs-lb-body"><img alt=""></div>';
      document.body.appendChild(dialog);
      dialog.addEventListener('click', e => {
        if (e.target !== dialog) return;
        const r = dialog.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
      });
    }

    const titleEl = dialog.querySelector('#cs-lb-title');
    const imgEl = dialog.querySelector('img');
    document.addEventListener('click', e => {
      const btn = e.target.closest('.cs-shot-btn');
      if (!btn) return;
      const src = btn.getAttribute('data-full-src');
      const alt = btn.getAttribute('data-full-alt') || 'Project screenshot';
      if (!src) return;
      titleEl.textContent = alt;
      imgEl.src = src;
      imgEl.alt = alt;
      if (!dialog.open) dialog.showModal();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCaseStudy, { once: true });
  } else {
    initCaseStudy();
  }
})();
