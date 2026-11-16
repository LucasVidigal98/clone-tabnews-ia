"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

type WindowSize = {
  width: number;
  height: number;
};

const colors = ["#ffcf56", "#ff6b8a", "#5eead4", "#a78bfa", "#f8fafc"];

export default function ConfettiLayer() {
  const [windowSize, setWindowSize] = useState<WindowSize | null>(null);
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches) {
      return;
    }

    let frameId = 0;
    let idleId: number | undefined;
    let timeoutId: number | undefined;

    const updateWindowSize = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      });
    };

    const startConfetti = () => {
      updateWindowSize();
      setIsEnabled(true);
    };

    const requestIdleCallback = window.requestIdleCallback;

    if (typeof requestIdleCallback === "function") {
      idleId = requestIdleCallback(startConfetti, { timeout: 1500 });
    } else {
      timeoutId = window.setTimeout(startConfetti, 100);
    }

    window.addEventListener("resize", updateWindowSize);

    return () => {
      cancelAnimationFrame(frameId);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      window.removeEventListener("resize", updateWindowSize);
    };
  }, []);

  if (!isEnabled || !windowSize) {
    return null;
  }

  return (
    <Confetti
      aria-hidden="true"
      colors={colors}
      gravity={0.16}
      height={windowSize.height}
      numberOfPieces={140}
      recycle
      style={{ pointerEvents: "none" }}
      width={windowSize.width}
    />
  );
}
