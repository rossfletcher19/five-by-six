import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ToastContainer } from "./Toast";

describe("ToastContainer", () => {
  it("renders nothing when there are no toasts", () => {
    const { container } = render(<ToastContainer toasts={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("portals each toast's message to document.body with a status live region", () => {
    render(
      <ToastContainer
        toasts={[
          { id: 1, text: "Not in word list" },
          { id: 2, text: "Genius!" },
        ]}
      />,
    );

    const toasts = screen.getAllByRole("status");
    expect(toasts).toHaveLength(2);
    expect(toasts[0]).toHaveTextContent("Not in word list");
    expect(toasts[0]).toHaveAttribute("aria-live", "polite");
    expect(toasts[1]).toHaveTextContent("Genius!");

    // rendered on document.body via the portal, not inside the test's own container
    expect(document.body.querySelector('[role="status"]')).not.toBeNull();
  });
});
