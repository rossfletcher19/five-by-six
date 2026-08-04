import type { GuessResult } from "../../types/game";
import { Tile } from "./Tile";
import styles from "./Board.module.css";

interface Props {
  guesses: GuessResult[]; // submitted guesses
  currentGuess: string; // what the player is currently typing
  maxGuesses?: number;
}

export function Board({ guesses, currentGuess, maxGuesses = 6 }: Props) {
  // build all 6 rows
  const rows = Array(maxGuesses)
    .fill(null)
    .map((_, rowIndex) => {
      const submittedGuess = guesses[rowIndex];
      const isCurrentRow = rowIndex === guesses.length;

      return (
        <div key={rowIndex} className={styles.row}>
          {Array(5)
            .fill(null)
            .map((_, colIndex) => {
              if (submittedGuess) {
                // this row has been submitted — show evaluated letters
                const { letter, state } = submittedGuess[colIndex];
                return <Tile key={colIndex} letter={letter} state={state} />;
              }
              if (isCurrentRow) {
                // this is the active row — show what the player is typing
                const letter = currentGuess[colIndex] ?? "";
                return (
                  <Tile key={colIndex} letter={letter} isCurrent={!!letter} />
                );
              }
              // future row — empty
              return <Tile key={colIndex} />;
            })}
        </div>
      );
    });

  return <div className={styles.board}>{rows}</div>;
}
