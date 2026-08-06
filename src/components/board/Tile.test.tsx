import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { Tile } from "./Tile";

describe("Tile", () => {
  it("renders empty with no letter by default", () => {
    render(<Tile />);
    const tile = screen.getByTestId("tile");
    expect(tile).toHaveTextContent("");
    expect(tile).toHaveAttribute("data-state", "empty");
  });

  it("displays the given letter", () => {
    render(<Tile letter="a" />);
    expect(screen.getByTestId("tile")).toHaveTextContent("a");
  });

  it.each(["correct", "present", "absent"] as const)(
    "reflects a %s state via data-state",
    (state) => {
      render(<Tile letter="a" state={state} />);
      expect(screen.getByTestId("tile")).toHaveAttribute("data-state", state);
    },
  );

  it("applies the current class when isCurrent is true", () => {
    render(<Tile letter="a" isCurrent />);
    expect(screen.getByTestId("tile").className).toMatch(/current/);
  });

  it("does not apply the current class when isCurrent is false", () => {
    render(<Tile letter="a" />);
    expect(screen.getByTestId("tile").className).not.toMatch(/current/);
  });

  describe("reveal animation (isRevealing)", () => {
    afterEach(() => vi.useRealTimers());

    it("withholds the evaluated state until the flip's midpoint", () => {
      vi.useFakeTimers();
      render(<Tile letter="a" state="correct" isRevealing />);

      // pre-reveal: looks filled-but-unevaluated, not yet coloured
      expect(screen.getByTestId("tile")).toHaveAttribute("data-state", "empty");
      expect(screen.getByTestId("tile").className).toMatch(/current/);

      act(() => vi.advanceTimersByTime(299));
      expect(screen.getByTestId("tile")).toHaveAttribute("data-state", "empty");

      act(() => vi.advanceTimersByTime(1));
      expect(screen.getByTestId("tile")).toHaveAttribute(
        "data-state",
        "correct",
      );
    });

    it("offsets the reveal by the given delay, for staggering tiles left to right", () => {
      vi.useFakeTimers();
      render(<Tile letter="a" state="correct" isRevealing delay={600} />);

      act(() => vi.advanceTimersByTime(899)); // delay (600) + reveal (300) - 1
      expect(screen.getByTestId("tile")).toHaveAttribute("data-state", "empty");

      act(() => vi.advanceTimersByTime(1));
      expect(screen.getByTestId("tile")).toHaveAttribute(
        "data-state",
        "correct",
      );
    });

    it("shows the evaluated state immediately when not revealing", () => {
      render(<Tile letter="a" state="correct" />);
      expect(screen.getByTestId("tile")).toHaveAttribute(
        "data-state",
        "correct",
      );
    });
  });
});
