import { useEffect, useRef, useState } from "react";
import { useDisclaimer } from "@/components/disclaimer-context";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX } from "lucide-react";
import gavel from "@/assets/silver-gavel-strike.png.asset.json";
import plate from "@/assets/silver-sounding-plate.png.asset.json";
import { AssetImage } from "@/components/asset-image";

export function GavelDrop() {
  const ref = useRef<HTMLElement>(null);
  const { acknowledged, soundEnabled, toggleSound, playStrike } = useDisclaimer();
  const [progress, setProgress] = useState(0);
  const [hit, setHit] = useState(false);
  const strike = useRef(playStrike);
  useEffect(() => { strike.current = playStrike; }, [playStrike]);

  useEffect(() => {
    if (!acknowledged) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1); setHit(true); return;
    }
    let frame = 0;
    let current = 0;
    let target = 0;
    let impacted = false;
    let lastTime = 0;
    const animate = (time: number) => {
      const dt = Math.min(48, lastTime ? time - lastTime : 16);
      lastTime = time;
      current += (target - current) * (1 - Math.exp(-dt / 85));
      if (Math.abs(target - current) < 0.002) current = target;
      setProgress(current);
      if (current >= 0.998 && !impacted) {
        impacted = true; setHit(true); strike.current();
      } else if (current < 0.12 && impacted) {
        impacted = false; setHit(false);
      }
      frame = Math.abs(target - current) > 0.001 ? requestAnimationFrame(animate) : 0;
    };
    const update = () => {
      const el = ref.current;
      if (!el) return;
      target = Math.min(1, Math.max(0, (window.innerHeight * 0.9 - el.getBoundingClientRect().top) / (window.innerHeight * 0.55)));
      if (!frame) { lastTime = 0; frame = requestAnimationFrame(animate); }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); cancelAnimationFrame(frame); };
  }, [acknowledged]);

  const remaining = 1 - progress * progress;
  return (
    <section ref={ref} aria-label="Justice will prevail" className="la-justice-section relative overflow-hidden bg-background px-6 py-12 sm:py-16" data-hit={hit}>
      <div className="mx-auto max-w-2xl">
        <div className="flex justify-end">
          <Button variant="ghost" size="icon" onClick={toggleSound} aria-label={soundEnabled ? "Mute strike sound" : "Enable strike sound"} title={soundEnabled ? "Mute strike sound" : "Enable strike sound"} aria-pressed={soundEnabled}>
            {soundEnabled ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
          </Button>
        </div>
        <div className="la-justice-stage" aria-hidden="true">
          <AssetImage className="la-silver-plate" asset={plate} alt="" width={1000} height={529} />
          <div className="la-shockwaves" data-hit={hit}><i /><i /><i /></div>
          <div className="la-impact-rays" data-hit={hit}>{Array.from({ length: 7 }, (_, i) => <i key={i} style={{ transform: `rotate(${-75 + i * 25}deg)` }} />)}</div>
          <div className="la-gavel-anchor" style={{ transform: `translate(${remaining * 28}%, ${remaining * -190}%) rotate(${remaining * 32}deg)`, opacity: acknowledged ? 1 : 0 }}>
            <AssetImage className="la-silver-gavel" asset={gavel} alt="" width={1100} height={674} />
          </div>
        </div>
        <p data-hit={hit} className="la-justice-writing mt-4 text-center text-4xl font-bold leading-normal sm:text-6xl"><span>Justice will prevail</span></p>
      </div>
    </section>
  );
}
