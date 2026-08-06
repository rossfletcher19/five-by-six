import { createPortal } from "react-dom";
import type { ToastMessage } from "../../hooks/useToast";
import styles from "./Toast.module.css";

interface Props {
  toasts: ToastMessage[];
  // DOM node to portal into. Defaults to document.body, but callers can
  // target a specific positioned ancestor (e.g. the board) so the toast
  // renders anchored there regardless of where in the React tree it's
  // triggered from.
  target?: Element | null;
}

export function ToastContainer({ toasts, target = document.body }: Props) {
  if (toasts.length === 0 || !target) return null;

  return createPortal(
    <div className={styles.container}>
      {toasts.map((toast) => (
        // role="status" + aria-live="polite" makes screen readers announce
        // the toast when it appears — without it, the message is invisible
        // to them.
        <div
          key={toast.id}
          className={styles.toast}
          role="status"
          aria-live="polite"
        >
          {toast.text}
        </div>
      ))}
    </div>,
    target,
  );
}
