const storageKey = "dinofly-best-score";

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const scoreLabel = document.getElementById("score");
const bestLabel = document.getElementById("best");
const statusMessage = document.getElementById("status-message");
const restartButton = document.getElementById("restart-button");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;
const GROUND_HEIGHT = 44;
const BIRD_X = 90;
const BIRD_RADIUS = 16;
const GRAVITY = 1500;
const FLAP_VELOCITY = -420;
const MAX_FALL_SPEED = 620;
const PIPE_WIDTH = 60;
const PIPE_GAP = 165;
const MIN_PIPE_SPEED = 170;
const MAX_PIPE_SPEED = 260;
const PIPE_INTERVAL_S = 1.5;

const START = 0;
const PLAYING = 1;
const GAME_OVER = 2;

const state = {
  mode: START,
  birdY: HEIGHT / 2,
  velocity: 0,
  pipes: [],
  spawnTimer: PIPE_INTERVAL_S,
  score: 0,
  lastTime: 0,
  rafHandle: null,
};

restartButton.addEventListener("click", () => {
  resetGame();
  draw();
});

canvas.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  handleFlapInput();
});

window.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    event.preventDefault();
    handleFlapInput();
  }
});

loadBest();
resetGame();
draw();

function handleFlapInput() {
  if (state.mode === START) {
    state.mode = PLAYING;
    statusMessage.classList.add("hidden");
    startLoop();
  }
  if (state.mode === GAME_OVER) {
    resetGame();
    state.mode = PLAYING;
    statusMessage.classList.add("hidden");
    startLoop();
    return;
  }
  if (state.mode === PLAYING) {
    state.velocity = FLAP_VELOCITY;
  }
}

function resetGame() {
  stopLoop();
  state.mode = START;
  state.birdY = HEIGHT / 2;
  state.velocity = 0;
  state.pipes = [];
  state.spawnTimer = PIPE_INTERVAL_S;
  state.score = 0;
  scoreLabel.textContent = "0";
  statusMessage.textContent = "Tap, click, or press SPACE to start flapping!";
  statusMessage.classList.remove("hidden");
}

function startLoop() {
  state.lastTime = performance.now();
  state.rafHandle = requestAnimationFrame(loop);
}

function stopLoop() {
  if (state.rafHandle) {
    cancelAnimationFrame(state.rafHandle);
    state.rafHandle = null;
  }
}

function loop(timestamp) {
  const dt = Math.min(0.05, (timestamp - state.lastTime) / 1000);
  state.lastTime = timestamp;

  update(dt);
  draw();

  if (state.mode === PLAYING) {
    state.rafHandle = requestAnimationFrame(loop);
  }
}

function pipeSpeed() {
  return Math.min(MAX_PIPE_SPEED, MIN_PIPE_SPEED + state.score * 4);
}

function update(dt) {
  state.velocity = Math.min(MAX_FALL_SPEED, state.velocity + GRAVITY * dt);
  state.birdY = Math.max(0, state.birdY + state.velocity * dt);

  const groundY = HEIGHT - GROUND_HEIGHT;
  if (state.birdY + BIRD_RADIUS >= groundY) {
    state.birdY = groundY - BIRD_RADIUS;
    endGame();
    return;
  }

  state.spawnTimer -= dt;
  if (state.spawnTimer <= 0) {
    spawnPipe();
    state.spawnTimer = PIPE_INTERVAL_S;
  }

  const speed = pipeSpeed();
  for (const pipe of state.pipes) {
    pipe.x -= speed * dt;

    if (!pipe.passed && pipe.x + PIPE_WIDTH < BIRD_X - BIRD_RADIUS) {
      pipe.passed = true;
      state.score += 1;
      scoreLabel.textContent = String(state.score);
    }

    if (circleHitsPipe(pipe)) {
      endGame();
      return;
    }
  }

  state.pipes = state.pipes.filter((pipe) => pipe.x + PIPE_WIDTH > -5);
}

function spawnPipe() {
  const margin = 60;
  const gapCenter = margin + PIPE_GAP / 2 + Math.random() * (HEIGHT - GROUND_HEIGHT - margin * 2 - PIPE_GAP);
  state.pipes.push({
    x: WIDTH + PIPE_WIDTH,
    gapTop: gapCenter - PIPE_GAP / 2,
    gapBottom: gapCenter + PIPE_GAP / 2,
    passed: false,
  });
}

function circleHitsPipe(pipe) {
  const closestX = clamp(BIRD_X, pipe.x, pipe.x + PIPE_WIDTH);
  return rectHitsCircle(pipe.x, 0, PIPE_WIDTH, pipe.gapTop, closestX) ||
    rectHitsCircle(pipe.x, pipe.gapBottom, PIPE_WIDTH, HEIGHT - GROUND_HEIGHT - pipe.gapBottom, closestX);
}

