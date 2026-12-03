import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { useProducts } from "@/hooks/useProducts";
import { productCategories } from "@/lib/navigation";

export function CollectionPreview() {
  const { products, loading, error, refresh } = useProducts({
    publishedOnly: true,
  });

  const featured = products.filter((product) => product.featured);
  const display = (featured.length >= 4 ? featured : products).slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="container-wide">
        <div className="flex flex-col gap-8 border-b border-ink-950/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow text-ink-950/40">Our products</p>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.3rem,5vw,4.6rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]">
              Core denim.
              <span className="font-serif font-normal normal-case italic text-denim-700">
                {" "}
                Considered fits.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="shrink-0">
            <Link to="/products" className="btn-outline group">
              View all styles
              <ArrowUpRight />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-2">
            {productCategories.slice(1).map((category) => (
              <Link
                key={category.value}
                to={`/products?category=${category.value}`}
                className="shrink-0 border border-ink-950/10 px-4 py-2 text-[9px] font-medium uppercase tracking-[0.18em] text-ink-950/55 transition hover:border-ink-950 hover:text-ink-950"
              >
                {category.label}
              </Link>
            ))}
            <Link
              to="/products?fit=custom"
              className="shrink-0 border border-ink-950/10 px-4 py-2 text-[9px] font-medium uppercase tracking-[0.18em] text-ink-950/55 transition hover:border-ink-950 hover:text-ink-950"
            >
              Custom denim
            </Link>
          </div>
        </Reveal>

        {error ? (
          <div className="mt-12 border border-ink-950/10 bg-[#f6f4ef] p-8 text-center">
            <p className="text-sm text-ink-950/60">{error}</p>
            <button
              type="button"
              onClick={() => void refresh()}
              className="btn-dark mt-5"
            >
              Try again
            </button>
          </div>
        ) : loading ? (
          <div className="mt-12 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-[3/4] bg-ink-950/[0.06]" />
                <div className="mt-4 h-3 w-2/3 bg-ink-950/[0.06]" />
                <div className="mt-2 h-2 w-1/3 bg-ink-950/[0.04]" />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {display.map((product, index) => (
              <Reveal key={product.id} delay={index * 70}>
                <ProductCard product={product} index={index} />
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={100}>
          <div className="mt-14 flex flex-col gap-5 border-t border-ink-950/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-xs leading-6 text-ink-950/45">
              Every style can be adapted for your fabric, wash, trim and fit
              preference. Product details shown here are illustrative editable
              defaults.
            </p>
            <Link
              to="/products"
              className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-950"
            >
              Explore the full range
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
