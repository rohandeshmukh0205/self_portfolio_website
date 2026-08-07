/* =========================================================
   Rohan Deshmukh Portfolio — script.js
   Handles: typewriter · scroll reveal · skill bars ·
            counter animation · nav state · hero entrance
   ========================================================= */

/* ── 1. HERO ENTRANCE ── */
(function heroEntrance() {
  const items = document.querySelectorAll('[data-anim]');
  items.forEach(el => {
    const delay = parseInt(el.dataset.delay || 0, 10);
    setTimeout(() => el.classList.add('anim-done'), delay);
  });
})();


/* ── 2. TYPEWRITER ── */
(function typewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    'Flutter Apps',
    'AI/ML Systems',
    'Python Backends',
    //'Real-time Pipelines',
    'Offline-first Mobile',
  ];

  let pi = 0, ci = 0, deleting = false, pausing = false;

  function tick() {
    if (pausing) return;
    const current = phrases[pi];

    if (!deleting) {
      el.textContent = current.slice(0, ++ci);
      if (ci === current.length) {
        pausing = true;
        setTimeout(() => { pausing = false; deleting = true; tick(); }, 2000);
        return;
      }
      setTimeout(tick, 72);
    } else {
      el.textContent = current.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 40);
    }
  }

  setTimeout(tick, 800);
})();


/* ── 3. NAV SCROLL STATE ── */
(function navScroll() {
  const nav = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    /* scrolled class */
    nav.classList.toggle('scrolled', window.scrollY > 40);

    /* active link */
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 140) current = s.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


/* ── 4. SCROLL REVEAL (IntersectionObserver) ── */
(function scrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || 0, 10);

      setTimeout(() => el.classList.add('in-view'), delay);
      observer.unobserve(el);
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));
})();


/* ── 5. COUNTER ANIMATION ── */

/* ── EDUCATION TIMELINE ── */
(function educationTimeline() {
  const timeline = document.querySelector('.edu-timeline');
  if (!timeline) return;

  // animate the vertical line when timeline scrolls in
  const lineObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        timeline.classList.add('animated');
        lineObserver.unobserve(timeline);
      }
    });
  }, { threshold: 0.1 });
  lineObserver.observe(timeline);

  // animate each GPA bar fill when item scrolls in
  document.querySelectorAll('.edu-tl-gpa-fill').forEach(bar => {
    const pct = bar.dataset.pct || 0;
    const itemObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setTimeout(() => { bar.style.width = pct + '%'; }, 400);
          itemObserver.unobserve(bar);
        }
      });
    }, { threshold: 0.5 });
    itemObserver.observe(bar);
  });
})();

(function counters() {
  const items = document.querySelectorAll('.stat-num[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const duration = 900; // ms
      const steps = 40;
      const inc = target / steps;
      let current = 0;
      const step = duration / steps;

      const timer = setInterval(() => {
        current = Math.min(current + inc, target);
        el.textContent = Math.round(current);
        if (current >= target) clearInterval(timer);
      }, step);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  items.forEach(el => observer.observe(el));
})();


/* ── 7. SMOOTH SECTION HIGHLIGHT ON NAV CLICK ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80; // nav height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ── HAMBURGER MENU ── */
(function hamburgerMenu() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isOpen = btn.classList.toggle('open');
    menu.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  /* close on link click */
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* close on outside click */
  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      btn.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
})();

/* ── 8. PROJECT CARD TILT (subtle mouse parallax) ── */
(function cardTilt() {
  const cards = document.querySelectorAll('.proj-card');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `translateY(-5px) rotateX(${-dy * 3}deg) rotateY(${dx * 3}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .4s ease, box-shadow .25s, border-color .25s';
      setTimeout(() => card.style.transition = '', 400);
    });
  });
})();