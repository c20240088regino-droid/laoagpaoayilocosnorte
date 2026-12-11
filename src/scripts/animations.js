import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('heritage-theme', dark ? 'dark' : 'light');
  });
});

const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('#mobile-menu');
menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileMenu?.classList.toggle('hidden', !open);
});

const header = document.querySelector('[data-header]');
window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 100);
}, { passive: true });

if (!reduceMotion) {
  gsap.to('.scrub-progress', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { scrub: true, start: 'top top', end: 'bottom bottom' },
  });

  const path = window.location.pathname;
  if (path === '/' || path === '') {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.hero-copy .eyebrow', { y: 24, opacity: 0, duration: .7 })
      .from('.hero-copy h1', { y: 36, opacity: 0, duration: 1 }, '-=.45')
      .from('.hero-copy p', { y: 22, opacity: 0, duration: .7 }, '-=.55')
      .from('.hero-copy a', { y: 18, opacity: 0, duration: .6 }, '-=.45');
  } else {
    gsap.from('.page-banner .reveal', {
      y: 26,
      opacity: 0,
      duration: .8,
      stagger: .12,
      ease: 'power3.out',
    });
  }

  gsap.utils.toArray('.reveal').filter((element) => !element.closest('.page-banner')).forEach((element) => {
    gsap.from(element, {
      y: 38,
      opacity: 0,
      duration: .85,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 88%',
        once: true,
      },
    });
  });
}
