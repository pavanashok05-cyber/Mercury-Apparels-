import { FileText, MessageSquare, Ruler, Scissors } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { PageCTA } from "@/components/ui/PageCTA";
import { Reveal } from "@/components/ui/Reveal";
import { Seo } from "@/lib/seo";

const stages = [
  {
    number: "01",
    title: "Brief & development",
    summary:
      "We start with the commercial picture: target customer, reference styles, fit direction, quantity and delivery window.",
    points: [
      "Review references and technical requirements",
      "Agree the style direction and critical details",
      "Confirm what needs to be developed versus matched",
    ],
  },
  {
    number: "02",
    title: "Fabric & trims",
    summary:
      "Fabric is the foundation of the finished jean. We match weight, hand-feel, shade and stretch to the intended product.",
    points: [
      "Fabric selection and approval",
      "Thread, rivets, buttons and labels",
      "Wash and finish direction",
    ],
  },
  {
    number: "03",
    title: "Pattern & sampling",
    summary:
      "The pattern is developed, graded and sampled. Fit comments are reviewed and corrections made before bulk approval.",
    points: [
      "Block and pattern development",
      "Fit sample review",
      "Construction and measurement sign-off",
    ],
  },
  {
    number: "04",
    title: "Cutting",
    summary:
      "Approved fabric is relaxed, spread and cut with controlled marker planning to protect consistency across the order.",
    points: [
      "Fabric inspection and relaxation",
      "Marker planning and spreading",
      "Panel numbering and bundling",
    ],
  },
  {
    number: "05",
    title: "Sewing & finishing",
    summary:
      "Denim is assembled in the approved sequence, checked in-line, then finished, washed and trimmed to the agreed standard.",
    points: [
      "Assembly and in-line measurement checks",
      "Wash, finish and hardware",
      "Trimming, pressing and labelling",
    ],
  },
  {
    number: "06",
    title: "Final audit & dispatch",
    summary:
      "The finished order is reviewed against the approved sample, packed to your requirements and prepared for dispatch.",
    points: [
      "Final measurement and finish audit",
      "Packing and carton preparation",
      "Dispatch documentation",
    ],
  },
];

const needs = [
  {
    icon: FileText,
    title: "Tech pack or reference",
    copy: "A technical pack, existing sample or clear reference images help us understand the target.",
  },
  {
    icon: Ruler,
    title: "Fit & size range",
    copy: "Tell us the fit direction and the size range you need the style developed for.",
  },
  {
    icon: Scissors,
    title: "Fabric direction",
    copy: "Share any fabric, wash or trim preferences, or ask us to propose options.",
  },
  {
    icon: MessageSquare,
    title: "Quantity & timeline",
    copy: "Your target quantity and required delivery window shape the production plan.",
  },
];

export function ProductionProcess() {
  return (
    <>
      <Seo
        title="Production process — From pattern to final pack"
        description="A clear six-stage denim production process covering development, fabric, pattern and sampling, cutting, sewing and finishing, and final audit."
        image="/images/sewing-2.jpg"
      />
      <PageHero
        eyebrow="Production process"
        title={
          <>
            A clear line from
            <br />
            brief to{" "}
            <span className="font-serif font-normal normal-case italic text-copper-300">
              final pack.
            </span>
          </>
        }
        description="Six controlled stages, each with an approval point. The sequence is designed to protect fit, finish and consistency from the first sample to the last carton."
        image="/images/sewing-2.jpg"
        imageAlt="Denim production and sewing in progress"
        index="04"
      />

      <section className="bg-[#f6f4ef] py-24 lg:py-32">
        <div className="container-wide">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <Reveal>
                  <p className="eyebrow text-ink-950/40">The sequence</p>
                  <h2 className="mt-6 font-display text-[clamp(2.1rem,4vw,3.8rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                    Every stage has a
                    <span className="font-serif font-normal normal-case italic text-denim-700">
                      {" "}
                      purpose.
                    </span>
                  </h2>
                  <p className="mt-6 max-w-sm text-sm leading-7 text-ink-950/55">
                    Nothing moves forward until the previous stage is approved.
                    That discipline is what keeps a bulk order close to its
                    sample.
                  </p>
                  <div className="mt-8 border-l border-copper-500 pl-4">
                    <p className="text-[9px] uppercase leading-5 tracking-[0.16em] text-ink-950/35">
                      Exact timelines depend on style complexity, quantity,
                      fabric and approval speed. They are confirmed per order.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-ink-950/10">
                {stages.map((stage, index) => (
                  <Reveal key={stage.number} delay={index * 40}>
                    <article className="group grid gap-5 border-b border-ink-950/10 py-9 transition-colors sm:grid-cols-[4rem_1fr] sm:gap-7 lg:py-10">
                      <div>
                        <span className="font-serif text-4xl italic text-ink-950/15 transition-colors duration-500 group-hover:text-denim-600/40">
                          {stage.number}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold uppercase tracking-[0.02em] sm:text-2xl">
                          {stage.title}
                        </h3>
                        <p className="mt-3 max-w-xl text-sm leading-7 text-ink-950/55">
                          {stage.summary}
                        </p>
                        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                          {stage.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-xs leading-5 text-ink-950/45"
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-copper-500" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-28">
        <div className="container-wide">
          <Reveal>
            <div className="flex flex-col gap-6 border-b border-ink-950/10 pb-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-ink-950/40">Before we quote</p>
                <h2 className="mt-5 max-w-2xl font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  What helps us move faster.
                </h2>
              </div>
              <p className="max-w-xs text-[9px] uppercase leading-5 tracking-[0.16em] text-ink-950/35">
                You do not need everything on day one. Starting with these four
                points gives us the clearest picture.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-px bg-ink-950/10 sm:grid-cols-2 lg:grid-cols-4">
            {needs.map((need, index) => {
              const Icon = need.icon;
              return (
                <Reveal key={need.title} delay={index * 60}>
                  <div className="h-full bg-white p-6">
                    <div className="flex items-center justify-between">
                      <Icon
                        className="h-5 w-5 text-denim-700"
                        strokeWidth={1.3}
                      />
                      <span className="font-serif text-xs italic text-ink-950/25">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-10 font-display text-sm font-semibold uppercase tracking-[0.04em]">
                      {need.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-ink-950/50">
                      {need.copy}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <PageCTA
        title="Have a brief ready?"
        accent="Let's review it."
        description="Send your reference, quantity and timeline. We will come back with the right next step and any questions needed to quote accurately."
      />
    </>
  );
}
