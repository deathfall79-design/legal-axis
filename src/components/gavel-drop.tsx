import { useEffect, useRef, useState } from "react";
import { useDisclaimer } from "@/components/disclaimer-context";

function Gavel() {
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-32 sm:w-32" aria-hidden="true">
      <g fill="currentColor">
        <rect x="22" y="22" width="56" height="26" rx="6" transform="rotate(-35 50 35)" />
        <rect x="16" y="14" width="14" height="40" rx="4" transform="rotate(-35 50 35)" />
        <rect x="70" y="14" width="14" height="40" rx="4" transform="rotate(-35 50 35)" />
        <rect x="56" y="44" width="10" height="66" rx="5" transform="rotate(-35 50 35)" />
      </g>
    </svg>
  );
}

export function GavelDrop() {
  const ref = useRef<HTMLElement>(null);
  const { acknowledged } = useDisclaimer();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!acknowledged) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setProgress(1); return; }
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when section top enters the bottom, 1 when its middle reaches ~55% of the screen
      const p = (vh - rect.top) / (vh * 0.45 + rect.height * 0.5);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, [acknowledged]);

  const hit = progress >= 1;
  const eased = 1 - Math.pow(1 - progress, 2);
  const lift = (1 - eased) * 260;
  const tilt = hit ? 0 : -50 + eased * 50;

  return (
    <section ref={ref} aria-label="Justice will prevail" className="overflow-hidden bg-background px-6 py-16 sm:py-24">
      <div className="mx-auto flex max-w-md flex-col items-center">
        <div className="relative h-36 w-full sm:h-44">
          <div
            className="absolute -bottom-3 left-1/2 text-primary will-change-transform"
            style={{ transform: `translate(-50%, ${-lift}px) rotate(${tilt}deg)`, transformOrigin: "80% 90%", opacity: progress > 0 ? 1 : 0 }}
          >
            <Gavel />
          </div>
        </div>
        <div data-hit={hit} className="la-gavel-box flex h-20 w-full items-center justify-center rounded-3xl border-2 border-primary bg-primary sm:h-24">
          <span className="text-[10px] font-medium tracking-[0.4em] text-primary-foreground/70 sm:text-xs">LEGAL AXIS</span>
        </div>
        <p data-hit={hit} className="la-gavel-text mt-8 text-center text-4xl font-bold leading-normal sm:text-6xl" style={{ fontFamily: "'Great Vibes', cursive" }}>
          Justice will prevail
        </p>
      </div>
    </section>
  );
}
