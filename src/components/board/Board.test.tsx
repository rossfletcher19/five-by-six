import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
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
});
