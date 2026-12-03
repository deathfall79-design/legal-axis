import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import portrait from "@/assets/ad-mehmood-pracha-cutout-clean.png.asset.json";
import { ContactSection } from "@/components/contact-section";
import { PracticeAreas } from "@/components/practice-areas";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Legal Axis — AD Mehmood Pracha" },
      { name: "description", content: "Explore criminal and civil matters at Legal Axis, the legal practice of Adv. Mehmood Pracha and team." },
      { property: "og:title", content: "Legal Axis — AD Mehmood Pracha" },
      { property: "og:description", content: "Explore criminal and civil matters at Legal Axis, the legal practice of Adv. Mehmood Pracha and team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const team = [
  { name: "Adv. Nikhil", role: "Associate", tone: "bg-tile-1" },
  { name: "Adv. Sanawar", role: "Associate", tone: "bg-tile-2" },
  { name: "Adv. Nujhat Naseem", role: "Associate", tone: "bg-tile-3" },
  { name: "Adv. Syed Adeel Hasan", role: "Associate", tone: "bg-tile-4" },
  { name: "Adv. Kumail Abbas", role: "Associate", tone: "bg-tile-5" },
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-shown={shown}
      className={`la-reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="la-anim flex justify-between bg-primary px-6 py-2 text-[11px] font-medium tracking-wide text-primary-foreground">
        <span>FREE CONSULTATION ON FIRST VISIT</span>
        <span className="hidden gap-3 sm:flex">
          <span>BOOK APPOINTMENT</span><span>|</span><span>CASE STATUS</span><span>|</span><span>HELP</span>
        </span>
      </div>

      <header className="la-anim la-d1 grid grid-cols-3 items-center px-6 py-6 text-xs tracking-wide">
        <nav className="hidden gap-8 md:flex">
          <a href="#practice">PRACTICE</a><a href="#about">ABOUT</a><a href="#team">TEAM</a>
        </nav>
        <div className="col-span-3 text-center text-3xl font-medium tracking-[0.15em] md:col-span-1">LEGAL AXIS</div>
        <div className="hidden justify-end gap-6 md:flex"><a href="#contact">CONTACT</a></div>
      </header>

      <section className="relative overflow-hidden px-6 pb-12 pt-4">
        <div className="la-anim la-d2 text-[11px] leading-6 tracking-[0.3em]">
          JUSTICE<br />THAT STANDS<br />WITH YOU.
          <div className="la-rule mt-1 h-px w-10 bg-foreground" />
        </div>

        <div className="relative mx-auto mt-2 flex max-w-6xl justify-center">
          <img
            src={portrait.url}
            alt="AD Mehmood Pracha"
            width={896}
            height={1200}
            className="la-photo pointer-events-none h-[38svh] max-h-[820px] w-auto max-w-full [mask-image:linear-gradient(to_bottom,black_66%,transparent_92%)] sm:h-[62vh] md:h-[56vh]"
          />
        </div>

        <div
          className="la-name relative z-10 mt-6 py-3 text-center text-4xl font-bold leading-normal sm:mt-12 sm:text-5xl md:text-7xl"
          style={{ fontFamily: "'Great Vibes', cursive" }}
        >
          Adv. Mehmood Pracha
        </div>

        <div className="relative z-10 mx-auto mt-10 flex max-w-6xl items-end justify-between">
          <div className="flex items-center gap-6 text-xs font-medium tracking-wide">
            <a href="#contact" className="la-anim la-d3 rounded-full bg-primary px-6 py-3 text-primary-foreground">CONSULT NOW</a>
            <Button asChild variant="link" className="la-anim la-d4 h-auto rounded-none border-b border-foreground px-0 pb-1 text-xs hover:no-underline"><a href="#practice">EXPLORE NOW <ArrowDown aria-hidden="true" /></a></Button>
          </div>
          <div className="la-anim la-d4 hidden text-[11px] leading-6 tracking-[0.3em] sm:block">ADVOCATE<br />SUPREME COURT<br />OF INDIA</div>
        </div>
      </section>

      <PracticeAreas />

      <section id="team" className="bg-primary px-6 py-14 text-primary-foreground">
        <Reveal>
          <h2 className="mx-auto max-w-6xl text-5xl font-extrabold tracking-tight md:text-7xl">OUR TEAM</h2>
        </Reveal>
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 90}>
              <div className={`${m.tone} flex h-48 flex-col justify-end rounded-3xl p-6 text-primary`}>
                <div className="text-lg font-bold leading-snug sm:text-xl">{m.name}</div>
                <div className="text-sm opacity-80">{m.role}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactSection />

      <SiteFooter />
    </div>
  );
}
