import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { useSiteContent } from "@/context/SiteContentContext";

const checks = [
  {
    title: "Incoming fabric",
    detail: "Shade, width, weight and hand-feel checked against the approved standard.",
  },
  {
    title: "In-line inspection",
    detail: "Measurements, seams, stitch density and hardware checked during production.",
  },
  {
    title: "Final audit",
    detail: "Finish, fit and packing reviewed before the order is signed off.",
  },
];

export function QualityPreview() {
  const { content } = useSiteContent();

  return (
    <section className="relative overflow-hidden bg-indigo-night py-24 text-white lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(69,119,166,0.18),transparent_50%)]" />
      <div className="absolute inset-0 grain opacity-30" />
      <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none font-display text-[18vw] font-bold uppercase leading-none tracking-[-0.06em] text-white/[0.03]">
        QC
      </div>

      <div className="container-wide relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-white/40">{content.qualityEyebrow}</p>
              <h2 className="mt-6 max-w-xl font-display text-[clamp(2.3rem,5vw,4.6rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]">
                {content.qualityHeading}
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-7 text-white/50">
                {content.qualityBody}
              </p>
            </Reveal>

            <div className="mt-10 space-y-px border-y border-white/10 bg-white/10">
              {checks.map((check, index) => (
                <Reveal key={check.title} delay={index * 70}>
                  <div className="grid grid-cols-[2rem_1fr_auto] gap-4 bg-indigo-night px-4 py-5 sm:grid-cols-[2.5rem_1fr_auto] sm:px-5">
                    <span className="flex h-7 w-7 items-center justify-center border border-white/15 text-white/60">
                      <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-medium uppercase tracking-[0.06em] text-white/90">
                        {check.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-white/40">
                        {check.detail}
                      </p>
                    </div>
                    <span className="font-serif text-xs italic text-white/25">
                      0{index + 1}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <Link
                to="/quality-control"
                className="btn-outline-light mt-9 border-white/20"
              >
                Our quality commitment
                <ArrowUpRight />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal variant="right" delay={100}>
              <div className="relative ml-auto max-w-lg">
                <div className="absolute -right-4 -top-4 h-full w-full border border-white/10" />
                <div className="relative overflow-hidden">
                  <SmartImage
                    src={content.qualityImage}
                    alt={content.qualityImageAlt}
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-ink-950/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="font-serif text-2xl italic leading-7 text-white sm:text-3xl">
                      Quality is a sequence.
                      <br />
                      Not a final checkpoint.
                    </p>
                    <div className="mt-5 flex items-center gap-3">
                      <span className="h-px w-10 bg-copper-400/70" />
                      <span className="text-[8px] uppercase tracking-[0.24em] text-white/45">
                        Mercury quality control
                      </span>
                    </div>
                  </div>
                  <span className="absolute right-6 top-6 font-serif text-4xl italic text-white/25">
                    03
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
