/* ═══════════════════════════════════════════════════════════════
   FRONTLINE — Healthcare Insurance Platform
   Interactive JavaScript
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── Utility ───────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ══════════════════════════════════════════════════════════════
   1. NAVBAR — scroll-aware + mobile drawer
   ══════════════════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar    = $('#navbar');
  const hamburger = $('#hamburger');

  // Scroll state
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Mobile drawer
  let drawer = null;

  function createDrawer() {
    drawer = document.createElement('nav');
    drawer.className = 'nav__mobile-drawer';
    drawer.innerHTML = `
      <a href="#how-it-works" class="drawer-link">How It Works</a>
      <a href="#coverage"     class="drawer-link">Coverage</a>
      <a href="#risk"         class="drawer-link">Risk Management</a>
      <a href="#board"        class="drawer-link">Our Board</a>
      <a href="#carriers"     class="drawer-link">Carriers</a>
      <a href="#quote"        class="drawer-link" style="color: var(--teal);">Get a Quote →</a>
    `;
    document.body.appendChild(drawer);

    // Close drawer on link click
    $$('.drawer-link', drawer).forEach(link => {
      link.addEventListener('click', () => closeDrawer());
    });
  }

  function openDrawer() {
    if (!drawer) createDrawer();
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    if (drawer) drawer.classList.remove('open');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', () => {
    const isOpen = drawer && drawer.classList.contains('open');
    isOpen ? closeDrawer() : openDrawer();
  });
})();

/* ══════════════════════════════════════════════════════════════
   2. HERO PHONE — animate the coverage score bar on load
   ══════════════════════════════════════════════════════════════ */
(function initHeroPhone() {
  const barFill = $('.bar-fill');
  if (!barFill) return;

  setTimeout(() => {
    barFill.style.width = '94%';
  }, 800);
})();

/* ══════════════════════════════════════════════════════════════
   3. SCROLL ANIMATIONS — IntersectionObserver fade-up
   ══════════════════════════════════════════════════════════════ */
