/* =========================================================
   TIM FROST CARPENTRY LTD — main.js
   ========================================================= */

/* --- NAV SCROLL BEHAVIOUR --- */
const navbar = document.getElementById('navbar');
if (navbar) {
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --- MOBILE NAV TOGGLE --- */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  // Close on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* --- SCROLL REVEAL --- */
const revealEls = document.querySelectorAll(
  '.service-card, .testimonial, .gallery-item, .about-grid, .trust-item, .stat'
);
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = `opacity 0.6s ease ${i * 0.07}s, transform 0.6s ease ${i * 0.07}s`;
  revealObs.observe(el);
});

/* --- ACTIVE NAV LINK (scroll spy) --- */
const sections = document.querySelectorAll('section[id]');
if (sections.length) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-links a').forEach(a => {
          a.classList.toggle('active-link', a.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { threshold: 0.45 });
  sections.forEach(s => spy.observe(s));
}

/* --- FOOTER YEAR --- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* --- CONTACT FORM HANDLER --- */
function handleSubmit() {
  const firstName = document.getElementById('firstName');
  const lastName  = document.getElementById('lastName');
  const email     = document.getElementById('email');
  const message   = document.getElementById('message');
  const msgBox    = document.getElementById('formMessage');
  const btn       = document.getElementById('submitBtn');

  // Basic validation
  const errors = [];
  [firstName, lastName, email, message].forEach(f => {
    if (f && !f.value.trim()) errors.push(f);
  });

  // Email format check
  if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    errors.push(email);
  }

  if (errors.length) {
    errors.forEach(f => {
      f.style.borderColor = '#c0392b';
      f.addEventListener('input', () => f.style.borderColor = '', { once: true });
    });
    showMessage('error', 'Please fill in all required fields correctly.');
    return;
  }

  // Simulate submission (no backend)
  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    showMessage('success', `Thank you ${firstName.value}! We've received your enquiry and will be in touch within 24 hours.`);
    document.getElementById('contactForm').reset();
    btn.textContent = 'Send Enquiry';
    btn.disabled = false;
  }, 1200);
}

function showMessage(type, text) {
  const box = document.getElementById('formMessage');
  if (!box) return;
  box.textContent = text;
  box.className = `form-message ${type}`;
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
