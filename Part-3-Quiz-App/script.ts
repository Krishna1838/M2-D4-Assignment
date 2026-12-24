import { QUESTIONS } from "./questions.js";
import {
    initializeAnswers,
    isValidAnswer,
    canGoNext,
    canGoPrevious,
    areAllQuestionsAnswered,
    calculateScore
} from "./quiz-logic.js";

let currentQuestion = 0;
let answers = initializeAnswers(QUESTIONS.length);

function getElement(id: string): HTMLElement {
    const element = document.getElementById(id);

    if (!element) {
        throw new Error(`Element not found: ${id}`);
    }

    return element;
}

function showQuestion(): void {
    const question = QUESTIONS[currentQuestion];

    getElement("progress").textContent =
        `Question ${currentQuestion + 1} of ${QUESTIONS.length}`;

    getElement("question").textContent = question.question;

    showOptions();
}

function showOptions(): void {
    const question = QUESTIONS[currentQuestion];
    const options = getElement("options");

    options.innerHTML = "";

    question.options.forEach((option, index) => {
        const label = document.createElement("label");
        const input = document.createElement("input");

        input.type = "radio";
        input.name = "answer";
        input.checked = answers[currentQuestion] === index;
        input.onchange = () => selectAnswer(index);

        label.appendChild(input);
        label.append(" " + option);
        options.appendChild(label);
    });
}

function selectAnswer(index: number): void {
    if (isValidAnswer(QUESTIONS[currentQuestion], index)) {
        answers[currentQuestion] = index;
    }
}

function nextQuestion(): void {
    if (canGoNext(currentQuestion, QUESTIONS.length)) {
        currentQuestion++;
        showQuestion();
    }
}

function previousQuestion(): void {
    if (canGoPrevious(currentQuestion)) {
        currentQuestion--;
        showQuestion();
    }
}

function submitQuiz(): void {
    if (!areAllQuestionsAnswered(QUESTIONS, answers)) {
        getElement("message").textContent =
            "Please answer all questions.";
        return;
    }

    getElement("message").textContent = "";
    showResult();
}

function showResult(): void {
    const result = calculateScore(QUESTIONS, answers);

    getElement("quiz").hidden = true;

    const resultBox = getElement("result");
    resultBox.hidden = false;

    resultBox.innerHTML = `
        <h2>Quiz Results</h2>
        <p>Score: ${result.score} / ${QUESTIONS.length}</p>
        <p>Correct Answers: ${result.correct}</p>
        <p>Incorrect Answers: ${result.incorrect}</p>
        <h3>Answer Review</h3>
    `;

    showAnswerReview(resultBox);

    resultBox.innerHTML +=
        '<button id="restart">Restart Quiz</button>';

    getElement("restart").onclick = restartQuiz;
}

function showAnswerReview(resultBox: HTMLElement): void {
    QUESTIONS.forEach((question, index) => {
        resultBox.innerHTML += `
            <p><b>${index + 1}. ${question.question}</b></p>
            <p>Your Answer: ${question.options[answers[index]]}</p>
            <p>Correct Answer: ${question.options[question.correctAnswer]}</p>
            <hr>
        `;
    });
}

function restartQuiz(): void {
    currentQuestion = 0;
    answers = initializeAnswers(QUESTIONS.length);

    getElement("result").hidden = true;
    getElement("quiz").hidden = false;
    getElement("message").textContent = "";

    showQuestion();
}

function initializeQuiz(): void {
    try {
        getElement("next").onclick = nextQuestion;
        getElement("prev").onclick = previousQuestion;
        getElement("submit").onclick = submitQuiz;

        showQuestion();
    } catch (error) {
        console.error("Quiz initialization failed:", error);

        const message = document.getElementById("message");

        if (message) {
            message.textContent = "Unable to load the quiz.";
        }
    }
}

initializeQuiz();