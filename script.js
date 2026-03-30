/* ═══════════════════════════════════════════════════════════
   SAINT BARBERSHOP — script.js
   Handles: GSAP animations, navbar, mobile menu,
            testimonial slider, form, footer year
═══════════════════════════════════════════════════════════ */

/* ────────────────────────────────────────────
   REGISTER GSAP PLUGINS
──────────────────────────────────────────── */
gsap.registerPlugin(ScrollTrigger);

/* ════════════════════════════════════════════
   1.  HERO ENTRANCE ANIMATIONS
════════════════════════════════════════════ */
function initHeroAnimations() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Eyebrow fades in
  tl.to('#heroEyebrow', {
    opacity: 1,
    y: 0,
    duration: 0.9,
    delay: 0.3,
  });

  // Headline lines slide up
  tl.from('.hero-headline .line', {
    y: '110%',
    opacity: 0,
    duration: 1.1,
    stagger: 0.15,
    ease: 'power4.out',
  }, '-=0.5');

  // Subheading
  tl.to('#heroSub', {
    opacity: 1,
    y: 0,
    duration: 0.9,
  }, '-=0.5');

  // CTA buttons
  tl.to('#heroActions', {
    opacity: 1,
    y: 0,
    duration: 0.9,
  }, '-=0.6');

  // Set starting positions for eyebrow and sub (GSAP from-y)
  gsap.set('#heroEyebrow', { y: 20 });
  gsap.set('#heroSub',     { y: 20 });
  gsap.set('#heroActions', { y: 20 });
}

/* ════════════════════════════════════════════
   2.  SCROLL-TRIGGERED REVEAL ANIMATIONS
════════════════════════════════════════════ */
function initScrollAnimations() {

  // ── Reveal UP (generic sections) ─────────
  gsap.utils.toArray('.reveal-up').forEach((el) => {
    const delay = parseFloat(el.style.getPropertyValue('--delay')) || 0;

    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      delay: delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    });

    // Set starting state
    gsap.set(el, { y: 40 });
  });

  // ── Reveal LEFT ───────────────────────────
  gsap.utils.toArray('.reveal-left').forEach((el) => {
    gsap.set(el, { x: -60 });
    gsap.to(el, {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  });

  // ── Reveal RIGHT ──────────────────────────
  gsap.utils.toArray('.reveal-right').forEach((el) => {
    gsap.set(el, { x: 60 });
    gsap.to(el, {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  });

  // ── Navbar logo + links stagger on load ───
  gsap.from('.nav-logo, .nav-link, .nav-cta, .hamburger', {
    opacity: 0,
    y: -12,
    duration: 0.7,
    stagger: 0.08,
    ease: 'power2.out',
    delay: 0.2,
  });

  // ── Parallax on hero bg ───────────────────
  gsap.to('.hero-img', {
    yPercent: 18,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    },
  });

  // ── Gold rule width animation ─────────────
  gsap.utils.toArray('.gold-rule').forEach((rule) => {
    gsap.from(rule, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: rule,
        start: 'top 90%',
      },
    });
  });

  // ── Gold rule centered ────────────────────
  gsap.utils.toArray('.gold-rule.center').forEach((rule) => {
    gsap.from(rule, {
      scaleX: 0,
      transformOrigin: 'center center',
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: rule,
        start: 'top 90%',
      },
    });
  });

  // ── Service cards stagger ─────────────────
  gsap.from('.service-card', {
    opacity: 0,
    y: 50,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.services-grid',
      start: 'top 80%',
    },
  });

  // ── Gallery items stagger ─────────────────
  gsap.from('.gallery-item', {
    opacity: 0,
    scale: 0.94,
    stagger: 0.1,
    duration: 0.85,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.gallery-grid',
      start: 'top 80%',
    },
  });

  // ── About stats counter animation ─────────
  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        el.style.opacity = '1';
        // simple scale-up pop
        gsap.from(el, {
          scale: 0.7,
          opacity: 0,
          duration: 0.7,
          ease: 'back.out(1.5)',
        });
      },
    });
  });
}

/* ════════════════════════════════════════════
   3.  STICKY NAVBAR (scroll-based)
════════════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* ════════════════════════════════════════════
   4.  MOBILE HAMBURGER MENU
════════════════════════════════════════════ */
function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-links .btn');

  // Toggle menu open/close
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);

    // Stagger menu items
    if (isOpen) {
      gsap.from('.mobile-link, .mobile-links .btn', {
        opacity: 0,
        x: -20,
        stagger: 0.07,
        duration: 0.4,
        ease: 'power2.out',
      });
    }
  });

  // Close on link click
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }
  });

  // When resizing to desktop/tablet layout, ensure mobile menu is closed.
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 900) {
      if (mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      }
    }
  });
}

