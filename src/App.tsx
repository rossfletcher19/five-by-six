import { useEffect, useRef } from "react";
import { useFiveBySix } from "./hooks/useFiveBySix";
import { Board } from "./components/board/Board";
import { useKeyboardInput } from "./hooks/useKeyboardInput";
import { Keyboard } from "./components/Keyboard/Keyboard";
import { useToast } from "./hooks/useToast";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import styles from "./App.module.css";
import "./App.css";

const WIN_MESSAGES = [
  "Genius!",
  "Magnificent!",
  "Impressive!",
  "Splendid!",
  "Great!",
  "Phew!",
];

export default function App() {
  const { state, addLetter, deleteLetter, submitGuess } = useFiveBySix();
  const { toasts, showToast } = useToast();

  useKeyboardInput({
    onLetter: addLetter,
    onDelete: deleteLetter,
    onEnter: submitGuess,
  });

  const prevError = useRef(state.error);
  useEffect(() => {
    if (state.error && state.error !== prevError.current) {
      showToast(state.error);
    }
    prevError.current = state.error;
  }, [state.error, showToast]);

  const prevGameStatus = useRef(state.gameStatus);
  useEffect(() => {
    if (state.gameStatus !== prevGameStatus.current) {
      if (state.gameStatus === "won") {
        showToast(WIN_MESSAGES[state.guesses.length - 1], 4000);
      } else if (state.gameStatus === "lost") {
        showToast(`The word was ${state.answer.toUpperCase()}`, 4000);
      }
    }
    prevGameStatus.current = state.gameStatus;
  }, [state.gameStatus, state.guesses.length, state.answer, showToast]);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>Five by Six </h1>
      </header>

      <main className={styles.main}>
        <Board
          guesses={state.guesses}
          currentGuess={state.currentGuess}
          error={state.error}
          toasts={toasts}
        />

        <Keyboard
          guesses={state.guesses}
          onLetter={addLetter}
          onEnter={submitGuess}
          onDelete={deleteLetter}
        />

        <p className="built-with">
          Built with <img src={viteLogo} className="credit-logo" alt="" />{" "}
          Vite and <img src={reactLogo} className="credit-logo" alt="" />{" "}
          React
        </p>
      </main>
      <div className="hero">
        <img src={heroImg} className="base" width="170" height="179" alt="" />
        <img src={reactLogo} className="framework" alt="React logo" />
        <img src={viteLogo} className="vite" alt="Vite logo" />
      </div>
    </div>
  );
}
