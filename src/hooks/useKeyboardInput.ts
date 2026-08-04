import { useEffect } from "react";

interface Handlers {
  onLetter: (letter: string) => void;
  onDelete: () => void;
  onEnter: () => void;
}

export function useKeyboardInput({ onLetter, onDelete, onEnter }: Handlers) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === "Backspace") {
        onDelete();
        return;
      }
      if (e.key === "Enter") {
        onEnter();
        return;
      }
      if (/^[a-zA-Z]$/.test(e.key)) onLetter(e.key.toUpperCase());
      // The regex /^[a-zA-Z]$/ matches exactly one letter (upper or lower case).
      // ^ means "start of string", $ means "end of string" — together they prevent
      // multi-character strings like "ArrowLeft" from passing through.
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onLetter, onDelete, onEnter]);
}
