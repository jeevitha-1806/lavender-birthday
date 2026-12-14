
const sparkleContainer = document.getElementById("sparkles");

const sparkleCount = 65;

for (let i = 0; i < sparkleCount; i++) {

    const sparkle = document.createElement("span");

    sparkle.classList.add("sparkle");

    const symbols = ["✦", "✧", "⋆", "·"];

    sparkle.innerHTML =
        symbols[Math.floor(Math.random() * symbols.length)];

    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = Math.random() * 100 + "%";

    sparkle.style.fontSize =
        (Math.random() * 12 + 7) + "px";

    const colors = [
        "#ffffff",
        "#d9c2f0",
        "#c6a5df",
        "#f5e9ff"
    ];

    sparkle.style.color =
        colors[Math.floor(Math.random() * colors.length)];

    sparkle.style.animationDelay =
        Math.random() * 5 + "s";

    sparkle.style.animationDuration =
        (Math.random() * 3 + 2) + "s";

    sparkleContainer.appendChild(sparkle);
}
