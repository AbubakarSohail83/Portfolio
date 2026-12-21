"use client";

import { Sparkles } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type StampId =
  | "flip-vibe"
  | "check-region"
  | "ship-sandbox"
  | "inspect-case"
  | "connect";

export const STUDIO_STAMPS: ReadonlyArray<{ id: StampId; label: string; hint: string }> = [
  { id: "flip-vibe", label: "Met the human", hint: "Flip Work / Off-Duty on the card" },
  { id: "check-region", label: "Explored focus areas", hint: "Tap a focus tab on the Builder Card" },
  { id: "ship-sandbox", label: "Ran a system test", hint: "Run a test in the Systems Sandbox" },
  { id: "inspect-case", label: "Checked trade-offs", hint: "Open Architecture Notes on a project" },
  { id: "connect", label: "Said hello", hint: "Copy email or send a quick note" },
];

type StudioContextValue = {
  stamps: StampId[];
  unlockStamp: (id: StampId) => void;
  scanMode: boolean;
  toggleScanMode: () => void;
};

const StudioContext = createContext<StudioContextValue>({
  stamps: [],
  unlockStamp: () => {},
  scanMode: false,
  toggleScanMode: () => {},
});

export function useStudio() {
  return useContext(StudioContext);
}

export function StudioProvider({ children }: { children: ReactNode }) {
  const [stamps, setStamps] = useState<StampId[]>([]);
  const [scanMode, setScanMode] = useState(false);
  const [toastLabel, setToastLabel] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const unlockStamp = useCallback((id: StampId) => {
    setStamps((prev) => {
      if (prev.includes(id)) return prev;
      const meta = STUDIO_STAMPS.find((item) => item.id === id);
      if (meta) {
        setToastLabel(`Field Pass Stamp: ${meta.label}`);
        if (timerRef.current) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setToastLabel(null), 3200);
      }
      return [...prev, id];
    });
  }, []);

  const toggleScanMode = useCallback(() => {
    setScanMode((prev) => !prev);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <StudioContext.Provider value={{ stamps, unlockStamp, scanMode, toggleScanMode }}>
      <div className="studio-site" data-scan-mode={scanMode ? "true" : "false"}>
        {children}
        {toastLabel && !scanMode ? (
          <div className="stamp-toast" role="status" aria-live="polite">
            <Sparkles size={16} aria-hidden="true" />
            <span>{toastLabel}</span>
          </div>
        ) : null}
      </div>
    </StudioContext.Provider>
  );
}
