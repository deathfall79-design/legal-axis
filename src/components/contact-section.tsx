import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/reveal";

import { EmailIcon, InstagramIcon, WhatsAppIcon } from "@/components/social-icons";
import {
  EMAIL_ADDRESS,
  EMAIL_HREF,
  INSTAGRAM_HREF,
  MAP_EMBED_SRC,
  OFFICE_ADDRESS,
  PHONE_DISPLAY,
  PHONE_TEL_HREF,
  WHATSAPP_HREF,
} from "@/lib/contact";

const socialLinks = [
  {
    label: "Instagram",
    note: "@mehmoodpracha",
    href: INSTAGRAM_HREF,
    external: true,
    Icon: InstagramIcon,
  },
  {
    label: "WhatsApp",
    note: PHONE_DISPLAY,
    href: WHATSAPP_HREF,
    external: true,
    Icon: WhatsAppIcon,
  },
  {
    label: "Email",
    note: EMAIL_ADDRESS,
    href: EMAIL_HREF,
    external: false,
    Icon: EmailIcon,
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-6 bg-background px-6 py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="border-t border-foreground/15 pt-8">
          <p className="text-xs font-semibold tracking-[0.2em]">LEGAL AXIS / CONTACT</p>
          <h2 id="contact-heading" className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
            CONTACT US
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">
            Call the office, message on WhatsApp, or write by email. The map shows where to find
            us.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
          <Reveal className="min-w-0">
            <a
              href={PHONE_TEL_HREF}
              className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-bold tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              CALL {PHONE_DISPLAY}
            </a>

            <ul className="mt-8 grid gap-3">
              {socialLinks.map(({ label, note, href, external, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-2xl border border-foreground/15 px-5 py-4 text-xs font-bold tracking-[0.15em] transition-colors hover:border-foreground/40"
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="min-w-0">
                      <span className="block">{label.toUpperCase()}</span>
                      <span className="mt-1 block text-[11px] font-medium tracking-normal text-muted-foreground">
                        {note}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:translate-y-[-2px] group-hover:text-foreground"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="min-w-0 overflow-hidden rounded-lg border-x-2 border-b-2 border-primary bg-primary">
            <div className="flex items-start gap-3 bg-primary px-5 py-5 text-primary-foreground">
              <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
              <address className="text-sm font-semibold not-italic leading-6">
                Office address
                  <span className="mt-1 block font-medium text-primary-foreground/80">
                  {OFFICE_ADDRESS}
                </span>
              </address>
            </div>

            <iframe
              title="Map showing the Legal Axis office location in East Nizamuddin, New Delhi"
              src={MAP_EMBED_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
               className="block h-72 w-full border-0 md:h-80"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
