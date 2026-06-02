/* ══════════════════════════════════════════════════════════
   Paul Andrew Esplana — CV Website Scripts
══════════════════════════════════════════════════════════ */

/* ── NAVBAR: scroll state ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  });
});

/* ── SMOOTH ACTIVE NAV LINK ── */
const sections = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      allNavLinks.forEach(l => l.classList.remove('active'));
      const target = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (target) target.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => observer.observe(s));

/* ── SCROLL REVEAL ── */
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = getComputedStyle(el).getPropertyValue('--delay') || '0s';
      el.style.transitionDelay = delay;
      el.classList.add('visible');
      revealObserver.unobserve(el);
    }
  });
}, { rootMargin: '0px 0px -80px 0px', threshold: 0.1 });
revealElements.forEach(el => revealObserver.observe(el));

/* ── COUNT-UP ANIMATION ── */
function animateCount(el, target, suffix) {
  const duration = 1800;
  const start = performance.now();
  const step = (now) => {
    const elapsed = Math.min((now - start) / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - elapsed, 3);
    const current = Math.floor(eased * target);
    el.textContent = current;
    if (elapsed < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const statCards = document.querySelectorAll('.stat-card[data-count]');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const card = entry.target;
      const target = parseInt(card.dataset.count);
      const countEl = card.querySelector('.count-up');
      if (countEl && !card.dataset.animated) {
        card.dataset.animated = 'true';
        animateCount(countEl, target);
      }
      statsObserver.unobserve(card);
    }
  });
}, { threshold: 0.4 });
statCards.forEach(c => statsObserver.observe(c));

/* ── CURSOR GLOW ── */
const cursor = document.createElement('div');
cursor.className = 'cursor-glow';
cursor.style.cssText = `
  position:fixed;pointer-events:none;z-index:9999;
  width:300px;height:300px;border-radius:50%;
  background:radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%);
  transform:translate(-50%,-50%);
  transition:opacity 0.3s ease;
  will-change:transform;
`;
document.body.appendChild(cursor);

let mouseX = 0, mouseY = 0;
let curX = 0, curY = 0;
document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
}, { passive: true });

function animateCursor() {
  curX += (mouseX - curX) * 0.08;
  curY += (mouseY - curY) * 0.08;
  cursor.style.left = curX + 'px';
  cursor.style.top  = curY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

/* ── PARALLAX HERO ORBS ── */
const orb1 = document.querySelector('.hero-orb-1');
const orb2 = document.querySelector('.hero-orb-2');
window.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  if (orb1) orb1.style.transform = `translate(${x}px, ${y}px)`;
  if (orb2) orb2.style.transform = `translate(${-x * 0.5}px, ${-y * 0.5}px)`;
}, { passive: true });

/* ── ACTIVE NAV STYLE ── */
const styleTag = document.createElement('style');
styleTag.textContent = `.nav-link.active { color: var(--text-primary) !important; }
.nav-link.active::after { transform: scaleX(1) !important; }
.hamburger.active span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
.hamburger.active span:nth-child(2) { opacity: 0; }
.hamburger.active span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }`;
document.head.appendChild(styleTag);

/* ── TIMELINE CARD HOVER SHIMMER ── */
document.querySelectorAll('.timeline-card, .pillar-card, .expertise-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', `${x}%`);
    card.style.setProperty('--my', `${y}%`);
  });
});
