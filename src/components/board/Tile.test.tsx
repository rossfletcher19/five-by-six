import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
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
});
