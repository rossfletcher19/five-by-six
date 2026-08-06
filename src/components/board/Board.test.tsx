import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { Board } from "./Board";
import { evaluateGuess } from "../../lib/gameLogic";

describe("Board", () => {
  it("renders maxGuesses rows of 5 empty tiles by default", () => {
    render(<Board guesses={[]} currentGuess="" />);
    const tiles = screen.getAllByTestId("tile");
    expect(tiles).toHaveLength(30); // 6 rows x 5 columns
    tiles.forEach((tile) => {
      expect(tile).toHaveTextContent("");
      expect(tile).toHaveAttribute("data-state", "empty");
    });
  });

  it("renders a submitted guess with its evaluated letter states", () => {
    const guess = evaluateGuess("CRANE", "CRANE");
    render(<Board guesses={[guess]} currentGuess="" />);
    const tiles = screen.getAllByTestId("tile");

    guess.forEach((evaluated, i) => {
      expect(tiles[i]).toHaveTextContent(evaluated.letter);
      expect(tiles[i]).toHaveAttribute("data-state", evaluated.state);
    });
  });

  it("renders the current guess in the row after submitted guesses, marking filled tiles as current", () => {
    const guess = evaluateGuess("CRANE", "TREES");
    render(<Board guesses={[guess]} currentGuess="CR" />);
    const tiles = screen.getAllByTestId("tile");
    const activeRow = tiles.slice(5, 10); // second row, since row 0 is submitted

    expect(activeRow[0]).toHaveTextContent("C");
    expect(activeRow[0].className).toMatch(/current/);
    expect(activeRow[1]).toHaveTextContent("R");
    expect(activeRow[1].className).toMatch(/current/);

    // remaining tiles in the active row are untyped and not current
    activeRow.slice(2).forEach((tile) => {
      expect(tile).toHaveTextContent("");
      expect(tile.className).not.toMatch(/current/);
    });
  });

  it("renders future rows as empty tiles", () => {
    const guess = evaluateGuess("CRANE", "CRANE");
    render(<Board guesses={[guess]} currentGuess="R" />);
    const tiles = screen.getAllByTestId("tile");
    const futureRows = tiles.slice(10); // rows after the submitted + active row

    futureRows.forEach((tile) => {
      expect(tile).toHaveTextContent("");
      expect(tile).toHaveAttribute("data-state", "empty");
    });
  });

  it("respects a custom maxGuesses", () => {
    render(<Board guesses={[]} currentGuess="" maxGuesses={3} />);
    expect(screen.getAllByTestId("tile")).toHaveLength(15); // 3 rows x 5 columns
  });

  describe("animations", () => {
    afterEach(() => vi.useRealTimers());

    it("flips the newly submitted row's tiles, revealing their state after the full flip sequence", () => {
      vi.useFakeTimers();
      const { rerender } = render(<Board guesses={[]} currentGuess="" />);

      const guess = evaluateGuess("CRANE", "CRANE");
      rerender(<Board guesses={[guess]} currentGuess="" />);

      // still mid-flip: colours withheld
      const firstRowTiles = screen.getAllByTestId("tile").slice(0, 5);
      firstRowTiles.forEach((tile) =>
        expect(tile).toHaveAttribute("data-state", "empty"),
      );

      // 4th tile (index 4) reveals at 4*300 + 300 = 1500ms; full sequence
      // finishes at 4*300 + 600 = 1800ms
      act(() => vi.advanceTimersByTime(1800));
      const revealedTiles = screen.getAllByTestId("tile").slice(0, 5);
      guess.forEach((evaluated, i) => {
        expect(revealedTiles[i]).toHaveAttribute("data-state", evaluated.state);
      });
    });

    it("shakes the active row when a new error appears, and clears it after the shake finishes", () => {
      vi.useFakeTimers();
      const { rerender } = render(
        <Board guesses={[]} currentGuess="ZZZZZ" error={null} />,
      );

      rerender(
        <Board guesses={[]} currentGuess="ZZZZZ" error="Not in word list" />,
      );
      const activeRow = screen.getAllByTestId("tile")[0].parentElement;
      expect(activeRow?.className).toMatch(/shake/);

      act(() => vi.advanceTimersByTime(600));
      expect(activeRow?.className).not.toMatch(/shake/);
    });

    it("does not re-shake on re-render when the error is unchanged", () => {
      vi.useFakeTimers();
      const { rerender } = render(
        <Board guesses={[]} currentGuess="ZZZZZ" error="Not in word list" />,
      );
      act(() => vi.advanceTimersByTime(600));

      rerender(
        <Board guesses={[]} currentGuess="ZZZZZ" error="Not in word list" />,
      );
      const activeRow = screen.getAllByTestId("tile")[0].parentElement;
      expect(activeRow?.className).not.toMatch(/shake/);
    });
  });
});
