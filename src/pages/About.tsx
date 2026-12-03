import { Link } from "react-router-dom";
import { ArrowUpRight, Compass, Layers, Ruler } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { PageCTA } from "@/components/ui/PageCTA";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { useSiteContent } from "@/context/SiteContentContext";
import { Seo } from "@/lib/seo";

const values = [
  {
    icon: Ruler,
    title: "Fit first",
    copy: "A great jean starts with a block that respects the body. We develop and refine fit before we chase detail.",
  },
  {
    icon: Layers,
    title: "Material honesty",
    copy: "Fabric, thread, trims and hardware are chosen for how they wear — not only how they look on day one.",
  },
  {
    icon: Compass,
    title: "Production discipline",
    copy: "Clear specifications, approval points and checks keep the final product close to the sample you signed off.",
  },
];

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Mercury Apparels",
  description:
    "Mercury Apparels is a denim-focused garment manufacturer working with fashion labels, retailers and independent brands.",
};

export function About() {
  const { content } = useSiteContent();

  return (
    <>
      <Seo
        title="About — Denim manufacturing with precision"
        description={content.aboutBody}
        image={content.aboutImage}
        jsonLd={aboutJsonLd}
      />
      <PageHero
        eyebrow="About us"
        title={
          <>
            A denim house
            <br />
            built on{" "}
            <span className="font-serif font-normal normal-case italic text-copper-300">
              precision.
            </span>
          </>
        }
        description={content.aboutHeading}
        image={content.aboutImage}
        imageAlt={content.aboutImageAlt}
        index="01"
      />

      <section className="bg-[#f6f4ef] py-24 lg:py-32">
        <div className="container-wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <Reveal variant="left">
                <div className="relative">
                  <SmartImage
                    src={content.aboutImage}
                    alt={content.aboutImageAlt}
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div className="absolute -bottom-5 -right-5 hidden border border-ink-950/15 bg-[#f6f4ef] px-6 py-5 sm:block">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-ink-950/35">
                      Our focus
                    </p>
                    <p className="mt-1 font-serif text-2xl italic text-ink-950">
                      Denim, only.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-ink-950/40">{content.aboutEyebrow}</p>
                <h2 className="mt-6 max-w-2xl font-display text-[clamp(2.2rem,4.5vw,4.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  {content.aboutHeading}
                </h2>
              </Reveal>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <Reveal delay={80}>
                  <p className="text-sm leading-7 text-ink-950/60">
                    {content.aboutBody}
                  </p>
                </Reveal>
                <Reveal delay={140}>
                  <p className="text-sm leading-7 text-ink-950/60">
                    {content.aboutSecondBody}
                  </p>
                </Reveal>
              </div>

              <Reveal delay={180}>
                <div className="mt-10 grid gap-px border border-ink-950/10 bg-ink-950/10 sm:grid-cols-3">
                  {[
                    { label: "Established", value: content.factOneValue },
                    { label: "Monthly capacity", value: content.factTwoValue },
                    { label: "Location", value: content.contactAddress },
                  ].map((item) => (
                    <div key={item.label} className="bg-white p-5">
                      <p className="text-[8px] uppercase tracking-[0.2em] text-ink-950/35">
                        {item.label}
                      </p>
                      <p className="mt-2 text-xs leading-5 text-ink-950/70">
                        <PlaceholderText value={item.value} fallback="Add detail" />
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[9px] uppercase tracking-[0.14em] text-ink-950/30">
                  Company facts are editable placeholders. Update them in the
                  admin dashboard once verified.
                </p>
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
                <p className="eyebrow text-ink-950/40">What guides us</p>
                <h2 className="mt-5 max-w-xl font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  Three principles behind every pair.
                </h2>
              </div>
              <Link
                to="/manufacturing"
                className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em]"
              >
                See how we make
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-px bg-ink-950/10 sm:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 80}>
                  <div className="group h-full bg-white p-7 transition-colors duration-500 hover:bg-[#f6f4ef] sm:p-8">
                    <div className="flex items-center justify-between">
                      <Icon
                        className="h-6 w-6 text-ink-950/30 transition-colors group-hover:text-denim-700"
                        strokeWidth={1.25}
                      />
                      <span className="font-serif text-xs italic text-ink-950/25">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-12 font-display text-lg font-semibold uppercase tracking-[0.02em]">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-ink-950/50">
                      {value.copy}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <PageCTA
        title="A manufacturing partner who cares about the"
        accent="details."
        description="If you are building a denim range and need a partner who understands fit, finish and consistency, start a conversation with us."
      />
    </>
  );
}
