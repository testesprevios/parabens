/* =============================================
   BIRTHDAY CARD — script.js
   Romantic floral with heavy animations
============================================= */

// ── CONFIG ──────────────────────────────────
const PETALS_EMOJIS = ['🌸', '🌷', '🌼', '💮', '🌺', '🏵️'];
const PETAL_COUNT   = 28;
const PARTICLE_COUNT= 24;

// ── INIT ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  spawnPetals();
  spawnParticles();
  addCardTilt();
});

// ── FALLING PETALS ───────────────────────────
function spawnPetals() {
  const container = document.getElementById('petals');

  for (let i = 0; i < PETAL_COUNT; i++) {
    const petal = document.createElement('div');
    petal.classList.add('petal');
    petal.textContent = PETALS_EMOJIS[Math.floor(Math.random() * PETALS_EMOJIS.length)];

    const size     = 0.8 + Math.random() * 1.4;
    const left     = Math.random() * 110 - 5;   // vw
    const duration = 6 + Math.random() * 10;    // s
    const delay    = Math.random() * 12;         // s

    petal.style.cssText = `
      left: ${left}vw;
      font-size: ${size}rem;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
    `;

    container.appendChild(petal);
  }
}

// ── BACKGROUND PARTICLES ─────────────────────
function spawnParticles() {
  const container = document.getElementById('particles');
  const colors    = ['#f9c6d3', '#f4a7b9', '#fce4ec', '#e8819e', '#ffffff'];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p    = document.createElement('div');
    p.classList.add('particle');
    const size = 4 + Math.random() * 12;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}vw;
      top: ${Math.random() * 100}vh;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${3 + Math.random() * 5}s;
      animation-delay: ${Math.random() * 5}s;
      opacity: ${0.1 + Math.random() * 0.4};
    `;
    container.appendChild(p);
  }
}

// ── 3-D TILT ON MOUSE MOVE ──────────────────
function addCardTilt() {
  const card = document.getElementById('card');

  document.addEventListener('mousemove', (e) => {
    if (card.classList.contains('opened')) return;

    const rect   = card.getBoundingClientRect();
    const cx     = rect.left + rect.width  / 2;
    const cy     = rect.top  + rect.height / 2;
    const dx     = (e.clientX - cx) / (rect.width  / 2);
    const dy     = (e.clientY - cy) / (rect.height / 2);
    const rotX   = -dy * 8;
    const rotY   =  dx * 8;

    card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });

  document.addEventListener('mouseleave', () => {
    if (!card.classList.contains('opened')) {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
  });
}

// ── OPEN CARD ────────────────────────────────
function openCard() {
  const card = document.getElementById('card');
  card.style.transform = '';        // clear tilt
  card.classList.add('opened');
  card.style.cursor = 'default';

  setTimeout(() => {
    launchConfetti();
    burstHearts();
  }, 800);
}

// ── CONFETTI ─────────────────────────────────
function launchConfetti() {
  const emojis = ['🎉', '🎊', '✨', '💖', '🌸', '🎈', '💕', '⭐', '🌷'];
  const burst  = document.getElementById('burst');

  for (let i = 0; i < 40; i++) {
    const el = document.createElement('span');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    const angle  = Math.random() * 360;
    const dist   = 60 + Math.random() * 180;
    const dx     = Math.cos((angle * Math.PI) / 180) * dist;
    const dy     = Math.sin((angle * Math.PI) / 180) * dist;
    const size   = 0.7 + Math.random() * 1.2;
    const dur    = 800 + Math.random() * 800;

    el.style.cssText = `
      position: absolute;
      font-size: ${size}rem;
      left: 50%;
      top: 50%;
      opacity: 1;
      pointer-events: none;
      transition: transform ${dur}ms cubic-bezier(.2,.6,.4,1), opacity ${dur}ms ease;
      z-index: 10;
    `;

    burst.style.position = 'relative';
    burst.appendChild(el);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transform  = `translate(${dx}px, ${dy}px) scale(${0.3 + Math.random()}) rotate(${angle}deg)`;
        el.style.opacity    = '0';
      });
    });

    setTimeout(() => el.remove(), dur + 100);
  }
}

// ── HEARTS FLOATING UP ───────────────────────
function burstHearts() {
  const hearts = ['💖', '💕', '💗', '❤️', '🩷'];

  for (let i = 0; i < 14; i++) {
    const h = document.createElement('div');
    h.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    const x    = 30 + Math.random() * 40;  // % from left of card
    const size = 1 + Math.random() * 1.5;

    h.style.cssText = `
      position: fixed;
      left: ${x}vw;
      bottom: 30%;
      font-size: ${size}rem;
      pointer-events: none;
      z-index: 99;
      animation: riseHeart ${2 + Math.random() * 2}s ${i * 120}ms ease-out forwards;
    `;

    document.body.appendChild(h);
    setTimeout(() => h.remove(), 4500);
  }

  // inject keyframe once
  if (!document.getElementById('rise-style')) {
    const style = document.createElement('style');
    style.id = 'rise-style';
    style.textContent = `
      @keyframes riseHeart {
        0%   { transform: translateY(0)   scale(0.5) rotate(0deg);   opacity: 1; }
        80%  { opacity: 0.8; }
        100% { transform: translateY(-55vh) scale(1.2) rotate(30deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}
