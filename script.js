// ============================================
//  BUSHRA F. PORTFOLIO — JS INTERACTIONS
// ============================================

/* ---- TYPEWRITER ---- */
const phrases = [
  "AI & Data Science Student 🤖",
  "aspiring full stack developer 💻",
  "orator & anchor 🎤",
  "open source contributor 🌐",
  "designer & curator 🎨",
  "valorant league operations 🎮"
];

let phraseIdx = 0;
let charIdx = 0;
let deleting = false;
let typingTimeout;

function typeWriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const current = phrases[phraseIdx];
  if (!deleting) {
    el.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      typingTimeout = setTimeout(typeWriter, 1800);
    } else {
      typingTimeout = setTimeout(typeWriter, 75);
    }
  } else {
    el.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typingTimeout = setTimeout(typeWriter, 300);
    } else {
      typingTimeout = setTimeout(typeWriter, 40);
    }
  }
}

/* ---- CLOCK ---- */
function updateClock() {
  const now = new Date();
  const timeEl = document.getElementById('clock-time');
  const dateEl = document.getElementById('clock-date');

  if (timeEl) {
    const h = now.getHours().toString().padStart(2, '0');
    const m = now.getMinutes().toString().padStart(2, '0');
    const s = now.getSeconds().toString().padStart(2, '0');
    timeEl.textContent = `${h}:${m}:${s}`;
  }

  if (dateEl) {
    const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun',
                    'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const d = days[now.getDay()];
    const mo = months[now.getMonth()];
    const dt = now.getDate();
    dateEl.textContent = `${d}, ${mo} ${dt}`;
  }
}

/* ---- MOOD ROTATOR ---- */
const moods = [
  "coding & caffeinated ☕",
  "in valo ranked 🎮",
  "designing fits 👗",
  "studying hard 📚",
  "lo-fi & chill 🎵",
  "main character era 🌸",
  "bug hunting 🐛",
  "on the grind ✨"
];
let moodIdx = 0;

function rotateMood() {
  const el = document.getElementById('mood-display');
  if (!el) return;
  el.style.opacity = '0';
  setTimeout(() => {
    moodIdx = (moodIdx + 1) % moods.length;
    el.textContent = moods[moodIdx];
    el.style.opacity = '1';
    el.style.transition = 'opacity 0.5s ease';
  }, 400);
}

/* ---- SPEECH BUBBLE MESSAGES ---- */
const catMessages = [
  "meow~ welcome! ♪",
  "let's build something cool!",
  "nyaa~ check my skills!",
  "i love lo-fi beats 🎵",
  "valo player btw 🎮",
  "coding is purrfect!",
  "click me again~ 🐾",
  "bushra is awesome!",
  "stay cozy~ 🌙"
];
let catMsgIdx = 0;

function changeCatMessage() {
  const el = document.getElementById('speech-text');
  const bubble = document.getElementById('speech-bubble');
  if (!el || !bubble) return;

  catMsgIdx = (catMsgIdx + 1) % catMessages.length;
  bubble.style.animation = 'none';
  bubble.offsetHeight; // reflow
  bubble.style.animation = 'bubblePop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) both';
  el.textContent = catMessages[catMsgIdx];
}

/* ---- SCROLL-BASED ANIMATIONS ---- */
function observeFadeIns() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.glass-card, .timeline-item, .award-card, .edu-card, .stat-card').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

/* ---- SKILL BAR ANIMATION ---- */
function observeSkills() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-fill').forEach(bar => {
          bar.classList.add('animated');
        });
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.skill-category').forEach(cat => observer.observe(cat));
}

/* ---- NAVBAR ACTIVE STATE ---- */
function initNavScroll() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // scrolled class
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // active nav link
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ---- MOBILE MENU ---- */
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const links = document.getElementById('nav-links');

  toggle?.addEventListener('click', () => {
    links?.classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      links?.classList.remove('open');
    });
  });
}

