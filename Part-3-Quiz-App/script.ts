interface Question {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number;
}

interface QuizResult {
    score: number;
    correct: number;
    incorrect: number;
}

const questions: Question[] = [
    {
        id: 1,
        question: "What is TypeScript?",
        options: ["Extension of JavaScript", "Database", "Operating System", "Browser"],
        correctAnswer: 0
    },
    {
        id: 2,
        question: "Which keyword declares a constant?",
        options: ["let", "var", "const", "function"],
        correctAnswer: 2
    },
    {
        id: 3,
        question: "Which symbol is used for union types?",
        options: ["&", "|", "!", "?"],
        correctAnswer: 1
    },
    {
        id: 4,
        question: "Which type is used for true or false?",
        options: ["string", "number", "boolean", "void"],
        correctAnswer: 2
    },
    {
        id: 5,
        question: "What is the extension of a TypeScript file?",
        options: [".js", ".html", ".css", ".ts"],
        correctAnswer: 3
    }
];

let currentQuestion: number = 0;
let answers: number[] = [-1, -1, -1, -1, -1];

function showQuestion(): void {
    const q = questions[currentQuestion];

    document.getElementById("progress")!.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("question")!.textContent = q.question;

    const options = document.getElementById("options")!;
    options.innerHTML = "";

    for (let i = 0; i < q.options.length; i++) {
        const label = document.createElement("label");
        const input = document.createElement("input");

        input.type = "radio";
        input.name = "answer";
        input.checked = answers[currentQuestion] === i;

        input.onchange = function () {
            selectAnswer(i);
        };

        label.appendChild(input);
        label.append(" " + q.options[i]);
        options.appendChild(label);
    }
}

function selectAnswer(index: number): void {
    answers[currentQuestion] = index;
}

function nextQuestion(): void {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    }
}

function previousQuestion(): void {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

function submitQuiz(): void {
    for (let i = 0; i < answers.length; i++) {
        if (answers[i] === -1) {
            document.getElementById("message")!.textContent =
                "Please answer all questions.";
            return;
        }
    }

    document.getElementById("message")!.textContent = "";
    showResult();
}

function calculateScore(): QuizResult {
    let correct = 0;

    for (let i = 0; i < questions.length; i++) {
        if (answers[i] === questions[i].correctAnswer) {
            correct++;
        }
    }

    return {
        score: correct,
        correct: correct,
        incorrect: questions.length - correct
    };
}

function showResult(): void {
    const result = calculateScore();

    document.getElementById("quiz")!.hidden = true;

    const resultBox = document.getElementById("result")!;
    resultBox.hidden = false;

    resultBox.innerHTML = `
        <h2>Quiz Results</h2>
        <p>Score: ${result.score} / ${questions.length}</p>
        <p>Correct Answers: ${result.correct}</p>
        <p>Incorrect Answers: ${result.incorrect}</p>
        <h3>Answer Review</h3>
    `;

    for (let i = 0; i < questions.length; i++) {
        resultBox.innerHTML += `
            <p><b>${i + 1}. ${questions[i].question}</b></p>
            <p>Your Answer: ${questions[i].options[answers[i]]}</p>
            <p>Correct Answer: ${questions[i].options[questions[i].correctAnswer]}</p>
            <hr>
        `;
    }

    resultBox.innerHTML += '<button id="restart">Restart Quiz</button>';

    document.getElementById("restart")!.onclick = restartQuiz;
}

function restartQuiz(): void {
    currentQuestion = 0;
    answers = [-1, -1, -1, -1, -1];

    document.getElementById("result")!.hidden = true;
    document.getElementById("quiz")!.hidden = false;
    document.getElementById("message")!.textContent = "";

    showQuestion();
}

document.getElementById("next")!.onclick = nextQuestion;
document.getElementById("prev")!.onclick = previousQuestion;
document.getElementById("submit")!.onclick = submitQuiz;

showQuestion();