/* ════════════════════════════════════════════
   5.  SMOOTH SCROLL (for hash links)
════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ════════════════════════════════════════════
   6.  TESTIMONIAL SLIDER
════════════════════════════════════════════ */
function initTestimonialSlider() {
  const cards    = document.querySelectorAll('.testimonial-card');
  const dots     = document.querySelectorAll('.dot');
  const prevBtn  = document.getElementById('prevBtn');
  const nextBtn  = document.getElementById('nextBtn');

  if (!cards.length) return;

  let current  = 0;
  let animating = false;
  let autoTimer = null;

  // Initialize first card
  cards[0].classList.add('active');

  function goTo(index, direction = 'next') {
    if (animating || index === current) return;
    animating = true;

    const outCard = cards[current];
    const inCard  = cards[index];

    // Animate out
    outCard.classList.add('exit');
    outCard.classList.remove('active');

    // Short delay, then bring in new card
    setTimeout(() => {
      outCard.classList.remove('exit');
      inCard.classList.add('active');

      // Reset dots
      dots.forEach((d, i) => {
        d.classList.toggle('active', i === index);
      });

      current   = index;
      animating = false;
    }, 450);
  }

  function next() {
    const nextIndex = (current + 1) % cards.length;
    goTo(nextIndex, 'next');
  }

  function prev() {
    const prevIndex = (current - 1 + cards.length) % cards.length;
    goTo(prevIndex, 'prev');
  }

  // Autoplay
  function startAuto() {
    autoTimer = setInterval(next, 5000);
  }

  function stopAuto() {
    clearInterval(autoTimer);
  }

  nextBtn.addEventListener('click', () => { stopAuto(); next(); startAuto(); });
  prevBtn.addEventListener('click', () => { stopAuto(); prev(); startAuto(); });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'), 10);
      stopAuto();
      goTo(idx);
      startAuto();
    });
  });

  // Touch / swipe support
  let touchStartX = 0;
  const track = document.getElementById('testimonialTrack');

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      stopAuto();
      diff > 0 ? next() : prev();
      startAuto();
    }
  }, { passive: true });

  startAuto();
}

/* ════════════════════════════════════════════
   7.  BOOKING FORM + TOAST
════════════════════════════════════════════ */
function initForm() {
  const form  = document.getElementById('bookingForm');
  const toast = document.getElementById('toast');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const required = form.querySelectorAll('[required]');
    let valid = true;

    required.forEach((field) => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#e05a5a';

        field.addEventListener('input', () => {
          field.style.borderColor = '';
        }, { once: true });
      }
    });

    if (!valid) return;

    // Simulate submission (replace with real API call)
    showToast();
    form.reset();
  });

  function showToast() {
    toast.classList.add('show');
    gsap.fromTo(toast,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
    );

    setTimeout(() => {
      gsap.to(toast, {
        y: 40,
        opacity: 0,
        duration: 0.4,
        ease: 'power3.in',
        onComplete: () => toast.classList.remove('show'),
      });
    }, 4500);
  }
}

/* ════════════════════════════════════════════
   8.  FOOTER YEAR
════════════════════════════════════════════ */
function setFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ════════════════════════════════════════════
   9.  ACTIVE NAV LINK ON SCROLL
════════════════════════════════════════════ */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const href = link.getAttribute('href').replace('#', '');
            link.style.color = href === id
              ? 'var(--color-gold)'
              : '';
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ════════════════════════════════════════════
   10.  NAV LINK HOVER MAGNETIC EFFECT (subtle)
════════════════════════════════════════════ */
function initMagneticButtons() {
  document.querySelectorAll('.btn-gold').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top  - rect.height / 2;

      gsap.to(btn, {
        x: x * 0.2,
        y: y * 0.2,
        duration: 0.35,
        ease: 'power2.out',
      });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

/* ════════════════════════════════════════════
   11.  CURSOR DOT (optional luxury touch)
════════════════════════════════════════════ */
function initCursorDot() {
  // Only on non-touch devices
  if ('ontouchstart' in window) return;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  dot.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dot);

  // Inject cursor style
  const style = document.createElement('style');
  style.textContent = `
    .cursor-dot {
      position: fixed;
      top: 0; left: 0;
      width: 8px; height: 8px;
      background: var(--color-gold);
      border-radius: 50%;
      pointer-events: none;
      z-index: 10000;
      transform: translate(-50%, -50%);
      mix-blend-mode: difference;
      transition: opacity 0.3s ease;
      opacity: 0;
    }
    body:hover .cursor-dot { opacity: 1; }
  `;
  document.head.appendChild(style);

  document.addEventListener('mousemove', (e) => {
    gsap.to(dot, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.18,
      ease: 'power2.out',
    });
  });

  // Grow on interactive elements
  document.querySelectorAll('a, button, .gallery-item, .service-card').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      gsap.to(dot, { scale: 3, duration: 0.3, ease: 'power2.out' });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(dot, { scale: 1, duration: 0.3, ease: 'power2.out' });
    });
  });
}

/* ════════════════════════════════════════════
   INIT — run everything on DOMContentLoaded
════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initHeroAnimations();
  initScrollAnimations();
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initTestimonialSlider();
  initForm();
  setFooterYear();
  initActiveNav();
  initMagneticButtons();
  initCursorDot();

  console.log('%c ✦ Saint Barbershop ✦ ', 'background:#C9A84C;color:#0a0a0a;font-weight:700;font-size:14px;padding:4px 12px;border-radius:2px;');
});
