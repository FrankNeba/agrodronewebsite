// ===== Mobile nav toggle =====
const navBurger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');
navBurger.addEventListener('click', () => {
  navLinks.classList.toggle('is-open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('is-open'));
});

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

// ===== FAQ accordion =====
document.querySelectorAll('.faq__item').forEach(item => {
  const q = item.querySelector('.faq__q');
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');
    document.querySelectorAll('.faq__item').forEach(other => {
      other.classList.remove('is-open');
      other.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('is-open');
      q.setAttribute('aria-expanded', 'true');
    }
  });
});

// ===== Hero HUD clock (mission-timer feel) =====
const hudClock = document.getElementById('hudClock');
if (hudClock) {
  let seconds = 4 * 60 + 12;
  setInterval(() => {
    seconds += 1;
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    hudClock.textContent = `${m}:${s}`;
  }, 1000);
}

// ===== CTA form (static demo — no backend) =====
const ctaForm = document.getElementById('ctaForm');
const ctaNote = document.getElementById('ctaNote');
if (ctaForm) {
  ctaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    ctaNote.textContent = 'Thanks — a member of the team will reach out shortly.';
    ctaForm.reset();
  });
}

// ===== Footer year =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== Sticky nav shadow on scroll =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 8) {
    nav.style.boxShadow = '0 8px 24px -18px rgba(22,40,28,.35)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// ===== Demo Video Click-to-Play =====
const demoPlayer = document.getElementById('demoPlayer');
const demoVideo = document.getElementById('demoVideo');
const demoOverlay = document.getElementById('demoOverlay');
const demoStatus = document.getElementById('demoStatus');

if (demoVideo && demoOverlay && demoPlayer) {
  function startDemoVideo() {
    if (demoVideo.paused) {
      demoVideo.play().then(() => {
        demoPlayer.classList.add('is-playing');
        demoVideo.controls = true;
        if (demoStatus) demoStatus.textContent = 'PLAYING DEMO';
      }).catch(err => {
        console.error('Error playing demo video:', err);
      });
    }
  }

  demoOverlay.addEventListener('click', startDemoVideo);

  demoVideo.addEventListener('play', () => {
    demoPlayer.classList.add('is-playing');
    demoVideo.controls = true;
    if (demoStatus) demoStatus.textContent = 'PLAYING DEMO';
  });

  demoVideo.addEventListener('pause', () => {
    if (demoVideo.ended) {
      demoPlayer.classList.remove('is-playing');
      demoVideo.controls = false;
      if (demoStatus) demoStatus.textContent = 'REPLAY DEMO';
    } else {
      if (demoStatus) demoStatus.textContent = 'PAUSED';
    }
  });

  demoVideo.addEventListener('ended', () => {
    demoPlayer.classList.remove('is-playing');
    demoVideo.controls = false;
    if (demoStatus) demoStatus.textContent = 'DEMO FINISHED — CLICK TO REPLAY';
  });
}

