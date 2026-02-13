function showQuestion() {
    document.getElementById("question").classList.remove("hidden");
}

function celebrate() {
    document.getElementById("celebration").classList.remove("hidden");
    alert("Best decision ever 💖");
}

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", function() {
    const x = Math.random() * window.innerWidth - 100;
    const y = Math.random() * window.innerHeight - 50;
    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});