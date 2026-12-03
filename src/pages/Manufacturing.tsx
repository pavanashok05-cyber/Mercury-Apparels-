import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CircleDashed,
  Layers,
  PackageCheck,
  Ruler,
  Scissors,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { PageCTA } from "@/components/ui/PageCTA";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { useSiteContent } from "@/context/SiteContentContext";
import { Seo } from "@/lib/seo";

const capabilities = [
  {
    icon: Ruler,
    title: "Pattern & fit",
    copy: "Block development, grading and fit sampling built around your customer and size range.",
  },
  {
    icon: Scissors,
    title: "Cutting",
    copy: "Marker planning and controlled cutting for consistent panels, shade and grain direction.",
  },
  {
    icon: Layers,
    title: "Sewing & assembly",
    copy: "Denim construction with a focus on seam strength, stitch density and hardware placement.",
  },
  {
    icon: PackageCheck,
    title: "Finishing & packing",
    copy: "Trimming, pressing, labelling and packing completed to your agreed specification.",
  },
];

const stages = [
  "Fabric intake & inspection",
  "Pattern & sample approval",
  "Marker planning & cutting",
  "Sewing & in-line checks",
  "Wash, finish & trim",
  "Final audit & packing",
];

export function Manufacturing() {
  const { content } = useSiteContent();

  return (
    <>
      <Seo
        title="Manufacturing — Denim production for bulk"
        description={content.manufacturingBody}
        image={content.manufacturingImage}
      />
      <PageHero
        eyebrow="Manufacturing"
        title={
          <>
            Built for denim.
            <br />
            Set up for{" "}
            <span className="font-serif font-normal normal-case italic text-copper-300">
              scale.
            </span>
          </>
        }
        description="A focused production model for jeans and denim garments — with clear stages, controlled hand-offs and documented approvals."
        image={content.manufacturingImage}
        imageAlt={content.manufacturingImageAlt}
        index="02"
      />

      <section className="bg-[#f6f4ef] py-24 lg:py-32">
        <div className="container-wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-ink-950/40">
                  {content.manufacturingEyebrow}
                </p>
                <h2 className="mt-6 max-w-2xl font-display text-[clamp(2.2rem,4.5vw,4.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  {content.manufacturingHeading}
                </h2>
                <p className="mt-7 max-w-xl text-sm leading-7 text-ink-950/60">
                  {content.manufacturingBody}
                </p>
              </Reveal>

              <div className="mt-10 grid gap-px border border-ink-950/10 bg-ink-950/10 sm:grid-cols-2">
                {capabilities.map((capability, index) => {
                  const Icon = capability.icon;
                  return (
                    <Reveal key={capability.title} delay={index * 60}>
                      <div className="h-full bg-white p-6">
                        <div className="flex items-center justify-between">
                          <Icon
                            className="h-5 w-5 text-denim-700"
                            strokeWidth={1.4}
                          />
                          <span className="font-serif text-xs italic text-ink-950/25">
                            0{index + 1}
                          </span>
                        </div>
                        <h3 className="mt-8 font-display text-sm font-semibold uppercase tracking-[0.05em]">
                          {capability.title}
                        </h3>
                        <p className="mt-2 text-xs leading-6 text-ink-950/50">
                          {capability.copy}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <Reveal variant="right">
                <div className="relative">
                  <SmartImage
                    src={content.manufacturingImage}
                    alt={content.manufacturingImageAlt}
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-serif text-2xl italic text-white">
                      Every stage has an owner.
                    </p>
                    <p className="mt-2 text-[8px] uppercase tracking-[0.2em] text-white/45">
                      Manufacturing notes are editable
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-28">
        <div className="container-wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow text-ink-950/40">Production flow</p>
                <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  A deliberate line,
                  <span className="font-serif font-normal normal-case italic text-denim-700">
                    {" "}
                    not a conveyor.
                  </span>
                </h2>
                <p className="mt-6 max-w-md text-sm leading-7 text-ink-950/55">
                  Each hand-off is checked before the next stage begins. The
                  goal is simple: the bulk order should match the sample you
                  approved.
                </p>
                <Link
                  to="/production-process"
                  className="btn-outline mt-8"
                >
                  See the full process
                  <ArrowUpRight />
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="border-t border-ink-950/10">
                {stages.map((stage, index) => (
                  <Reveal key={stage} delay={index * 45}>
                    <div className="group flex items-center justify-between gap-5 border-b border-ink-950/10 py-5">
                      <div className="flex items-center gap-5">
                        <span className="font-serif text-sm italic text-ink-950/30">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className="font-display text-base font-medium uppercase tracking-[0.03em] text-ink-950/75 transition-colors group-hover:text-ink-950">
                          {stage}
                        </p>
                      </div>
                      <CircleDashed
                        className="h-4 w-4 text-ink-950/20 transition-transform duration-700 group-hover:rotate-90 group-hover:text-copper-500"
                        strokeWidth={1.2}
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-indigo-night py-24 text-white lg:py-28">
        <div className="container-wide">
          <Reveal>
            <div className="flex flex-col gap-6 border-b border-white/10 pb-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-white/40">Facility facts</p>
                <h2 className="mt-5 max-w-2xl font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  Verified details,
                  <span className="font-serif font-normal normal-case italic text-copper-300">
                    {" "}
                    added by you.
                  </span>
                </h2>
              </div>
              <p className="max-w-xs text-[9px] uppercase leading-5 tracking-[0.14em] text-white/35">
                Nothing about capacity, machinery or certification is assumed.
                These fields stay visibly marked until your team adds verified
                information.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
            {[
              { label: "Machinery", value: content.machineryNote },
              { label: "Production capacity", value: content.capacityNote },
              { label: "Certifications", value: content.certificationNote },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 60}>
                <div className="h-full bg-indigo-night p-6">
                  <p className="text-[8px] uppercase tracking-[0.22em] text-white/30">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    <PlaceholderText
                      value={item.value}
                      fallback="Add verified detail"
                      showHint
                    />
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Need a denim partner for"
        accent="bulk production?"
        description="Send us your style references, target quantities and delivery expectations. We will review the brief and advise on the next step."
      />
    </>
  );
}
