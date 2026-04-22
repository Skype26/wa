/* hearts.js - Animación de corazones y capibaras flotando */

(function () {
  const canvas = document.getElementById('hearts-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H;
  const particles = [];
  const SYMBOLS = ['❤️','💕','🦔','💗','🌸','💖','✨','🍓'];
  const COUNT = 28;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function createParticle() {
    return {
      x:    rand(0, W),
      y:    rand(H + 20, H + 80),
      size: rand(14, 30),
      speed: rand(0.4, 1.2),
      drift: rand(-0.4, 0.4),
      opacity: rand(0.4, 0.9),
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      wobble: rand(0, Math.PI * 2),
      wobbleSpeed: rand(0.01, 0.03),
    };
  }

  function init() {
    resize();
    for (let i = 0; i < COUNT; i++) {
      const p = createParticle();
      p.y = rand(0, H); // esparcir al inicio
      particles.push(p);
    }
    window.addEventListener('resize', resize);
    requestAnimationFrame(loop);
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p, i) => {
      p.wobble += p.wobbleSpeed;
      p.x += p.drift + Math.sin(p.wobble) * 0.5;
      p.y -= p.speed;
      ctx.globalAlpha = p.opacity;
      ctx.font = `${p.size}px serif`;
      ctx.fillText(p.symbol, p.x, p.y);
      if (p.y < -50) particles[i] = createParticle();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }

  init();
})();
