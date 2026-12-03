import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, MoveRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { useSiteContent } from "@/context/SiteContentContext";
import { isPlaceholder } from "@/lib/utils";

export function Hero() {
  const { content } = useSiteContent();

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-ink-950 text-white">
      <div className="absolute inset-0">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">
          <SmartImage
            src={content.heroImage}
            alt={content.heroImageAlt}
            loading="eager"
            className="h-full w-full animate-slow-zoom object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/90 to-ink-950/10 lg:via-ink-950/70 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(69,119,166,0.25),transparent_45%)]" />
        <div className="absolute inset-0 grain" />
      </div>

      <div className="container-wide relative flex min-h-[100svh] flex-col pb-40 pt-40 lg:pb-48 lg:pt-44">
        <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="animate-fade-up opacity-0 [animation-delay:150ms] [animation-fill-mode:forwards]">
              <p className="eyebrow text-white/50">
                {isPlaceholder(content.heroEyebrow) ? (
                  <PlaceholderText value={content.heroEyebrow} />
                ) : (
                  content.heroEyebrow
                )}
              </p>
            </div>

            <h1 className="mt-8 font-display text-[clamp(3.5rem,10.5vw,10.5rem)] font-semibold uppercase leading-[0.78] tracking-[-0.045em]">
              <span className="block animate-fade-up opacity-0 [animation-delay:260ms] [animation-fill-mode:forwards]">
                {content.heroLineOne}
              </span>
              <span className="block animate-fade-up pl-[0.06em] opacity-0 [animation-delay:390ms] [animation-fill-mode:forwards]">
                {content.heroLineTwo}
              </span>
              <span className="mt-1 block animate-fade-up font-serif text-[0.84em] font-normal normal-case italic tracking-[-0.02em] text-copper-300 opacity-0 [animation-delay:520ms] [animation-fill-mode:forwards]">
                {content.heroLineThree}
              </span>
            </h1>

            <div className="mt-10 flex max-w-xl animate-fade-up flex-col gap-8 opacity-0 [animation-delay:680ms] [animation-fill-mode:forwards] sm:flex-row sm:items-start sm:gap-10">
              <p className="text-sm leading-7 text-white/55 sm:text-[15px]">
                {content.heroDescription}
              </p>
            </div>

            <div className="mt-9 flex animate-fade-up flex-col gap-3 opacity-0 [animation-delay:800ms] [animation-fill-mode:forwards] sm:flex-row sm:items-center">
              <Link to="/bulk-orders" className="btn-light group">
                {content.heroPrimaryCta}
                <ArrowUpRight />
              </Link>
              <Link
                to="/products"
                className="btn-outline-light group border-white/20"
              >
                {content.heroSecondaryCta}
                <MoveRight />
              </Link>
            </div>

            <div className="mt-14 hidden animate-fade-up items-center gap-4 opacity-0 [animation-delay:950ms] [animation-fill-mode:forwards] sm:flex">
              <span className="h-10 w-px animate-scroll-line bg-white/30" />
              <span className="text-[9px] uppercase tracking-widest2 text-white/35">
                Scroll to explore
              </span>
            </div>
          </div>

          <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:justify-between">
            <div className="flex h-12 w-12 animate-fade-up items-center justify-center border border-white/15 text-white/30 opacity-0 [animation-delay:900ms] [animation-fill-mode:forwards]">
              <ArrowDown className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-3">
              <span className="writing-vertical text-[9px] uppercase tracking-[0.3em] text-white/35">
                Denim study — 01
              </span>
              <span className="h-24 w-px bg-white/15" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-ink-950/35 backdrop-blur-md">
        <div className="container-wide grid grid-cols-3 divide-x divide-white/10">
          {[
            { label: content.factOneLabel, value: content.factOneValue },
            { label: content.factTwoLabel, value: content.factTwoValue },
            { label: content.factThreeLabel, value: content.factThreeValue },
          ].map((fact, index) => (
            <div
              key={fact.label}
              className="px-3 py-5 sm:px-6 sm:py-6 lg:px-10"
            >
              <p className="text-[8px] uppercase tracking-[0.22em] text-white/35 sm:text-[9px]">
                {fact.label}
              </p>
              <p className="mt-2 font-display text-base font-medium tracking-tight text-white/85 sm:text-xl">
                <PlaceholderText
                  value={fact.value}
                  fallback={index === 0 ? "Add year" : "Add detail"}
                />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
