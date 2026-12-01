(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('#year').textContent = new Date().getFullYear();
  const menuButton = $('.menu-toggle');
  const nav = $('#main-nav');
  const mobileBooking = $('.mobile-booking');\n  if (mobileBooking && 'IntersectionObserver' in window) {\n    const heroBookingObserver = new IntersectionObserver(([entry]) => {\n      document.body.classList.toggle('scrolled-past-hero', !entry.isIntersecting);\n    }, {threshold: 0.12});\n    heroBookingObserver.observe($('.hero'));\n  }\n  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    nav.classList.toggle('is-open', open);
  });
  $$('#main-nav a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Menü öffnen');
  }));

  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));

  const track = $('#gallery-track');
  const slides = $$('.gallery-item', track);
  const dots = $$('.gallery-dots span');
  let galleryTimer;
  let dragging = false;
  let startX = 0;
  let scrollStart = 0;
  let moved = false;
  let pauseUntil = 0;
  const activeSlide = () => {
    const center = track.scrollLeft + track.clientWidth / 2;
    return slides.reduce((best, slide, index) => {
      const midpoint = slide.offsetLeft + slide.offsetWidth / 2;
      return Math.abs(midpoint - center) < best.distance ? {index, distance: Math.abs(midpoint - center)} : best;
    }, {index: 0, distance: Infinity}).index;
  };
  const updateDots = () => {
    const index = activeSlide();
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
  };
  const goToSlide = index => {
    const bounded = (index + slides.length) % slides.length;
    track.scrollTo({left: slides[bounded].offsetLeft - track.offsetLeft, behavior: reducedMotion ? 'auto' : 'smooth'});
    updateDots();
  };
  const stopAuto = (duration = 9000) => { pauseUntil = Date.now() + duration; };
  const startAuto = () => {
    if (reducedMotion || slides.length < 2) return;
    clearInterval(galleryTimer);
    galleryTimer = setInterval(() => {
      if (Date.now() < pauseUntil || document.hidden) return;
      goToSlide(activeSlide() + 1);
    }, 5600);
  };
  track.addEventListener('scroll', () => { updateDots(); stopAuto(); }, {passive: true});
  track.addEventListener('mouseenter', () => stopAuto(12000));
  track.addEventListener('focusin', () => stopAuto(12000));
  track.addEventListener('pointerdown', event => {
    stopAuto();
    if (event.pointerType !== 'mouse') return;
    dragging = true; moved = false; startX = event.clientX; scrollStart = track.scrollLeft;
    track.classList.add('is-dragging'); track.setPointerCapture(event.pointerId);
  });
  track.addEventListener('pointermove', event => {
    if (!dragging) return;
    const distance = event.clientX - startX;
    if (Math.abs(distance) > 5) moved = true;
    track.scrollLeft = scrollStart - distance;
  });
  const endDrag = () => { dragging = false; track.classList.remove('is-dragging'); if (moved) setTimeout(() => { moved = false; }, 0); };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  track.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); goToSlide(activeSlide() + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); goToSlide(activeSlide() - 1); }
  });
  $('[data-gallery-prev]').addEventListener('click', () => goToSlide(activeSlide() - 1));
  $('[data-gallery-next]').addEventListener('click', () => goToSlide(activeSlide() + 1));
  startAuto();

  const lightbox = $('#lightbox');
  const lightboxImage = $('#lightbox-image');
  slides.forEach(slide => slide.addEventListener('click', () => {
    if (moved) return;
    lightboxImage.src = slide.dataset.full;
    lightboxImage.alt = $('img', slide).alt;
    lightbox.showModal();
  }));
  $('.lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('close', () => { lightboxImage.src = ''; });

  const dateInput = $('#visit-date');
  dateInput.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $$('[data-select-service]').forEach(link => link.addEventListener('click', () => {
    $('#service').value = link.dataset.selectService;
  }));
  $('#booking-form').addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      'Terminanfrage — IMT Balance',
      `Massage: ${data.get('service')}`,
      `Wunschdatum: ${data.get('date')}`,
      `Wunschzeit: ${data.get('time')}`,
      `Name: ${data.get('name')}`,
      `Telefon: ${data.get('phone')}`,
      data.get('message') ? `Nachricht: ${data.get('message')}` : ''
    ].filter(Boolean).join('\n');
    const shareUrl = new URL('https://t.me/share/url');
    shareUrl.searchParams.set('url', window.location.href.split('#')[0]);
    shareUrl.searchParams.set('text', message);
    $('#form-status').textContent = 'Telegram wird geöffnet. Prüfe deine vorbereitete Anfrage und wähle den Empfänger aus.';
    window.open(shareUrl.toString(), '_blank', 'noopener,noreferrer');
  });

  const soundButton = $('#sound-toggle');
  const audio = $('#ambient-audio');
  const soundLabel = $('#sound-label');
  let fadeTimer;
  soundButton.addEventListener('click', async () => {
    const active = soundButton.getAttribute('aria-pressed') === 'true';
    clearInterval(fadeTimer);
    if (active) {
      audio.pause(); audio.currentTime = 0;
      soundButton.setAttribute('aria-pressed', 'false');
      soundLabel.textContent = 'Musik einschalten';
      return;
    }
    try {
      audio.volume = 0;
      await audio.play();
      soundButton.setAttribute('aria-pressed', 'true');
      soundLabel.textContent = 'Musik ausschalten';
      window.setTimeout(() => {
        if (soundButton.getAttribute('aria-pressed') !== 'true') return;
        let level = 0;
        fadeTimer = window.setInterval(() => {
          level = Math.min(.12, level + .006);
          audio.volume = level;
          if (level >= .12) clearInterval(fadeTimer);
        }, 220);
      }, 3500);
    } catch {
      soundLabel.textContent = 'Tippe erneut für Musik';
      soundButton.setAttribute('aria-pressed', 'false');
    }
  });
})();
