import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/ad-mehmood-pracha-cutout.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Legal Axis — AD Mehmood Pracha" },
      { name: "description", content: "Legal Axis — the legal practice of AD Mehmood Pracha and team." },
      { property: "og:title", content: "Legal Axis — AD Mehmood Pracha" },
      { property: "og:description", content: "Legal Axis — the legal practice of AD Mehmood Pracha and team." },
    ],
  }),
  component: Index,
});

const team = [
  { name: "Ayesha Khan", role: "Senior Associate", tone: "bg-tile-1" },
  { name: "Rahul Verma", role: "Associate", tone: "bg-tile-2" },
  { name: "Sana Qureshi", role: "Legal Counsel", tone: "bg-tile-3" },
  { name: "Imran Siddiqui", role: "Junior Associate", tone: "bg-tile-4" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="flex justify-between bg-primary px-6 py-2 text-[11px] font-medium tracking-wide text-primary-foreground">
        <span>FREE CONSULTATION ON FIRST VISIT</span>
        <span className="hidden gap-3 sm:flex">
          <span>BOOK APPOINTMENT</span><span>|</span><span>CASE STATUS</span><span>|</span><span>HELP</span>
        </span>
      </div>

      <header className="grid grid-cols-3 items-center px-6 py-6 text-xs tracking-wide">
        <nav className="hidden gap-8 md:flex">
          <a href="#practice">PRACTICE</a><a href="#about">ABOUT</a><a href="#team">TEAM</a>
        </nav>
        <div className="col-span-3 text-center text-3xl font-medium tracking-[0.15em] md:col-span-1">LEGAL AXIS</div>
        <div className="hidden justify-end gap-6 md:flex"><a href="#contact">CONTACT</a></div>
      </header>

      <section className="relative overflow-hidden px-6 pb-12 pt-6">
        <div className="text-[11px] leading-6 tracking-[0.3em]">
          JUSTICE<br />THAT STANDS<br />WITH YOU.
          <div className="mt-1 h-px w-10 bg-foreground" />
        </div>
        <div className="relative mx-auto mt-4 flex max-w-6xl items-center justify-center">
          <h1 className="relative z-10 text-center text-[13vw] font-medium leading-[0.9] tracking-tight md:text-[9rem]">
            AD MEHMOOD<br />PRACHA
          </h1>
          <img
            src={portrait.url}
            alt="AD Mehmood Pracha"
            width={896}
            height={1200}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[190%] w-auto max-w-none -translate-x-1/2 -translate-y-[45%] opacity-60 [mask-image:linear-gradient(to_bottom,black_45%,transparent_95%)]"
          />
        </div>
        <div className="relative z-10 mt-32 text-center text-5xl font-bold md:text-7xl" style={{ fontFamily: "'Great Vibes', cursive" }}>
          Adv. Mehmood Pracha
        </div>
        <div className="relative z-10 mx-auto mt-10 flex max-w-6xl items-end justify-between">
          <div className="flex items-center gap-6 text-xs font-medium tracking-wide">
            <a href="#contact" className="rounded-full bg-primary px-6 py-3 text-primary-foreground">CONSULT NOW</a>
            <a href="#practice" className="border-b border-foreground pb-1">EXPLORE PRACTICE</a>
          </div>
          <div className="hidden text-[11px] leading-6 tracking-[0.3em] sm:block">ADVOCATE<br />SUPREME COURT<br />OF INDIA</div>
        </div>
      </section>

      <section id="team" className="bg-primary px-6 py-14 text-primary-foreground">
        <h2 className="mx-auto max-w-6xl text-5xl font-extrabold tracking-tight md:text-7xl">OUR TEAM</h2>
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className={`${m.tone} flex h-48 flex-col justify-end rounded-3xl p-6 text-primary`}>
              <div className="text-xl font-bold">{m.name}</div>
              <div className="text-sm opacity-80">{m.role}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
