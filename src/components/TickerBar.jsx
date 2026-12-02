import { useEffect, useState } from "react";
import { useCountdown } from "../hooks/useCountdown.js";

export default function TickerBar() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const { label } = useCountdown(281, visible);

  return (
    <div className="as-ticker" role="status" aria-live="polite">
      <span className="as-ticker__icon" aria-hidden="true">
        !
      </span>
      <p className="as-ticker__text">
        Immediate action advised. Priority resolution session reserved for
        <strong className="as-ticker__timer">{label}</strong>
      </p>
    </div>
  );
}