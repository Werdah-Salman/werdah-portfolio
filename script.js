// ── Navbar scroll effect ──
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── Animated subtitle ──
const texts = [
  'Electrical Engineering Student',
  'Future Engineer',
  'Problem Solver',
  'Technology Enthusiast',
  'Innovator'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const target = document.getElementById('animated-text');

function type() {
  const current = texts[textIndex];
  if (isDeleting) {
    target.textContent = current.substring(0, charIndex--);
  } else {
    target.textContent = current.substring(0, charIndex++);
  }
  if (!isDeleting && charIndex === current.length + 1) {
    isDeleting = true;
    setTimeout(type, 1500);
    return;
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
  }
  setTimeout(type, isDeleting ? 50 : 100);
}
type();

// ── Scroll animations ──
const faders = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });
faders.forEach(fader => observer.observe(fader));

// ── Shimmery pink star canvas ──
const canvas = document.getElementById('circuit-canvas');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

// Stars
const stars = [];
for (let i = 0; i < 120; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2 + 1,
    opacity: Math.random(),
    speed: Math.random() * 0.02 + 0.005,
    twinkle: Math.random() * Math.PI * 2
  });
}

// Circuit nodes
const nodes = [];
for (let i = 0; i < 25; i++) {
  nodes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4
  });
}

function drawStar(x, y, size, opacity) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = `rgba(248, 187, 208, ${opacity})`;
  ctx.shadowColor = '#ff69b4';
  ctx.shadowBlur = 6;
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(size * 0.3, size * 0.3);
    ctx.lineTo(0, size);
    ctx.lineTo(-size * 0.3, size * 0.3);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw twinkling stars
  stars.forEach(star => {
    star.twinkle += star.speed;
    star.opacity = (Math.sin(star.twinkle) + 1) / 2;
    drawStar(star.x, star.y, star.size * 3, star.opacity * 0.8);
  });

  // Draw circuit lines
  nodes.forEach(node => {
    node.x += node.vx;
    node.y += node.vy;
    if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
    if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

    nodes.forEach(other => {
      const dist = Math.hypot(node.x - other.x, node.y - other.y);
      if (dist < 160) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 150, 180, ${(1 - dist / 160) * 0.5})`;
        ctx.lineWidth = 0.8;
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
    });

    ctx.beginPath();
    ctx.arc(node.x, node.y, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 150, 180, 0.5)';
    ctx.shadowColor = '#F8BBD0';
    ctx.shadowBlur = 4;
    ctx.fill();
  });

  requestAnimationFrame(animate);
}
animate();

// ── Scroll progress bar ──
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  document.getElementById('progress-bar').style.width = progress + '%';
});

// ── Dark/Light mode toggle ──
const toggle = document.getElementById('theme-toggle');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  toggle.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
});

// ── Glitter particles ──
const colors = ['#F8BBD0', '#f48fb1', '#fce4ec', '#ff80ab', '#ffffff'];
for (let i = 0; i < 40; i++) {
  const glitter = document.createElement('div');
  glitter.classList.add('glitter');
  glitter.style.left = Math.random() * 100 + 'vw';
  glitter.style.top = Math.random() * 100 + 'vh';
  glitter.style.background = colors[Math.floor(Math.random() * colors.length)];
  glitter.style.animationDelay = Math.random() * 3 + 's';
  glitter.style.animationDuration = (Math.random() * 3 + 2) + 's';
  glitter.style.width = (Math.random() * 4 + 2) + 'px';
  glitter.style.height = glitter.style.width;
  document.body.appendChild(glitter);
}