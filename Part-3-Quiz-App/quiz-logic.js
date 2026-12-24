export const UNANSWERED = -1;
export function initializeAnswers(totalQuestions) {
    return new Array(totalQuestions).fill(UNANSWERED);
}
export function isValidAnswer(question, index) {
    return Number.isInteger(index) &&
        index >= 0 &&
        index < question.options.length;
}
export function canGoNext(currentQuestion, totalQuestions) {
    return currentQuestion < totalQuestions - 1;
}
export function canGoPrevious(currentQuestion) {
    return currentQuestion > 0;
}
export function areAllQuestionsAnswered(questions, answers) {
    return questions.length > 0 &&
        questions.length === answers.length &&
        questions.every((question, index) => isValidAnswer(question, answers[index]));
}
export function calculateScore(questions, answers) {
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
