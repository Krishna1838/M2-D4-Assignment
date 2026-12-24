import type { Question, QuizResult } from "./types.js";

export const UNANSWERED = -1;

export function initializeAnswers(totalQuestions: number): number[] {
    return new Array(totalQuestions).fill(UNANSWERED);
}

export function isValidAnswer(question: Question, index: number): boolean {
    return Number.isInteger(index) &&
        index >= 0 &&
        index < question.options.length;
}

export function canGoNext(currentQuestion: number, totalQuestions: number): boolean {
    return currentQuestion >= 0 &&
        currentQuestion < totalQuestions - 1;
}

export function canGoPrevious(currentQuestion: number): boolean {
    return currentQuestion > 0;
}

export function areAllQuestionsAnswered(
    questions: Question[],
    answers: number[]
): boolean {
    return questions.length > 0 &&
        questions.length === answers.length &&
        questions.every((question, index) =>
            isValidAnswer(question, answers[index])
        );
}

export function calculateScore(
    questions: Question[],
    answers: number[]
): QuizResult {
    if (!areAllQuestionsAnswered(questions, answers)) {
        throw new Error("Invalid or incomplete answers.");
    }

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