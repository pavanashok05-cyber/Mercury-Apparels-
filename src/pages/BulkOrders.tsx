import { useSearchParams } from "react-router-dom";
import { Check, Clock, Mail, PackageCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { useSiteContent } from "@/context/SiteContentContext";
import { Seo } from "@/lib/seo";

const process = [
  {
    title: "Share your brief",
    copy: "Use the form to tell us about the product, quantity and timing. References and tech packs can be shared after first contact.",
  },
  {
    title: "Review & clarify",
    copy: "We review the brief, confirm what is feasible and ask any questions needed to quote accurately.",
  },
  {
    title: "Sample development",
    copy: "Fit, fabric and finish are developed and approved through sampling before bulk production is confirmed.",
  },
  {
    title: "Production & dispatch",
    copy: "The approved order is produced, inspected, packed and prepared for dispatch against your checklist.",
  },
];

const included = [
  "Product type and fit direction",
  "Target quantity and size breakdown",
  "Preferred fabric, wash or finish",
  "Delivery country and timeline",
  "Any reference styles or tech packs",
];

const bulkFacts = [
  {
    icon: PackageCheck,
    label: "Minimum order",
    value: "[Add MOQ policy in Admin → Site Content]",
  },
  {
    icon: Clock,
    label: "Production window",
    value: "[Add typical lead time once confirmed]",
  },
  {
    icon: Mail,
    label: "Enquiry response",
    value: "[Add response time commitment]",
  },
];

export function BulkOrders() {
  const { content } = useSiteContent();
  const [searchParams] = useSearchParams();
  const product = searchParams.get("product") ?? undefined;

  return (
    <>
      <Seo
        title="Bulk orders — Denim manufacturing enquiries"
        description="Start a bulk denim order with Mercury Apparels. Share your fit, fabric, quantity and timeline for jeans and custom denim garments."
        image="/images/folded-denim.jpg"
      />
      <PageHero
        eyebrow="Bulk orders"
        title={
          <>
            Build a denim order
            <br />
            that{" "}
            <span className="font-serif font-normal normal-case italic text-copper-300">
              delivers.
            </span>
          </>
        }
        description="For labels, retailers and independent brands that need a denim-focused manufacturing partner. Start with the form or send us an email — whichever is easier."
        image="/images/folded-denim.jpg"
        imageAlt="Folded denim jeans ready for bulk production"
        index="07"
      />

      <section className="bg-[#f6f4ef] py-20 lg:py-28">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow text-ink-950/40">How it works</p>
                <h2 className="mt-6 max-w-xl font-display text-[clamp(2.2rem,4.5vw,4rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  A simple path from
                  <span className="font-serif font-normal normal-case italic text-denim-700">
                    {" "}
                    brief to bulk.
                  </span>
                </h2>
              </Reveal>

              <div className="mt-9 border-t border-ink-950/10">
                {process.map((step, index) => (
                  <Reveal key={step.title} delay={index * 50}>
                    <div className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-ink-950/10 py-5 sm:grid-cols-[3.5rem_1fr]">
                      <span className="font-serif text-sm italic text-ink-950/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold uppercase tracking-[0.03em]">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 max-w-lg text-xs leading-6 text-ink-950/50">
                          {step.copy}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={100}>
                <div className="mt-9 border border-ink-950/10 bg-white p-6">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-ink-950/40">
                    Helpful to include
                  </p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-5 text-ink-950/60"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-denim-700"
                          strokeWidth={1.6}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <div className="mt-6 grid gap-px border border-ink-950/10 bg-ink-950/10 sm:grid-cols-3">
                {bulkFacts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div key={fact.label} className="bg-white p-4">
                      <Icon className="h-4 w-4 text-ink-950/30" strokeWidth={1.3} />
                      <p className="mt-3 text-[8px] uppercase tracking-[0.18em] text-ink-950/35">
                        {fact.label}
                      </p>
                      <p className="mt-1.5 text-[11px] leading-5">
                        <PlaceholderText
                          value={fact.value}
                          fallback="Add policy"
                          showHint
                        />
                      </p>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-[9px] uppercase leading-5 tracking-[0.14em] text-ink-950/30">
                Minimums, lead times and response commitments are not assumed.
                They remain editable placeholders until added by your team.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-28">
                <Reveal variant="right">
                  <EnquiryForm initialProductType={product} />
                </Reveal>

                <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
                  <p className="text-[9px] uppercase leading-5 tracking-[0.14em] text-ink-950/30">
                    Prefer email? Send your brief to{" "}
                    <PlaceholderText
                      value={content.contactEmail}
                      fallback="the contact email once added"
                    />
                    .
                  </p>
                  <div className="relative hidden h-20 w-28 overflow-hidden sm:block">
                    <SmartImage
                      src="/images/denim-texture.jpg"
                      alt="Denim texture"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="grid gap-10 border-t border-ink-950/10 pt-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow text-ink-950/40">Good to know</p>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                Clear terms,
                <span className="font-serif font-normal normal-case italic text-denim-700">
                  {" "}
                  no surprises.
                </span>
              </h2>
            </Reveal>
            <div className="grid gap-px bg-ink-950/10 sm:grid-cols-2">
              {[
                {
                  title: "Minimum order quantities",
                  copy: "MOQ is confirmed per style, fabric and finish. Ask for the current policy with your enquiry.",
                },
                {
                  title: "Lead times",
                  copy: "Production windows are confirmed after sampling and order approval. Timelines depend on complexity and quantity.",
                },
                {
                  title: "Payment terms",
                  copy: "Commercial terms are agreed in writing before production and documented in the order confirmation.",
                },
                {
                  title: "Private label",
                  copy: "Labels, trims, packaging and carton marks can be developed to your requirements.",
                },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 50}>
                  <div className="h-full bg-white p-5">
                    <p className="text-[8px] uppercase tracking-[0.18em] text-ink-950/30">
                      0{index + 1}
                    </p>
                    <h3 className="mt-3 font-display text-sm font-semibold uppercase tracking-[0.04em]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-ink-950/50">
                      {item.copy}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
