/* ===================================================
   Ô-Chocolat — Main JavaScript
   =================================================== */

/* === LOADER === */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.body.style.overflow = '';
  }, 1900);
});
document.body.style.overflow = 'hidden';

/* === NAVBAR SCROLL === */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.querySelector('.back-top').classList.toggle('visible', window.scrollY > 400);
});

/* === MOBILE MENU === */
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});
document.querySelector('.mobile-menu-close').addEventListener('click', () => {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('open');
});
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

/* === SMOOTH SCROLL === */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});

/* === BACK TO TOP === */
document.querySelector('.back-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* === INTERSECTION OBSERVER — REVEAL === */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* Staggered children */
document.querySelectorAll('[data-stagger]').forEach(parent => {
  Array.from(parent.children).forEach((child, i) => {
    child.style.transitionDelay = `${i * 0.1}s`;
    child.classList.add('reveal');
    revealObserver.observe(child);
  });
});

/* === PRODUCT TABS === */
const tabs = document.querySelectorAll('.tab-btn');
const cards = document.querySelectorAll('.product-card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    cards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.style.display = show ? '' : 'none';
      if (show) {
        card.style.animation = 'none';
        requestAnimationFrame(() => {
          card.style.animation = 'fadeInUp .5s ease both';
        });
      }
    });
  });
});

/* === TESTIMONIALS CAROUSEL === */
const track = document.querySelector('.testimonials-track');
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.carousel-dot');
let current = 0;
let autoplay;

function goToSlide(n) {
  current = (n + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
}

document.querySelector('.carousel-prev').addEventListener('click', () => { goToSlide(current - 1); resetAutoplay(); });
document.querySelector('.carousel-next').addEventListener('click', () => { goToSlide(current + 1); resetAutoplay(); });
dots.forEach((dot, i) => dot.addEventListener('click', () => { goToSlide(i); resetAutoplay(); }));

function startAutoplay() { autoplay = setInterval(() => goToSlide(current + 1), 5000); }
function resetAutoplay() { clearInterval(autoplay); startAutoplay(); }
startAutoplay();

/* Touch swipe */
let startX = 0;
track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; });
track.addEventListener('touchend', e => {
  const diff = startX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) { goToSlide(diff > 0 ? current + 1 : current - 1); resetAutoplay(); }
});

/* === VIDEO MODAL === */
const videoModal = document.querySelector('.video-modal');
const modalVideo = document.querySelector('.modal-video');

document.querySelectorAll('.video-item').forEach(item => {
  item.addEventListener('click', () => {
    const src = item.dataset.src;
    if (src) {
      modalVideo.src = src;
      videoModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    } else {
      showToast('Vidéo disponible bientôt — ajoutez vos fichiers vidéo !');
    }
  });
});

document.querySelector('.modal-close').addEventListener('click', closeModal);
videoModal.addEventListener('click', e => { if (e.target === videoModal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function closeModal() {
  videoModal.classList.remove('open');
  modalVideo.src = '';
  document.body.style.overflow = '';
}

/* === CONTACT FORM === */
const form = document.querySelector('.contact-form form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const original = btn.textContent;
    btn.textContent = 'Envoi en cours…';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✓ Message envoyé !';
      btn.style.background = '#25a244';
      showToast('Votre message a été envoyé avec succès !');
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 3000);
    }, 1500);
  });
}

/* === COUNTER ANIMATION === */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString('fr-FR') + (el.dataset.suffix || '');
  }, 16);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

/* === TOAST === */
function showToast(msg) {
  const toast = document.querySelector('.toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

/* === PARTICLES (lightweight) === */
function initParticles() {
  const container = document.querySelector('.particles-container');
  if (!container) return;
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position:absolute;
      width:${Math.random()*4+2}px;
      height:${Math.random()*4+2}px;
      background:rgba(196,150,42,${Math.random()*.35+.05});
      border-radius:50%;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      animation: floatParticle ${Math.random()*8+6}s ${Math.random()*4}s ease-in-out infinite alternate;
    `;
    container.appendChild(p);
  }
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatParticle {
      from { transform: translate(0,0) scale(1); opacity:.4; }
      to   { transform: translate(${Math.random()>0.5?'':'-'}${Math.random()*30+10}px, ${Math.random()>0.5?'':'-'}${Math.random()*40+15}px) scale(${Math.random()*.5+0.8}); opacity:.8; }
    }
  `;
  document.head.appendChild(style);
}
initParticles();

/* === ACTIVE NAV HIGHLIGHT === */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active-nav', link.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

/* === WHATSAPP LINK === */
const WA_NUMBER = '212600674549';
const WA_MSG = encodeURIComponent('Bonjour Ô-Chocolat ! Je souhaite passer une commande. 🍫');
document.querySelectorAll('.wa-link').forEach(el => {
  el.href = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;
});
