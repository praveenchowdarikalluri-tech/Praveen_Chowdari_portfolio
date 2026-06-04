// ===========================
// PORTFOLIO SCRIPT — Aryan Mehta
// ===========================

document.addEventListener('DOMContentLoaded', () => {

  // ─── Custom Cursor ───────────────────────────────────────────
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // ─── Navbar Scroll Behavior ──────────────────────────────────
  const nav = document.getElementById('nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // ─── Smooth Active Nav Links ─────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 200;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  });

  // ─── Intersection Observer (Fade-in on scroll) ───────────────
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  };

  // Add fade-in-up to animatable elements
  const animatables = document.querySelectorAll(
    '.project-card, .contact-card, .skill-group, .bar-item, .about-left, .about-right, .section-header, .about-stats .stat'
  );
  animatables.forEach((el, i) => {
    el.classList.add('fade-in-up');
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatables.forEach(el => revealObserver.observe(el));

  // ─── Animated Stat Counters ──────────────────────────────────
  const statNums = document.querySelectorAll('.stat-num');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => counterObserver.observe(el));

  function animateCounter(el, target) {
    let start = 0;
    const duration = 1800;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(eased * target);
      el.textContent = current;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // ─── Skills Bar Animation ────────────────────────────────────
  const barFills = document.querySelectorAll('.bar-fill');

  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const width = el.dataset.width;
        setTimeout(() => {
          el.style.width = width + '%';
        }, 200);
        barObserver.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  barFills.forEach(bar => barObserver.observe(bar));

  // ─── Parallax Hero BG Text ───────────────────────────────────
  const heroBgText = document.querySelector('.hero-bg-text');

  window.addEventListener('scroll', () => {
    if (heroBgText) {
      const scrollY = window.scrollY;
      heroBgText.style.transform = `translate(-50%, calc(-50% + ${scrollY * 0.2}px))`;
    }
  });

  // ─── Tilt effect on project cards ───────────────────────────
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ─── Magnetic CTA Buttons ────────────────────────────────────
  const btns = document.querySelectorAll('.btn-primary');

  btns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.4}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // ─── Typewriter for Hero Eyebrow ────────────────────────────
  const eyebrowText = document.querySelector('.hero-eyebrow .mono');
  if (eyebrowText) {
    const originalText = eyebrowText.textContent;
    eyebrowText.textContent = '';
    let idx = 0;

    setTimeout(() => {
      const type = setInterval(() => {
        if (idx < originalText.length) {
          eyebrowText.textContent += originalText[idx];
          idx++;
        } else {
          clearInterval(type);
        }
      }, 40);
    }, 400);
  }

  // ─── Contact Card hover sparkle ─────────────────────────────
  const contactCards = document.querySelectorAll('.contact-card');

  contactCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
  });

  // ─── Scroll Progress Bar ─────────────────────────────────────
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    height: 2px;
    background: linear-gradient(to right, #d4a853, #c8855a);
    z-index: 9998;
    width: 0%;
    transition: width 0.1s linear;
  `;
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrolled / maxScroll) * 100;
    progressBar.style.width = progress + '%';
  });

  // ─── Skill tag hover ripple ──────────────────────────────────
  const skillTags = document.querySelectorAll('.skill-tags span');

  skillTags.forEach((tag, i) => {
    tag.style.animationDelay = (i * 0.05) + 's';
    tag.addEventListener('click', () => {
      tag.style.transform = 'scale(1.15)';
      setTimeout(() => { tag.style.transform = ''; }, 300);
    });
  });

  // ─── Console Easter Egg ──────────────────────────────────────
  console.log(
    '%c👋 Hey there, curious developer!',
    'font-size: 18px; font-weight: bold; color: #d4a853;'
  );
  console.log(
    '%cLike what you see? Let\'s connect: aryan.mehta@email.com',
    'font-size: 13px; color: #8a8580;'
  );

});