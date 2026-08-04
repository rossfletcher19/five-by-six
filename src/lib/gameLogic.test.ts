import { describe, it, expect } from 'vitest';
import { evaluateGuess, isGameWon, isValidWord } from './gameLogic';

/*
  Scenario: Correct letter in correct position
    Given the answer is "CRANE"
    When the player guesses "CRANE"
    Then all 5 letters are marked CORRECT (green)

  Scenario: Correct letter in wrong position
    Given the answer is "CRANE"
    When the player guesses "NACRE"
    Then N is PRESENT, A is PRESENT, C is PRESENT, R is PRESENT, E is CORRECT
    (every letter of CRANE appears in NACRE; only E lands in its correct slot)

  Scenario: Letter not in the word at all
    Given the answer is "CRANE"
    When the player guesses "ZZZZZ"
    Then all 5 letters are marked ABSENT (grey)

  Scenario: Duplicate letter in guess, fewer copies in answer — exact match wins
    Given the answer is "TREES"  (two Es)
    When the player guesses "EMCEE"  (three Es)
    Then exactly two Es are marked (PRESENT or CORRECT) and the third is ABSENT
    (the E that lands in the right slot is CORRECT; one more is PRESENT; the rest ABSENT)

   Scenario: Duplicate letter in guess, single copy in answer — mark only one
    Given the answer is "CRANE"  (one R)
    When the player guesses "SORRY"  (two Rs)
    Then the first R is PRESENT (R is in CRANE but not at that position)
    And the second R is ABSENT(CRANE has no second R left to match)
*/


describe('evaluateGuess', () => {
  it('marks all letters CORRECT when the guess equals the answer', () => {
    const result = evaluateGuess('CRANE', 'CRANE');
    result.forEach((l) => expect(l.state).toBe('correct'));
  });

  it("marks a letter PRESENT when it exists but in wrong position", () => {
    const result = evaluateGuess("NACRE", "CRANE");
    expect(result[1].state).toBe("present"); // A is in CRANE but not at index 1
  });

  it("marks letters ABSENT when they are not in the answer", () => {
    const result = evaluateGuess("ZZZZZ", "CRANE");
    result.forEach((l) => expect(l.state).toBe("absent"));
  });

  it("does not double-count duplicate letters beyond how many appear in the answer", () => {
    // TREES has two Es. EMCEE has three Es.
    // Only two should be marked present/correct; the third should be absent.
    const result = evaluateGuess("EMCEE", "TREES");
    const eResults = result.filter((l) => l.letter === "E").map((l) => l.state);
    const nonAbsent = eResults.filter((s) => s !== "absent");
    expect(nonAbsent.length).toBe(2);
  });

  it("marks only one copy when the guess repeats a letter the answer has once", () => {
    // CRANE has one R. SORRY has two Rs.
    const result = evaluateGuess("SORRY", "CRANE");
    expect(result[2].state).toBe("present"); // first R — in CRANE, wrong spot
    expect(result[3].state).toBe("absent"); // second R — no R left to match
  });
});

describe('isGameWon', () => {
  it("returns true when all letters are correct", () => {
    const result = evaluateGuess("CRANE", "CRANE");
    expect(isGameWon(result)).toBe(true);
  });

  it("returns false when any letter is not correct", () => {
    const result = evaluateGuess("CRANE", "WORLD");
    expect(isGameWon(result)).toBe(false);
  });
});

describe("isValidWord", () => {
  // the word list is stored lowercase (see src/data/words.ts), but game state
  // always holds guesses uppercase — isValidWord must bridge that casing gap.
  it("accepts an uppercase guess against a lowercase word list", () => {
    expect(isValidWord("CRANE", ["crane", "world"])).toBe(true);
  });

  it("accepts a lowercase guess against a lowercase word list", () => {
    expect(isValidWord("crane", ["crane", "world"])).toBe(true);
  });

  it("rejects a word not present in the list", () => {
    expect(isValidWord("ZZZZZ", ["crane", "world"])).toBe(false);
  });
});
