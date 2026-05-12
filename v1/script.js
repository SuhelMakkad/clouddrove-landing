/* ============================================================
   V2 — Editorial Light · Interactions
   ============================================================ */
(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Nav scroll backdrop ---------- */
  const nav = document.querySelector('[data-nav]');
  const onScroll = () => {
    if (window.scrollY > 60) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile hamburger (toggle nav links) ---------- */
  const hamburger = document.querySelector('[data-hamburger]');
  const navLinks = document.querySelector('[data-nav-links]');
  hamburger?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', String(open));
    if (open) {
      navLinks.style.display = 'flex';
      navLinks.style.position = 'fixed';
      navLinks.style.top = '72px';
      navLinks.style.left = '20px';
      navLinks.style.right = '20px';
      navLinks.style.flexDirection = 'column';
      navLinks.style.padding = '20px';
      navLinks.style.background = 'rgba(250, 250, 248, 0.95)';
      navLinks.style.backdropFilter = 'blur(20px)';
      navLinks.style.border = '1px solid rgba(15, 17, 21, 0.1)';
      navLinks.style.borderRadius = '14px';
      navLinks.style.margin = '0';
      navLinks.style.zIndex = '99';
    } else {
      navLinks.removeAttribute('style');
    }
  });

  /* ---------- Timeline scroll progress ---------- */
  const timeline = document.querySelector('[data-timeline]');
  if (timeline) {
    const node = timeline.querySelector('[data-timeline-node]');
    const steps = Array.from(timeline.querySelectorAll('[data-timeline-step]'));
    const spine = timeline.querySelector('[data-timeline-spine]');

    const updateTimeline = () => {
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.7;
      const end = vh * 0.3;
      const total = (rect.height) - (start - end);
      const traveled = Math.min(Math.max(start - rect.top, 0), total);
      const progress = total > 0 ? traveled / total : 0;

      const spineHeight = spine.offsetHeight;
      node.style.top = `${progress * spineHeight}px`;

      // Activate steps whose dot is at or above the glowing node
      const nodeY = rect.top + (progress * spineHeight);
      steps.forEach((s) => {
        const sr = s.getBoundingClientRect();
        const stepCenter = sr.top + sr.height / 2;
        if (stepCenter <= nodeY + 24) s.classList.add('is-active');
        else s.classList.remove('is-active');
      });
    };
    window.addEventListener('scroll', updateTimeline, { passive: true });
    window.addEventListener('resize', updateTimeline);
    updateTimeline();
  }

  /* ---------- Testimonial rotator ---------- */
  const testimonials = document.querySelectorAll('[data-testimonial]');
  const dots = document.querySelectorAll('[data-testimonial-dot]');
  if (testimonials.length) {
    let idx = 0;
    const show = (i) => {
      testimonials.forEach((t, n) => t.classList.toggle('is-active', n === i));
      dots.forEach((d, n) => d.classList.toggle('is-active', n === i));
      idx = i;
    };
    dots.forEach((d, n) => d.addEventListener('click', () => show(n)));
    show(0);
    if (!prefersReduced) {
      setInterval(() => show((idx + 1) % testimonials.length), 6500);
    }
  }

  /* ---------- Testimonial parallax ---------- */
  const testimonialStage = document.querySelector('[data-testimonial-stage]');
  if (testimonialStage && !prefersReduced) {
    testimonialStage.addEventListener('mousemove', (e) => {
      const r = testimonialStage.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 4;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 4;
      testimonials.forEach((t) => {
        if (t.classList.contains('is-active')) {
          t.style.transform = `translate(${x}px, ${y}px)`;
        }
      });
    });
    testimonialStage.addEventListener('mouseleave', () => {
      testimonials.forEach((t) => { t.style.transform = ''; });
    });
  }

  /* ---------- Particle starfield (lightweight) ---------- */
  const canvas = document.querySelector('[data-particles]');
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    let w, h, particles;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.width = window.innerWidth * DPR;
      h = canvas.height = window.innerHeight * DPR;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      const count = window.innerWidth < 768 ? 40 : 90;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.2 + 0.3) * DPR,
        a: Math.random() * 0.4 + 0.1,
        vy: (Math.random() * 0.12 + 0.04) * DPR,
        twinkle: Math.random() * Math.PI * 2,
      }));
    };

    const tick = (t) => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.y -= p.vy;
        p.twinkle += 0.02;
        if (p.y < -10) p.y = h + 10;
        const alpha = p.a * (0.6 + 0.4 * Math.sin(p.twinkle));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(15, 17, 21, ${alpha * 0.5})`;
        ctx.fill();
      });
      requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(tick);
  }

  /* ---------- Final CTA starfield (denser, smaller area) ---------- */
  const ctaCanvas = document.querySelector('[data-cta-stars]');
  if (ctaCanvas && !prefersReduced) {
    const ctx = ctaCanvas.getContext('2d');
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    let w, h, stars;
    const resize = () => {
      const rect = ctaCanvas.parentElement.getBoundingClientRect();
      w = ctaCanvas.width = rect.width * DPR;
      h = ctaCanvas.height = rect.height * DPR;
      ctaCanvas.style.width = rect.width + 'px';
      ctaCanvas.style.height = rect.height + 'px';
      stars = Array.from({ length: 80 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.6 + 0.5) * DPR,
        a: Math.random() * 0.7 + 0.2,
        twinkle: Math.random() * Math.PI * 2,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      stars.forEach((s) => {
        s.twinkle += 0.03;
        const alpha = s.a * (0.5 + 0.5 * Math.sin(s.twinkle));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(draw);
  }

  /* ---------- Reveal on scroll (subtle) ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
  }
})();
