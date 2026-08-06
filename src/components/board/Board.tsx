import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { GuessResult } from "../../types/game";
import type { ToastMessage } from "../../hooks/useToast";
import { Tile } from "./Tile";
import { ToastContainer } from "../Toast/Toast";
import styles from "./Board.module.css";

interface Props {
  guesses: GuessResult[]; // submitted guesses
  currentGuess: string; // what the player is currently typing
  maxGuesses?: number;
  error?: string | null; // set when the active row's submission was rejected
  toasts?: ToastMessage[];
}

const TILE_DELAY_MS = 300; // stagger between each tile's flip, left to right
const FLIP_DURATION_MS = 600; // must match the .flip animation duration in Tile.module.css
const SHAKE_DURATION_MS = 600; // must match the .shake animation duration in Board.module.css

// must match Tile.module.css (.tile width/height) and Board.module.css (.row gap)
const TILE_SIZE_PX = 62;
const ROW_GAP_PX = 5;

export function Board({
  guesses,
  currentGuess,
  maxGuesses = 6,
  error = null,
  toasts = [],
}: Props) {
  const [animatingRow, setAnimatingRow] = useState<number | null>(null);
  const [shakeRow, setShakeRow] = useState(false);
  const [boardNode, setBoardNode] = useState<HTMLDivElement | null>(null);
  const prevGuessCount = useRef(guesses.length);
  const prevError = useRef(error);

  // when a new guess lands, flip that row's tiles left to right, then clear
  // animatingRow once the last tile's flip has finished.
  useEffect(() => {
    if (guesses.length > prevGuessCount.current) {
      const rowIndex = guesses.length - 1;
      setAnimatingRow(rowIndex);
      const totalDuration = 4 * TILE_DELAY_MS + FLIP_DURATION_MS;
      const timeout = setTimeout(() => setAnimatingRow(null), totalDuration);
      prevGuessCount.current = guesses.length;
      return () => clearTimeout(timeout);
    }
    prevGuessCount.current = guesses.length;
  }, [guesses.length]);

  // a freshly-rejected submission (e.g. "Not in word list") shakes the
  // active row briefly to signal the guess wasn't accepted.
  useEffect(() => {
    if (error && error !== prevError.current) {
      setShakeRow(true);
      const timeout = setTimeout(() => setShakeRow(false), SHAKE_DURATION_MS);
      prevError.current = error;
      return () => clearTimeout(timeout);
    }
    prevError.current = error;
  }, [error]);

  // build all 6 rows
  const rows = Array(maxGuesses)
    .fill(null)
    .map((_, rowIndex) => {
      const submittedGuess = guesses[rowIndex];
      const isCurrentRow = rowIndex === guesses.length;
      const isRevealing = rowIndex === animatingRow;
      const rowClassName = `${styles.row} ${isCurrentRow && shakeRow ? styles.shake : ""}`;

      return (
        <div key={rowIndex} className={rowClassName}>
          {Array(5)
            .fill(null)
            .map((_, colIndex) => {
              if (submittedGuess) {
                // this row has been submitted — show evaluated letters
                const { letter, state } = submittedGuess[colIndex];
                return (
                  <Tile
                    key={colIndex}
                    letter={letter}
                    state={state}
                    isRevealing={isRevealing}
                    delay={colIndex * TILE_DELAY_MS}
                  />
                );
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

  // anchor the toast over the 2nd-from-bottom row, regardless of maxGuesses
  const toastRowIndex = Math.max(maxGuesses - 2, 0);
  const rowHeight = TILE_SIZE_PX + ROW_GAP_PX;
  const toastTop = toastRowIndex * rowHeight + TILE_SIZE_PX / 2;
  const boardStyle = {
    "--toast-top": `${toastTop}px`,
  } as CSSProperties;

  return (
    <div className={styles.board} style={boardStyle} ref={setBoardNode}>
      {rows}
      {boardNode && <ToastContainer toasts={toasts} target={boardNode} />}
    </div>
  );
}
