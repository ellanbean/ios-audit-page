import { useEffect, useState } from "react";

export function useCountdown(total = 281, active = true) {
  const [secondsLeft, setSecondsLeft] = useState(total);

  useEffect(() => {
    if (!active) return undefined;
    const id = window.setInterval(() => {
      setSecondsLeft((v) => (v <= 1 ? total : v - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [total, active]);

  return {
    label: `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(
      secondsLeft % 60
    ).padStart(2, "0")}`,
    secondsLeft,
  };
}