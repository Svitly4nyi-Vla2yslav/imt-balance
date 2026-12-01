import { useEffect } from 'react';

const addToken = (element: Element, token: string) => {
  const tokens = new Set((element.getAttribute('data-ui') ?? '').split(/\s+/).filter(Boolean));
  tokens.add(token);
  element.setAttribute('data-ui', [...tokens].join(' '));
};

const removeToken = (element: Element, token: string) => {
  const tokens = (element.getAttribute('data-ui') ?? '').split(/\s+/).filter((item) => item && item !== token);
  element.setAttribute('data-ui', tokens.join(' '));
};

export function useSiteBehaviour() {
  useEffect(() => {
    const root = document.documentElement;
    addToken(root, 'js');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(element: HTMLElement, event: K, handler: (event: HTMLElementEventMap[K]) => void) => {
      element.addEventListener(event, handler);
      cleanups.push(() => element.removeEventListener(event, handler));
    };

    const menuButton = document.querySelector<HTMLElement>('[data-ui~="menu-toggle"]');
    const nav = document.getElementById('main-nav');
    if (menuButton && nav) {
      on(menuButton, 'click', () => {
        const open = menuButton.getAttribute('aria-expanded') !== 'true';
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
        open ? addToken(nav, 'is-open') : removeToken(nav, 'is-open');
      });
      nav.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => on(link, 'click', () => {
        removeToken(nav, 'is-open');
        menuButton.setAttribute('aria-expanded', 'false');
      }));
    }

    const hero = document.querySelector('[data-ui~="hero"]');
    if (hero && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        entry.isIntersecting ? removeToken(document.body, 'scrolled-past-hero') : addToken(document.body, 'scrolled-past-hero');
      }, { threshold: 0.12 });
      observer.observe(hero);
      cleanups.push(() => observer.disconnect());
    }

    const reveals = document.querySelectorAll('[data-ui~="reveal"]');
    if ('IntersectionObserver' in window && !reducedMotion) {
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          addToken(entry.target, 'is-visible');
          observer.unobserve(entry.target);
        }
      }), { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
      reveals.forEach((item) => observer.observe(item));
      cleanups.push(() => observer.disconnect());
    } else reveals.forEach((item) => addToken(item, 'is-visible'));

    const track = document.getElementById('gallery-track');
    const slides = track ? [...track.querySelectorAll<HTMLElement>('[data-ui~="gallery-item"]')] : [];
    const dots = [...document.querySelectorAll<HTMLElement>('[data-ui~="gallery-dots"] span')];
    let galleryTimer = 0;
    let pauseUntil = 0;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let scrollStart = 0;
    const activeSlide = () => {
      if (!track) return 0;
      const center = track.scrollLeft + track.clientWidth / 2;
      return slides.reduce((best, slide, index) => {
        const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
        return distance < best.distance ? { index, distance } : best;
      }, { index: 0, distance: Infinity }).index;
    };
    const updateDots = () => dots.forEach((dot, index) => index === activeSlide() ? addToken(dot, 'is-active') : removeToken(dot, 'is-active'));
    const goToSlide = (index: number) => {
      if (!track || !slides.length) return;
      const target = slides[(index + slides.length) % slides.length];
      track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: reducedMotion ? 'auto' : 'smooth' });
      updateDots();
    };
    if (track && slides.length) {
      on(track, 'scroll', () => { updateDots(); pauseUntil = Date.now() + 9000; });
      on(track, 'pointerdown', (event) => {
        pauseUntil = Date.now() + 9000;
        if (event.pointerType !== 'mouse') return;
        dragging = true; moved = false; startX = event.clientX; scrollStart = track.scrollLeft;
        addToken(track, 'is-dragging'); track.setPointerCapture(event.pointerId);
      });
      on(track, 'pointermove', (event) => {
        if (!dragging) return;
        const distance = event.clientX - startX;
        moved ||= Math.abs(distance) > 5;
        track.scrollLeft = scrollStart - distance;
      });
      const endDrag = () => { dragging = false; removeToken(track, 'is-dragging'); window.setTimeout(() => { moved = false; }); };
      on(track, 'pointerup', endDrag);
      on(track, 'pointercancel', endDrag);
      on(track, 'keydown', (event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault(); goToSlide(activeSlide() + (event.key === 'ArrowRight' ? 1 : -1));
        }
      });
      if (!reducedMotion && slides.length > 1) galleryTimer = window.setInterval(() => {
        if (Date.now() >= pauseUntil && !document.hidden) goToSlide(activeSlide() + 1);
      }, 5600);
    }
    const prev = document.querySelector<HTMLElement>('[data-gallery-prev]');
    const next = document.querySelector<HTMLElement>('[data-gallery-next]');
    if (prev) on(prev, 'click', () => goToSlide(activeSlide() - 1));
    if (next) on(next, 'click', () => goToSlide(activeSlide() + 1));

    const lightbox = document.getElementById('lightbox') as HTMLDialogElement | null;
    const lightboxImage = document.getElementById('lightbox-image') as HTMLImageElement | null;
    slides.forEach((slide) => on(slide, 'click', () => {
      if (moved || !lightbox || !lightboxImage) return;
      lightboxImage.src = slide.dataset.full ?? '';
      lightboxImage.alt = slide.querySelector('img')?.alt ?? '';
      lightbox.showModal();
    }));
    const close = document.querySelector<HTMLElement>('[data-ui~="lightbox-close"]');
    if (close && lightbox) on(close, 'click', () => lightbox.close());

    const dateInput = document.getElementById('visit-date') as HTMLInputElement | null;
    if (dateInput) dateInput.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    document.querySelectorAll<HTMLElement>('[data-select-service]').forEach((link) => on(link, 'click', () => {
      const service = document.getElementById('service') as HTMLSelectElement | null;
      if (service) service.value = link.dataset.selectService ?? '';
    }));
    const form = document.getElementById('booking-form') as HTMLFormElement | null;
    if (form) on(form, 'submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const message = ['Terminanfrage — IMT Balance', `Massage: ${data.get('service')}`, `Wunschdatum: ${data.get('date')}`, `Wunschzeit: ${data.get('time')}`, `Name: ${data.get('name')}`, `Telefon: ${data.get('phone')}`, data.get('message') ? `Nachricht: ${data.get('message')}` : ''].filter(Boolean).join('\n');
      const shareUrl = new URL('https://t.me/share/url');
      shareUrl.searchParams.set('url', window.location.href.split('#')[0]);
      shareUrl.searchParams.set('text', message);
      const status = document.getElementById('form-status');
      if (status) status.textContent = 'Telegram wird geöffnet. Prüfe deine vorbereitete Anfrage und wähle den Empfänger aus.';
      window.open(shareUrl.toString(), '_blank', 'noopener,noreferrer');
    });

    const soundButton = document.getElementById('sound-toggle');
    const audio = document.getElementById('ambient-audio') as HTMLAudioElement | null;
    const soundLabel = document.getElementById('sound-label');
    let fadeTimer = 0;
    if (soundButton && audio && soundLabel) on(soundButton, 'click', async () => {
      window.clearInterval(fadeTimer);
      if (soundButton.getAttribute('aria-pressed') === 'true') {
        audio.pause(); audio.currentTime = 0; soundButton.setAttribute('aria-pressed', 'false'); soundLabel.textContent = 'Musik einschalten'; return;
      }
      try {
        audio.volume = 0; await audio.play(); soundButton.setAttribute('aria-pressed', 'true'); soundLabel.textContent = 'Musik ausschalten';
        fadeTimer = window.setInterval(() => { audio.volume = Math.min(0.12, audio.volume + 0.006); if (audio.volume >= 0.12) window.clearInterval(fadeTimer); }, 220);
      } catch { soundLabel.textContent = 'Tippe erneut für Musik'; soundButton.setAttribute('aria-pressed', 'false'); }
    });

    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
    return () => { cleanups.forEach((cleanup) => cleanup()); window.clearInterval(galleryTimer); window.clearInterval(fadeTimer); removeToken(root, 'js'); };
  }, []);
}
