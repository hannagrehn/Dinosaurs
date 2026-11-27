const WIDTH = 600;
const HEIGHT = 300;
const FLOOR_Y = 230;
const ARENA_MARGIN = 50;
const MIN_DISTANCE = 55;
const MOVE_SPEED = 170;
const MAX_HP = 100;
const ROUNDS_TO_WIN = 2;
const HITSTUN_MS = 260;
const JUMP_DURATION_MS = 450;
const BLOCK_DAMAGE_MULT = 0.2;

const PUNCH = { startup: 90, active: 90, recovery: 140, damage: 6, range: 72 };
const KICK = { startup: 170, active: 130, recovery: 230, damage: 13, range: 95 };

const OPPONENT_NAMES = [
    "Raptor Rookie",
    "Stego Slugger",
    "Compy Cyclone",
    "Anky Anvil",
    "Ptero Phantom",
    "Spino Specter",
    "Trice Titan",
    "Rex Reckoner"
];

const BEST_KEY = "dinodojo-best-cleared";

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const progressEl = document.getElementById("progress");
const statusEl = document.getElementById("status");
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");
const playerHealthEl = document.getElementById("player-health");
const cpuHealthEl = document.getElementById("cpu-health");
const cpuLabelEl = document.getElementById("cpu-label");
const levelEl = document.getElementById("stat-level");
const bestEl = document.getElementById("stat-best");

function createFighter(x, facing) {
    return {
        x,
        facing,
        hp: MAX_HP,
        state: "idle", // idle | move | punch | kick | block | hitstun | jump | ko
        stateTimer: 0,
        hasHit: false,
        moveDir: 0
    };
}

const player = createFighter(130, 1);
const cpu = createFighter(470, -1);

const keysHeld = { left: false, right: false, down: false };

const state = {
    mode: "PAUSED", // FIGHTING | PAUSED
    level: 1,
    clearedCount: 0,
    roundWins: { player: 0, cpu: 0 },
    cpuName: OPPONENT_NAMES[0],
    aiThinkMs: 0,
    aiBlockUntilMs: 0,
    rafHandle: null,
    lastTime: null,
    pendingAction: null,
    fightBannerTimeout: null
};

function getOpponent(level) {
    const index = (level - 1) % OPPONENT_NAMES.length;
    const tier = Math.floor((level - 1) / OPPONENT_NAMES.length);
    const name = OPPONENT_NAMES[index] + (tier > 0 ? ` Mk${tier + 1}` : "");
    return {
        name,
        reactionMs: Math.max(220, 650 - level * 40),
        aggression: Math.min(0.85, 0.5 + level * 0.03),
        kickBias: Math.min(0.6, 0.3 + level * 0.02),
        blockChance: Math.min(0.35, 0.05 + level * 0.02)
    };
}

let opponentStats = getOpponent(state.level);

function loadBest() {
    const saved = Number(localStorage.getItem(BEST_KEY)) || 0;
    bestEl.textContent = String(saved);
    return saved;
}

function saveBest(cleared) {
    const best = Math.max(cleared, Number(localStorage.getItem(BEST_KEY)) || 0);
    localStorage.setItem(BEST_KEY, String(best));
    bestEl.textContent = String(best);
    return best;
}

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function startMatch() {
    opponentStats = getOpponent(state.level);
    state.cpuName = opponentStats.name;
    state.roundWins = { player: 0, cpu: 0 };
    cpuLabelEl.textContent = state.cpuName.toUpperCase();
    levelEl.textContent = String(state.level);
    startRound();
}

