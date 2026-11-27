// Запись: настоящая онлайн-запись студии (YCLIENTS внутри Яндекс Карт).
// Когда студия даст прямую ссылку на виджет YCLIENTS — заменить здесь.
const BOOKING_URL = 'https://yandex.ru/maps/org/lookme/66752518356/?booking%5Bpage%5D=menu&booking%5Bpermalink%5D=66752518356';

document.querySelectorAll('.js-book').forEach((a) => {
  a.href = BOOKING_URL;
  a.target = '_blank';
  a.rel = 'noopener';
});

// Появление блоков по мере прокрутки; шаг 50 мс внутри группы.
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.works__grid, .reviews__list, .prices__list, .studio__tags').forEach((group) => {
  [...group.children].forEach((el, i) => { el.style.setProperty('--d', `${i * 50}ms`); });
});
document.querySelectorAll('.rise').forEach((el) => {
  if (el.closest('.top, .hero')) return;
  io.observe(el);
});

// Шапка и первый экран появляются сразу.
requestAnimationFrame(() => {
  document.querySelectorAll('.top .rise, .hero .rise').forEach((el) => el.classList.add('is-in'));
});

// Шапка получает фон, когда фото первого экрана уходит.
const header = document.querySelector('.top');
const onScroll = () => header.classList.toggle('is-solid', window.scrollY > window.innerHeight * 0.6);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Cookie: показываем один раз, согласие запоминаем.
const cookie = document.querySelector('.cookie');
let agreed = false;
try { agreed = localStorage.getItem('lookme-cookie') === '1'; } catch (e) { /* приватный режим */ }
// Яндекс Метрика. shortcut: только для демо грузится без согласия; на боевом сайте вызывать loadMetrika() после «Принять» (152-ФЗ)
const loadMetrika = () => {
  if (window.ym) return;
  window.ym = function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = Date.now();
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://mc.yandex.ru/metrika/tag.js?id=114722117';
  document.head.appendChild(s);
  window.ym(114722117, 'init', { ssr: true, webvisor: true, clickmap: true, ecommerce: 'dataLayer', referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true });
};
loadMetrika();
// Баннер появляется после первого экрана, чтобы не закрывать кнопку записи.
const showCookie = () => {
  if (agreed || window.scrollY < window.innerHeight * 0.8) return;
  cookie.hidden = false;
  window.removeEventListener('scroll', showCookie);
};
window.addEventListener('scroll', showCookie, { passive: true });
cookie.querySelector('.cookie__ok').addEventListener('click', () => {
  cookie.hidden = true;
  agreed = true;
  try { localStorage.setItem('lookme-cookie', '1'); } catch (e) { /* приватный режим */ }
});
