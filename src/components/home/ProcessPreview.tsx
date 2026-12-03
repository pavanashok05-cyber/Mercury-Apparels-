import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { useSiteContent } from "@/context/SiteContentContext";

const steps = [
  {
    title: "Development",
    description:
      "We review the brief, reference samples and commercial requirements before anything is cut.",
  },
  {
    title: "Materials",
    description:
      "Fabric, thread, trims and hardware are selected against the approved specification.",
  },
  {
    title: "Pattern",
    description:
      "Blocks, grading and fit samples are developed and signed off before bulk begins.",
  },
  {
    title: "Cutting",
    description:
      "Marker planning and controlled cutting protect the grain, shade and consistency of every panel.",
  },
  {
    title: "Production",
    description:
      "Sewing, washing, finishing and assembly follow the approved construction sequence.",
  },
  {
    title: "Delivery",
    description:
      "Final inspection, packing and dispatch are completed against your agreed checklist.",
  },
];

export function ProcessPreview() {
  const { content } = useSiteContent();

  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="container-wide">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow text-ink-950/40">Production process</p>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.3rem,5vw,4.6rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]">
              From first line
              <span className="font-serif font-normal normal-case italic text-denim-700">
                {" "}
                to final pack.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-sm text-sm leading-7 text-ink-950/50">
              A controlled sequence with clear approval points. Each stage is
              documented so your team always knows where the order stands.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px border border-ink-950/10 bg-ink-950/10 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 50}>
              <article className="group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden bg-white p-7 transition-colors duration-500 hover:bg-[#f6f4ef]">
                <div className="flex items-start justify-between">
                  <span className="font-serif text-4xl italic text-ink-950/15 transition-colors duration-500 group-hover:text-denim-600/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-1 h-1.5 w-1.5 rotate-45 bg-ink-950/20 transition-colors duration-500 group-hover:bg-copper-500" />
                </div>
                <div className="mt-10">
                  <h3 className="font-display text-lg font-semibold uppercase tracking-[0.02em]">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-xs leading-6 text-ink-950/50">
                    {step.description}
                  </p>
                </div>
                <span className="absolute inset-x-7 bottom-0 h-px origin-left scale-x-0 bg-ink-950 transition-transform duration-700 group-hover:scale-x-100" />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-[9px] uppercase leading-5 tracking-[0.16em] text-ink-950/30">
              Stage descriptions are editable via Admin → Site Content.
              Timelines are confirmed per order.
            </p>
            <Link
              to="/production-process"
              className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-950"
            >
              Explore the full process
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-10 border-l border-copper-500 pl-4 text-xs italic text-ink-950/45">
            {content.tagline}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
