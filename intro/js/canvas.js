const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let w, h;
let time = 0;

const colors = [
  "#00eaff",
  "#7b5cff",
  "#ff35cf"
];

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  w = innerWidth;
  h = innerHeight;

  canvas.width = w * dpr;
  canvas.height = h * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawWave(index) {
  const color = colors[index % colors.length];

  ctx.beginPath();

  for (let x = 0; x <= w; x += 3) {
    const y =
      h / 2 +
      Math.sin(x * 0.008 + time + index) * 80 +
      Math.cos(x * 0.003 + time) * 35;

    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }

  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.shadowBlur = 30;
  ctx.shadowColor = color;
  ctx.globalAlpha = 0.45;

  ctx.stroke();

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}

function animate() {
  ctx.clearRect(0, 0, w, h);

  for (let i = 0; i < 5; i++) {
    drawWave(i);
  }

  time += 0.018;

  requestAnimationFrame(animate);
}

window.addEventListener("resize", resize);

resize();
animate();