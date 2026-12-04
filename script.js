/* ═══════════════════════════════
   NAVBAR — scroll state
═══════════════════════════════ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

/* ═══════════════════════════════
   MOBILE NAV TOGGLE
═══════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ═══════════════════════════════
   ACTIVE NAV ON SCROLL
═══════════════════════════════ */
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current && !a.classList.contains('nav-cta')) {
      a.style.color = 'var(--gold)';
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ═══════════════════════════════
   RADIAL DIAL ANIMATION
   Circumference of r=18 circle = 2π×18 ≈ 113.1
═══════════════════════════════ */
const circumference = 2 * Math.PI * 18; // ≈ 113.1

const dialArcs = document.querySelectorAll('.sd-arc');

const dialObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const arc  = entry.target;
      const card = arc.closest('.sd-card');
      const pct  = parseInt(card.querySelector('.sd-num').textContent, 10);
      const dash = (pct / 100) * circumference;
      // Animate via CSS transition — set after a short frame delay so transition fires
      requestAnimationFrame(() => {
        arc.style.strokeDasharray = `${dash} ${circumference}`;
      });
      dialObserver.unobserve(arc);
    }
  });
}, { threshold: 0.3 });

dialArcs.forEach(arc => {
  arc.style.strokeDasharray = `0 ${circumference}`;
  dialObserver.observe(arc);
});

/* ═══════════════════════════════
   COUNTER ANIMATION
═══════════════════════════════ */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const start  = parseInt(el.textContent, 10) || 0;
  const dur    = target > 100 ? 1800 : 1000;
  const step = (timestamp) => {
    if (!step.startTime) step.startTime = timestamp;
    const progress = Math.min((timestamp - step.startTime) / dur, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(start + (target - start) * ease);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statNums = document.querySelectorAll('.stat-num[data-target]');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => counterObserver.observe(el));

/* ═══════════════════════════════
   SCROLL REVEAL
═══════════════════════════════ */
const revealTargets = document.querySelectorAll(
  '.pcard, .sc-item, .sd-card, .et-card, .qs-card, .ca-pathway, .as-card, .ach-featured, .stat-card, .contact-card-big, .cl-item'
);

revealTargets.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = (i % 4) * 0.08 + 's';
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(el => revealObserver.observe(el));
