const canvas = document.createElement('canvas');
canvas.id = 'live-bg';
Object.assign(canvas.style, {
  position: 'fixed', top: '0', left: '0', width: '100%', height: '100%',
  zIndex: '-1', pointerEvents: 'none'
});
document.body.prepend(canvas);
const ctx = canvas.getContext('2d');
let w, h, particles = [];
function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

for (let i = 0; i < 70; i++) {
  particles.push({
    x: Math.random() * w, y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.65, vy: (Math.random() - 0.5) * 0.65,
    r: Math.random() * 2 + 1
  });
}

function animate() {
  ctx.clearRect(0, 0, w, h);
  for (let i = 0; i < particles.length; i++) {
    let p = particles[i];
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.75)';
    ctx.fill();
    for (let j = i + 1; j < particles.length; j++) {
      let q = particles[j];
      let dist = Math.hypot(p.x - q.x, p.y - q.y);
      if (dist < 135) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(99, 102, 241, ${1 - dist / 135})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animate);
}
animate();
