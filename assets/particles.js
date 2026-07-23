// ===============================
// PARTICLES.JS
// Premium Animated Background
// ===============================

const particleCanvas = document.createElement("canvas");
particleCanvas.id = "particleCanvas";

particleCanvas.style.position = "fixed";
particleCanvas.style.top = "0";
particleCanvas.style.left = "0";
particleCanvas.style.width = "100%";
particleCanvas.style.height = "100%";
particleCanvas.style.zIndex = "-1";
particleCanvas.style.pointerEvents = "none";

document.body.prepend(particleCanvas);

const pctx = particleCanvas.getContext("2d");

let particleArray = [];

function resizeParticles() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
}

resizeParticles();
window.addEventListener("resize", resizeParticles);

// ===============================
// Particle Class
// ===============================

class Particle {

    constructor() {

        this.x = Math.random() * particleCanvas.width;
        this.y = Math.random() * particleCanvas.height;

        this.radius = Math.random() * 3 + 1;

        this.dx = (Math.random() - 0.5) * 0.8;
        this.dy = (Math.random() - 0.5) * 0.8;

        const colors = [
            "#FFD700",
            "#FF69B4",
            "#FFFFFF",
            "#87CEFA",
            "#C084FC"
        ];

        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {

        this.x += this.dx;
        this.y += this.dy;

        if (this.x < 0 || this.x > particleCanvas.width)
            this.dx *= -1;

        if (this.y < 0 || this.y > particleCanvas.height)
            this.dy *= -1;

    }

    draw() {

        pctx.beginPath();

        pctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        pctx.fillStyle = this.color;
        pctx.shadowBlur = 15;
        pctx.shadowColor = this.color;

        pctx.fill();

    }

}

// ===============================
// Create Particles
// ===============================

function initParticles() {

    particleArray = [];

    for (let i = 0; i < 120; i++) {

        particleArray.push(
            new Particle()
        );

    }

}

initParticles();

// ===============================
// Draw Connection Lines
// ===============================

function connectParticles() {

    for (let a = 0; a < particleArray.length; a++) {

        for (let b = a + 1; b < particleArray.length; b++) {

            let dx =
                particleArray[a].x -
                particleArray[b].x;

            let dy =
                particleArray[a].y -
                particleArray[b].y;

            let distance =
                Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {

                pctx.beginPath();

                pctx.strokeStyle =
                    "rgba(255,255,255," +
                    (1 - distance / 120) * 0.2 +
                    ")";

                pctx.lineWidth = 1;

                pctx.moveTo(
                    particleArray[a].x,
                    particleArray[a].y
                );

                pctx.lineTo(
                    particleArray[b].x,
                    particleArray[b].y
                );

                pctx.stroke();

            }

        }

    }

}

// ===============================
// Mouse Interaction
// ===============================

let mouse = {

    x: null,
    y: null

};

window.addEventListener("mousemove", e => {

    mouse.x = e.x;
    mouse.y = e.y;

});

// ===============================
// Animation
// ===============================

function animateParticles() {

    requestAnimationFrame(animateParticles);

    pctx.clearRect(
        0,
        0,
        particleCanvas.width,
        particleCanvas.height
    );

    particleArray.forEach(p => {

        p.update();
        p.draw();

        if (mouse.x !== null) {

            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;

            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 100) {

                pctx.beginPath();

                pctx.arc(
                    p.x,
                    p.y,
                    p.radius + 2,
                    0,
                    Math.PI * 2
                );

                pctx.fillStyle = "#FFD700";
                pctx.fill();

            }

        }

    });

    connectParticles();

}

animateParticles();

// ===============================
// Public Controls
// ===============================

window.stopParticles = function () {

    particleArray = [];

};

window.startParticles = function () {

    initParticles();

};