import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-primary-foreground/15 bg-primary px-6 py-8 text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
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
      </div>
    </footer>
  );
}
