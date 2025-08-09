import { current, getScore, reset, submit } from '../state/quiz.js';

let quizCard = document.createElement("div");
quizCard.id = "quiz-card";
document.body.append(quizCard);

let timerInterval;

export function showQuestions() {
    let q = current();

    quizCard.innerHTML = `
    <h3>${q.text}</h3>
    <div id="choices"></div>
    <p id="timer"></p>
    <p id="progress"></p>
    `;

    let choiceBox = quizCard.querySelector("#choices");

    
    q.choices.forEach((el, i) => {
        let button = document.createElement("button");
        button.innerText = `${i + 1}. ${el}`;
        button.onclick = () => {
            stopTimer();
            let more = submit(i);
            more ? showQuestions() : showResult();
        };
        choiceBox.append(button);
    });

   
    function handleKeyPress(e) {
    
    if (/^[1-9]$/.test(e.key)) {
        const num = parseInt(e.key);
        if (num <= q.choices.length) {  
            let more = submit(num - 1);
            document.removeEventListener("keydown", handleKeyPress);
            more ? showQuestions() : showResult();
        }
    }
}
    document.addEventListener("keydown", handleKeyPress);

    
    let timeLeft = 10;
    const timerEl = quizCard.querySelector("#timer");
    timerEl.textContent = `Time Left: ${timeLeft}s`;

    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `Time Left: ${timeLeft}s`;

        if (timeLeft <= 0) {
            stopTimer();
            let more = submit(-1);
            more ? showQuestions() : showResult();
        }
    }, 1000);

    
    function stopTimer() {
        clearInterval(timerInterval);
    }

    getProgress();
}

export function showResult() {
    const { score, total } = getScore();

    let highestScore = parseInt(localStorage.getItem("highestScore") || "0");

    if (score > highestScore) {
        highestScore = score;
        localStorage.setItem("highestScore", highestScore);
    }

    quizCard.innerHTML = `
    <h2>Quiz is finished!</h2>
    <p>Your score is ${score} out of ${total}.</p>
    <p>Highest Score: ${highestScore} out of ${total}</p>
    <button id="reset">Reset Quiz</button>
    `;

    quizCard.querySelector("#reset").onclick = () => {
        reset();
        showQuestions();
    };
}

export function getProgress() {
    const { score, total } = getScore();
    quizCard.querySelector("#progress").textContent = `(${score} out of ${total})`;
}
