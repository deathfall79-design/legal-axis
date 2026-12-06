import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import { createGavelAudio } from "@/lib/gavel-audio";

const DisclaimerContext = createContext({ acknowledged: false, acknowledge: () => {}, soundEnabled: true, toggleSound: () => {}, playStrike: () => {} });

export function DisclaimerProvider({ children }: { children: ReactNode }) {
  const [acknowledged, setAcknowledged] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audio = useRef<ReturnType<typeof createGavelAudio>>(null);
  useEffect(() => () => audio.current?.close(), []);
  const acknowledge = () => {
    try { if (!audio.current) audio.current = createGavelAudio(); } catch { /* Audio is optional. */ }
    setAcknowledged(true);
  };
  return (
    <DisclaimerContext.Provider value={{ acknowledged, acknowledge, soundEnabled, toggleSound: () => setSoundEnabled(value => !value), playStrike: () => { if (acknowledged && soundEnabled) audio.current?.play(); } }}>
      <div className="contents" data-animation-ready={acknowledged}>
        {children}
      </div>
    </DisclaimerContext.Provider>
  );
}

export function useDisclaimer() {
  return useContext(DisclaimerContext);
}