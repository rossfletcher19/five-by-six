import type { GuessResult, LetterState } from "../types/game";

const STATE_PRIORITY: Record<LetterState, number> = {
  correct: 3,
  present: 2,
  absent: 1,
  empty: 0,
};

export function deriveKeyboardState(
  guesses: GuessResult[],
): Record<string, LetterState> {
  const map: Record<string, LetterState> = {};

  for (const guess of guesses) {
    for (const { letter, state } of guess) {
      const current = map[letter];
      // Update only if this state is "better" (more informative) than what we have
      if (!current || STATE_PRIORITY[state] > STATE_PRIORITY[current]) {
        map[letter] = state;
      }
    }
  }

  return map;
  // e.g. { 'C': 'correct', 'R': 'present', 'Z': 'absent', ... }
}
