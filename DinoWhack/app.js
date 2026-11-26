const HOLE_COUNT = 9;
const ROUND_SECONDS = 30;
const DECOY_CHANCE = 0.25;
const BEST_KEY = "dinowhack-best-score";

const gridEl = document.getElementById("grid");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const bestEl = document.getElementById("best");
const statusEl = document.getElementById("status");
const restartButton = document.getElementById("restart-button");

const state = {
  holes: [],
  score: 0,
  timeLeft: ROUND_SECONDS,
  running: false,
  countdownInterval: null,
  spawnTimeoutId: null,
};

buildGrid();
loadBest();
startGame();

restartButton.addEventListener("click", startGame);

function buildGrid() {
  gridEl.innerHTML = "";
  state.holes = [];
  for (let i = 0; i < HOLE_COUNT; i++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hole";
    button.setAttribute("aria-label", "Nest");
    const critter = document.createElement("span");
    critter.className = "critter";
    button.appendChild(critter);
    button.addEventListener("click", () => handleHit(i));
    gridEl.appendChild(button);

    state.holes.push({
      status: "empty", // "empty" | "rex" | "decoy"
      el: button,
      critterEl: critter,
      hideTimeoutId: null,
    });
  }
}

function startGame() {
  clearInterval(state.countdownInterval);
  clearTimeout(state.spawnTimeoutId);
  state.holes.forEach((hole) => {
    clearTimeout(hole.hideTimeoutId);
    setHoleEmpty(hole);
  });

  state.score = 0;
  state.timeLeft = ROUND_SECONDS;
  state.running = true;

  scoreEl.textContent = "0";
  timerEl.textContent = String(ROUND_SECONDS);
  statusEl.classList.add("hidden");
  statusEl.classList.remove("new-best");
  statusEl.textContent = "";

  state.countdownInterval = setInterval(tickCountdown, 1000);
  scheduleSpawn();
}

function tickCountdown() {
  state.timeLeft -= 1;
  timerEl.textContent = String(Math.max(state.timeLeft, 0));
  if (state.timeLeft <= 0) {
    endGame();
  }
}

function difficultyProgress() {
  return 1 - state.timeLeft / ROUND_SECONDS; // 0 at start, 1 near the end
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function scheduleSpawn() {
  if (!state.running) {
    return;
  }
  const progress = difficultyProgress();
  const delay = randomBetween(900 - progress * 500, 1500 - progress * 700);
  state.spawnTimeoutId = setTimeout(() => {
    spawnCritter();
    scheduleSpawn();
  }, delay);
}

function spawnCritter() {
  const emptyHoles = state.holes.filter((hole) => hole.status === "empty");
  if (!emptyHoles.length) {
    return;
  }
  const hole = emptyHoles[Math.floor(Math.random() * emptyHoles.length)];
  const isDecoy = Math.random() < DECOY_CHANCE;
  hole.status = isDecoy ? "decoy" : "rex";
  hole.critterEl.textContent = isDecoy ? "🦕" : "🦖";
  hole.el.classList.add("active", hole.status);

  const progress = difficultyProgress();
  const visibleMs = randomBetween(900 - progress * 400, 1400 - progress * 600);
  hole.hideTimeoutId = setTimeout(() => {
    setHoleEmpty(hole);
  }, visibleMs);
}

function setHoleEmpty(hole) {
  hole.status = "empty";
  hole.critterEl.textContent = "";
  hole.el.classList.remove("active", "rex", "decoy");
}

function handleHit(index) {
  if (!state.running) {
    return;
  }
  const hole = state.holes[index];

  if (hole.status === "rex") {
    clearTimeout(hole.hideTimeoutId);
    state.score += 1;
    scoreEl.textContent = String(state.score);
    flashHole(hole, "whacked");
    setHoleEmpty(hole);
  } else if (hole.status === "decoy") {
    clearTimeout(hole.hideTimeoutId);
    state.score = Math.max(0, state.score - 1);
    scoreEl.textContent = String(state.score);
    flashHole(hole, "oops");
    setHoleEmpty(hole);
  }
}

function flashHole(hole, className) {
  hole.el.classList.add(className);
  setTimeout(() => hole.el.classList.remove(className), 300);
}

function endGame() {
  state.running = false;
  clearInterval(state.countdownInterval);
  clearTimeout(state.spawnTimeoutId);
  state.holes.forEach((hole) => {
    clearTimeout(hole.hideTimeoutId);
    setHoleEmpty(hole);
  });

  const best = saveBest(state.score);
  const isNewBest = state.score > 0 && state.score >= best;
  statusEl.classList.remove("hidden");
  statusEl.classList.toggle("new-best", isNewBest);
  statusEl.textContent = isNewBest
    ? `Time's up! New best: ${state.score} points! 🏆`
    : `Time's up! You scored ${state.score} points.`;
}

function loadBest() {
  const saved = Number(localStorage.getItem(BEST_KEY)) || 0;
  bestEl.textContent = String(saved);
  return saved;
}

function saveBest(score) {
  const best = Math.max(score, Number(localStorage.getItem(BEST_KEY)) || 0);
  localStorage.setItem(BEST_KEY, String(best));
  bestEl.textContent = String(best);
  return best;
}