function startRound() {
    player.hp = MAX_HP;
    cpu.hp = MAX_HP;
    player.x = 130;
    cpu.x = 470;
    player.facing = 1;
    cpu.facing = -1;
    player.state = "idle";
    cpu.state = "idle";
    player.stateTimer = 0;
    cpu.stateTimer = 0;
    player.hasHit = false;
    cpu.hasHit = false;
    player.moveDir = 0;
    cpu.moveDir = 0;
    state.aiThinkMs = 0;
    state.aiBlockUntilMs = 0;
    state.mode = "FIGHTING";

    nextButton.classList.add("hidden");
    restartButton.classList.add("hidden");

    const roundNumber = state.roundWins.player + state.roundWins.cpu + 1;
    progressEl.textContent = `Level ${state.level} vs ${state.cpuName} · Round ${roundNumber} of 3`;

    updateHealthBars();
    showFightBanner();
    startLoop();
}

function showFightBanner() {
    if (state.fightBannerTimeout) {
        clearTimeout(state.fightBannerTimeout);
    }
    statusEl.classList.remove("hidden", "win", "lose");
    statusEl.classList.add("fight");
    statusEl.textContent = "Fight!";
    state.fightBannerTimeout = setTimeout(() => {
        state.fightBannerTimeout = null;
        if (statusEl.classList.contains("fight")) {
            statusEl.classList.add("hidden");
            statusEl.classList.remove("fight");
        }
    }, 900);
}

function updateHealthBars() {
    playerHealthEl.style.width = `${clamp(player.hp, 0, MAX_HP)}%`;
    cpuHealthEl.style.width = `${clamp(cpu.hp, 0, MAX_HP)}%`;
}

function startLoop() {
    state.lastTime = null;
    if (state.rafHandle) {
        cancelAnimationFrame(state.rafHandle);
    }
    state.rafHandle = requestAnimationFrame(loop);
}

function stopLoop() {
    if (state.rafHandle) {
        cancelAnimationFrame(state.rafHandle);
        state.rafHandle = null;
    }
}

function loop(timestamp) {
    if (state.lastTime === null) {
        state.lastTime = timestamp;
    }
    const dt = Math.min((timestamp - state.lastTime) / 1000, 0.05);
    state.lastTime = timestamp;

    update(dt);
    draw();

    if (state.mode === "FIGHTING") {
        state.rafHandle = requestAnimationFrame(loop);
    }
}

function update(dt) {
    const dtMs = dt * 1000;

    updateAttackState(player, dtMs);
    updateAttackState(cpu, dtMs);

    handlePlayerInput(dt);
    updateCpu(dt, dtMs);

    // Keep fighters facing each other.
    player.facing = cpu.x >= player.x ? 1 : -1;
    cpu.facing = player.x >= cpu.x ? 1 : -1;

    updateHealthBars();
}

function updateAttackState(fighter, dtMs) {
    if (fighter.state === "punch" || fighter.state === "kick") {
        const atk = fighter.state === "punch" ? PUNCH : KICK;
        fighter.stateTimer += dtMs;
        const total = atk.startup + atk.active + atk.recovery;
        const defender = fighter === player ? cpu : player;

        if (
            !fighter.hasHit &&
            fighter.stateTimer >= atk.startup &&
            fighter.stateTimer < atk.startup + atk.active
        ) {
            const distance = Math.abs(fighter.x - defender.x);
            if (distance <= atk.range && defender.state !== "ko") {
                fighter.hasHit = true;
                applyHit(fighter, defender, atk.damage);
            }
        }

        if (fighter.stateTimer >= total) {
            fighter.state = "idle";
            fighter.stateTimer = 0;
            fighter.hasHit = false;
        }
        return;
    }

    if (fighter.state === "hitstun") {
        fighter.stateTimer += dtMs;
        if (fighter.stateTimer >= HITSTUN_MS) {
            fighter.state = "idle";
            fighter.stateTimer = 0;
        }
        return;
    }

    if (fighter.state === "jump") {
        fighter.stateTimer += dtMs;
        if (fighter.stateTimer >= JUMP_DURATION_MS) {
            fighter.state = "idle";
            fighter.stateTimer = 0;
        }
        return;
    }
}

