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
  const used = Array(5).fill(false);
  console.log(used);

  // pass one: find exact matches (green), mark state correct and used position true
  guessLetters.forEach((letter, i) => {
    if (letter === answerLetters[i]) {
      result[i].state = 'correct'
      used[i] = true  // answer position now claimed
    }
  });

  // pass two: find letters in wrong positions (yellow)
    // only look at letters that weren't already marked correct in pass 1
    guessLetters.forEach((letter, i) => {
      if (result[i].state === 'correct') return  // already handled
      // find an unclaimed position in the answer with this letter
      const j = answerLetters.findIndex((l, idx) => l === letter && !used[idx])
      if (j !== -1) {
        result[i].state = 'present'
        used[j] = true  // claim it so another guess letter can't also claim it
      }
    });
  console.log(used);
  console.log(result);

  return result;
}

export function isGameWon(result: GuessResult): boolean {
  return result.every(l => l.state === "correct");
}
