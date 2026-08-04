import type { LetterState } from "../../types/game";
import styles from "./Key.module.css";

interface Props {
  label: string;
  state?: LetterState;
  onClick: (label: string) => void;
  wide?: boolean; // for Enter and Backspace keys
}

export function Key({ label, state = "empty", onClick, wide = false }: Props) {
  return (
    <button
      className={`${styles.key} ${styles[state]} ${wide ? styles.wide : ""}`}
      onClick={() => onClick(label)}
      aria-label={label}
    >
      {label}
    </button>
  );
}