/* ---- WIDGET DRAG (fun!) ---- */
function makeDraggable(el) {
  if (!el) return;
  let isDragging = false, startX, startY, origX, origY;

  el.addEventListener('mousedown', e => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    const rect = el.getBoundingClientRect();
    origX = rect.left;
    origY = rect.top;
    el.style.position = 'fixed';
    el.style.left = origX + 'px';
    el.style.top = origY + 'px';
    el.style.right = 'auto';
    el.style.bottom = 'auto';
    el.style.zIndex = '600';
    el.style.cursor = 'grabbing';
    el.style.userSelect = 'none';
  });

  window.addEventListener('mousemove', e => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    el.style.left = (origX + dx) + 'px';
    el.style.top = (origY + dy) + 'px';
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
    el.style.cursor = 'default';
  });
}

/* ---- PARTICLE EFFECT ON CLICK ---- */
function createParticle(x, y) {
  const emojis = ['🐾', '✿', '🌸', '♪', '⋆', '·', '★'];
  for (let i = 0; i < 5; i++) {
    const p = document.createElement('span');
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      pointer-events: none;
      font-size: ${Math.random() * 16 + 10}px;
      z-index: 9999;
      animation: particleFly 0.9s ease-out forwards;
      --tx: ${(Math.random() - 0.5) * 120}px;
      --ty: ${-(Math.random() * 100 + 40)}px;
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 950);
  }
}

// Inject particle keyframe
const particleStyle = document.createElement('style');
particleStyle.textContent = `
  @keyframes particleFly {
    0% { transform: translate(0,0) scale(1); opacity: 1; }
    100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
  }
`;
document.head.appendChild(particleStyle);

document.addEventListener('click', e => {
  // Don't fire on links/buttons
  if (!e.target.closest('a') && !e.target.closest('button')) {
    createParticle(e.clientX, e.clientY);
  }
});

/* ---- CURSOR TRAIL (subtle) ---- */
let trail = [];
const TRAIL_LENGTH = 8;

for (let i = 0; i < TRAIL_LENGTH; i++) {
  const dot = document.createElement('div');
  dot.style.cssText = `
    position: fixed;
    width: ${6 - i * 0.5}px;
    height: ${6 - i * 0.5}px;
    border-radius: 50%;
    background: rgba(176, 111, 216, ${0.5 - i * 0.05});
    pointer-events: none;
    z-index: 9000;
    transition: transform 0.1s;
    mix-blend-mode: multiply;
  `;
  document.body.appendChild(dot);
  trail.push({ el: dot, x: 0, y: 0 });
}

let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateTrail() {
  let prevX = mouseX, prevY = mouseY;
  trail.forEach((dot, i) => {
    const nextX = prevX;
    const nextY = prevY;
    dot.x += (nextX - dot.x) * (0.35 - i * 0.025);
    dot.y += (nextY - dot.y) * (0.35 - i * 0.025);
    dot.el.style.left = dot.x - 3 + 'px';
    dot.el.style.top = dot.y - 3 + 'px';
    prevX = dot.x;
    prevY = dot.y;
  });
  requestAnimationFrame(animateTrail);
}

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  typeWriter();
  updateClock();
  setInterval(updateClock, 1000);
  setInterval(rotateMood, 5000);
  observeFadeIns();
  observeSkills();
  initNavScroll();
  initMobileMenu();

  // Cat click message
  const catWidget = document.getElementById('cat-widget');
  const catMascot = document.getElementById('cat-mascot');
  catWidget?.addEventListener('click', changeCatMessage);
  catMascot?.addEventListener('click', changeCatMessage);

  // Make widgets draggable
  ['music-widget', 'clock-widget', 'mood-widget'].forEach(id => {
    makeDraggable(document.getElementById(id));
  });

  // Start cursor trail
  animateTrail();

  console.log('%c🐱 meow! welcome to bushra\'s portfolio~', 
    'font-size:16px;color:#b06fd8;font-family:monospace;');
  console.log('%c✿ built with lo-fi vibes & lavender dreams ✿',
    'font-size:12px;color:#e891c7;font-family:monospace;');
});
