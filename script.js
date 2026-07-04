let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const imageElement = document.getElementById("questionImage");
const progress = document.getElementById("progress");
const questionNumber = document.getElementById("questionNumber");
const nextButton = document.getElementById("next");

function loadQuestion() {

    selectedAnswer = null;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    imageElement.src = q.image;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    answersElement.innerHTML = "";

    q.answers.forEach((answer, index) => {

        const label = document.createElement("label");
        label.classList.add("answer");

        label.innerHTML = `
            <input type="radio" name="answer">
            <span>${answer}</span>
        `;

        label.addEventListener("click", () => {

            document.querySelectorAll(".answer").forEach(a =>
                a.classList.remove("selected")
            );

            document.querySelectorAll(".answer input").forEach(i =>
                i.checked = false
            );

            label.classList.add("selected");
            label.querySelector("input").checked = true;

            selectedAnswer = index;
        });

        answersElement.appendChild(label);

    });

}

nextButton.addEventListener("click", () => {

    if (selectedAnswer === null) {
        alert("Veuillez choisir une réponse !");
        return;
    }

    if (selectedAnswer === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showScore();
    }

});

function showScore() {

    let message = "";

    if (score === 10) {
        message = "🏆 Excellent !";
    } else if (score >= 7) {
        message = "👏 Très bien !";
    } else if (score >= 5) {
        message = "🙂 Bon travail !";
    } else {
        message = "📚 Continue à apprendre.";
    }

    document.querySelector(".right").innerHTML = `
        <h1>${message}</h1>

        <div class="score">
            ${score} / ${questions.length}
        </div>

        <br>

        <button onclick="location.reload()">
            Recommencer
        </button>
    `;
}

loadQuestion();