let px = 50, py = 50;
let hx = 500, hy = 300;
let speed = 10;
let level = 1;
let hasKey = false;
let gameOver = false;

const player = document.getElementById("player");
const huggy = document.getElementById("huggy");
const key = document.getElementById("key");
const door = document.getElementById("door");
const dark = document.getElementById("darkness");
const scary = document.getElementById("scary");
const screamer = document.getElementById("screamer");
const screamSound = document.getElementById("screamSound");

function startGame() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("game").style.display = "block";
    scary.play();
    loadLevel();
}

function loadLevel() {
    px = 50; py = 50;
    hx = 500; hy = 300;
    hasKey = false;

    if (level === 1) {
        key.style.left = "100px";
        key.style.top = "300px";
    }
    if (level === 2) {
        key.style.left = "400px";
        key.style.top = "50px";
        speed = 12;
    }

    door.style.left = "550px";
    door.style.top = "180px";

    update();
}

// рух
document.addEventListener("keydown", e => {
    if (gameOver) return;
    if (e.key === "ArrowUp") py -= speed;
    if (e.key === "ArrowDown") py += speed;
    if (e.key === "ArrowLeft") px -= speed;
    if (e.key === "ArrowRight") px += speed;
    update();
});

function move(dir) {
    if (dir === "up") py -= speed;
    if (dir === "down") py += speed;
    if (dir === "left") px -= speed;
    if (dir === "right") px += speed;
    update();
}

function update() {
    player.style.left = px + "px";
    player.style.top = py + "px";

    dark.style.background =
      `radial-gradient(circle 90px at ${px+20}px ${py+20}px, transparent 0%, rgba(0,0,0,0.95) 100%)`;

    check();
}

// 😈 Huggy
setInterval(() => {
    if (gameOver) return;
    hx += Math.sign(px - hx) * 2;
    hy += Math.sign(py - hy) * 2;
    huggy.style.left = hx + "px";
    huggy.style.top = hy + "px";
    check();
}, 40);

function hit(ax, ay, bx, by) {
    return Math.abs(ax - bx) < 35 && Math.abs(ay - by) < 35;
}

function check() {
    // 💀 Huggy
    if (hit(px, py, hx, hy)) {
        gameOver = true;
        scream();
    }

    // 🔑
    if (!hasKey && hit(px, py, key.offsetLeft, key.offsetTop)) {
        hasKey = true;
        key.style.display = "none";
    }

    // 🚪
    if (hasKey && hit(px, py, door.offsetLeft, door.offsetTop)) {
        level++;
        if (level > 2) {
            alert("🎉 ТИ ПРОЙШОВ ГРУ!");
            location.reload();
        } else {
            alert("➡ РІВЕНЬ " + level);
            loadLevel();
        }
    }
}

// 😱 СКРІМЕР
function scream() {
    scary.pause();
    screamSound.play();
    screamer.style.display = "block";
    document.body.style.animation = "shake 0.5s infinite";

    setTimeout(() => {
        location.reload();
    }, 1500);
}
