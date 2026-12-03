import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { useSiteContent } from "@/context/SiteContentContext";

export function Intro() {
  const { content } = useSiteContent();

  const facts = [
    { label: content.factOneLabel, value: content.factOneValue },
    { label: content.factTwoLabel, value: content.factTwoValue },
    { label: content.factThreeLabel, value: content.factThreeValue },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f6f4ef] py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-24 top-12 select-none font-display text-[26vw] font-bold uppercase leading-none tracking-[-0.06em] text-ink-950/[0.025]">
        Craft
      </div>

      <div className="container-wide relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-ink-950/45">{content.introEyebrow}</p>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-7 max-w-2xl font-display text-[clamp(2.3rem,5vw,4.8rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                {content.introHeading}
                <span className="mt-2 block font-serif font-normal normal-case italic tracking-[-0.01em] text-denim-700">
                  {content.introAccent}
                </span>
              </h2>
            </Reveal>

            <div className="mt-9 grid gap-8 sm:grid-cols-2">
              <Reveal delay={160}>
                <p className="text-sm leading-7 text-ink-950/60">
                  {content.introBody}
                </p>
              </Reveal>
              <Reveal delay={220}>
                <div>
                  <p className="text-sm leading-7 text-ink-950/60">
                    {content.introSecondBody}
                  </p>
                  <Link
                    to="/about"
                    className="link-line mt-7 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-950"
                  >
                    Our story
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal variant="right" delay={140}>
              <div className="relative ml-auto max-w-md">
                <div className="absolute -left-5 -top-5 h-full w-full border border-ink-950/15" />
                <div className="relative overflow-hidden">
                  <SmartImage
                    src={content.introImage}
                    alt={content.introImageAlt}
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent" />
                  <span className="absolute right-5 top-5 font-serif text-sm italic text-white/70">
                    01 / 04
                  </span>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                    <p className="max-w-[12rem] font-serif text-xl italic leading-6 text-white">
                      Fit is the first luxury.
                    </p>
                    <span className="writing-vertical text-[8px] uppercase tracking-[0.28em] text-white/50">
                      Indigo archive
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={120}>
          <div className="mt-20 grid border-y border-ink-950/10 sm:grid-cols-3">
            {facts.map((fact, index) => (
              <div
                key={fact.label}
                className={`px-1 py-7 sm:px-8 ${
                  index !== 0 ? "border-t border-ink-950/10 sm:border-l sm:border-t-0" : ""
                }`}
              >
                <p className="text-[9px] uppercase tracking-[0.24em] text-ink-950/35">
                  {fact.label}
                </p>
                <p className="mt-2 font-display text-2xl font-medium tracking-tight text-ink-950 sm:text-3xl">
                  <PlaceholderText value={fact.value} fallback="Add detail" />
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[9px] uppercase leading-5 tracking-[0.16em] text-ink-950/30">
            {content.factsNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
