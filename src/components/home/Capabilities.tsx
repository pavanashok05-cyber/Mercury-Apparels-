import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { useSiteContent } from "@/context/SiteContentContext";

const capabilities = [
  {
    title: "Pattern & fit development",
    description:
      "Blocks, grading and fit corrections developed around your target customer.",
  },
  {
    title: "Fabric & wash development",
    description:
      "Denim sourcing, hand-feel direction and wash trials built to your brief.",
  },
  {
    title: "Cut, sew & finish",
    description:
      "Production-ready construction with attention to seams, hardware and finish.",
  },
  {
    title: "Private label & packing",
    description:
      "Labels, trims, polybags and cartons prepared to your retail requirements.",
  },
];

export function Capabilities() {
  const { content } = useSiteContent();

  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 text-white lg:py-32">
      <div className="absolute inset-0 grain opacity-30" />
      <div className="pointer-events-none absolute -left-20 bottom-0 select-none font-display text-[24vw] font-bold uppercase leading-none tracking-[-0.06em] text-white/[0.025]">
        Make
      </div>

      <div className="container-wide relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal variant="left">
              <div className="relative">
                <SmartImage
                  src={content.manufacturingImage}
                  alt={content.manufacturingImageAlt}
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
                <div className="absolute left-5 top-5 border border-white/25 bg-ink-950/35 px-3 py-1.5 text-[8px] uppercase tracking-[0.2em] text-white/70 backdrop-blur">
                  Factory floor — editable
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="font-serif text-2xl italic leading-7">
                      Made with
                      <br />
                      intention.
                    </p>
                    <p className="mt-2 text-[8px] uppercase tracking-[0.22em] text-white/40">
                      Mercury Apparels
                    </p>
                  </div>
                  <span className="font-serif text-5xl italic text-white/20">
                    02
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-white/40">
                {content.manufacturingEyebrow}
              </p>
              <h2 className="mt-6 max-w-2xl font-display text-[clamp(2.3rem,5vw,4.6rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]">
                {content.manufacturingHeading}
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-7 text-white/50">
                {content.manufacturingBody}
              </p>
            </Reveal>

            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {capabilities.map((capability, index) => (
                <Reveal key={capability.title} delay={index * 60}>
                  <div className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-5 transition-colors hover:bg-white/[0.02] sm:grid-cols-[3.5rem_1fr_auto]">
                    <span className="pt-1 font-serif text-xs italic text-white/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-medium uppercase tracking-[0.03em] text-white/90">
                        {capability.title}
                      </h3>
                      <p className="mt-1.5 max-w-lg text-xs leading-5 text-white/40">
                        {capability.description}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 text-white/20 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/60" />
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Link to="/manufacturing" className="btn-light self-start">
                  Inside manufacturing
                  <ArrowUpRight />
                </Link>
                <p className="max-w-xs text-[9px] uppercase leading-5 tracking-[0.14em] text-white/30">
                  Verified machinery, capacity and certification details are
                  added through the admin dashboard.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={100}>
          <div className="mt-16 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
            {[
              { label: "Machinery", value: content.machineryNote },
              { label: "Production capacity", value: content.capacityNote },
              { label: "Certifications", value: content.certificationNote },
            ].map((item) => (
              <div key={item.label} className="bg-ink-950 p-5">
                <p className="text-[8px] uppercase tracking-[0.22em] text-white/30">
                  {item.label}
                </p>
                <p className="mt-2 text-xs leading-5">
                  <PlaceholderText
                    value={item.value}
                    fallback="Add verified detail"
                    showHint
                  />
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
