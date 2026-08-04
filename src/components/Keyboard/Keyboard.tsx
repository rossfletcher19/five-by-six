import type { GuessResult } from "../../types/game";
// import { deriveKeyboardState } from "../../lib/keyboardState";
import { Key } from "./Key";
import styles from "./Keyboard.module.css";

const ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "⌫"],
];

interface Props {
  guesses: GuessResult[];
  onLetter: (letter: string) => void;
  onEnter: () => void;
  onDelete: () => void;
}

export function Keyboard({ guesses, onLetter, onEnter, onDelete }: Props) {
  // const keyStates = deriveKeyboardState(guesses);

  function handleKey(label: string) {
    if (label === "ENTER") onEnter();
    else if (label === "⌫") onDelete();
    else onLetter(label);
  }

  return (
    <div className={styles.keyboard}>
      {ROWS.map((row, i) => (
        <div key={i} className={styles.row}>
          {row.map((label) => (
            <Key
              key={label}
              label={label}
              // state={keyStates[label] ?? "empty"}
              onClick={handleKey}
              wide={label === "ENTER" || label === "⌫"}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
