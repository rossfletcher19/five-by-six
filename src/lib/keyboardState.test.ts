import { describe, it, expect } from "vitest";
import { deriveKeyboardState } from "./keyboardState";
import type { GuessResult } from "../types/game";

/* scenario: no guesses yet
    given no guesses have been submitted
    then the keyboard state map is empty

  scenario: later guess finds better information about a letter
    given "R" was ABSENT in an earlier guess
    when a later guess marks "R" PRESENT
    then the final state for "R" is PRESENT (the more informative state wins)

  scenario: a letter is never downgraded once CORRECT
    given "R" was CORRECT in an earlier guess
    when a later guess marks "R" ABSENT (e.g. a duplicate copy with nothing left to claim)
    then the final state for "R" stays CORRECT

  scenario: duplicate letters within a single guess
    given a guess contains the same letter twice with different states
    then the map keeps the more informative of the two states */

describe("deriveKeyboardState", () => {
  it("returns an empty map when there are no guesses", () => {
    expect(deriveKeyboardState([])).toEqual({});
  });

  it("maps each letter in a guess to its evaluated state", () => {
    const guess: GuessResult = [
      { letter: "C", state: "correct" },
      { letter: "R", state: "present" },
      { letter: "Z", state: "absent" },
    ];
    expect(deriveKeyboardState([guess])).toEqual({
      C: "correct",
      R: "present",
      Z: "absent",
    });
  });

  it("upgrades a letter's state when a later guess finds better information", () => {
    const guess1: GuessResult = [{ letter: "R", state: "absent" }];
    const guess2: GuessResult = [{ letter: "R", state: "present" }];
    expect(deriveKeyboardState([guess1, guess2]).R).toBe("present");
  });

  it("never downgrades a letter's state once it is known CORRECT", () => {
    const guess1: GuessResult = [{ letter: "R", state: "correct" }];
    const guess2: GuessResult = [{ letter: "R", state: "absent" }];
    expect(deriveKeyboardState([guess1, guess2]).R).toBe("correct");
  });

  it("does not downgrade PRESENT back to ABSENT", () => {
    const guess1: GuessResult = [{ letter: "R", state: "present" }];
    const guess2: GuessResult = [{ letter: "R", state: "absent" }];
    expect(deriveKeyboardState([guess1, guess2]).R).toBe("present");
  });

  it("resolves duplicate letters within the same guess to the best state", () => {
    const guess: GuessResult = [
      { letter: "R", state: "absent" },
      { letter: "R", state: "correct" },
    ];
    expect(deriveKeyboardState([guess]).R).toBe("correct");
  });

  it("tracks multiple distinct letters independently across guesses", () => {
    const guess1: GuessResult = [
      { letter: "C", state: "present" },
      { letter: "Z", state: "absent" },
    ];
    const guess2: GuessResult = [
      { letter: "C", state: "correct" },
      { letter: "A", state: "present" },
    ];
    expect(deriveKeyboardState([guess1, guess2])).toEqual({
      C: "correct",
      Z: "absent",
      A: "present",
    });
  });
});
