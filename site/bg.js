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

// Typing animation for hero role text
const roles = [
  "BS Robotics & AI Student @ UOL",
  "ServiceNow Admin & Developer Intern",
  "Linux, Docker & AWS Cloud Enthusiast"
];
const typeEl = document.getElementById("typed-role");
if (typeEl) {
  let rIdx = 0, cIdx = 0, deleting = false;
  function typeLoop() {
    const current = roles[rIdx];
    typeEl.textContent = deleting ? current.slice(0, --cIdx) : current.slice(0, ++cIdx);
    if (!deleting && cIdx === current.length) {
      deleting = true; setTimeout(typeLoop, 1600);
    } else if (deleting && cIdx === 0) {
      deleting = false; rIdx = (rIdx + 1) % roles.length; setTimeout(typeLoop, 400);
    } else {
      setTimeout(typeLoop, deleting ? 35 : 65);
    }
  }
  typeLoop();
}

// Live /health.txt status indicator in footer
const footer = document.querySelector("footer");
if (footer) {
  fetch("health.txt")
    .then(res => res.ok ? res.text() : Promise.reject())
    .then(txt => {
      if (txt.trim() === "OK") {
        const pill = document.createElement("div");
        pill.style.cssText = "margin-top:8px;font-size:0.82rem;color:#34d399;font-weight:600;";
        pill.innerHTML = "&#9679; Container Health: OK (nginx:alpine)";
        footer.appendChild(pill);
      }
    }).catch(() => {});
}

// Live glowing cyber-mesh animation inside project card banners
document.querySelectorAll('.art-canvas').forEach((c) => {
  const ctx = c.getContext('2d');
  c.width = 450; c.height = 205;
  const theme = c.dataset.theme;
  const color = theme === 'ai' ? '#e879f9' : theme === 'motors' ? '#2dd4bf' : theme === 'sn' ? '#62d84e' : '#38bdf8';
  const nodes = Array.from({length: 22}, () => ({
    x: Math.random() * c.width, y: Math.random() * c.height,
    vx: (Math.random() - 0.5) * 0.9, vy: (Math.random() - 0.5) * 0.9
  }));
  function drawCardMesh() {
    ctx.clearRect(0, 0, c.width, c.height);
    nodes.forEach((n, i) => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > c.width) n.vx *= -1;
      if (n.y < 0 || n.y > c.height) n.vy *= -1;
      ctx.beginPath(); ctx.arc(n.x, n.y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(n.x - nodes[j].x, n.y - nodes[j].y);
        if (d < 95) {
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = color; ctx.globalAlpha = 1 - d / 95; ctx.stroke(); ctx.globalAlpha = 1;
        }
      }
    });
    requestAnimationFrame(drawCardMesh);
  }
  drawCardMesh();
});

// Auto-inject glowing cyber-mesh into .hero and .card boxes on Home, Experience, and Contact
document.querySelectorAll('.hero, .card:not(.proj-card)').forEach((box, idx) => {
  const c = document.createElement('canvas');
  c.className = 'card-canvas';
  box.prepend(c);
  const ctx = c.getContext('2d');
  c.width = 800; c.height = 300;
  const palette = ['#38bdf8', '#a855f7', '#2dd4bf', '#62d84e'];
  const color = palette[idx % palette.length];
  const nodes = Array.from({length: 24}, () => ({
    x: Math.random() * c.width, y: Math.random() * c.height,
    vx: (Math.random() - 0.5) * 0.75, vy: (Math.random() - 0.5) * 0.75
  }));
  function drawBoxMesh() {
    ctx.clearRect(0, 0, c.width, c.height);
    nodes.forEach((n, i) => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > c.width) n.vx *= -1;
      if (n.y < 0 || n.y > c.height) n.vy *= -1;
      ctx.beginPath(); ctx.arc(n.x, n.y, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(n.x - nodes[j].x, n.y - nodes[j].y);
        if (d < 120) {
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = color; ctx.globalAlpha = 1 - d / 120; ctx.stroke(); ctx.globalAlpha = 1;
        }
      }
    });
    requestAnimationFrame(drawBoxMesh);
  }
  drawBoxMesh();
});

// Cursor-reactive color-shifting spotlight & magnetic particle connections
let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, hue: 195 };
const cursorGlow = document.createElement('div');
Object.assign(cursorGlow.style, {
  position: 'fixed', inset: '0', pointerEvents: 'none', zIndex: '-1',
  transition: 'background 0.12s ease-out'
});
document.body.prepend(cursorGlow);

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.hue = Math.round(((e.clientX / window.innerWidth) * 160 + (e.clientY / window.innerHeight) * 120 + 170) % 360);

  // Full-screen dynamic color-shifting aurora following cursor
  cursorGlow.style.background = `radial-gradient(600px circle at ${mouse.x}px ${mouse.y}px, hsla(${mouse.hue}, 90%, 58%, 0.22), transparent 65%)`;

  // Per-card local spotlight & dynamic color shift
  document.querySelectorAll('.hero, .card').forEach((el) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    el.style.setProperty('--hue', mouse.hue);
  });
});

// Overlay interactive cursor-connected nodes that shift color as cursor moves
const curCanvas = document.createElement('canvas');
Object.assign(curCanvas.style, {
  position: 'fixed', inset: '0', width: '100%', height: '100%',
  pointerEvents: 'none', zIndex: '-1'
});
document.body.prepend(curCanvas);
const cCtx = curCanvas.getContext('2d');
function resizeCur() { curCanvas.width = window.innerWidth; curCanvas.height = window.innerHeight; }
window.addEventListener('resize', resizeCur);
resizeCur();

const cNodes = Array.from({ length: 45 }, () => ({
  x: Math.random() * curCanvas.width,
  y: Math.random() * curCanvas.height,
  vx: (Math.random() - 0.5) * 0.7,
  vy: (Math.random() - 0.5) * 0.7
}));

function animateCursorWeb() {
  cCtx.clearRect(0, 0, curCanvas.width, curCanvas.height);
  const col = `hsl(${mouse.hue}, 95%, 65%)`;
  cNodes.forEach((n) => {
    n.x += n.vx; n.y += n.vy;
    if (n.x < 0 || n.x > curCanvas.width) n.vx *= -1;
    if (n.y < 0 || n.y > curCanvas.height) n.vy *= -1;
    const dist = Math.hypot(n.x - mouse.x, n.y - mouse.y);
    if (dist < 185) {
      cCtx.beginPath();
      cCtx.moveTo(n.x, n.y);
      cCtx.lineTo(mouse.x, mouse.y);
      cCtx.strokeStyle = `hsla(${mouse.hue}, 95%, 65%, ${1 - dist / 185})`;
      cCtx.lineWidth = 1.2;
      cCtx.stroke();

      cCtx.beginPath();
      cCtx.arc(n.x, n.y, 3, 0, Math.PI * 2);
      cCtx.fillStyle = col;
      cCtx.fill();
    }
  });
  requestAnimationFrame(animateCursorWeb);
}
animateCursorWeb();

window.addEventListener('mousemove', (e) => {
  const globalHue = Math.round(((e.clientX / window.innerWidth) * 180 + (e.clientY / window.innerHeight) * 140 + 170) % 360);
  document.documentElement.style.setProperty('--hue', globalHue);
});
