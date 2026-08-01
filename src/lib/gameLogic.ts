import type { EvaluatedLetter, GuessResult } from "../types/game";

export function evaluateGuess(guess: string, answer: string): GuessResult {
  // assuming every letter is absent
  const result: EvaluatedLetter[] = Array(5)
    .fill(null)
    .map((_, i) => ({
      letter: guess[i],
      state: "absent",
    }));

  const answerLetters = answer.split("");
  const guessLetters = guess.split("");
  console.log(answerLetters, guessLetters, result);

  // track answer positions that have already been "claimed" by a guess letter
  const used = Array(5).fill(false)
  console.log(used)

  return result;
}

export function isGameWon(result: GuessResult): boolean {
  return result.every(l => l.state === "correct");
}