function applyHit(attacker, defender, damage) {
    if (state.mode !== "FIGHTING" || defender.state === "ko") {
        return;
    }
    if (defender.state === "jump") {
        return; // dodged entirely
    }

    let finalDamage = damage;
    if (defender.state === "block") {
        finalDamage = damage * BLOCK_DAMAGE_MULT;
    }

    defender.hp = Math.max(0, defender.hp - finalDamage);

    if (defender.hp <= 0) {
        defender.state = "ko";
        defender.stateTimer = 0;
        onRoundEnd(attacker === player ? "player" : "cpu");
    } else if (defender.state !== "block") {
        defender.state = "hitstun";
        defender.stateTimer = 0;
    }
}

function handlePlayerInput(dt) {
    if (state.mode !== "FIGHTING") {
        return;
    }
    if (player.state === "punch" || player.state === "kick" || player.state === "hitstun" || player.state === "jump" || player.state === "ko") {
        return;
    }

    if (keysHeld.down) {
        player.state = "block";
    } else if (player.state === "block") {
        player.state = "idle";
    }

    if (player.state === "idle" || player.state === "move") {
        const dir = (keysHeld.left ? -1 : 0) + (keysHeld.right ? 1 : 0);
        if (dir !== 0) {
            player.state = "move";
            movefighter(player, cpu, dir, dt);
        } else {
            player.state = "idle";
        }
    }
}

function movefighter(fighter, opponent, dir, dt) {
    let nextX = fighter.x + dir * MOVE_SPEED * dt;
    nextX = clamp(nextX, ARENA_MARGIN, WIDTH - ARENA_MARGIN);
    if (dir > 0 && nextX > opponent.x - MIN_DISTANCE) {
        nextX = opponent.x - MIN_DISTANCE;
    }
    if (dir < 0 && nextX < opponent.x + MIN_DISTANCE) {
        nextX = opponent.x + MIN_DISTANCE;
    }
    fighter.x = nextX;
}

function triggerPunch(fighter) {
    if (state.mode === "FIGHTING" && (fighter.state === "idle" || fighter.state === "move")) {
        fighter.state = "punch";
        fighter.stateTimer = 0;
        fighter.hasHit = false;
    }
}

function triggerKick(fighter) {
    if (state.mode === "FIGHTING" && (fighter.state === "idle" || fighter.state === "move")) {
        fighter.state = "kick";
        fighter.stateTimer = 0;
        fighter.hasHit = false;
    }
}

function triggerJump(fighter) {
    if (state.mode === "FIGHTING" && (fighter.state === "idle" || fighter.state === "move")) {
        fighter.state = "jump";
        fighter.stateTimer = 0;
    }
}

function updateCpu(dt, dtMs) {
    if (state.mode !== "FIGHTING") {
        return;
    }
    if (cpu.state === "punch" || cpu.state === "kick" || cpu.state === "hitstun" || cpu.state === "jump" || cpu.state === "ko") {
        return;
    }

    if (cpu.state === "block") {
        state.aiBlockUntilMs -= dtMs;
        if (state.aiBlockUntilMs <= 0) {
            cpu.state = "idle";
        }
    }

    // React to the player's attack windup with a block.
    if (
        cpu.state !== "block" &&
        (player.state === "punch" || player.state === "kick")
    ) {
        const atk = player.state === "punch" ? PUNCH : KICK;
        const stillWindingUp = player.stateTimer < atk.startup;
        const distance = Math.abs(cpu.x - player.x);
        if (stillWindingUp && distance <= atk.range + 20 && Math.random() < opponentStats.blockChance) {
            cpu.state = "block";
            state.aiBlockUntilMs = 400;
            return;
        }
    }

    state.aiThinkMs -= dtMs;
    if (state.aiThinkMs <= 0) {
        decideCpuAction();
        state.aiThinkMs = opponentStats.reactionMs + Math.random() * 150;
    }

    if (cpu.state === "idle" || cpu.state === "move") {
        if (cpu.moveDir !== 0) {
            cpu.state = "move";
            movefighter(cpu, player, cpu.moveDir, dt);
        } else {
            cpu.state = "idle";
        }
    }
}

