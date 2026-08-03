import { useReducer, useCallback } from "react";
import type { GameState } from "../types/game";
import { evaluateGuess, isGameWon, isValidWord } from "../lib/gameLogic";
import { getDailyWord } from "../lib/wordSelector";
import { VALID_GUESSES } from "../data/words";
import { ANSWERS } from "../data/answers";

type Action =
  | { type: "ADD_LETTER"; letter: string }
  | { type: "DELETE_LETTER" }
  | { type: "SUBMIT_GUESS" }
  | { type: "RESET" };

export function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "ADD_LETTER": {
      // guard: don't add if already at 5 letters, or game is over
      if (state.currentGuess.length >= 5 || state.gameStatus !== "playing")
        return state;
      return {
        ...state, // keep everything else the same
        currentGuess: state.currentGuess + action.letter, // append the new letter
        error: null, // clear any existing error
      };
    }

    case "SUBMIT_GUESS": {
      // guard: need exactly 5 letters
      if (state.currentGuess.length < 5) return state;

      // guard: word must be an accepted guess. We check BOTH lists because in
      // real Wordle the answer bank is not a subset of the guess dictionary —
      // without this, the day's answer might not be a "valid guess" and the
      // player literally couldn't submit the correct word. isValidWord handles
      // case-normalisation, so this stays correct regardless of list casing.
      const accepted =
        isValidWord(state.currentGuess, VALID_GUESSES) ||
        isValidWord(state.currentGuess, ANSWERS);
      if (!accepted) {
        return { ...state, error: "Not in word list" };
      }

      const result = evaluateGuess(state.currentGuess, state.answer);
      const newGuesses = [...state.guesses, result];
      const won = isGameWon(result);
      const lost = !won && newGuesses.length >= state.maxGuesses;

      return {
        ...state,
        guesses: newGuesses,
        currentGuess: "",
        error: null,
        gameStatus: won ? "won" : lost ? "lost" : "playing",
      };
    }

    case "DELETE_LETTER": {
      return {
        ...state,
        currentGuess: state.currentGuess.slice(0, -1), // remove last character
      };
    }

    case "RESET":
      return createInitialState();

    default:
      return state;
  }
}

function createInitialState(): GameState {
  return {
    answer: getDailyWord(),
    guesses: [],
    currentGuess: "",
    gameStatus: "playing",
    maxGuesses: 6,
    error: null,
  };
}

export function useFiveBySix() {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);
  /* note: passing createInitialState as the 3rd arg (lazy initializer) means
  it only runs once on mount, not on every render. */

  /* we wrap each dispatcher in useCallback so it keeps a stable reference across
   renders. dispatch itself is guaranteed stable by react, and we have no
   other dependencies, so [] is correct. but why bother? phase 6's
   useKeyboardInput lists these in a useEffect dependency array, if they were
   fresh arrow functions every render, that effect would tear down and
   re-attach the keydown listener on every single render. stable references
   make the dependency array mean what it claims to. */
  const addLetter = useCallback(
    (letter: string) => dispatch({ type: "ADD_LETTER", letter }),
    [],
  );
  const submitGuess = useCallback(() => dispatch({ type: "SUBMIT_GUESS" }), []);
  const deleteLetter = useCallback(
    () => dispatch({ type: "DELETE_LETTER" }),
    [],
  );
  const reset = useCallback(() => dispatch({ type: "RESET" }), []);

  return { state, addLetter, submitGuess, deleteLetter, reset };
}
