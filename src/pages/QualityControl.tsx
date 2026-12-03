import { Check, ClipboardCheck, ScanLine, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { PageCTA } from "@/components/ui/PageCTA";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { useSiteContent } from "@/context/SiteContentContext";
import { Seo } from "@/lib/seo";

const checkpoints = [
  {
    icon: ScanLine,
    title: "Incoming materials",
    copy: "Fabric and trims are reviewed on arrival for shade variation, visible defects, width, weight and hand-feel.",
    checks: ["Shade consistency", "Visible defects", "Weight and width", "Trim approval"],
  },
  {
    icon: Check,
    title: "Cutting accuracy",
    copy: "Panel shape, grain direction, shade matching and numbering are checked as the order moves out of the cutting room.",
    checks: ["Panel count", "Grain direction", "Shade matching", "Bundle traceability"],
  },
  {
    icon: ClipboardCheck,
    title: "In-line inspection",
    copy: "During sewing, measurements and construction details are checked against the approved specification.",
    checks: ["Key measurements", "Stitch density", "Seam strength", "Hardware placement"],
  },
  {
    icon: ShieldCheck,
    title: "Final audit",
    copy: "Finished pieces are reviewed for fit, finish, labelling and packing before the order is released.",
    checks: ["Final measurements", "Finish and trim", "Labels and packing", "Carton audit"],
  },
];

const detailChecks = [
  {
    area: "Measurements",
    detail: "Waist, rise, hip, thigh, knee, leg opening and inseam checked against the approved size spec.",
  },
  {
    area: "Construction",
    detail: "Seams, topstitching, bartacks, pocket placement and stitch density reviewed for consistency.",
  },
  {
    area: "Finish",
    detail: "Wash character, hand-feel, pressing and overall appearance checked against the approved sample.",
  },
  {
    area: "Hardware & trims",
    detail: "Buttons, rivets, zips, labels and thread matched and secured to the approved standard.",
  },
  {
    area: "Packing",
    detail: "Size ratios, folding, polybags, carton labels and shipping marks verified before dispatch.",
  },
];

export function QualityControl() {
  const { content } = useSiteContent();

  return (
    <>
      <Seo
        title="Quality control — Inspected at every stage"
        description={content.qualityBody}
        image={content.qualityImage}
      />
      <PageHero
        eyebrow="Quality control"
        title={
          <>
            Measured.
            <br />
            Inspected.{" "}
            <span className="font-serif font-normal normal-case italic text-copper-300">
              Signed off.
            </span>
          </>
        }
        description="Quality is built into the line, not added at the end. Our control points are designed to catch issues while they can still be corrected."
        image={content.qualityImage}
        imageAlt={content.qualityImageAlt}
        index="05"
      />

      <section className="bg-[#f6f4ef] py-24 lg:py-32">
        <div className="container-wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow text-ink-950/40">
                  {content.qualityEyebrow}
                </p>
                <h2 className="mt-6 max-w-xl font-display text-[clamp(2.2rem,4.5vw,4.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  {content.qualityHeading}
                </h2>
                <p className="mt-7 max-w-xl text-sm leading-7 text-ink-950/60">
                  {content.qualityBody}
                </p>
                <div className="mt-8 border-l border-copper-500 pl-5">
                  <p className="font-serif text-xl italic leading-7 text-ink-950/70 sm:text-2xl">
                    The standard is the approved sample. Everything else is
                    measured against it.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal variant="right">
                <div className="relative ml-auto max-w-lg">
                  <SmartImage
                    src={content.qualityImage}
                    alt={content.qualityImageAlt}
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[8px] uppercase tracking-[0.22em] text-white/50">
                      Detail inspection
                    </p>
                    <p className="mt-2 font-serif text-2xl italic text-white">
                      Stitch. Hardware. Finish.
                    </p>
                  </div>
                  <span className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center border border-white/30 text-white/70">
                    <ShieldCheck className="h-5 w-5" strokeWidth={1.3} />
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-28">
        <div className="container-wide">
          <Reveal>
            <div className="flex flex-col gap-6 border-b border-ink-950/10 pb-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-ink-950/40">Control points</p>
                <h2 className="mt-5 max-w-2xl font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  Four gates before dispatch.
                </h2>
              </div>
              <p className="max-w-xs text-[9px] uppercase leading-5 tracking-[0.16em] text-ink-950/35">
                Control points can be adapted to your own quality manual and
                inspection criteria.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-px bg-ink-950/10 sm:grid-cols-2">
            {checkpoints.map((checkpoint, index) => {
              const Icon = checkpoint.icon;
              return (
                <Reveal key={checkpoint.title} delay={index * 60}>
                  <div className="h-full bg-white p-7 sm:p-8">
                    <div className="flex items-start justify-between">
                      <Icon
                        className="h-6 w-6 text-denim-700"
                        strokeWidth={1.3}
                      />
                      <span className="font-serif text-sm italic text-ink-950/25">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-10 font-display text-lg font-semibold uppercase tracking-[0.03em]">
                      {checkpoint.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-6 text-ink-950/50">
                      {checkpoint.copy}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {checkpoint.checks.map((check) => (
                        <span
                          key={check}
                          className="border border-ink-950/10 px-2.5 py-1 text-[8px] uppercase tracking-[0.12em] text-ink-950/45"
                        >
                          {check}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-indigo-night py-24 text-white lg:py-28">
        <div className="container-wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow text-white/40">What we check</p>
                <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  Detail is the
                  <span className="font-serif font-normal normal-case italic text-copper-300">
                    {" "}
                    difference.
                  </span>
                </h2>
                <p className="mt-6 max-w-sm text-sm leading-7 text-white/45">
                  A consistent pair is the sum of many small checks. These are
                  the areas we focus on before release.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-white/10">
                {detailChecks.map((check, index) => (
                  <Reveal key={check.area} delay={index * 40}>
                    <div className="grid gap-3 border-b border-white/10 py-5 sm:grid-cols-[10rem_1fr_auto] sm:items-start">
                      <p className="font-display text-xs font-semibold uppercase tracking-[0.1em] text-white/80">
                        {check.area}
                      </p>
                      <p className="max-w-xl text-xs leading-6 text-white/40">
                        {check.detail}
                      </p>
                      <span className="font-serif text-xs italic text-white/20">
                        0{index + 1}
                      </span>
                    </div>
                  </Reveal>
                ))}
                <div className="mt-6 border border-dashed border-white/15 p-5">
                  <p className="text-[8px] uppercase tracking-[0.2em] text-white/30">
                    Certifications & testing
                  </p>
                  <p className="mt-2 text-xs leading-6 text-white/55">
                    <PlaceholderText
                      value={content.certificationNote}
                      fallback="Add verified certification details"
                      showHint
                    />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageCTA
        title="Quality requirements"
        accent="are personal."
        description="If you have a specific inspection manual, measurement tolerance or packing standard, include it with your enquiry. We will confirm how it can be applied."
      />
    </>
  );
}
