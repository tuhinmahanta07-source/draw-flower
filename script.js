const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight - 120;
}

const flowers = [];

/* ---------- INPUT (DESKTOP + MOBILE) ---------- */
function addFlower(x, y) {
  flowers.push(new Flower(x, y));
}

canvas.addEventListener("click", (e) => {
  addFlower(e.clientX, e.clientY);
});

canvas.addEventListener(
  "touchstart",
  (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    addFlower(touch.clientX, touch.clientY);
  },
  { passive: false }
);

/* ---------- FLOWER CLASS ---------- */
class Flower {
  constructor(x, y) {
    this.x = x;
    this.y = y;

    // growth
    this.growth = 0;
    this.height = 0;
    this.maxHeight = 80 + Math.random() * 60;

    // wind
    this.windOffset = Math.random() * Math.PI * 2;
    this.windStrength = 10 + Math.random() * 10;

    // color
    this.color = randomColor();
  }

  grow() {
    if (this.growth < 1) {
      this.growth += 0.015;
      this.height = this.maxHeight * easeOutCubic(this.growth);
    }
  }

  drawStem(time) {
    const sway =
      Math.sin(time * 0.002 + this.windOffset) *
      this.windStrength *
      this.growth;

    ctx.strokeStyle = "rgba(0,255,120,0.8)";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.quadraticCurveTo(
      this.x + sway,
      this.y - this.height / 2,
      this.x + sway * 1.2,
      this.y - this.height
    );
    ctx.stroke();
  }

  drawPetals(time) {
    const sway =
      Math.sin(time * 0.002 + this.windOffset) *
      this.windStrength *
      this.growth;

    ctx.save();
    ctx.translate(this.x + sway * 1.2, this.y - this.height);
    ctx.rotate(sway * 0.01);

    ctx.shadowBlur = 20;
    ctx.shadowColor = this.color;

    for (let i = 0; i < 5; i++) {
      ctx.rotate((Math.PI * 2) / 5);
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.ellipse(0, -8, 6, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  update(time) {
    this.grow();
    this.drawStem(time);
    this.drawPetals(time);
  }
}

/* ---------- UTILITIES ---------- */
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function randomColor() {
  const colors = ["#ff5fd2", "#ff8c00", "#b56bff", "#ff4d4d"];
  return colors[Math.floor(Math.random() * colors.length)];
}

/* ---------- ANIMATION LOOP ---------- */
function animate(time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  flowers.forEach((flower) => flower.update(time));
  requestAnimationFrame(animate);
}

animate();
