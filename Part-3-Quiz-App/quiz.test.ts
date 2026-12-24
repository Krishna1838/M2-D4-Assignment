import { QUESTIONS } from "./questions.js";
import {
    isValidAnswer,
    canGoNext,
    canGoPrevious,
    areAllQuestionsAnswered,
    calculateScore
} from "./quiz-logic.js";

function test(name: string, condition: boolean): void {
    console.log(`${name}: ${condition ? "PASS" : "FAIL"}`);
}

console.log("\nPositive Tests");
test("Valid answer", isValidAnswer(QUESTIONS[0], 0));
test("Full score", calculateScore(QUESTIONS, [0, 2, 1, 2, 3]).score === 5);

console.log("\nNegative Tests");
test("Invalid option", !isValidAnswer(QUESTIONS[0], 10));
test("Incomplete quiz", !areAllQuestionsAnswered(QUESTIONS, [0, 2, -1, 2, 3]));

console.log("\nEdge Tests");
test("First question boundary", !canGoPrevious(0));
test("Last question boundary", !canGoNext(4, QUESTIONS.length));

console.log("\nFailure Tests");
test("Missing answers", !areAllQuestionsAnswered(QUESTIONS, []));
test("Empty quiz", !areAllQuestionsAnswered([], []));tsc quiz.test.ts --strict --target ES2020 --module ES2020