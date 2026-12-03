import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { PlaceholderText } from "./PlaceholderText";
import { useSiteContent } from "@/context/SiteContentContext";

interface PageCTAProps {
  eyebrow?: string;
  title?: string;
  accent?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
}

export function PageCTA({
  eyebrow = "Next step",
  title = "Let's build your next",
  accent = "denim collection.",
  description = "Share your fit, fabric and volume requirements. The Mercury team will review your brief and respond with the right next step.",
  primaryLabel = "Start a bulk enquiry",
  primaryTo = "/bulk-orders",
}: PageCTAProps) {
  const { content } = useSiteContent();

  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-white sm:py-24">
      <div className="absolute inset-0 grain opacity-30" />
      <div className="container-wide relative">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow text-white/40">{eyebrow}</p>
              <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.4rem,5.5vw,5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.035em]">
                {title}
                <span className="font-serif font-normal normal-case italic text-copper-300">
                  {" "}
                  {accent}
                </span>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-white/50">
                {description}
              </p>
            </div>
            <div className="lg:justify-self-end">
              <Link to={primaryTo} className="btn-light">
                {primaryLabel}
                <ArrowUpRight />
              </Link>
              <div className="mt-7 space-y-2 text-[10px] uppercase tracking-[0.18em] text-white/40">
                <p>
                  <PlaceholderText
                    value={content.contactEmail}
                    fallback="Add contact email"
                  />
                </p>
                <p>
                  <PlaceholderText
                    value={content.contactPhone}
                    fallback="Add phone number"
                  />
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