(function initScrollAnimations() {
  // Elements to animate
  const animatables = [
    '.step',
    '.coverage-card',
    '.risk-tool-card',
    '.risk-card',
    '.board-card',
    '.carrier-card',
    '.testimonial-card',
    '.logos-bar',
    '.board-pledge',
  ];

  const targets = $$(animatables.join(', '));
  targets.forEach(el => el.classList.add('fade-up'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // stagger children of the same parent
          const delay = getStaggerDelay(entry.target);
          setTimeout(() => entry.target.classList.add('visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(el => observer.observe(el));

  function getStaggerDelay(el) {
    const siblings = $$(':scope > *', el.parentElement)
      .filter(sib => sib.classList.contains('fade-up'));
    const index = siblings.indexOf(el);
    return index * 80;
  }
})();

/* ══════════════════════════════════════════════════════════════
   4. RISK METER — animate bars when section enters view
   ══════════════════════════════════════════════════════════════ */
(function initRiskMeters() {
  const fills = $$('.rm-fill');
  if (!fills.length) return;

  const stored = {};
  fills.forEach(fill => {
    stored[fill] = fill.style.width;
    fill.style.width = '0';
  });

  const trigger = $('#risk');
  if (!trigger) return;

  const obs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      fills.forEach((fill, i) => {
        setTimeout(() => {
          fill.style.width = stored[fill];
        }, i * 200);
      });
      obs.unobserve(trigger);
    }
  }, { threshold: 0.3 });

  obs.observe(trigger);
})();

/* ══════════════════════════════════════════════════════════════
   5. QUOTE FORM — multi-step logic
   ══════════════════════════════════════════════════════════════ */
(function initQuoteForm() {
  let currentStep = 1;
  let selectedRole = null;
  let selectedCoverages = [];

  const stepEls   = {
    1: $('#step1'),
    2: $('#step2'),
    3: $('#step3'),
    result: $('#stepResult'),
  };
  const stepLabel = $('#stepLabel');
  const stepDots  = $$('.qf-step');

  const labels = {
    1: 'Step 1 of 3: Your Role',
    2: 'Step 2 of 3: About You',
    3: 'Step 3 of 3: Final Details',
  };

  function showStep(step) {
    Object.values(stepEls).forEach(el => {
      if (el) el.classList.remove('active');
    });

    const target = step === 'result' ? stepEls.result : stepEls[step];
    if (target) target.classList.add('active');

    if (typeof step === 'number') {
      stepLabel.textContent = labels[step];
      stepDots.forEach((dot, i) => {
        dot.classList.remove('active', 'done');
        if (i + 1 < step) dot.classList.add('done');
        if (i + 1 === step) dot.classList.add('active');
      });
    } else {
      stepLabel.textContent = 'Your quotes are ready!';
      stepDots.forEach(dot => dot.classList.add('done'));
    }

    currentStep = step;
  }

  /* ── Role chips ─────────────────────────────────────────── */
  const roleChips = $$('.role-chip', $('#roleChips'));
  roleChips.forEach(chip => {
    chip.addEventListener('click', () => {
      roleChips.forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      selectedRole = chip.dataset.role;
    });
  });

  /* ── Coverage chips ─────────────────────────────────────── */
  const covChips = $$('.role-chip', $('#coverageChips'));
  covChips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('selected');
      const cov = chip.dataset.cov;
      if (chip.classList.contains('selected')) {
        selectedCoverages.push(cov);
      } else {
        selectedCoverages = selectedCoverages.filter(c => c !== cov);
      }
    });
  });

  /* ── Step 1 → 2 ─────────────────────────────────────────── */
  $('#step1Next').addEventListener('click', () => {
    if (!selectedRole) {
      shakeEl($('#roleChips'));
      showInlineError('Please select your role to continue.');
      return;
    }
    if (!selectedCoverages.length) {
      shakeEl($('#coverageChips'));
      showInlineError('Please select at least one coverage type.');
      return;
    }
    clearInlineError();
    showStep(2);
    scrollToForm();
  });

  /* ── Step 2 → 3 ─────────────────────────────────────────── */
  $('#step2Next').addEventListener('click', () => {
    const email = $('#email').value.trim();
    const zip   = $('#zipCode').value.trim();

    if (!email || !isValidEmail(email)) {
      shakeEl($('#email'));
      showInlineError('Please enter a valid email address.');
      return;
    }
    if (!zip || zip.length !== 5 || !/^\d+$/.test(zip)) {
      shakeEl($('#zipCode'));
      showInlineError('Please enter a valid 5-digit ZIP code.');
      return;
    }
    clearInlineError();
    showStep(3);
    scrollToForm();
  });

  $('#step2Back').addEventListener('click', () => {
    clearInlineError();
    showStep(1);
    scrollToForm();
  });

  /* ── Step 3 → Result ────────────────────────────────────── */
  $('#submitQuote').addEventListener('click', () => {
    const household = $('#householdSize').value;
    const consent   = $('#consent').checked;

    if (!household) {
      shakeEl($('#householdSize'));
      showInlineError('Please select your household size.');
      return;
    }
    if (!consent) {
      shakeEl($('#consent'));
      showInlineError('Please agree to receive your quotes.');
      return;
    }

    clearInlineError();
    showLoadingState();
  });

  $('#step3Back').addEventListener('click', () => {
    clearInlineError();
    showStep(2);
    scrollToForm();
  });

  function showLoadingState() {
    const btn = $('#submitQuote');
    btn.textContent = 'Finding your best quotes...';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    // Simulate API call
    setTimeout(() => {
      const count = Math.floor(Math.random() * 4) + 6; // 6-9
      $('#quoteCount').textContent = count;
      showStep('result');
      scrollToForm();
    }, 2200);
  }

  function scrollToForm() {
    const formBox = $('.quote-form-box');
    if (formBox) {
      formBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  /* ── Inline error ────────────────────────────────────────── */
  function showInlineError(msg) {
    clearInlineError();
    const err = document.createElement('p');
    err.className = 'form-error';
    err.textContent = msg;
    err.style.cssText = 'color: #E85555; font-size: 0.82rem; font-weight: 500; margin-top: -8px;';

    const activeStep = $('.form-step.active');
    if (activeStep) {
      const firstGroup = $('.form-group', activeStep);
      if (firstGroup) activeStep.insertBefore(err, firstGroup);
    }
  }

  function clearInlineError() {
    const err = $('.form-error');
    if (err) err.remove();
  }

  /* ── Shake animation ─────────────────────────────────────── */
  function shakeEl(el) {
    if (!el) return;
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = 'shake 0.4s ease';
    setTimeout(() => { el.style.animation = ''; }, 400);
  }

  /* ── Email validation ────────────────────────────────────── */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Inject shake keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-6px); }
      40%       { transform: translateX(6px); }
      60%       { transform: translateX(-4px); }
      80%       { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(style);
})();

