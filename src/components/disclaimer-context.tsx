import { createContext, useContext, useState, type ReactNode } from "react";

const DisclaimerContext = createContext({ acknowledged: false, acknowledge: () => {} });

export function DisclaimerProvider({ children }: { children: ReactNode }) {
  const [acknowledged, setAcknowledged] = useState(false);
  return (
    <DisclaimerContext.Provider value={{ acknowledged, acknowledge: () => setAcknowledged(true) }}>
      <div className="contents" data-animation-ready={acknowledged}>
        {children}
      </div>
    </DisclaimerContext.Provider>
  );
}

export function useDisclaimer() {
  return useContext(DisclaimerContext);
}