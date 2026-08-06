import { useEffect, useState } from "react";
import type { LetterState } from "../../types/game";
import styles from "./Tile.module.css";

interface Props {
  letter?: string;
  state?: LetterState;
  isCurrent?: boolean; // represents, 'is this tile in the row the player is currently typing?'
  isRevealing?: boolean; // this tile is part of a row currently playing its flip animation
  delay?: number; // ms to stagger the flip so tiles animate left to right
}

// half of the flip's 600ms duration — the point in the animation (tile
// edge-on) where the letter's colour should swap in, matching the CSS
// keyframes' 50% mark.
const REVEAL_DELAY_MS = 300;

export function Tile({
  letter = "",
  state = "empty",
  isCurrent = false,
  isRevealing = false,
  delay = 0,
}: Props) {
  const [revealed, setRevealed] = useState(!isRevealing);

  useEffect(() => {
    if (!isRevealing) return;
    setRevealed(false);
    const timeout = setTimeout(
      () => setRevealed(true),
      delay + REVEAL_DELAY_MS,
    );
    return () => clearTimeout(timeout);
  }, [isRevealing, delay]);

  // before the reveal point, show the tile as filled-but-unevaluated so the
  // colour visibly swaps in mid-flip rather than being visible from frame 0.
  const displayState = revealed ? state : "empty";
  const showAsCurrent = isCurrent || (isRevealing && !revealed);

  return (
    <div
      className={`${styles.tile} ${styles[displayState]} ${showAsCurrent ? styles.current : ""} ${isRevealing ? styles.flip : ""}`}
      style={isRevealing ? { animationDelay: `${delay}ms` } : undefined}
      data-testid="tile"
      data-state={displayState} // useful for testing, query by data-state="correct"
    >
      {letter}
    </div>
  );
}
