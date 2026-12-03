import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { useSiteContent } from "@/context/SiteContentContext";

const steps = [
  "Share your fit, fabric and finish brief",
  "Develop and approve your samples",
  "Produce, inspect and dispatch your order",
];

export function BulkCTA() {
  const { content } = useSiteContent();

  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative order-2 min-h-[420px] overflow-hidden lg:order-1 lg:min-h-[680px]">
          <SmartImage
            src="/images/folded-denim.jpg"
            alt="Folded denim jeans prepared for a bulk order"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950/40 via-transparent to-ink-950/30" />
          <div className="absolute inset-0 grain opacity-25" />

          <div className="absolute left-6 top-6 flex items-center gap-2 border border-white/25 bg-ink-950/50 px-3 py-2 backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-copper-400" />
            <span className="text-[8px] uppercase tracking-[0.22em] text-white/70">
              Bulk enquiries open
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <div className="max-w-sm border border-white/15 bg-ink-950/80 p-5 backdrop-blur-md">
              <p className="text-[8px] uppercase tracking-[0.22em] text-white/35">
                Speak to the team
              </p>
              <p className="mt-2 text-sm text-white/80">
                <PlaceholderText
                  value={content.contactEmail}
                  fallback="Add contact email"
                />
              </p>
              <p className="mt-1 text-sm text-white/80">
                <PlaceholderText
                  value={content.contactPhone}
                  fallback="Add phone number"
                />
              </p>
            </div>
          </div>
        </div>

        <div className="relative order-1 lg:order-2">
          <div className="absolute inset-0 grain opacity-30" />
          <div className="container-wide relative flex h-full flex-col justify-center py-20 lg:px-16 lg:py-24 xl:px-20">
            <Reveal>
              <p className="eyebrow text-white/40">Bulk orders</p>
              <h2 className="mt-6 max-w-xl font-display text-[clamp(2.5rem,5.2vw,5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.035em]">
                Your next collection starts with a
                <span className="font-serif font-normal normal-case italic text-copper-300">
                  {" "}
                  conversation.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-white/50">
                Tell us what you are building. We will review the brief and come
                back with the right next step for your timeline and quantity.
              </p>
            </Reveal>

            <div className="mt-9 space-y-0 border-y border-white/10">
              {steps.map((step, index) => (
                <Reveal key={step} delay={index * 60}>
                  <div className="flex items-center gap-4 border-b border-white/10 py-4 last:border-0">
                    <span className="font-serif text-xs italic text-white/25">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-white/65">{step}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link to="/bulk-orders" className="btn-light group">
                  Start a bulk enquiry
                  <ArrowUpRight />
                </Link>
                <Link
                  to="/products"
                  className="group inline-flex items-center gap-2 px-1 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-white/50 transition hover:text-white"
                >
                  Browse styles
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
