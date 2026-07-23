// ==========================================
// LOADING SCREEN
// ==========================================

window.addEventListener("load", () => {

    // Force ALL videos to stay muted
    document.querySelectorAll("video").forEach(video => {

        video.muted = true;
        video.defaultMuted = true;
        video.volume = 0;

    });


    setTimeout(() => {

        const loader = document.getElementById("loader");

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 800);

    }, 2600);

});


// ==========================================
// ELEMENTS
// ==========================================

const openBtn =
    document.getElementById("openBtn");

const gift =
    document.getElementById("gift");

const opening =
    document.getElementById("opening");

const website =
    document.getElementById("website");

const music =
    document.getElementById("bgMusic");

const musicBtn =
    document.getElementById("musicBtn");


// ==========================================
// OPEN GIFT
// ==========================================

openBtn.addEventListener("click", () => {

    gift.classList.add("open");

    createConfetti(120);


    // Start Kalyani background music

    music.volume = 0;

    music.play().catch(() => {});


    // Smooth music fade-in

    let volume = 0;

    const fadeMusic = setInterval(() => {

        volume += 0.02;

        if (volume >= 0.55) {

            volume = 0.55;

            clearInterval(fadeMusic);

        }

        music.volume = volume;

    }, 100);


    setTimeout(() => {

        opening.style.transition = "1.2s";

        opening.style.opacity = "0";

        setTimeout(() => {

            opening.style.display = "none";

            website.classList.remove("hidden");

            musicBtn.classList.remove("hidden");

            window.scrollTo(0,0);

        }, 1000);

    }, 1300);

});


// Gift itself can also be clicked

gift.addEventListener("click", () => {

    openBtn.click();

});


// ==========================================
// MUSIC BUTTON
// ==========================================

musicBtn.addEventListener("click", () => {

    if (music.paused) {

        music.play();

        musicBtn.innerHTML = "♪";

    }

    else {

        music.pause();

        musicBtn.innerHTML = "▶";

    }

});


// ==========================================
// PERMANENTLY MUTE VIDEOS
// ==========================================

const videos =
    document.querySelectorAll("video");


videos.forEach(video => {

    video.muted = true;

    video.defaultMuted = true;

    video.volume = 0;


    // If anything attempts to change volume,
    // mute it again.

    video.addEventListener(
        "volumechange",
        () => {

            if (
                !video.muted ||
                video.volume !== 0
            ) {

                video.muted = true;
                video.volume = 0;

            }

        }
    );

});


// ==========================================
// VIDEO AUTOPLAY ON SCROLL
// ==========================================

const videoObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                const video =
                    entry.target;

                // Keep muted

                video.muted = true;
                video.volume = 0;


                if (entry.isIntersecting) {

                    video.play()
                        .catch(() => {});

                }

                else {

                    video.pause();

                }

            });

        },

        {
            threshold: 0.35
        }

    );


videos.forEach(video => {

    videoObserver.observe(video);

});


// ==========================================
// PHOTO FULLSCREEN
// ==========================================

const modal =
    document.getElementById("imageModal");

const modalImage =
    document.getElementById("modalImage");

const closeModal =
    document.getElementById("closeModal");


document
.querySelectorAll(
    ".photo-card img, .polaroid img"
)
.forEach(image => {

    image.addEventListener(
        "click",
        () => {

            modalImage.src =
                image.src;

            modal.classList.add("show");

        }
    );

});


closeModal.addEventListener(
    "click",
    () => {

        modal.classList.remove("show");

    }
);


modal.addEventListener(
    "click",
    event => {

        if (event.target === modal) {

            modal.classList.remove("show");

        }

    }
);


// ==========================================
// SCROLL REVEAL
// ==========================================

const revealElements =
    document.querySelectorAll(
        ".photo-card, .video-card, .polaroid, .glass-card"
    );


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(60px)";

    element.style.transition =
        "opacity 1s ease, transform 1s ease";

});


const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.style.opacity =
                        "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(element => {

    observer.observe(element);

});


// ==========================================
// CONFETTI
// ==========================================

function createConfetti(amount = 100) {

    const colors = [

        "#ff5d9e",
        "#ffc2d9",
        "#ffffff",
        "#d980ff",
        "#ffd166"

    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const confetti =
            document.createElement("div");

        confetti.className =
            "confetti-piece";


        confetti.style.left =
            Math.random() * 100 + "vw";


        confetti.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        confetti.style.animationDuration =
            2 +
            Math.random() * 4 +
            "s";


        confetti.style.animationDelay =
            Math.random() * 1 +
            "s";


        confetti.style.transform =
            `rotate(${
                Math.random() * 360
            }deg)`;


        document.body.appendChild(
            confetti
        );


        setTimeout(() => {

            confetti.remove();

        }, 7000);

    }

}


// ==========================================
// LAST SURPRISE
// ==========================================

const surpriseBtn =
    document.getElementById(
        "surpriseBtn"
    );


surpriseBtn.addEventListener(
    "click",
    () => {

        createConfetti(300);


        document
            .getElementById(
                "finalSection"
            )
            .scrollIntoView({

                behavior: "smooth"

            });


        // Create floating hearts

        createHearts();

    }
);


// ==========================================
// FLOATING HEARTS
// ==========================================

function createHearts() {

    for (
        let i = 0;
        i < 35;
        i++
    ) {

        const heart =
            document.createElement("div");

        heart.innerHTML = "♥";

        heart.style.position =
            "fixed";

        heart.style.bottom =
            "-30px";

        heart.style.left =
            Math.random() * 100 +
            "vw";

        heart.style.color =
            "#ff79ac";

        heart.style.fontSize =
            10 +
            Math.random() * 25 +
            "px";

        heart.style.zIndex =
            "998";

        heart.style.pointerEvents =
            "none";

        heart.style.opacity =
            Math.random();


        heart.animate(

            [

                {
                    transform:
                        "translateY(0) scale(1)",

                    opacity: 1
                },

                {
                    transform:
                        `translateY(-110vh)
                         translateX(${
                            Math.random() *
                            150 -
                            75
                         }px)
                         scale(1.5)`,

                    opacity: 0
                }

            ],

            {

                duration:
                    4000 +
                    Math.random() *
                    4000,

                easing:
                    "ease-out"

            }

        );


        document.body.appendChild(
            heart
        );


        setTimeout(() => {

            heart.remove();

        }, 8500);

    }

}


// ==========================================
// EXTRA SAFETY:
// CHECK VIDEO AUDIO EVERY SECOND
// ==========================================

setInterval(() => {

    document
        .querySelectorAll("video")
        .forEach(video => {

            video.muted = true;
            video.volume = 0;

        });

}, 1000);
const heart = document.querySelector(".heart-cursor");

const glow = document.querySelector(".heart-glow");

document.addEventListener("mousemove",(e)=>{

    heart.style.left=e.clientX+"px";
    heart.style.top=e.clientY+"px";

    glow.style.left=e.clientX+"px";
    glow.style.top=e.clientY+"px";

});