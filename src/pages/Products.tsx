import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { PageCTA } from "@/components/ui/PageCTA";
import { ProductCard } from "@/components/products/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { useProducts } from "@/hooks/useProducts";
import { productCategories, productFits } from "@/lib/navigation";
import { Seo } from "@/lib/seo";
import { useSiteContent } from "@/context/SiteContentContext";
import { cn } from "@/lib/utils";
import type { ProductFit } from "@/lib/types";

export function Products() {
  const { content } = useSiteContent();
  const { products, loading, error, refresh } = useProducts({
    publishedOnly: true,
  });
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") ?? "all";
  const fit = searchParams.get("fit") ?? "all";
  const query = searchParams.get("q") ?? "";

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        category === "all" || product.category === category;
      const matchesFit =
        fit === "all" ||
        (productFits.some((option) => option.value === fit) &&
          product.fits.includes(fit as ProductFit));
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.fits.some((item) => item.includes(normalizedQuery));
      return matchesCategory && matchesFit && matchesQuery;
    });
  }, [products, category, fit, query]);

  const activeFilters =
    (category !== "all" ? 1 : 0) + (fit !== "all" ? 1 : 0) + (query ? 1 : 0);

  const clearFilters = () => setSearchParams({}, { replace: true });

  return (
    <>
      <Seo
        title="Our products — Denim jeans & custom garments"
        description="Explore Mercury Apparels denim styles: men's jeans, women's jeans, straight, slim, relaxed, baggy, wide-leg and custom denim garments for bulk production."
        image={content.heroImage}
      />
      <PageHero
        eyebrow="Our products"
        title={
          <>
            Denim, in
            <br />
            every{" "}
            <span className="font-serif font-normal normal-case italic text-copper-300">
              fit.
            </span>
          </>
        }
        description="A focused range of denim styles and fits — each one a starting point for your fabric, wash, trim and private-label requirements."
        image="/images/jeans-studio.jpg"
        imageAlt="Denim jeans arranged in a studio"
        index="03"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="container-wide">
          <div className="flex flex-col gap-7 border-b border-ink-950/10 pb-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
                {productCategories.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setParam("category", item.value)}
                    className={cn(
                      "shrink-0 border px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.18em] transition",
                      category === item.value
                        ? "border-ink-950 bg-ink-950 text-white"
                        : "border-ink-950/10 text-ink-950/55 hover:border-ink-950/40 hover:text-ink-950",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <label className="relative block">
                  <span className="sr-only">Search products</span>
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-950/30" />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setParam("q", event.target.value)}
                    placeholder="Search fits or styles"
                    className="h-[42px] w-full border border-ink-950/10 bg-[#f6f4ef] pl-10 pr-4 text-xs outline-none transition placeholder:text-ink-950/30 focus:border-ink-950 sm:w-60"
                  />
                </label>
                <div className="relative">
                  <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-950/30" />
                  <select
                    value={fit}
                    onChange={(event) => setParam("fit", event.target.value)}
                    className="h-[42px] w-full appearance-none border border-ink-950/10 bg-[#f6f4ef] pl-10 pr-9 text-[10px] font-medium uppercase tracking-[0.12em] text-ink-950/70 outline-none transition focus:border-ink-950 sm:w-44"
                  >
                    {productFits.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="text-[10px] uppercase tracking-[0.18em] text-ink-950/40">
                {loading ? "Loading styles" : `${filtered.length} styles`}
                {activeFilters > 0 && !loading && " · filtered"}
              </p>
              {activeFilters > 0 && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-950/45 transition hover:text-ink-950"
                >
                  Clear filters
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {error ? (
            <div className="mt-14 border border-ink-950/10 p-10 text-center">
              <p className="text-sm text-ink-950/60">{error}</p>
              <button
                type="button"
                onClick={() => void refresh()}
                className="btn-dark mt-6"
              >
                Try again
              </button>
            </div>
          ) : loading ? (
            <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="aspect-[3/4] bg-ink-950/[0.06]" />
                  <div className="mt-4 h-3 w-2/3 bg-ink-950/[0.06]" />
                  <div className="mt-2 h-2 w-1/3 bg-ink-950/[0.04]" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-14 flex flex-col items-center justify-center border border-dashed border-ink-950/15 px-6 py-20 text-center">
              <p className="font-serif text-3xl italic text-ink-950/30">
                No styles found.
              </p>
              <p className="mt-3 max-w-sm text-sm text-ink-950/45">
                Try a different fit or clear the filters. Custom styles can
                always be developed from a reference.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="btn-outline mt-7"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product, index) => (
                <Reveal key={product.id} delay={(index % 4) * 60}>
                  <ProductCard product={product} index={index} />
                </Reveal>
              ))}
            </div>
          )}

          <Reveal>
            <div className="mt-20 grid gap-8 border-t border-ink-950/10 pt-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="eyebrow text-ink-950/40">Custom development</p>
                <h2 className="mt-5 max-w-2xl font-display text-[clamp(1.8rem,3.5vw,3rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  Cannot find the exact fit?
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-ink-950/50">
                  Bring a reference or a technical pack. We can develop a custom
                  denim style around your target fit, fabric, wash and details.
                </p>
              </div>
              <Link to="/bulk-orders" className="btn-dark self-start lg:self-auto">
                Discuss a custom style
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <PageCTA
        title="Source denim that fits"
        accent="your brand."
        description="All styles can be developed in your preferred fabric, wash and trim. Share your brief to start the conversation."
      />
    </>
  );
}
