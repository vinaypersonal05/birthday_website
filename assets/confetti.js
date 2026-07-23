// =========================================
// CONFETTI.JS
// Premium Birthday Confetti
// =========================================

const confettiCanvas = document.createElement("canvas");
confettiCanvas.id = "confettiCanvas";

confettiCanvas.style.position = "fixed";
confettiCanvas.style.top = "0";
confettiCanvas.style.left = "0";
confettiCanvas.style.width = "100%";
confettiCanvas.style.height = "100%";
confettiCanvas.style.pointerEvents = "none";
confettiCanvas.style.zIndex = "9998";

document.body.appendChild(confettiCanvas);

const confettiCtx = confettiCanvas.getContext("2d");

function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

resizeConfettiCanvas();
window.addEventListener("resize", resizeConfettiCanvas);

let confettiPieces = [];

class Confetti {

    constructor() {

        this.x = Math.random() * confettiCanvas.width;
        this.y = -20;

        this.size = Math.random() * 10 + 6;

        this.speed = Math.random() * 3 + 2;

        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 8 - 4;

        this.opacity = 1;

        this.colors = [
            "#FFD700",
            "#FF4D6D",
            "#FFFFFF",
            "#00E5FF",
            "#7B2FF7",
            "#00FFB3",
            "#FF69B4",
            "#FFA500"
        ];

        this.color =
            this.colors[
                Math.floor(Math.random() * this.colors.length)
            ];

    }

    update() {

        this.y += this.speed;
        this.rotation += this.rotationSpeed;

        if (this.y > confettiCanvas.height + 30) {
            this.opacity = 0;
        }

    }

    draw() {

        confettiCtx.save();

        confettiCtx.translate(this.x, this.y);
        confettiCtx.rotate(this.rotation * Math.PI / 180);

        confettiCtx.globalAlpha = this.opacity;

        confettiCtx.fillStyle = this.color;

        confettiCtx.fillRect(
            -this.size / 2,
            -this.size / 2,
            this.size,
            this.size * 0.45
        );

        confettiCtx.restore();

    }

}

function createConfetti(amount = 250) {

    for (let i = 0; i < amount; i++) {

        const c = new Confetti();

        c.x = Math.random() * confettiCanvas.width;
        c.y = -Math.random() * 600;

        confettiPieces.push(c);

    }

}

function animateConfetti() {

    requestAnimationFrame(animateConfetti);

    confettiCtx.clearRect(
        0,
        0,
        confettiCanvas.width,
        confettiCanvas.height
    );

    confettiPieces.forEach((piece, index) => {

        piece.update();
        piece.draw();

        if (piece.opacity <= 0) {

            confettiPieces.splice(index, 1);

        }

    });

}

animateConfetti();

// =========================================
// PUBLIC FUNCTIONS
// =========================================

window.startConfetti = function () {

    createConfetti(300);

};

window.bigConfetti = function () {

    createConfetti(600);

};

window.stopConfetti = function () {

    confettiPieces = [];

};