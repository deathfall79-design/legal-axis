import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DisclaimerPopup } from "@/components/disclaimer-popup";

describe("Disclaimer acknowledgement", () => {
  it("dismisses when the visitor agrees", async () => {
    render(<DisclaimerPopup />);
    await screen.findByRole("alertdialog");
    fireEvent.click(screen.getByRole("button", { name: "I AGREE" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  });
});