import { useCallback, useRef, useState } from "react";

export interface ToastMessage {
  id: number;
  text: string;
}

const DEFAULT_DURATION_MS = 2000;

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const nextId = useRef(0);

  const showToast = useCallback(
    (text: string, duration: number = DEFAULT_DURATION_MS) => {
      const id = nextId.current++;
      setToasts((prev) => [...prev, { id, text }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
      }, duration);
    },
    [],
  );

  return { toasts, showToast };
}
