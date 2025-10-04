// ===== Countdown Timer =====
const countdown = document.getElementById("countdown");
// Stop background music after 30 seconds
const bgMusic = document.getElementById("bgMusic");

// Play music on page load (some browsers require user interaction)
bgMusic.play().catch(() => { /* ignore autoplay block */ });

// Stop music after 30 seconds
setTimeout(() => {
  bgMusic.pause();
  bgMusic.currentTime = 0; // optional: reset to start
}, 30000); // 30 seconds
// 30 seconds = 30000 milliseconds


// Set her next birthday here (YYYY-MM-DD)
const nextBirthday = new Date("2026-05-10T00:00:00"); 

function updateCountdown() {
  const now = new Date();
  const diff = nextBirthday - now;

  if (diff <= 0) {
    countdown.textContent = "🎉 It's her Birthday today! 🎂🎁";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  countdown.textContent = `${days}d ${hours}h ${mins}m ${secs}s`;
}

setInterval(updateCountdown, 1000);
updateCountdown();


// ===== Surprise Button & Heart Animation =====
function createHeart() {
  const heartsContainer = document.getElementById("hearts");
  const heart = document.createElement("div");
  heart.classList.add("heart");

  // Random horizontal position
  heart.style.left = Math.random() * 90 + "%";

  // Random animation duration
  heart.style.animationDuration = 2 + Math.random() * 2 + "s";

  heartsContainer.appendChild(heart);

  // Remove heart after animation
  setTimeout(() => {
    heart.remove();
  }, 4000);
}

document.getElementById("surpriseBtn").addEventListener("click", function () {
  const surprise = document.getElementById("surprise");
  const isVisible = !surprise.classList.contains("hidden");

  if (!isVisible) {
    // Show the surprise
    surprise.classList.remove("hidden");
    this.textContent = "Hide Surprise 💞";

    // Generate multiple hearts
    const interval = setInterval(createHeart, 200);
    setTimeout(() => clearInterval(interval), 2000); // 10 hearts total
  } else {
    surprise.classList.add("hidden");
    this.textContent = "Click for a Surprise 🎁";
  }
});


// ===== Confetti Animation =====
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let confetti = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createConfetti() {
  for (let i = 0; i < 150; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 10 + 10,
      color: `hsl(${Math.random() * 360}, 100%, 70%)`,
      tilt: Math.random() * 10 - 10
    });
  }
}
createConfetti();

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confetti.forEach((c) => {
    ctx.beginPath();
    ctx.fillStyle = c.color;
    ctx.moveTo(c.x + c.tilt + c.r, c.y);
    ctx.lineTo(c.x + c.tilt, c.y + c.r);
    ctx.lineTo(c.x + c.tilt - c.r, c.y);
    ctx.fill();
  });
  updateConfetti();
  requestAnimationFrame(drawConfetti);
}

function updateConfetti() {
  confetti.forEach(c => {
    c.y += 1;
    c.tilt += Math.random() * 0.1 - 0.05;
    if (c.y > canvas.height) {
      c.y = -10;
      c.x = Math.random() * canvas.width;
    }
  });
}
drawConfetti();
