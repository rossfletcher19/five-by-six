import { useFiveBySix } from "./hooks/useFiveBySix";
import { Board } from "./components/board/Board";
import { useKeyboardInput } from "./hooks/useKeyboardInput";
import { Keyboard } from "./components/Keyboard/Keyboard";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import styles from "./App.module.css";
import "./App.css";

export default function App() {
  const { state, addLetter, deleteLetter, submitGuess } = useFiveBySix();

  useKeyboardInput({
    onLetter: addLetter,
    onDelete: deleteLetter,
    onEnter: submitGuess,
  });

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>Five by Six </h1>
      </header>

      <main className={styles.main}>
        <Board guesses={state.guesses} currentGuess={state.currentGuess} />

        {state.error && (
          <p className={styles.error} role="alert">
            {state.error}
          </p>
        )}

        {state.gameStatus === "won" && (
          <p className={styles.message} role="status">
            🎉 You got it!
          </p>
        )}

        {state.gameStatus === "lost" && (
          <p className={styles.message} role="status">
            The word was {state.answer}
          </p>
        )}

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
