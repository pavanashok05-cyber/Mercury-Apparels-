import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { useSiteContent } from "@/context/SiteContentContext";
import { cn } from "@/lib/utils";

export function GalleryPreview() {
  const { content } = useSiteContent();
  const images = content.gallery.slice(0, 5);

  return (
    <section className="relative overflow-hidden bg-[#f6f4ef] py-24 lg:py-32">
      <div className="container-wide">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="eyebrow text-ink-950/40">The gallery</p>
            <h2 className="mt-6 font-display text-[clamp(2.3rem,5vw,4.6rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]">
              Inside the
              <span className="font-serif font-normal normal-case italic text-denim-700">
                {" "}
                studio.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Link
              to="/gallery"
              className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em]"
            >
              View the gallery
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:h-[660px] lg:grid-cols-4 lg:grid-rows-2">
          {images.map((image, index) => (
            <Reveal
              key={`${image.src}-${index}`}
              delay={index * 60}
              className={cn(
                "group relative overflow-hidden bg-denim-900",
                index === 0
                  ? "col-span-2 row-span-2 aspect-[4/5] lg:aspect-auto"
                  : "aspect-square lg:aspect-auto",
              )}
            >
              <SmartImage
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/65 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/80">
                  {image.label}
                </p>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-white/25 text-white opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <p className="mt-5 text-[9px] uppercase tracking-[0.16em] text-ink-950/30">
            Gallery imagery is editable from the admin dashboard.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
