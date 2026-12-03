import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { categoryLabel, cn, fitLabel } from "@/lib/utils";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  index?: number;
  className?: string;
}

export function ProductCard({ product, index = 0, className }: ProductCardProps) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className={cn("group block", className)}
    >
      <div className="relative overflow-hidden bg-denim-900">
        <SmartImage
          src={product.image}
          alt={product.name}
          className="aspect-[3/4] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.045]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="absolute left-0 top-0 flex flex-col gap-px">
          <span className="bg-white/90 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-ink-950 backdrop-blur">
            {categoryLabel(product.category)}
          </span>
          {product.fits[0] && (
            <span className="bg-ink-950/60 px-3 py-1.5 text-[8px] uppercase tracking-[0.18em] text-white/80 backdrop-blur">
              {fitLabel(product.fits[0])}
            </span>
          )}
        </div>

        <span className="absolute right-4 top-4 font-serif text-sm italic text-white/60">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-5">
          <span className="translate-y-2 text-[9px] uppercase tracking-[0.22em] text-white/0 transition-all duration-500 group-hover:translate-y-0 group-hover:text-white/85">
            View style
          </span>
          <span className="flex h-9 w-9 items-center justify-center border border-white/30 text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-ink-950">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      <div className="flex items-start justify-between gap-4 border-b border-ink-950/10 py-4">
        <div>
          <h3 className="font-display text-base font-semibold uppercase tracking-[0.02em] text-ink-950 transition-colors group-hover:text-denim-700">
            {product.name}
          </h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-ink-950/40">
            {product.fits.map((fit) => fitLabel(fit)).join(" · ")}
          </p>
        </div>
        <span className="mt-1 font-serif text-xs italic text-ink-950/30">
          {categoryLabel(product.category)}
        </span>
      </div>
    </Link>
  );
}
