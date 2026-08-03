import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useFiveBySix, reducer } from "./useFiveBySix";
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
  it("never grows currentGuess beyond 5 letters", () => {
    const { result } = renderHook(() => useFiveBySix());
    act(() => "CRANES".split("").forEach((l) => result.current.addLetter(l)));
    expect(result.current.state.currentGuess).toBe("CRANE");
  });
  it("deletes the last letter", () => {
    const { result } = renderHook(() => useFiveBySix());
    act(() => {
      result.current.addLetter("C");
      result.current.addLetter("R");
    });
    act(() => result.current.deleteLetter());
    expect(result.current.state.currentGuess).toBe("C");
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
  it('sets gameStatus to "won" when the guess matches the answer', () => {
    const next = reducer(
      { ...baseState, currentGuess: "CRANE" },
      { type: "SUBMIT_GUESS" },
    );
    expect(next.gameStatus).toBe("won");
    expect(next.guesses).toHaveLength(1);
    expect(next.currentGuess).toBe(""); // currentGuess resets after a submit
  });
  it('sets gameStatus to "lost" on the 6th wrong guess', () => {
    const fiveWrong = Array(5)
      .fill(null)
      .map(() => evaluateGuess("WORLD", "CRANE"));
    const next = reducer(
      { ...baseState, guesses: fiveWrong, currentGuess: "PLANT" },
      { type: "SUBMIT_GUESS" },
    );
    expect(next.gameStatus).toBe("lost");
  });
});
