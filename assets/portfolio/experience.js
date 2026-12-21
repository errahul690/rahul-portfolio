(() => {
  'use strict';

  const projects = [
    {
      id: 'focalyt', title: 'Focalyt', number: '01', category: 'EdTech · Web, React Native app & custom CRM',
      filters: ['Product', 'Apps', 'Websites'], shade: '#0d2b4e', accent: '#5fd4ff', site: 'focalyt.com',
      url: 'focalyt.html', image: 'focalyt-1.jpg', alt: 'Focalyt career platform homepage',
      description: 'Replaced field sales with digital marketing and built the full ecosystem — React web, React Native app, 537-controller Node/Mongo backend, OpenAI + Claude AI, Meta CAPI & Razorpay.'
    },
    {
      id: 'kialt', title: 'KiAlt App', number: '02', category: 'FinTech · Mobile app & web platform',
      filters: ['Product', 'Apps'], shade: '#163467', accent: '#a9cbff', site: 'kialt.com',
      url: 'kialt.html', image: 'kialt-1.jpg', alt: 'KiAlt app and financial dashboard',
      description: 'Mobile app (Android & iOS) and digital back office for mutual fund distributors, connecting portfolios, workflows and MFU integrations.'
    },
    {
      id: 'highlanders', title: 'NEUFC', number: '03', category: 'Sports · Website, Flutter app & 75-module admin',
      filters: ['Product', 'Apps', 'Websites'], shade: '#141720', accent: '#ff4f4a',
      url: 'highlanders.html', image: 'neufc-matches.webp', alt: 'NEUFC Highlanders matches screen',
      secondImage: 'neufc-home.webp', secondAlt: 'NEUFC Highlanders fan app home screen',
      description: 'The NorthEast United FC (NEUFC) ecosystem — club website, native Flutter fan app (Android & iOS), and 75-module admin panel backed by Redis, Socket.IO, BullMQ & AWS S3.'
    },
    {
      id: 'swoofi', title: 'Swoofi Ludo', number: '04', category: 'Gaming · Mobile Ludo app & game dev',
      filters: ['Product', 'Apps'], shade: '#34217b', accent: '#e5aaff',
      url: 'swoofi-ludo.html', image: 'swoofi-1.jpg', alt: 'Swoofi Ludo arenas',
      secondImage: 'swoofi-2.jpg', secondAlt: 'Swoofi Ludo live game board',
      description: 'A multiplayer Ludo mobile app inside Swoofi with themed game arenas and a live, interactive board.'
    },
    {
      id: 'harit', title: 'Harit Umang', number: '05', category: 'Sustainability · Design and development',
      filters: ['Websites'], shade: '#133f31', accent: '#c9f99b',
      url: 'harit-umang.html', site: 'Harit Umang · Case study', isCaseCover: true,
      image: 'harit-case.jpg', alt: 'Harit Umang case study cover with botanical illustration',
      description: 'A responsive portal for Panasonic’s environmental awareness programme, bringing its four focus areas together.'
    },
    {
      id: 'adams', title: 'Adams Green', number: '06', category: 'Clean energy · Design and development',
      filters: ['Websites', 'International'], shade: '#153f48', accent: '#9af6d0', site: 'adams-green.ie',
      url: 'adams-green.html', image: 'adams-1.jpg', alt: 'Adams Green website homepage',
      description: 'A fast static site for an Irish clean energy software company, designed and built remotely from India.'
    },
    {
      id: 'techera', title: 'TechEra', number: '07', category: 'Ireland · Design and development',
      filters: ['Websites', 'International'], shade: '#54251d', accent: '#ffc390',
      url: 'techera.html', site: 'TechEra · Case study', isCaseCover: true,
      image: 'techera-case.jpg', alt: 'TechEra case study cover with orange typography on a dark grid',
      description: 'A responsive business website that gives an Irish client a clear, accessible digital presence.'
    },
    {
      id: 'defencecounty', title: 'Defence County', number: '08', category: 'Real Estate ERP · Full-stack & AI workflows',
      filters: ['Product', 'Websites'], shade: '#10244a', accent: '#8fc5ff',
      url: 'defence-county.html', site: 'Defence County · Case study', isCaseCover: true,
      image: 'defence-county-case.jpg', alt: 'Defence County real estate ERP operations platform visual',
      description: 'Enterprise real estate ERP (92 modules) uniting sales CRM, bookings, collections, legal, warehousing, live Socket.IO RBAC, and OpenAI OCR & voice transcription.'
    }
  ];

  function animateReel(screen, direction, reduced, firstFrame) {
    if (reduced || firstFrame || !screen.animate) return;
    const sign = direction < 0 ? -1 : 1;
    const art = screen.querySelector('.reel-artwork');
    const copy = screen.querySelector('.reel-copy');
    if (!art || !copy) return;
    [art, copy].forEach(target => target.getAnimations().forEach(animation => animation.cancel()));
    art.animate([
      { opacity: .05, transform: 'translate3d(' + (15 * sign) + '%, 5%, -90px) rotateZ(' + (9 * sign) + 'deg) scale(.86)', clipPath: 'inset(18% 8% 13% 8% round 28px)' },
      { opacity: 1, transform: 'translate3d(0,0,0) rotateZ(0) scale(1)', clipPath: 'inset(-22% -22% -25% -22% round 0px)' }
    ], { duration: 720, easing: 'cubic-bezier(.16,1,.3,1)' });
    copy.animate([
      { opacity: .15, transform: 'translateY(26px)', clipPath: 'inset(25% 0 0 0)' },
      { opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0)' }
    ], { duration: 510, easing: 'cubic-bezier(.18,.85,.28,1)' });
  }

  function fillImages(container, project, decorative = false) {
    container.replaceChildren();
    container.classList.toggle('is-pair', Boolean(project.secondImage));
    for (const [path, alt] of [[project.image, project.alt], [project.secondImage, project.secondAlt]]) {
      if (!path) continue;
      const image = document.createElement('img');
      image.src = 'assets/portfolio/' + path;
      image.alt = decorative ? '' : alt;
      image.decoding = 'async';
      container.appendChild(image);
    }
    if (!container.childElementCount) {
      const wordmark = document.createElement('strong');
      wordmark.className = 'preview-wordmark';
      wordmark.textContent = project.mark || project.title;
      container.appendChild(wordmark);
    }
  }

  class ProjectInspector {
    constructor(dialog) {
      this.dialog = dialog;
      this.title = dialog.querySelector('h2');
      this.media = dialog.querySelector('.inspector-media');
      this.zoom = dialog.querySelector('.inspector-zoom');
      this.link = dialog.querySelector('.inspector-case-link');
      this.toggleZoom = this.toggleZoom.bind(this);
      this.afterClose = this.afterClose.bind(this);
      this.dismissBackdrop = this.dismissBackdrop.bind(this);
      this.zoom.addEventListener('click', this.toggleZoom);
      dialog.addEventListener('close', this.afterClose);
      dialog.addEventListener('click', this.dismissBackdrop);
    }

    open(project, trigger) {
      if (this.dialog.open) return;
      this.trigger = trigger;
      this.title.textContent = project.title;
      this.link.href = project.url;
      this.zoom.hidden = !project.image;
      this.dialog.style.setProperty('--preview-shade', project.shade);
      this.dialog.style.setProperty('--preview-accent', project.accent);
      fillImages(this.media, project);
      this.setZoom(false);
      this.dialog.showModal();
      document.documentElement.classList.add('inspector-open');
    }

    dismissBackdrop(event) {
      if (event.target !== this.dialog) return;
      const bounds = this.dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) this.dialog.close();
    }

    toggleZoom() {
      this.setZoom(!this.dialog.classList.contains('is-zoomed'));
    }

    setZoom(zoomed) {
      this.dialog.classList.toggle('is-zoomed', zoomed);
      this.zoom.textContent = zoomed ? 'Fit to view' : 'Zoom in';
      this.zoom.setAttribute('aria-pressed', String(zoomed));
      this.media.scrollTo({ left: 0, top: 0, behavior: 'instant' });
    }

    afterClose() {
      document.documentElement.classList.remove('inspector-open');
      if (this.trigger?.isConnected) this.trigger.focus({ preventScroll: true });
      this.trigger = null;
    }

    destroy() {
      if (this.dialog.open) this.dialog.close();
      this.zoom.removeEventListener('click', this.toggleZoom);
      this.dialog.removeEventListener('close', this.afterClose);
      this.dialog.removeEventListener('click', this.dismissBackdrop);
      document.documentElement.classList.remove('inspector-open');
    }
  }

  class ProjectPeek {
    constructor(element) {
      this.element = element;
      this.media = element.querySelector('.project-peek-images');
      this.title = element.querySelector('.project-peek-title');
    }

    show(project, button) {
      clearTimeout(this.delay);
      this.delay = setTimeout(() => {
        if (!button.isConnected) return;
        this.title.textContent = project.title;
        this.element.style.setProperty('--preview-shade', project.shade);
        this.element.style.setProperty('--preview-accent', project.accent);
        fillImages(this.media, project, true);
        const frame = button.getBoundingClientRect();
        const width = this.element.offsetWidth;
        const height = this.element.offsetHeight;
        const left = Math.max(10, Math.min(frame.left + frame.width / 2 - width / 2, window.innerWidth - width - 10));
        const top = frame.top - height > 82 ? frame.top - height - 9 : Math.min(window.innerHeight - height - 10, frame.bottom + 9);
        this.element.style.left = left + 'px';
        this.element.style.top = Math.max(10, top) + 'px';
        this.element.classList.add('is-visible');
      }, 120);
    }

    hide() {
      clearTimeout(this.delay);
      this.element.classList.remove('is-visible');
    }
  }

  class PortraitPopup {
    constructor(popup, backdrop, isMotionOff) {
      this.popup = popup;
      this.backdrop = backdrop;
      this.mover = popup.querySelector('.portrait-mover');
      this.wrap = popup.querySelector('.portrait-card-wrap');
      this.figure = popup.querySelector('.portrait-figure');
      this.sheen = popup.querySelector('.portrait-sheen');
      this.closeBtn = popup.querySelector('.portrait-close');
      this.journeyLink = popup.querySelector('.portrait-journey-link');
      this.isMotionOff = isMotionOff || (() => false);

      this.isOpen = false;
      this.hasEnteredCard = false;
      this.intentTimer = null;
      this.hideTimer = null;
      this.rafId = null;

      this.targetRx = 0; this.targetRy = 0;
      this.curRx = 0; this.curRy = 0;
      this.targetPx = 0; this.targetPy = 0;
      this.curPx = 0; this.curPy = 0;
      this.rect = null;

      this.onEnterCard = () => {
        this.hasEnteredCard = true;
        clearTimeout(this.hideTimer);
      };
      this.onLeaveCard = e => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        if (this.hasEnteredCard && !this.pinned) this.scheduleClose(180);
      };
      this.onGlobalMove = e => {
        if (this.isMotionOff() || !this.isOpen) return;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const cardW = Math.min(370, vw - 44);
        const cardH = 478;
        const cx = vw / 2;
        const cy = vh / 2;
        const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(220, cardW)));
        const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(240, cardH)));
        this.targetRx = -ny * 10;
        this.targetRy = nx * 12;
        this.targetPx = nx * 10;
        this.targetPy = ny * 6;
        if (this.sheen) {
          const sx = Math.max(0, Math.min(100, ((e.clientX - (cx - cardW / 2)) / cardW) * 100));
          const sy = Math.max(0, Math.min(100, ((e.clientY - (cy - cardH / 2)) / cardH) * 100));
          this.sheen.style.setProperty('--sheen-x', sx.toFixed(1) + '%');
          this.sheen.style.setProperty('--sheen-y', sy.toFixed(1) + '%');
        }
      };
      this.onResize = () => { this.rect = null; };
      this.onKey = e => { if (e.key === 'Escape' && this.isOpen) this.close(); };
      this.onBackdrop = () => this.close();
      this.onCloseClick = () => this.close();
      this.onJourneyClick = () => this.close();

      this.tick = () => {
        if (!this.isOpen) { this.rafId = null; return; }
        const k = 0.12;
        this.curRx += (this.targetRx - this.curRx) * k;
        this.curRy += (this.targetRy - this.curRy) * k;
        this.curPx += (this.targetPx - this.curPx) * k;
        this.curPy += (this.targetPy - this.curPy) * k;
        // Inner wrap tilts independently — never touches outer mover!
        this.wrap.style.transform = `rotateX(${this.curRx.toFixed(2)}deg) rotateY(${this.curRy.toFixed(2)}deg)`;
        if (this.figure) {
          this.figure.style.transform = `translate3d(calc(-50% + ${this.curPx.toFixed(1)}px), ${this.curPy.toFixed(1)}px, 0)`;
        }
        this.rafId = requestAnimationFrame(this.tick);
      };

      this.wrap.addEventListener('pointerenter', this.onEnterCard);
      this.wrap.addEventListener('pointerleave', this.onLeaveCard);
      this.backdrop.addEventListener('click', this.onBackdrop);
      this.closeBtn.addEventListener('click', this.onCloseClick);
      if (this.journeyLink) this.journeyLink.addEventListener('click', this.onJourneyClick);
      window.addEventListener('resize', this.onResize, { passive: true });
      document.addEventListener('pointermove', this.onGlobalMove, { passive: true });
      document.addEventListener('keydown', this.onKey);
    }

    startLoop() {
      if (!this.rafId && !this.isMotionOff()) {
        this.rafId = requestAnimationFrame(this.tick);
      }
    }

    stopLoop() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    scheduleOpen(trigger, delay = 110) {
      clearTimeout(this.intentTimer);
      clearTimeout(this.hideTimer);
      this.intentTimer = setTimeout(() => this.open(trigger, false), delay);
    }

    cancelIntent() {
      clearTimeout(this.intentTimer);
    }

    syncTheme() {
      const th = document.querySelector('.th');
      const light = th ? !th.classList.contains('dark') : false;
      const palette = th ? (th.getAttribute('data-palette') || 'white-teal') : 'white-teal';
      this.popup.classList.toggle('is-light', light);
      this.popup.classList.toggle('is-dark', !light);
      this.popup.setAttribute('data-palette', palette);
      this.backdrop.classList.toggle('is-light', light);
    }

    updateOrigin(trigger) {
      if (!trigger || !this.mover) return;
      const tr = trigger.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const cardW = Math.min(370, vw - 44);
      const dx = (tr.left + tr.width / 2) - (vw / 2);
      const dy = (tr.top + tr.height / 2) - (vh / 2);
      const scale = Math.max(0.18, Math.min(0.45, tr.width / Math.max(1, cardW)));
      this.mover.style.setProperty('--pop-dx', dx.toFixed(1) + 'px');
      this.mover.style.setProperty('--pop-dy', dy.toFixed(1) + 'px');
      this.mover.style.setProperty('--pop-scale', scale.toFixed(3));
    }

    open(trigger, pinned = false) {
      clearTimeout(this.intentTimer);
      clearTimeout(this.hideTimer);
      this.trigger = trigger || this.trigger;
      this.pinned = Boolean(pinned);
      this.hasEnteredCard = false;
      this.syncTheme();
      if (this.isOpen) return;

      this.curRx = this.curRy = this.targetRx = this.targetRy = 0;
      this.curPx = this.curPy = this.targetPx = this.targetPy = 0;
      this.wrap.style.transform = 'rotateX(0deg) rotateY(0deg)';
      if (this.figure) this.figure.style.transform = 'translate3d(-50%, 0, 0)';
      this.updateOrigin(this.trigger);
      this.rect = null;

      // Single clean class toggle on next paint — ZERO WAAPI vs transition conflict!
      requestAnimationFrame(() => {
        this.isOpen = true;
        document.body.classList.add('portrait-open');
        this.backdrop.classList.add('is-open');
        this.popup.classList.add('is-open');
        this.popup.setAttribute('aria-hidden', 'false');
        this.startLoop();
      });
    }

    scheduleClose(delay = 180) {
      clearTimeout(this.hideTimer);
      this.hideTimer = setTimeout(() => this.close(), delay);
    }

    close() {
      clearTimeout(this.intentTimer);
      clearTimeout(this.hideTimer);
      this.stopLoop();
      if (!this.isOpen) return;
      this.isOpen = false;
      this.hasEnteredCard = false;
      this.pinned = false;
      this.updateOrigin(this.trigger);
      this.wrap.style.transform = 'rotateX(0deg) rotateY(0deg)';
      if (this.figure) this.figure.style.transform = 'translate3d(-50%, 0, 0)';
      document.body.classList.remove('portrait-open');
      this.backdrop.classList.remove('is-open');
      this.popup.classList.remove('is-open');
      this.popup.setAttribute('aria-hidden', 'true');
    }

    destroy() {
      clearTimeout(this.intentTimer);
      clearTimeout(this.hideTimer);
      this.stopLoop();
      document.body.classList.remove('portrait-open');
      this.wrap.removeEventListener('pointerenter', this.onEnterCard);
      this.wrap.removeEventListener('pointerleave', this.onLeaveCard);
      this.backdrop.removeEventListener('click', this.onBackdrop);
      this.closeBtn.removeEventListener('click', this.onCloseClick);
      if (this.journeyLink) this.journeyLink.removeEventListener('click', this.onJourneyClick);
      window.removeEventListener('resize', this.onResize);
      document.removeEventListener('pointermove', this.onGlobalMove);
      document.removeEventListener('keydown', this.onKey);
    }
  }

  window.PortfolioExperience = { projects, animateReel, ProjectInspector, ProjectPeek, PortraitPopup };
})();
