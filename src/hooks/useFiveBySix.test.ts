import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
// import { useFiveBySix, reducer } from "./useFiveBySix";
import { evaluateGuess } from "../lib/gameLogic";
import type { GameState } from "../types/game";

// mock dictionary so SUBMIT_GUESS is deterministic in tests.
// vi.mock is hoisted above the imports automatically by Vitest.
vi.mock("../data/words", () => ({
  VALID_GUESSES: ["CRANE", "WORLD", "PLANT"],
}));

const baseState: GameState = {
  answer: "CRANE",
  guesses: [],
  currentGuess: "",
  gameStatus: "playing",
  maxGuesses: 6,
  error: null,
};

describe("useFiveBySix (hook surface)", () => {
  it("appends a typed letter to currentGuess", () => {
    const { result } = renderHook(() => useFiveBySix());
    act(() => result.current.addLetter("A"));
    expect(result.current.state.currentGuess).toBe("A");
  });
});

describe("reducer (pure state transitions)", () => {
  it("rejects a word not in the dictionary and leaves guesses untouched", () => {
    const next = reducer(
      { ...baseState, currentGuess: "ZZZZZ" },
      { type: "SUBMIT_GUESS" },
    );
    expect(next.error).toBe("Not in word list");
    expect(next.guesses).toHaveLength(0);
  });
});
