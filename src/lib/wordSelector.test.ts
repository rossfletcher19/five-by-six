import { describe, it, expect, vi, afterEach } from "vitest";
import { getDailyWord } from "./wordSelector";

describe("getDailyWord", () => {
  afterEach(() => vi.useRealTimers());

  it("returns an uppercase 5 letter string", () => {
    const word = getDailyWord();
    expect(word).toHaveLength(5);
    expect(word).toBe(word.toUpperCase());
  });

  it("returns the same word regardless of how many times it is called on the same day", () => {
    expect(getDailyWord()).toBe(getDailyWord());
  });

  it("returns a different word for a different date", () => {
    /* fake timers let us set the entire system clock, so every Date the
    function constructs sees the same controlled "now". */
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2025-06-01T12:00:00"));
    const word1 = getDailyWord();

    vi.setSystemTime(new Date("2025-06-02T12:00:00"));
    const word2 = getDailyWord();

    expect(word1).not.toBe(word2);
  });
});
