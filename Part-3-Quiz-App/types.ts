export interface Question {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number;
}

export interface QuizResult {
    score: number;
    correct: number;
    incorrect: number;
}