/* ══════════════════════════════════════════════════════════════
   6. SMOOTH SCROLL — for all anchor links
   ══════════════════════════════════════════════════════════════ */
(function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const offset = 80; // navbar height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
})();

/* ══════════════════════════════════════════════════════════════
   7. NUMBER COUNTERS — hero trust stats
   ══════════════════════════════════════════════════════════════ */
(function initCounters() {
  const trustItems = $$('.trust-item strong');
  if (!trustItems.length) return;

  const targets = [50000, 2, 10];
  const suffixes = ['+', ' min', ''];
  let started = false;

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !started) {
      started = true;
      trustItems.forEach((el, i) => {
        animateCounter(el, 0, targets[i], 1400, suffixes[i]);
      });
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  const hero = $('.hero__trust');
  if (hero) observer.observe(hero);

  function animateCounter(el, start, end, duration, suffix) {
    const startTime = performance.now();
    const range = end - start;

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(progress);
      const current = Math.round(start + range * eased);

      if (end >= 1000) {
        el.textContent = current.toLocaleString() + suffix;
      } else {
        el.textContent = current + suffix;
      }

      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }
})();

/* ══════════════════════════════════════════════════════════════
   8. COVERAGE CARD — hover lift effect with teal glow
   ══════════════════════════════════════════════════════════════ */
(function initCardEffects() {
  $$('.coverage-card, .carrier-card, .board-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 8;
      card.style.transform = `perspective(600px) rotateX(${-y}deg) rotateY(${x}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ══════════════════════════════════════════════════════════════
   9. ACTIVE NAV LINK — highlight based on scroll position
   ══════════════════════════════════════════════════════════════ */
(function initActiveNav() {
  const sections = $$('section[id]');
  const navLinks = $$('.nav__links a');

  function setActive() {
    const scrollY = window.scrollY + 120;
    let current = '';

    sections.forEach(sec => {
      if (sec.offsetTop <= scrollY) current = sec.id;
    });

    navLinks.forEach(link => {
      link.classList.remove('nav-active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('nav-active');
      }
    });
  }

  // Inject active style
  const style = document.createElement('style');
  style.textContent = `.nav__links a.nav-active { color: var(--teal) !important; }`;
  document.head.appendChild(style);

  window.addEventListener('scroll', setActive, { passive: true });
})();

/* ══════════════════════════════════════════════════════════════
   10. CARRIER CARD STARS — animated star fill on hover
   ══════════════════════════════════════════════════════════════ */
(function initCarrierCards() {
  $$('.carrier-card').forEach(card => {
    const stars = $('.stars', card);
    if (!stars) return;

    card.addEventListener('mouseenter', () => {
      stars.style.transition = 'letter-spacing 0.2s ease, color 0.2s ease';
      stars.style.letterSpacing = '2px';
    });

    card.addEventListener('mouseleave', () => {
      stars.style.letterSpacing = '';
    });
  });
})();

/* ══════════════════════════════════════════════════════════════
   11. INIT — run on DOM ready
   ══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  // Trigger scrolled state if page loads mid-scroll
  if (window.scrollY > 40) {
    document.getElementById('navbar')?.classList.add('scrolled');
  }

  // Add entrance animation to hero content
  const heroContent = $('.hero__content');
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(24px)';
    heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    setTimeout(() => {
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'translateY(0)';
    }, 100);
  }

  const heroVisual = $('.hero__visual');
  if (heroVisual) {
    heroVisual.style.opacity = '0';
    heroVisual.style.transition = 'opacity 1s ease 0.4s';
    setTimeout(() => {
      heroVisual.style.opacity = '1';
    }, 100);
  }

  console.log('%cFrontline Insurance Platform', 'color: #00C2A8; font-size: 1.2rem; font-weight: bold;');
  console.log('%cBuilt for healthcare workers. ❤️', 'color: #1A2E4A; font-size: 0.9rem;');
});
