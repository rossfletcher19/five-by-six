import { describe, it, expect, vi, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useToast } from "./useToast";

describe("useToast", () => {
  afterEach(() => vi.useRealTimers());

  it("adds a toast with the given text", () => {
    const { result } = renderHook(() => useToast());
    act(() => result.current.showToast("Not in word list"));
    expect(result.current.toasts).toHaveLength(1);
    expect(result.current.toasts[0].text).toBe("Not in word list");
  });

  it("auto-dismisses a toast after its duration elapses", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useToast());

    act(() => result.current.showToast("Not in word list", 2000));
    expect(result.current.toasts).toHaveLength(1);

    act(() => vi.advanceTimersByTime(1999));
    expect(result.current.toasts).toHaveLength(1);

    act(() => vi.advanceTimersByTime(1));
    expect(result.current.toasts).toHaveLength(0);
  });

  it("supports multiple toasts stacking, each dismissing independently", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useToast());

    act(() => result.current.showToast("first", 1000));
    act(() => vi.advanceTimersByTime(500));
    act(() => result.current.showToast("second", 1000));

    expect(result.current.toasts.map((t) => t.text)).toEqual([
      "first",
      "second",
    ]);

    act(() => vi.advanceTimersByTime(500));
    expect(result.current.toasts.map((t) => t.text)).toEqual(["second"]);

    act(() => vi.advanceTimersByTime(500));
    expect(result.current.toasts).toHaveLength(0);
  });
});
