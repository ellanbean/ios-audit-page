import { useEffect, useState } from "react";

export default function StickyCta({ triggerRef, onContact }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return undefined;

    let inView = true;
    const sync = () => setShow(!inView && window.scrollY > 200);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    window.addEventListener("scroll", sync, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
    };
  }, [triggerRef]);

  return (
    <div className={`as-sticky${show ? " is-visible" : ""}`} aria-hidden={!show}>
      <div className="as-sticky__inner">
        <div className="as-sticky__copy">
          <span className="as-sticky__title">3 unresolved threats</span>
          <span className="as-sticky__sub">Priority session open</span>
        </div>
        <button
          className="as-cta as-cta--sm"
          type="button"
          onClick={onContact}
          tabIndex={show ? 0 : -1}
        >
          Contact Apple
        </button>
      </div>
    </div>
  );
}