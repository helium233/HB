/* ── particles.js — floating hearts, stars, petals ── */
(function () {
  const canvas = document.getElementById('particleCanvas');
  const ctx    = canvas.getContext('2d');

  let W, H, particles = [];

  const SYMBOLS = ['✦', '★', '♥', '✿', '❋', '·'];
  const COLORS  = ['#c9a84c', '#e8c97a', '#f2c4ce', '#d9849a', '#8a6a1f', '#fde8ee'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(true); }

    reset(init = false) {
      this.x     = Math.random() * W;
      this.y     = init ? Math.random() * H : H + 20;
      this.vy    = -(0.3 + Math.random() * 0.8);
      this.vx    = (Math.random() - 0.5) * 0.4;
      this.size  = 9 + Math.random() * 14;
      this.alpha = 0.08 + Math.random() * 0.22;
      this.char  = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      this.color = COLORS [Math.floor(Math.random() * COLORS.length)];
      this.rot   = Math.random() * Math.PI * 2;
      this.rotV  = (Math.random() - 0.5) * 0.02;
    }

    update() {
      this.y   += this.vy;
      this.x   += this.vx;
      this.rot += this.rotV;
      if (this.y < -20) this.reset();
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle   = this.color;
      ctx.font        = `${this.size}px serif`;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot);
      ctx.fillText(this.char, -this.size / 2, this.size / 2);
      ctx.restore();
    }
  }

  function init() {
    resize();
    particles = Array.from({ length: 55 }, () => new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  init();
  loop();

  /* ── confetti burst ── */
  window.burstConfetti = function () {
    const burst = [];
    for (let i = 0; i < 80; i++) {
      burst.push({
        x:    W / 2,
        y:    H * 0.6,
        vx:   (Math.random() - 0.5) * 14,
        vy:   -(4 + Math.random() * 12),
        size: 10 + Math.random() * 16,
        alpha: 1,
        char:  SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        color: COLORS [Math.floor(Math.random() * COLORS.length)],
        rot:   0,
        rotV:  (Math.random() - 0.5) * 0.12,
      });
    }

    let frame = 0;
    function animBurst() {
      frame++;
      burst.forEach(p => {
        p.x     += p.vx;
        p.y     += p.vy;
        p.vy    += 0.25;
        p.alpha -= 0.012;
        p.rot   += p.rotV;

        if (p.alpha > 0) {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle   = p.color;
          ctx.font        = `${p.size}px serif`;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillText(p.char, -p.size / 2, p.size / 2);
          ctx.restore();
        }
      });
      if (frame < 120) requestAnimationFrame(animBurst);
    }
    animBurst();
  };
})();