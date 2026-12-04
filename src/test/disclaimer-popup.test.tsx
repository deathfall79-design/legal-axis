import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DisclaimerPopup } from "@/components/disclaimer-popup";
import { DisclaimerProvider, useDisclaimer } from "@/components/disclaimer-context";

function AnimationState() {
  const { acknowledged } = useDisclaimer();
  return <output aria-label="Animation ready">{String(acknowledged)}</output>;
}

describe("Disclaimer acknowledgement", () => {
  it("dismisses when the visitor agrees", async () => {
    render(<DisclaimerProvider><DisclaimerPopup /></DisclaimerProvider>);
    await screen.findByRole("alertdialog");
    fireEvent.click(screen.getByRole("button", { name: "I AGREE" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  });

  it("starts website animations only after I AGREE is clicked", async () => {
    render(<DisclaimerProvider><AnimationState /><DisclaimerPopup /></DisclaimerProvider>);
    await screen.findByRole("alertdialog");
    expect(screen.getByLabelText("Animation ready")).toHaveTextContent("false");
    fireEvent.click(screen.getByRole("button", { name: "I AGREE" }));
    expect(screen.getByLabelText("Animation ready")).toHaveTextContent("true");
  });
});