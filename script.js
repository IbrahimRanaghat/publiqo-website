/* brandyourimage Interactive Scripts */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');

  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileNavDrawer.hasAttribute('hidden');
      if (isHidden) {
        mobileNavDrawer.removeAttribute('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileNavDrawer.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    mobileNavDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNavDrawer.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. 9-Dot Off-Canvas Contact Drawer
  const openDrawerBtn = document.getElementById('openDrawerBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const contactDrawer = document.getElementById('contactDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function openDrawer() {
    contactDrawer.removeAttribute('hidden');
    drawerBackdrop.removeAttribute('hidden');
    openDrawerBtn.setAttribute('aria-expanded', 'true');
    closeDrawerBtn.focus();
  }

  function closeDrawer() {
    contactDrawer.setAttribute('hidden', '');
    drawerBackdrop.setAttribute('hidden', '');
    openDrawerBtn.setAttribute('aria-expanded', 'false');
    openDrawerBtn.focus();
  }

  if (openDrawerBtn && closeDrawerBtn && contactDrawer && drawerBackdrop) {
    openDrawerBtn.addEventListener('click', openDrawer);
    closeDrawerBtn.addEventListener('click', closeDrawer);
    drawerBackdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !contactDrawer.hasAttribute('hidden')) {
        closeDrawer();
      }
    });
  }

  // 3. 720° Orbital Service Nodes Interaction
  const orbitNodes = document.querySelectorAll('.orbit-node');
  const orbitalCaption = document.getElementById('orbitalCaption');

  orbitNodes.forEach((node) => {
    node.addEventListener('click', () => {
      orbitNodes.forEach((n) => n.classList.remove('is-active'));
      node.classList.add('is-active');
      if (orbitalCaption) {
        const title = node.getAttribute('data-service') || '';
        const detail = node.getAttribute('data-detail') || '';
        orbitalCaption.innerHTML = `<strong>${title}:</strong> ${detail}`;
      }
    });
  });

  // 4. Scroll-Triggered Stats Counter (50+, 10+, 11+)
  const statNumbers = document.querySelectorAll('.stat-item__number');
  let statsAnimated = false;

  function animateStats() {
    if (statsAnimated) return;
    statsAnimated = true;
    statNumbers.forEach((el) => {
      const target = parseInt(el.getAttribute('data-target') || '0', 10);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 30));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = `${target}+`;
          clearInterval(timer);
        } else {
          el.textContent = `${current}+`;
        }
      }, 30);
    });
  }

  const statsSection = document.getElementById('stats');
  if (statsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          animateStats();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(statsSection);
  }

  // 5. Testimonials Carousel
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  let activeSlide = 0;

  function showSlide(index) {
    if (!slides.length) return;
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === activeSlide));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === activeSlide));
  }

  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(activeSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(activeSlide + 1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index') || '0', 10);
      showSlide(idx);
    });
  });

  if (slides.length > 1) {
    setInterval(() => showSlide(activeSlide + 1), 6500);
  }

  // 6. Contact Form Validation & Submission Feedback
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const phone = contactForm.phone.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !phone || !message) {
        formFeedback.textContent = 'Please complete all required fields before submitting.';
        formFeedback.className = 'form-feedback is-error';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.className = 'form-feedback is-error';
        return;
      }

      formFeedback.textContent = `Thank you, ${name}! Your inquiry has been received by the brandyourimage consulting team.`;
      formFeedback.className = 'form-feedback is-success';
      contactForm.reset();
    });
  }
});
