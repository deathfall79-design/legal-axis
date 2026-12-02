import { createFileRoute } from "@tanstack/react-router";

import { LegalDocument, LegalSection } from "@/components/legal-document";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Legal Axis" },
      { name: "description", content: "Read how Legal Axis handles website information, third-party services, cookies and visitor analytics." },
      { property: "og:title", content: "Privacy Policy — Legal Axis" },
      { property: "og:description", content: "Read how Legal Axis handles website information, third-party services, cookies and visitor analytics." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <LegalDocument title="Privacy Policy">
      <LegalSection title="1. Information We Do Not Collect">
        <p>We do not collect, store, or process any personal information directly through this website. This website does not contain any contact form, user login, registration, newsletter signup, or WhatsApp chat feature.</p>
      </LegalSection>

      <LegalSection title="2. Third-Party Services – Google Maps">
        <p>
          This website uses Google Maps solely to display our office location for your convenience. When you interact with the map, Google may collect technical data such as your IP address, device information, and location data in accordance with{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="font-medium text-foreground underline underline-offset-4">Google&apos;s Privacy Policy</a>. We do not have access to or control over data collected by Google.
        </p>
      </LegalSection>

      <LegalSection title="3. Cookies and Analytics">
        <p>This website does not use cookies for tracking or advertising purposes.</p>
        <p>
          Lovable&apos;s analytics uses no cookies, stores nothing on your device, does not keep IP addresses and does not identify you. Lovable collects this data for us.{" "}
          <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer" className="font-medium text-foreground underline underline-offset-4">Lovable&apos;s privacy policy</a>{" "}
          explains how it handles it.
        </p>
        <p>On this site, it records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and which buttons and links they click. Detailed data is kept for 90 days and daily summaries for a year.</p>
        <p>We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal.</p>
        <p>We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn&apos;t identify you.</p>
        <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
      </LegalSection>

      <LegalSection title="4. Data Security">
        <p>While we do not collect personal data through this website, we take reasonable measures to ensure the website remains secure and accessible.</p>
      </LegalSection>

      <LegalSection title="5. Changes to This Policy">
        <p>We may update this Privacy Policy from time to time. Any changes will be reflected on this page with a revised date.</p>
      </LegalSection>

      <LegalSection title="6. Contact Us">
        <p>For any questions regarding this Privacy Policy, you may contact us at our office address mentioned on this website.</p>
      </LegalSection>

      <LegalSection title="7. Third-Party Services – Google Fonts">
        <p>We use Google Fonts to display the Montserrat and Great Vibes typefaces. When a page loads, your browser requests these fonts from Google, and Google receives technical request data such as your IP address and browser information. We do not receive or control that data.</p>
      </LegalSection>

      <div className="rounded-2xl bg-primary p-6 text-sm leading-7 text-primary-foreground sm:p-8">
        <p><strong>Effective Date:</strong> 2 December 2026</p>
        <p><strong>Last Updated:</strong> 2 December 2026</p>
      </div>
    </LegalDocument>
  );
}
