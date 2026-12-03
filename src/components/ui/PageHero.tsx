import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SmartImage } from "./SmartImage";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  image?: string;
  imageAlt?: string;
  index?: string;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "Mercury Apparels denim",
  index = "01",
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink-950 pt-32 text-white sm:pt-40">
      <div className="absolute inset-0">
        {image && (
          <SmartImage
            src={image}
            alt={imageAlt}
            loading="eager"
            className="h-full w-full object-cover opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/90 to-ink-950/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(69,119,166,0.22),transparent_55%)]" />
        <div className="absolute inset-0 grain" />
      </div>

      <div className="container-wide relative pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div className="flex items-center gap-3 font-sans text-[10px] uppercase tracking-widest2 text-white/40">
          <Link to="/" className="transition hover:text-white">
            Home
          </Link>
          <span className="h-px w-6 bg-white/20" />
          <span className="text-white/70">{eyebrow}</span>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h1 className="max-w-5xl font-display text-[clamp(3rem,8vw,7.5rem)] font-semibold uppercase leading-[0.86] tracking-[-0.03em]">
              {title}
            </h1>
            {description && (
              <p className="mt-8 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
                {description}
              </p>
            )}
          </div>

          <div className="hidden flex-col items-end gap-6 lg:flex">
            <span className="font-serif text-6xl italic text-white/15">
              {index}
            </span>
            <div className="flex h-12 w-12 items-center justify-center border border-white/15 text-white/40">
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>
        </div>

        {children && <div className={cn("mt-14")}>{children}</div>}
      </div>
    </section>
  );
}