function rectHitsCircle(rx, ry, rw, rh, closestX) {
  if (rh <= 0) return false;
  const closestY = clamp(state.birdY, ry, ry + rh);
  const dx = BIRD_X - closestX;
  const dy = state.birdY - closestY;
  return dx * dx + dy * dy < BIRD_RADIUS * BIRD_RADIUS;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function endGame() {
  state.mode = GAME_OVER;
  stopLoop();
  statusMessage.textContent = `Game over! Score: ${state.score}. Tap, click, or press SPACE to try again.`;
  statusMessage.classList.remove("hidden");
  saveBest(state.score);
  draw();
}

function draw() {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  for (const pipe of state.pipes) {
    drawPipe(pipe);
  }

  drawGround();
  drawBird();
}

function drawPipe(pipe) {
  const capHeight = 18;

  ctx.fillStyle = "#78350f";
  ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.gapTop);
  ctx.fillRect(pipe.x, pipe.gapBottom, PIPE_WIDTH, HEIGHT - GROUND_HEIGHT - pipe.gapBottom);

  ctx.fillStyle = "#92400e";
  ctx.fillRect(pipe.x - 4, Math.max(0, pipe.gapTop - capHeight), PIPE_WIDTH + 8, capHeight);
  ctx.fillRect(pipe.x - 4, pipe.gapBottom, PIPE_WIDTH + 8, capHeight);

  ctx.strokeStyle = "rgba(0,0,0,0.25)";
  ctx.lineWidth = 2;
  for (let y = 10; y < pipe.gapTop; y += 22) {
    ctx.beginPath();
    ctx.moveTo(pipe.x + 6, y);
    ctx.lineTo(pipe.x + PIPE_WIDTH - 6, y);
    ctx.stroke();
  }
  for (let y = pipe.gapBottom + 10; y < HEIGHT - GROUND_HEIGHT; y += 22) {
    ctx.beginPath();
    ctx.moveTo(pipe.x + 6, y);
    ctx.lineTo(pipe.x + PIPE_WIDTH - 6, y);
    ctx.stroke();
  }
}

function drawGround() {
  const groundY = HEIGHT - GROUND_HEIGHT;
  ctx.fillStyle = "#854d0e";
  ctx.fillRect(0, groundY, WIDTH, GROUND_HEIGHT);
  ctx.fillStyle = "#422006";
  for (let x = 0; x < WIDTH; x += 20) {
    ctx.fillRect(x, groundY, 10, 6);
  }
}

function drawBird() {
  const angle = clamp(state.velocity / 700, -0.5, 1.1);
  const wingUp = state.velocity < 60;

  ctx.save();
  ctx.translate(BIRD_X, state.birdY);
  ctx.rotate(angle);

  // tail
  ctx.fillStyle = "#64748b";
  ctx.beginPath();
  ctx.moveTo(-BIRD_RADIUS - 2, 0);
  ctx.lineTo(-BIRD_RADIUS - 16, -8);
  ctx.lineTo(-BIRD_RADIUS - 16, 8);
  ctx.closePath();
  ctx.fill();

  // wing
  ctx.fillStyle = "#475569";
  ctx.beginPath();
  ctx.moveTo(-4, -2);
  if (wingUp) {
    ctx.lineTo(-2, -BIRD_RADIUS - 18);
    ctx.lineTo(14, -6);
  } else {
    ctx.lineTo(-2, BIRD_RADIUS + 14);
    ctx.lineTo(14, 4);
  }
  ctx.closePath();
  ctx.fill();

  // body
  ctx.fillStyle = "#94a3b8";
  ctx.beginPath();
  ctx.ellipse(0, 0, BIRD_RADIUS, BIRD_RADIUS * 0.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // head crest
  ctx.fillStyle = "#94a3b8";
  ctx.beginPath();
  ctx.ellipse(BIRD_RADIUS * 0.55, -BIRD_RADIUS * 0.55, BIRD_RADIUS * 0.55, BIRD_RADIUS * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#64748b";
  ctx.beginPath();
  ctx.moveTo(BIRD_RADIUS * 0.5, -BIRD_RADIUS - 2);
  ctx.lineTo(BIRD_RADIUS * 1.1, -BIRD_RADIUS - 14);
  ctx.lineTo(BIRD_RADIUS * 0.95, -BIRD_RADIUS + 2);
  ctx.closePath();
  ctx.fill();

  // beak
  ctx.fillStyle = "#f59e0b";
  ctx.beginPath();
  ctx.moveTo(BIRD_RADIUS * 0.9, -BIRD_RADIUS * 0.45);
  ctx.lineTo(BIRD_RADIUS * 1.7, -BIRD_RADIUS * 0.25);
  ctx.lineTo(BIRD_RADIUS * 0.9, -BIRD_RADIUS * 0.05);
  ctx.closePath();
  ctx.fill();

  // eye
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(BIRD_RADIUS * 0.6, -BIRD_RADIUS * 0.6, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function loadBest() {
  const saved = Number(localStorage.getItem(storageKey)) || 0;
  bestLabel.textContent = String(saved);
}

function saveBest(score) {
  const saved = Number(localStorage.getItem(storageKey)) || 0;
  if (score > saved) {
    localStorage.setItem(storageKey, String(score));
  }
  loadBest();
}
