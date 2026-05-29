/* ── main.js ── */

/* =============================================
   SCROLL REVEAL (IntersectionObserver)
   ============================================= */
const revealEls = document.querySelectorAll('.reveal-up');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

// Hero elements visible immediately on load
window.addEventListener('load', () => {
  document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 180);
  });
  document.querySelectorAll(':not(.hero) .reveal-up').forEach(el => observer.observe(el));
});

/* =============================================
   AUDIO PLAYER
   ============================================= */
const audio   = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const barFill = document.getElementById('barFill');
const vinyl   = document.getElementById('vinyl');

// Try to read a custom filename from the src
const trackName = document.getElementById('trackName');
if (audio.src) {
  const fname = decodeURIComponent(audio.src.split('/').pop());
  trackName.textContent = fname || 'Your Song ♪';
}

function togglePlay() {
  if (audio.paused) {
    audio.play().then(() => {
      playBtn.textContent = '⏸';
      vinyl.classList.add('spinning');
    }).catch(() => {
      // Song file not found yet — show friendly note
      trackName.textContent = 'Add song.mp3 to assets/ 🎵';
    });
  } else {
    audio.pause();
    playBtn.textContent = '▶';
    vinyl.classList.remove('spinning');
  }
}

audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    barFill.style.width = (audio.currentTime / audio.duration * 100) + '%';
  }
});

audio.addEventListener('ended', () => {
  playBtn.textContent = '▶';
  vinyl.classList.remove('spinning');
  barFill.style.width = '0%';
});

/* =============================================
   CURSOR SPARKLE (desktop only)
   ============================================= */
if (window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.85) spawnSpark(e.clientX, e.clientY);
  });
}

function spawnSpark(x, y) {
  const el = document.createElement('span');
  el.className = 'cursor-spark';
  el.textContent = ['✦','★','·','♥'][Math.floor(Math.random() * 4)];
  el.style.cssText = `
    position:fixed; left:${x}px; top:${y}px; pointer-events:none;
    font-size:${10 + Math.random() * 14}px;
    color:${['#c9a84c','#d9849a','#e8c97a'][Math.floor(Math.random()*3)]};
    z-index:9999; opacity:1;
    transform: translate(-50%,-50%);
    animation: sparkFade .9s forwards ease-out;
  `;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

// Inject keyframe once
const style = document.createElement('style');
style.textContent = `
  @keyframes sparkFade {
    0%   { opacity:1; transform: translate(-50%,-50%) scale(1)   translateY(0); }
    100% { opacity:0; transform: translate(-50%,-50%) scale(0.3) translateY(-30px); }
  }
`;
document.head.appendChild(style);