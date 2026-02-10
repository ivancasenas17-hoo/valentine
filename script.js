let loveCount = 0;

function addLove() {
    loveCount++;
    document.getElementById("counter").innerText = `Love taps: ${loveCount}`;
    if (loveCount >= 5) {
        document.getElementById("step1").classList.add("hidden");
        document.getElementById("step2").classList.remove("hidden");
    }
}

function showMessage() {
    document.getElementById("step2").classList.add("hidden");
    document.getElementById("step3").classList.remove("hidden");
}

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const finalMessage = document.getElementById("finalMessage");
const celebration = document.getElementById("celebration");

yesBtn.addEventListener("click", () => {
    finalMessage.classList.remove("hidden"); // show card text first
    setTimeout(() => startCelebration(), 800); // delay before overlay
});

noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("touchstart", moveButton);

function moveButton() {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function startCelebration() {
    celebration.style.display = "flex";

    const music = document.getElementById("loveMusic");
    music.volume = 0.7;
    music.play();

    for (let i = 0; i < 100; i++) createConfetti();
}

function createConfetti() {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration = Math.random() * 3 + 2 + "s";
    confetti.style.backgroundColor = randomColor();
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
}

function randomColor() {
    const colors = ["#fff", "#ffdde1", "#ff4d6d", "#ffe066", "#ffb3c6"];
    return colors[Math.floor(Math.random() * colors.length)];
}
