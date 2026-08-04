import { useFiveBySix } from "./hooks/useFiveBySix";
import { Board } from "./components/board/Board";
import { useKeyboardInput } from "./hooks/useKeyboardInput";
import { Keyboard } from "./components/Keyboard/Keyboard";
import styles from "./App.module.css";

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
      </main>
    </div>
  );
}
