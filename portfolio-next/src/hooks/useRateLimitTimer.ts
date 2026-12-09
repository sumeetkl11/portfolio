import { useState, useEffect } from "react";

export function useRateLimitTimer(initialSeconds: number = 0) {
  const [secondsRemaining, setSecondsRemaining] = useState(initialSeconds);
  const isActive = secondsRemaining > 0;

  useEffect(() => {
    if (secondsRemaining <= 0) return;

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsRemaining]);

  const startTimer = (seconds: number) => {
    setSecondsRemaining(Math.max(0, seconds));
  };

  const resetTimer = () => {
    setSecondsRemaining(0);
  };

  return {
    secondsRemaining,
    isActive,
    startTimer,
    resetTimer,
    progress: initialSeconds > 0 ? (secondsRemaining / initialSeconds) * 100 : 0,
  };
}
