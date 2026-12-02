import { Gavel, Scale } from "lucide-react";

const criminalMatters = [
  { title: "Bail & anticipatory bail", detail: "Regular, interim and anticipatory bail applications; bail cancellation and challenges to bail orders." },
  { title: "FIRs & criminal complaints", detail: "Advice on police complaints, FIR registration, private complaints and remedies when a complaint is not acted upon." },
  { title: "Investigation & arrest", detail: "Legal assistance during investigation, notices, arrest and remand; protection of procedural and constitutional rights." },
  { title: "Criminal trials & defence", detail: "Defence and complainant representation, discharge applications, evidence, witness examination and trial arguments." },
  { title: "Quashing proceedings", detail: "Petitions to quash FIRs, complaints or criminal proceedings before the High Court, where legally maintainable." },
  { title: "Appeals, revisions & sentence suspension", detail: "Challenges to convictions, acquittals and criminal orders; suspension of sentence and appellate bail." },
  { title: "Offences against persons & property", detail: "Matters involving assault, hurt, homicide, theft, robbery, criminal breach of trust, cheating and forgery." },
  { title: "Economic & financial offences", detail: "Fraud, corruption and money-laundering matters, including proceedings under the Prevention of Corruption Act and PMLA." },
  { title: "Cybercrime & online fraud", detail: "Online financial fraud, identity theft, unlawful access, digital harassment and disputes involving electronic evidence." },
  { title: "NDPS & special-law cases", detail: "Bail, trial and appeals in narcotics cases and other special criminal statutes, including UAPA, subject to their specific requirements." },
  { title: "Women, children & juvenile justice", detail: "Domestic violence, dowry-related offences, sexual offences, POCSO proceedings and matters under the Juvenile Justice framework." },
  { title: "Cheque dishonour & criminal writs", detail: "Section 138 cheque-bounce complaints and defence; appropriate writ remedies concerning unlawful detention or criminal process." },
];

const civilMatters = [
  { title: "Property, title & possession", detail: "Ownership and possession disputes, partition suits, boundary issues, encroachment and recovery of immovable property." },
  { title: "Landlord–tenant disputes", detail: "Eviction, rent recovery, lease disputes and rights of landlords and tenants under the applicable law." },
  { title: "Contracts & commercial disputes", detail: "Breach of contract, specific performance, cancellation of agreements and commercial civil litigation." },
  { title: "Money recovery & damages", detail: "Recovery suits, summary proceedings where available, compensation and claims for contractual or civil loss." },
  { title: "Injunctions & urgent relief", detail: "Temporary and permanent injunctions, stay applications and interim protection of property or other civil rights." },
  { title: "Family & matrimonial matters", detail: "Divorce, judicial separation, maintenance, alimony, child custody, guardianship and related family proceedings." },
  { title: "Inheritance, wills & succession", detail: "Inheritance disputes, probate, letters of administration, succession certificates and estate-related litigation." },
  { title: "Consumer & real-estate disputes", detail: "Defective goods, deficient services, insurance disputes, delayed possession and appropriate consumer or RERA proceedings." },
  { title: "Employment & service matters", detail: "Employment disputes, termination, unpaid dues and service-related remedies before the appropriate court or forum." },
  { title: "Arbitration & mediation", detail: "Arbitration agreements and proceedings, interim measures, challenges to awards and negotiated or mediated settlements." },
  { title: "Civil appeals & decree execution", detail: "Appeals, reviews and revisions where available; enforcement of decrees and objections in execution proceedings." },
  { title: "Civil writs & legal documentation", detail: "Appropriate constitutional remedies, legal notices, replies, pleadings, agreements and document review." },
];

export function PracticeAreas() {
  return (
    <section id="practice" aria-labelledby="practice-heading" className="scroll-mt-6 bg-primary px-6 py-14 text-primary-foreground md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="border-t border-primary-foreground/15 pt-8">
          <p className="text-xs font-semibold">LEGAL AXIS / PRACTICE AREAS</p>
          <h2 id="practice-heading" className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">CRIMINAL &amp; CIVIL<br />MATTERS</h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-primary-foreground/65">Legal advice and representation across criminal proceedings, civil disputes and related court remedies, from initial advice and drafting to trial, appeal and enforcement.</p>
        </div>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
          <article aria-labelledby="criminal-heading" className="min-w-0">
            <div className="flex items-center gap-4 pb-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-tile-2 text-primary"><Gavel aria-hidden="true" className="size-6" /></span>
              <h3 id="criminal-heading" className="text-2xl font-bold">Criminal matters</h3>
            </div>
            <dl className="grid gap-6">
              {criminalMatters.map((matter) => (
                <div key={matter.title} className="rounded-2xl border border-primary-foreground/15 p-6 sm:p-8">
                  <dt className="text-lg font-bold uppercase leading-7 sm:text-xl">{matter.title}</dt>
                  <dd className="mt-4 text-base leading-7 text-primary-foreground/65">{matter.detail}</dd>
                </div>
              ))}
            </dl>
          </article>
          <article aria-labelledby="civil-heading" className="min-w-0">
            <div className="flex items-center gap-4 pb-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-tile-3 text-primary"><Scale aria-hidden="true" className="size-6" /></span>
              <h3 id="civil-heading" className="text-2xl font-bold">Civil matters</h3>
            </div>
            <dl className="grid gap-6">
              {civilMatters.map((matter) => (
                <div key={matter.title} className="rounded-2xl border border-primary-foreground/15 p-6 sm:p-8">
                  <dt className="text-lg font-bold uppercase leading-7 sm:text-xl">{matter.title}</dt>
                  <dd className="mt-4 text-base leading-7 text-primary-foreground/65">{matter.detail}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
        <p className="mt-8 border-t border-primary-foreground/15 pt-6 text-xs leading-6 text-primary-foreground/65">This is a general overview, not legal advice or a guarantee of outcome. The appropriate remedy, forum, limitation period and applicable law depend on the facts of each matter. Representation is subject to case review and acceptance.</p>
      </div>
    </section>
  );
}