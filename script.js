const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "Dark Mode";
    }
    else {
        themeToggle.textContent = "Light Mode";
    }
});

if (typeof ScrollReveal !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    ScrollReveal().reveal("#about, #projects, #contact",{
        distance: "25px", duration: 700, origin: "bottom", interval: 150, reset: false

    });
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    VanillaTilt.init(document.querySelectorAll("#projects article"), {
        max: 1.5, speed: 400, scale: 1, glare: false, gyroscope: false
    });
}

const pcBuilds = [
    {
        image: "images/averypc.webp",
        caption: "Avery's PC"
    },
    {
        image: "images/joshpc.webp",
        caption: "Josh's PC"
    },
    {
        image: "images/kaden.webp",
        caption: "Kaden's PC"
    }
];

let currentPC = 0;

function showPC() {
    document.getElementById("pc-image").src = pcBuilds[currentPC].image;
    document.getElementById("pc-image").alt = pcBuilds[currentPC].caption;
    document.getElementById("pc-caption").textContent = pcBuilds[currentPC].caption;
    document.getElementById("pc-counter").textContent = `${currentPC + 1} / ${pcBuilds.length}`;
}

document.getElementById("next-pc").addEventListener("click", () => {
    currentPC = (currentPC + 1) % pcBuilds.length;
    showPC();
});

document.getElementById("prev-pc").addEventListener("click", () => {
    currentPC = (currentPC - 1 + pcBuilds.length) % pcBuilds.length;
    showPC();
});

showPC();
