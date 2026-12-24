import type { Question } from "./types.js";

export const QUESTIONS: Question[] = [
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