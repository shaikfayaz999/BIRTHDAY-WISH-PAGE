const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const hearts = [];

document.addEventListener('click', (e) => {
  for (let i = 0; i < 10; i++) {
    hearts.push({
      x: e.clientX,
      y: e.clientY,
      size: Math.random() * 20 + 10,
      dx: (Math.random() - 0.5) * 4,
      dy: Math.random() * -3 - 1,
      alpha: 1,
    });
  }
});

function drawHeart(x, y, size, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 20, size / 20);
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(0, -3, -5, -5, -5, -10);
  ctx.bezierCurveTo(-5, -15, 0, -17, 0, -20);
  ctx.bezierCurveTo(0, -17, 5, -15, 5, -10);
  ctx.bezierCurveTo(5, -5, 0, -3, 0, 0);
  ctx.fillStyle = '#ff007f';
  ctx.fill();
  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < hearts.length; i++) {
    let h = hearts[i];
    h.x += h.dx;
    h.y += h.dy;
    h.alpha -= 0.01;
    if (h.alpha <= 0) {
      hearts.splice(i, 1);
      i--;
    } else {
      drawHeart(h.x, h.y, h.size, h.alpha);
    }
  }
  requestAnimationFrame(animate);
}

animate();
