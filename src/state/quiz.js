import { questions as originalQuestions} from '../data/question.js';

let index = 0;
let score = 0;
let questions = [...originalQuestions]

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]]; // swap
    }
    return arr;
}

export function current() {
    return questions[index] ?? null;
}

export function submit(choiceIndex) {
    if (choiceIndex == current().answer) {
        score++;
    }
    index++;
   
    return index < questions.length;
}

export function getScore() {
    return { score, total: questions.length };
}

export function reset() {
    index = 0;
    score = 0;
    questions= shuffleArray([...originalQuestions]);
}