function decideCpuAction() {
    if (cpu.state !== "idle" && cpu.state !== "move") {
        return;
    }
    const distance = Math.abs(cpu.x - player.x);
    const preferKick = Math.random() < opponentStats.kickBias;
    // Keep this above MIN_DISTANCE so the CPU isn't stuck wanting to close a
    // gap it physically can't — otherwise it would never actually attack.
    const desiredRange = Math.max(MIN_DISTANCE + 8, (preferKick ? KICK.range : PUNCH.range) * 0.8);

    if (distance > desiredRange) {
        cpu.moveDir = cpu.x > player.x ? -1 : 1;
        return;
    }

    cpu.moveDir = 0;

    if (Math.random() < 0.15) {
        // Occasionally back off instead of attacking, for unpredictability.
        cpu.moveDir = cpu.x > player.x ? 1 : -1;
        return;
    }

    if (Math.random() < opponentStats.aggression) {
        if (preferKick) {
            triggerKick(cpu);
        } else {
            triggerPunch(cpu);
        }
    }
}

function onRoundEnd(winnerKey) {
    stopLoop();
    state.mode = "PAUSED";
    state.roundWins[winnerKey] += 1;

    if (state.fightBannerTimeout) {
        clearTimeout(state.fightBannerTimeout);
        state.fightBannerTimeout = null;
    }
    statusEl.classList.remove("fight");

    if (state.roundWins[winnerKey] >= ROUNDS_TO_WIN) {
        onMatchEnd(winnerKey);
        return;
    }

    const winnerLabel = winnerKey === "player" ? "You" : state.cpuName;
    statusEl.classList.remove("hidden", "win", "lose");
    statusEl.classList.add(winnerKey === "player" ? "win" : "lose");
    statusEl.textContent = `${winnerLabel} won the round! (${state.roundWins.player}-${state.roundWins.cpu})`;

    nextButton.textContent = "Next round";
    nextButton.classList.remove("hidden");
    state.pendingAction = () => startRound();
}

function onMatchEnd(winnerKey) {
    if (winnerKey === "player") {
        state.clearedCount += 1;
        saveBest(state.clearedCount);

        statusEl.classList.remove("hidden", "lose");
        statusEl.classList.add("win");
        statusEl.textContent = `You defeated ${state.cpuName}! Ready for Level ${state.level + 1}?`;

        nextButton.textContent = "Next fight";
        nextButton.classList.remove("hidden");
        state.pendingAction = () => {
            state.level += 1;
            startMatch();
        };
    } else {
        saveBest(state.clearedCount);

        statusEl.classList.remove("hidden", "win");
        statusEl.classList.add("lose");
        statusEl.textContent = `${state.cpuName} wins the match! You reached Level ${state.level} (defeated ${state.clearedCount}).`;

        restartButton.classList.remove("hidden");
        state.pendingAction = () => {
            state.level = 1;
            state.clearedCount = 0;
            startMatch();
        };
    }
}

function drawBackground() {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    ctx.fillStyle = "#166534";
    ctx.fillRect(0, FLOOR_Y, WIDTH, HEIGHT - FLOOR_Y);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.lineWidth = 2;
    for (let x = 20; x < WIDTH; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, FLOOR_Y);
        ctx.lineTo(x, HEIGHT);
        ctx.stroke();
    }
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, FLOOR_Y);
    ctx.lineTo(WIDTH, FLOOR_Y);
    ctx.stroke();
}

