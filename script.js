
function checkAnswer(answer) {

    const result = document.getElementById("result");
    const nextBtn = document.getElementById("nextBtn");
    const buttons = document.querySelectorAll(".answer-btn");

    if (answer === "25") {
    confettiBlast();
        result.innerHTML =
            "Nice! Good answer ❤️\nOne kiss please! 💋";

        nextBtn.style.display = "inline-block";

        buttons.forEach(button => {
            button.disabled = true;
        });

    } else {

        result.innerHTML =
            "Oops! Try again, cutieee! 🥺💗";

    }

}

function checkTask2(answer) {

    const result = document.getElementById("result");
    const nextBtn = document.getElementById("nextBtn");
    const buttons = document.querySelectorAll(".answer-btn");

    if (answer === "4") {
   confettiBlast(); 
        result.innerHTML =
            "Good! Sending you a beautiful virtual kiss, cutieee! 💋❤️";

        nextBtn.style.display = "inline-block";

        buttons.forEach(button => {
            button.disabled = true;
        });

    } else {

        result.innerHTML =
            "Oopsie! Wrong answer, try again cutieee! 🥺💕";

    }

}

function checkTask3(answer) {

    const result = document.getElementById("result");
    const nextBtn = document.getElementById("nextBtn");
    const buttons = document.querySelectorAll(".answer-btn");

    if (answer === "2008") {
    confettiBlast();
        result.innerHTML =
            "Yayyy! You know your boy so well! 🥹❤️\nYou completed all 3 tasks! Sending you lots of love and kisses! 💋";

        nextBtn.style.display = "inline-block";

        buttons.forEach(button => {
            button.disabled = true;
        });

    } else {

        result.innerHTML =
            "Oops! Not quite right, cutieee! Try again! 🥺💕";

    }

}

function confettiBlast() {

    const colors = [
        "#ff1744",
        "#ff69b4",
        "#ffd700",
        "#00e5ff",
        "#76ff03",
        "#ffffff",
        "#ff9100",
        "#d500f9"
    ];

    for (let i = 0; i < 120; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 0.6 + "s";

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 4000);
    }
}
