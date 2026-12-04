import { useEffect, useRef, useState, type ReactNode } from "react";
import { useDisclaimer } from "@/components/disclaimer-context";

export function Reveal({ children, className = "", delay = 0 }: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { acknowledged } = useDisclaimer();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!acknowledged) return;
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.IntersectionObserver) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry && (entry.isIntersecting || entry.boundingClientRect.top < 0)) {
        setShown(true);
        observer.disconnect();
      }
    }, { threshold: 0.01, rootMargin: "0px 0px -8% 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [acknowledged]);

  return <div ref={ref} data-shown={shown} className={`la-reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</div>;
}