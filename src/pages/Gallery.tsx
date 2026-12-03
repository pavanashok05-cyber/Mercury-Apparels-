import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { PageCTA } from "@/components/ui/PageCTA";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { useSiteContent } from "@/context/SiteContentContext";
import { Seo } from "@/lib/seo";

export function Gallery() {
  const { content } = useSiteContent();
  const images = content.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % images.length,
    );
  }, [images.length]);
  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + images.length) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, showNext, showPrevious]);

  return (
    <>
      <Seo
        title="Gallery — Inside the Mercury denim studio"
        description="A visual look at denim fabric, construction details, fits and the Mercury Apparels studio."
        image={content.gallery[0]?.src}
      />
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Denim, up
            <br />
            <span className="font-serif font-normal normal-case italic text-copper-300">
              close.
            </span>
          </>
        }
        description="Fabric, fit, construction and the small details that give a pair of jeans its character. A visual record of the Mercury approach."
        image={content.gallery[3]?.src ?? "/images/jeans-detail.jpg"}
        imageAlt="Denim detail from the Mercury Apparels gallery"
        index="06"
      />

      <section className="bg-[#f6f4ef] py-20 lg:py-28">
        <div className="container-wide">
          <div className="flex items-center justify-between gap-6 pb-8">
            <p className="text-[9px] uppercase tracking-[0.2em] text-ink-950/35">
              {images.length} images · Click to expand
            </p>
            <p className="text-[9px] uppercase tracking-[0.2em] text-ink-950/35">
              Mercury archive
            </p>
          </div>

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {images.map((image, index) => (
              <Reveal
                key={`${image.src}-${index}`}
                delay={(index % 3) * 60}
                className="mb-4 break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group relative block w-full overflow-hidden bg-denim-900 text-left"
                  aria-label={`Open image: ${image.alt}`}
                >
                  <SmartImage
                    src={image.src}
                    alt={image.alt}
                    className="w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/65 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-90" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.22em] text-white/45">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(images.length).padStart(2, "0")}
                      </p>
                      <p className="mt-1 font-display text-sm font-medium uppercase tracking-[0.06em] text-white">
                        {image.label}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/25 text-white opacity-0 transition-all duration-500 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 text-[9px] uppercase leading-5 tracking-[0.16em] text-ink-950/30">
            Add, remove or reorder gallery images in Admin → Site Content.
          </p>
        </div>
      </section>

      <PageCTA
        title="Want to see something"
        accent="specific?"
        description="Ask us for details on construction, fabric, finishes or sample development. We are happy to walk you through the process."
        primaryLabel="Contact the team"
        primaryTo="/contact"
      />

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={images[activeIndex]?.alt}
          className="fixed inset-0 z-[80] flex flex-col bg-ink-950/97 text-white backdrop-blur-sm"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-8">
            <p className="text-[9px] uppercase tracking-[0.2em] text-white/50">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")} ·{" "}
              {images[activeIndex]?.label}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="flex h-10 w-10 items-center justify-center border border-white/20 text-white transition hover:border-white hover:bg-white hover:text-ink-950"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center p-4 sm:p-10">
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center border border-white/20 bg-ink-950/40 text-white transition hover:border-white hover:bg-white hover:text-ink-950 sm:left-8"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <SmartImage
              key={images[activeIndex]?.src}
              src={images[activeIndex]?.src ?? ""}
              alt={images[activeIndex]?.alt ?? ""}
              loading="eager"
              className="max-h-[75vh] max-w-full object-contain"
            />
            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center border border-white/20 bg-ink-950/40 text-white transition hover:border-white hover:bg-white hover:text-ink-950 sm:right-8"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="border-t border-white/10 px-5 py-4 text-center sm:px-8">
            <p className="mx-auto max-w-xl text-xs leading-5 text-white/45">
              {images[activeIndex]?.alt}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
