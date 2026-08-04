import type { LetterState } from "../../types/game";
import styles from "./Tile.module.css";

interface Props {
  letter?: string;
  state?: LetterState;
  isCurrent?: boolean; // represents, 'is this tile in the row the player is currently typing?'
}

export function Tile({
  letter = "",
  state = "empty",
  isCurrent = false,
}: Props) {
  return (
    <div
      className={`${styles.tile} ${styles[state]} ${isCurrent ? styles.current : ""}`}
      data-testid="tile"
      data-state={state} // useful for testing, query by data-state="correct"
    >
      {letter}
    </div>
  );
}
