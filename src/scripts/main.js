import '../styles/main.scss';
import '../styles/section-fixes.scss';
import reviews from '../data/reviews.json';

const COOKIE_CONSENT_KEY = 'bahar-hancer-cookie-consent-v1';
const GTM_ID = 'GTM-5LDR45XR';

const loadTagManager = () => {
  if (document.querySelector(`script[data-gtm="${GTM_ID}"]`)) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const script = document.createElement('script');
  script.async = true;
  script.dataset.gtm = GTM_ID;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.append(script);
};

const cookieBanner = document.createElement('section');
cookieBanner.className = 'cookie-banner';
cookieBanner.setAttribute('role', 'dialog');
cookieBanner.setAttribute('aria-modal', 'false');
cookieBanner.setAttribute('aria-labelledby', 'cookie-title');
cookieBanner.hidden = true;
cookieBanner.innerHTML = `
  <strong id="cookie-title">Çerez tercihiniz</strong>
  <p>Siteyi çalıştırmak için zorunlu teknolojileri kullanıyoruz. Ölçüm ve reklam teknolojileri yalnızca izin verirseniz etkinleşir. <a href="/cerez-politikasi/">Ayrıntıları inceleyin</a>.</p>
  <div class="cookie-actions">
    <button type="button" data-cookie-choice="rejected">Reddet</button>
    <button type="button" class="accept-cookies" data-cookie-choice="accepted">İzin ver</button>
  </div>`;
document.body.append(cookieBanner);

const savedCookieConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
if (savedCookieConsent === 'accepted') loadTagManager();
if (!savedCookieConsent) cookieBanner.hidden = false;

cookieBanner.addEventListener('click', (event) => {
  const choiceButton = event.target.closest('[data-cookie-choice]');
  if (!choiceButton) return;
  const choice = choiceButton.dataset.cookieChoice;
  localStorage.setItem(COOKIE_CONSENT_KEY, choice);
  cookieBanner.hidden = true;
  if (choice === 'accepted') loadTagManager();
});

document.querySelectorAll('[data-open-cookie-settings]').forEach((control) => {
  control.addEventListener('click', (event) => {
    event.preventDefault();
    cookieBanner.hidden = false;
    cookieBanner.querySelector('[data-cookie-choice]')?.focus();
  });
});

document.querySelectorAll('footer .footer-links').forEach((links) => {
  if (links.querySelector('a[href="/gizlilik-politikasi/"]')) return;
  links.insertAdjacentHTML('beforeend', '<a href="/gizlilik-politikasi/">Gizlilik &amp; KVKK</a><a href="/kullanim-kosullari/">Kullanım Koşulları</a>');
});

const observer = new IntersectionObserver((entries) => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add('in-view');
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const counterObserver = new IntersectionObserver((entries) => entries.forEach(entry => {
  if (!entry.isIntersecting || entry.target.dataset.done) return;
  entry.target.dataset.done = 'true';
  const target = Number(entry.target.dataset.count);
  const startedAt = performance.now();
  const tick = (now) => {
    const progress = Math.min((now - startedAt) / 1000, 1);
    entry.target.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

const reviewTrack = document.querySelector('#review-track');
const reviewDots = document.querySelector('#review-dots');
if (reviewTrack && reviewDots) {
  let active = 0;
  let timer;
  const getReview = (index) => reviews[(index + reviews.length) % reviews.length];
  const card = (review, featured) => `<article class="review-card${featured ? ' is-featured' : ''}"><div class="stars" aria-label="5 üzerinden 5 yıldız">★★★★★</div><blockquote>“${review.text}”</blockquote><div class="reviewer"><b>${review.name}</b><span>Google’da · ${review.date}</span></div></article>`;
  const slide = (center) => `<div class="review-slide">${[card(getReview(center - 1)), card(getReview(center), true), card(getReview(center + 1))].join('')}</div>`;
  const render = () => {
    reviewTrack.innerHTML = `${slide(active)}${slide(active + 1)}`;
    reviewDots.querySelectorAll('button').forEach(dot => dot.classList.toggle('is-active', Number(dot.dataset.index) === active));
  };
  reviewDots.innerHTML = reviews.map((_, index) => `<button type="button" aria-label="${index + 1}. yorumu göster" class="${index === 0 ? 'is-active' : ''}" data-index="${index}"></button>`).join('');
  const setActive = (index, animate = true) => {
    active = (index + reviews.length) % reviews.length;
    if (!animate) { render(); return; }
    reviewTrack.classList.add('is-sliding');
    window.setTimeout(() => { render(); reviewTrack.classList.remove('is-sliding'); }, 620);
  };
  const start = () => { clearInterval(timer); timer = setInterval(() => setActive(active + 1), 3200); };
  reviewDots.addEventListener('click', event => { const dot = event.target.closest('button'); if (dot) { setActive(Number(dot.dataset.index), false); start(); } });
  reviewTrack.addEventListener('mouseenter', () => clearInterval(timer));
  reviewTrack.addEventListener('mouseleave', start);
  reviewTrack.addEventListener('focusin', () => clearInterval(timer));
  reviewTrack.addEventListener('focusout', start);
  render();
  start();
}

const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 30));
}

const menuButton = document.querySelector('.menu-button');
const primaryNavigation = document.querySelector('#primary-navigation');

if (header && menuButton && primaryNavigation) {
  const mobileQuery = window.matchMedia('(max-width: 800px)');

  const setMenuState = (isOpen, returnFocus = false) => {
    header.classList.toggle('menu-open', isOpen);
    document.body.classList.toggle('mobile-menu-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Menüyü kapat' : 'Menüyü aç');

    if (isOpen) {
      primaryNavigation.querySelector('a')?.focus();
    } else if (returnFocus) {
      menuButton.focus();
    }
  };

  menuButton.addEventListener('click', () => {
    setMenuState(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  primaryNavigation.addEventListener('click', event => {
    if (event.target.closest('a')) setMenuState(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuState(false, true);
    }
  });

  mobileQuery.addEventListener('change', event => {
    if (!event.matches) setMenuState(false);
  });
}

const ambientVideos = document.querySelectorAll('[data-ambient-video]');
if (ambientVideos.length) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visibleVideos = new Set();

  const syncVideo = (video) => {
    if (reducedMotion.matches || !visibleVideos.has(video)) {
      video.pause();
      return;
    }

    video.play().catch(() => {
      // The poster remains visible when a browser blocks inline playback.
    });
  };

  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleVideos.add(entry.target);
      else visibleVideos.delete(entry.target);
      syncVideo(entry.target);
    });
  }, { threshold: 0.35 });

  ambientVideos.forEach((video) => videoObserver.observe(video));
  reducedMotion.addEventListener('change', () => ambientVideos.forEach(syncVideo));
}
