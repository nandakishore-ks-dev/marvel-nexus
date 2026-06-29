// =============================================
//  MARVEL NEXUS — MAIN JS
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // ── GSAP REGISTER ────────────────────────
  gsap.registerPlugin(ScrollTrigger);

  // ── NAVBAR SCROLL ────────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ── HERO CARDS SCROLL ANIMATION ──────────
  const cards = document.querySelectorAll('.hero-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.animation = `cardEntrance 0.7s ease forwards`;
          entry.target.classList.add('visible');
        }, i * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
  });

  // ── SECTION HEADER ANIMATIONS ────────────
  gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
      scrollTrigger: { trigger: header, start: 'top 80%' },
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'power3.out'
    });
  });

  // ── MODAL LOGIC ───────────────────────────
  const overlay    = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');

  function openModal(heroKey) {
    const h = HEROES[heroKey];
    if (!h) return;

    // Populate left panel
    const avatar = document.getElementById('modal-avatar');
    avatar.className = `modal-avatar ${h.avatarClass}`;
    document.getElementById('modal-icon').innerHTML = `<i class="${h.icon}"></i>`;
    document.getElementById('modal-quote').textContent = h.quote;

    // Populate right panel
    document.getElementById('modal-eyebrow').textContent = h.eyebrow;
    document.getElementById('modal-name').textContent = h.name;
    document.getElementById('modal-alias').textContent = h.alias;
    document.getElementById('modal-bio').textContent = h.bio;

    // Powers
    const powersEl = document.getElementById('modal-powers');
    powersEl.innerHTML = h.powers.map(p =>
      `<span class="power-tag" style="color:${h.color};border-color:${h.color}40">${p}</span>`
    ).join('');

    // Stats
    const statsEl = document.getElementById('modal-stats');
    statsEl.innerHTML = Object.entries(h.stats).map(([label, val]) => `
      <div class="modal-stat-row">
        <span class="modal-stat-label">${label}</span>
        <div class="modal-stat-bar">
          <div class="modal-stat-fill" style="width:${val}%;background:${h.color};box-shadow:0 0 8px ${h.color}"></div>
        </div>
        <span class="modal-stat-num">${val}</span>
      </div>
    `).join('');

    // Signature
    document.getElementById('modal-signature').textContent = h.signature;

    // BG glow
    const bgGlow = document.getElementById('modal-bg-glow');
    bgGlow.style.background = `radial-gradient(ellipse at 20% 50%, ${h.color}30 0%, transparent 60%)`;

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Animate stat bars
    setTimeout(() => {
      document.querySelectorAll('.modal-stat-fill').forEach(fill => {
        fill.style.transition = 'width 0s';
        fill.style.width = '0';
        setTimeout(() => { fill.style.transition = 'width 1s ease'; fill.style.width = fill.style.width; }, 50);
      });
    }, 200);
  }

  function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  cards.forEach(card => {
    card.querySelector('.view-profile-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(card.dataset.hero);
    });
    card.addEventListener('click', () => openModal(card.dataset.hero));
  });

  modalClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // ── INFINITY STONES ───────────────────────
  const stones = document.querySelectorAll('.stone');
  const gauntletPhrase = document.getElementById('snap-text');
  const stonePhrases = {
    space:   'Crush cities from across the universe.',
    mind:    'Bend the will of gods and men alike.',
    reality: 'Bend the laws of the universe to your will.',
    power:   'The destroyer of worlds. Pure, infinite energy.',
    time:    'Live. Die. Repeat. At your command.',
    soul:    'The price was everything. The power is absolute.'
  };

  stones.forEach(stone => {
    stone.addEventListener('mouseenter', () => {
      gauntletPhrase.textContent = stonePhrases[stone.dataset.stone];
      gauntletPhrase.style.color = getComputedStyle(stone).getPropertyValue('--sc');
    });
    stone.addEventListener('mouseleave', () => {
      gauntletPhrase.textContent = 'Hover a stone to reveal its power';
      gauntletPhrase.style.color = '';
    });
  });

  // ── STONES SCROLL ANIMATION ───────────────
  gsap.from('.stone', {
    scrollTrigger: { trigger: '.stones-grid', start: 'top 75%' },
    opacity: 0,
    y: 50,
    scale: 0.8,
    stagger: 0.1,
    duration: 0.8,
    ease: 'back.out(1.5)'
  });

});