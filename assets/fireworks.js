// ===============================
// FIREWORKS.JS
// ===============================

const canvas = document.createElement("canvas");
canvas.id = "fireworksCanvas";
canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.pointerEvents = "none";
canvas.style.zIndex = "9999";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

let fireworks = [];
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Firework {
    constructor(x, y, targetY, color) {
        this.x = x;
        this.y = y;
        this.targetY = targetY;
        this.color = color;
        this.speed = 6;
    }

    update() {
        this.y -= this.speed;

        if (this.y <= this.targetY) {
            explode(this.x, this.y, this.color);

            const index = fireworks.indexOf(this);
            if (index > -1) fireworks.splice(index, 1);
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;

        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        this.gravity = 0.08;
        this.alpha = 1;
        this.color = color;
        this.size = Math.random() * 3 + 2;
    }

    update() {
        this.vx *= 0.99;
        this.vy *= 0.99;

        this.vy += this.gravity;

        this.x += this.vx;
        this.y += this.vy;

        this.alpha -= 0.015;
    }

    draw() {
        ctx.save();

        ctx.globalAlpha = this.alpha;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        ctx.fillStyle = this.color;
        ctx.fill();

        ctx.restore();
    }
}

function explode(x, y, color) {

    for (let i = 0; i < 80; i++) {

        particles.push(
            new Particle(x, y, color)
        );

    }

}

function randomColor() {

    const colors = [

        "#ff4d6d",
        "#ffd60a",
        "#ffffff",
        "#7b2ff7",
        "#00f5d4",
        "#ff9f1c",
        "#ff66c4"

    ];

    return colors[Math.floor(Math.random() * colors.length)];

}

function launchFirework() {

    const x = Math.random() * canvas.width;
    const y = canvas.height;

    const target = Math.random() * canvas.height * 0.5 + 80;

    fireworks.push(

        new Firework(
            x,
            y,
            target,
            randomColor()
        )

    );

}

function animate() {

    requestAnimationFrame(animate);

    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    fireworks.forEach((f) => {

        f.update();
        f.draw();

    });

    particles.forEach((p, index) => {

        p.update();
        p.draw();

        if (p.alpha <= 0) {

            particles.splice(index, 1);

        }

    });

}

animate();

// Launch every second
setInterval(() => {

    launchFirework();

}, 900);

// ===============================
// PUBLIC FUNCTIONS
// ===============================

window.startFireworks = function () {

    for (let i = 0; i < 12; i++) {

        setTimeout(() => {

            launchFirework();

        }, i * 180);

    }

};

window.stopFireworks = function () {

    fireworks = [];
    particles = [];

};