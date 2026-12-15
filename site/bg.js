let mouse = { x: -9999, y: -9999, hue: 195 };

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.hue = Math.round(((e.clientX / window.innerWidth) * 180 + (e.clientY / window.innerHeight) * 140 + 170) % 360);
  document.documentElement.style.setProperty('--hue', mouse.hue);

  document.querySelectorAll('.hero, .card').forEach((el) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    el.style.setProperty('--hue', mouse.hue);
  });
});

window.addEventListener('mouseleave', () => {
  mouse.x = -9999;
  mouse.y = -9999;
});

// Full-screen visible white/silver constellation mesh that turns vibrant colored near cursor
const bgCanvas = document.createElement('canvas');
Object.assign(bgCanvas.style, {
  position: 'fixed', inset: '0', width: '100%', height: '100%',
  zIndex: '-1', pointerEvents: 'none'
});
document.body.prepend(bgCanvas);
const ctx = bgCanvas.getContext('2d');

let w, h, particles = [];
function resizeBg() {
  w = bgCanvas.width = window.innerWidth;
  h = bgCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeBg);
resizeBg();

for (let i = 0; i < 85; i++) {
  particles.push({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.65,
    vy: (Math.random() - 0.5) * 0.65,
    r: Math.random() * 1.8 + 1.4
  });
}

function animateFullBg() {
  ctx.clearRect(0, 0, w, h);

  // Subtle cursor spotlight
  if (mouse.x > 0) {
    const grad = ctx.createRadialGradient(mouse.x, mouse.y, 10, mouse.x, mouse.y, 380);
    grad.addColorStop(0, `hsla(${mouse.hue}, 90%, 58%, 0.16)`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;

    const distMouse = Math.hypot(p.x - mouse.x, p.y - mouse.y);
    const nearCursor = distMouse < 220;

    // Draw node: crisp white normally, glowing theme color near cursor
    ctx.beginPath();
    ctx.arc(p.x, p.y, nearCursor ? p.r + 1.2 : p.r, 0, Math.PI * 2);
    ctx.fillStyle = nearCursor ? `hsl(${mouse.hue}, 95%, 68%)` : 'rgba(255, 255, 255, 0.65)';
    ctx.fill();

    // Connect node directly to cursor with bright colored beam
    if (distMouse < 195) {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.strokeStyle = `hsla(${mouse.hue}, 95%, 65%, ${(1 - distMouse / 195) * 0.85})`;
      ctx.lineWidth = 1.35;
      ctx.stroke();
    }

    // Connect nearby nodes: visible crisp white normally, colored near cursor
    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dist = Math.hypot(p.x - q.x, p.y - q.y);
      if (dist < 145) {
        const alpha = (1 - dist / 145) * (nearCursor ? 0.8 : 0.34);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = nearCursor
          ? `hsla(${mouse.hue}, 95%, 65%, ${alpha})`
          : `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = nearCursor ? 1.2 : 0.85;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateFullBg);
}
animateFullBg();

// Inside-card constellation lines: crisp white normally, glowing theme color when hovered
document.querySelectorAll('.hero, .card:not(.proj-card), .art-canvas').forEach((el) => {
  const isCanvas = el.tagName === 'CANVAS';
  const c = isCanvas ? el : document.createElement('canvas');
  if (!isCanvas) {
    c.className = 'card-canvas';
    el.prepend(c);
  }
  const container = isCanvas ? el.parentElement : el;
  const cCtx = c.getContext('2d');
  c.width = 800;
  c.height = 300;
  let hovered = false;
  container.addEventListener('mouseenter', () => { hovered = true; });
  container.addEventListener('mouseleave', () => { hovered = false; });

  const nodes = Array.from({ length: 24 }, () => ({
    x: Math.random() * c.width,
    y: Math.random() * c.height,
    vx: (Math.random() - 0.5) * 0.7,
    vy: (Math.random() - 0.5) * 0.7
  }));

  function drawCardWeb() {
    cCtx.clearRect(0, 0, c.width, c.height);
    nodes.forEach((n, i) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > c.width) n.vx *= -1;
      if (n.y < 0 || n.y > c.height) n.vy *= -1;

      cCtx.beginPath();
      cCtx.arc(n.x, n.y, hovered ? 2.6 : 1.8, 0, Math.PI * 2);
      cCtx.fillStyle = hovered ? `hsl(${mouse.hue}, 95%, 68%)` : 'rgba(255, 255, 255, 0.55)';
      cCtx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(n.x - nodes[j].x, n.y - nodes[j].y);
        if (d < 125) {
          const a = (1 - d / 125) * (hovered ? 0.75 : 0.28);
          cCtx.beginPath();
          cCtx.moveTo(n.x, n.y);
          cCtx.lineTo(nodes[j].x, nodes[j].y);
          cCtx.strokeStyle = hovered
            ? `hsla(${mouse.hue}, 95%, 65%, ${a})`
            : `rgba(255, 255, 255, ${a})`;
          cCtx.lineWidth = hovered ? 1.15 : 0.75;
          cCtx.stroke();
        }
      }
    });
    requestAnimationFrame(drawCardWeb);
  }
  drawCardWeb();
});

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

// Mobile touch support for live color-shifting aurora & constellation lines
window.addEventListener('touchmove', (e) => {
  if (e.touches && e.touches.length > 0) {
    const t = e.touches[0];
    mouse.x = t.clientX;
    mouse.y = t.clientY;
    mouse.hue = Math.round(((t.clientX / window.innerWidth) * 180 + (t.clientY / window.innerHeight) * 140 + 170) % 360);
    document.documentElement.style.setProperty('--hue', mouse.hue);
  }
}, { passive: true });
