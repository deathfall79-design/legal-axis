import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

export function LegalDocument({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="bg-primary px-6 py-6 text-primary-foreground">
        <Reveal className="mx-auto flex max-w-4xl items-center justify-between gap-6">
          <Link to="/" className="text-xl font-medium tracking-[0.15em] sm:text-2xl">
            LEGAL AXIS
          </Link>
          <Link to="/" className="flex items-center gap-2 text-xs font-semibold tracking-wide underline-offset-4 hover:underline">
            <ArrowLeft aria-hidden="true" className="size-4" />
            BACK TO HOME
          </Link>
        </Reveal>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-14 md:py-20">
        <Reveal><p className="text-xs font-semibold tracking-[0.2em]">LEGAL AXIS / LEGAL INFORMATION</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">{title}</h1></Reveal>
        <div className="mt-12 grid gap-6">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-foreground/15 p-6 sm:p-8">
      <Reveal>
      <h2 className="text-xl font-bold leading-snug sm:text-2xl">{title}</h2>
      <div className="mt-4 grid gap-4 text-sm leading-7 text-foreground/75 sm:text-base sm:leading-8">{children}</div>
      </Reveal>
    </section>
  );
}
