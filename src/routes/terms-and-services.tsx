import { createFileRoute } from "@tanstack/react-router";

import { LegalDocument, LegalSection } from "@/components/legal-document";

export const Route = createFileRoute("/terms-and-services")({
  head: () => ({
    meta: [
      { title: "Terms of Use & Disclaimer — Legal Axis" },
      { name: "description", content: "Read the Legal Axis website terms, legal information disclaimer and conditions of use." },
      { property: "og:title", content: "Terms of Use & Disclaimer — Legal Axis" },
      { property: "og:description", content: "Read the Legal Axis website terms, legal information disclaimer and conditions of use." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsAndServicesPage,
});

function TermsAndServicesPage() {
  return (
    <LegalDocument title="Terms of Use & Disclaimer">
      <LegalSection title="1. Purpose of This Website">
        <p>This website is intended solely to provide general information about our practice areas and our office location. It is not intended to be an advertisement or solicitation, in accordance with the Bar Council of India Rules.</p>
      </LegalSection>

      <LegalSection title="2. No Advocate-Client Relationship">
        <p>Accessing, browsing, or using this website does not create an Advocate-Client relationship between you and our firm. Such a relationship is formed only after a formal consultation and a written engagement.</p>
      </LegalSection>

      <LegalSection title="3. Not Legal Advice">
        <p>The content on this website is general information only and should not be construed as legal advice for any specific matter. You are advised to seek independent legal advice before acting on any information provided here.</p>
      </LegalSection>

      <LegalSection title="4. No Guarantee of Outcome">
        <p>Past results, case descriptions, or general information on this website do not guarantee a similar outcome in any other matter. Every case depends on its own facts and circumstances.</p>
      </LegalSection>

      <LegalSection title="5. Intellectual Property">
        <p>All content on this website, including text, logos, and design, is the property of our firm and is protected by applicable law. Unauthorized reproduction or use is prohibited.</p>
      </LegalSection>

      <LegalSection title="6. Governing Law">
        <p>These Terms shall be governed by the laws of India.</p>
      </LegalSection>
    </LegalDocument>
  );
}
