import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";

import {
  EMAIL_ADDRESS,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_TEL_HREF,
} from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer className="border-t border-primary-foreground/15 bg-primary px-6 py-8 text-primary-foreground">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <Link to="/" className="text-sm font-bold tracking-[0.15em]">
          LEGAL AXIS
        </Link>
        <nav aria-label="Legal information" className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold tracking-wide">
          <Link to="/terms-and-services" className="underline-offset-4 transition-opacity hover:underline hover:opacity-80">
            TERMS &amp; SERVICES
          </Link>
          <span aria-hidden="true" className="text-primary-foreground/40">|</span>
          <Link to="/privacy-policy" className="underline-offset-4 transition-opacity hover:underline hover:opacity-80">
            PRIVACY POLICY
          </Link>
        </nav>
      </Reveal>

      <Reveal className="mx-auto mt-6 max-w-6xl border-t border-primary-foreground/15 pt-5 text-center text-xs leading-6 text-primary-foreground/70 sm:text-left">
        <p>Copyright © 2026 Legal Axis. All rights reserved.</p>
        <p className="mt-1 flex flex-wrap items-center justify-center gap-x-3 sm:justify-start">
          <a href={PHONE_TEL_HREF} className="underline-offset-4 transition-opacity hover:underline hover:opacity-80">
            Call {PHONE_DISPLAY}
          </a>
          <span aria-hidden="true">·</span>
          <a href={EMAIL_HREF} className="underline-offset-4 transition-opacity hover:underline hover:opacity-80">
            {EMAIL_ADDRESS}
          </a>
        </p>
      </Reveal>
    </footer>
  );
}