function drawFighter(fighter, bodyColor, legColor) {
    ctx.save();
    ctx.translate(fighter.x, FLOOR_Y);

    let hop = 0;
    if (fighter.state === "jump") {
        const t = clamp(fighter.stateTimer / JUMP_DURATION_MS, 0, 1);
        hop = Math.sin(t * Math.PI) * 42;
    }
    ctx.translate(0, -hop);

    if (fighter.state === "ko") {
        ctx.rotate((fighter.facing * Math.PI) / 2);
        ctx.translate(0, 20);
    }

    ctx.scale(fighter.facing, 1);

    if (fighter.state === "hitstun") {
        ctx.translate(-6, 0);
    }

    // Tail.
    ctx.fillStyle = legColor;
    ctx.beginPath();
    ctx.moveTo(-14, -42);
    ctx.lineTo(-34, -32);
    ctx.lineTo(-14, -28);
    ctx.closePath();
    ctx.fill();

    // Legs.
    ctx.fillStyle = legColor;
    ctx.fillRect(-10, -26, 8, 26);
    ctx.fillRect(4, -26, 8, 26);

    if (fighter.state === "kick") {
        const atkProgress = clamp(fighter.stateTimer / (KICK.startup + KICK.active), 0, 1);
        const extend = Math.sin(atkProgress * Math.PI) * 34;
        ctx.fillRect(4, -18, 10 + extend, 8);
    }

    // Body.
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.ellipse(0, -40, 18, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head.
    ctx.beginPath();
    ctx.arc(18, -68, 13, 0, Math.PI * 2);
    ctx.fill();

    // Snout.
    ctx.beginPath();
    ctx.moveTo(26, -66);
    ctx.lineTo(40, -62);
    ctx.lineTo(26, -58);
    ctx.closePath();
    ctx.fill();

    // Eye.
    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.arc(22, -70, 2, 0, Math.PI * 2);
    ctx.fill();

    // Arm.
    ctx.strokeStyle = bodyColor;
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    if (fighter.state === "punch") {
        const atkProgress = clamp(fighter.stateTimer / (PUNCH.startup + PUNCH.active), 0, 1);
        const extend = Math.sin(atkProgress * Math.PI) * 30;
        ctx.beginPath();
        ctx.moveTo(10, -46);
        ctx.lineTo(18 + extend, -46);
        ctx.stroke();
        ctx.beginPath();
        ctx.fillStyle = bodyColor;
        ctx.arc(18 + extend, -46, 5, 0, Math.PI * 2);
        ctx.fill();
    } else if (fighter.state === "block") {
        ctx.beginPath();
        ctx.moveTo(6, -54);
        ctx.lineTo(26, -44);
        ctx.stroke();
    } else {
        ctx.beginPath();
        ctx.moveTo(10, -44);
        ctx.lineTo(22, -38);
        ctx.stroke();
    }

    ctx.restore();
}

function draw() {
    drawBackground();
    drawFighter(player, "#22d3ee", "#0e7490");
    drawFighter(cpu, "#f87171", "#b91c1c");
}

function onKeyDown(event) {
    if (event.code === "ArrowLeft") {
        keysHeld.left = true;
        event.preventDefault();
    } else if (event.code === "ArrowRight") {
        keysHeld.right = true;
        event.preventDefault();
    } else if (event.code === "ArrowDown") {
        keysHeld.down = true;
        event.preventDefault();
    } else if (event.code === "ArrowUp" && !event.repeat) {
        triggerJump(player);
        event.preventDefault();
    } else if (event.code === "KeyZ" && !event.repeat) {
        triggerPunch(player);
    } else if (event.code === "KeyX" && !event.repeat) {
        triggerKick(player);
    }
}

function onKeyUp(event) {
    if (event.code === "ArrowLeft") {
        keysHeld.left = false;
    } else if (event.code === "ArrowRight") {
        keysHeld.right = false;
    } else if (event.code === "ArrowDown") {
        keysHeld.down = false;
    }
}

window.addEventListener("keydown", onKeyDown);
window.addEventListener("keyup", onKeyUp);

nextButton.addEventListener("click", () => {
    if (state.pendingAction) {
        state.pendingAction();
    }
});

restartButton.addEventListener("click", () => {
    if (state.pendingAction) {
        state.pendingAction();
    }
});

loadBest();
startMatch();
draw();
