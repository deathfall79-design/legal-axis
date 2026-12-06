import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DisclaimerProvider, useDisclaimer } from "@/components/disclaimer-context";
const audio = vi.hoisted(() => ({ play: vi.fn(), close: vi.fn(), create: vi.fn() }));
vi.mock("@/lib/gavel-audio", () => ({ createGavelAudio: () => { audio.create(); return audio; } }));
function Controls() {
  const { acknowledge, playStrike, toggleSound } = useDisclaimer();
  return <><button onClick={acknowledge}>Agree</button><button onClick={playStrike}>Strike</button><button onClick={toggleSound}>Mute</button></>;
}
afterEach(() => { cleanup(); vi.clearAllMocks(); });
describe("Gavel strike audio", () => {
  it("initializes only on agreement and plays after agreement", () => {
    render(<DisclaimerProvider><Controls /></DisclaimerProvider>);
    fireEvent.click(screen.getByText("Strike"));
    expect(audio.create).toHaveBeenCalledTimes(0);
    expect(audio.play).toHaveBeenCalledTimes(0);
    fireEvent.click(screen.getByText("Agree"));
    expect(audio.create).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText("Strike"));
    expect(audio.play).toHaveBeenCalledTimes(1);
  });
  it("suppresses sound while muted and restores it when enabled", () => {
    render(<DisclaimerProvider><Controls /></DisclaimerProvider>);
    fireEvent.click(screen.getByText("Agree"));
    fireEvent.click(screen.getByText("Mute"));
    fireEvent.click(screen.getByText("Strike"));
    expect(audio.play).toHaveBeenCalledTimes(0);
    fireEvent.click(screen.getByText("Mute"));
    fireEvent.click(screen.getByText("Strike"));
    expect(audio.play).toHaveBeenCalledTimes(1);
  });
});
