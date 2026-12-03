import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { ProductCard } from "@/components/products/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { PageCTA } from "@/components/ui/PageCTA";
import { useProducts } from "@/hooks/useProducts";
import { getProductBySlug } from "@/lib/api";
import { Seo } from "@/lib/seo";
import {
  categoryLabel,
  cn,
  fitLabel,
  isPlaceholder,
} from "@/lib/utils";
import type { Product } from "@/lib/types";

export function ProductDetail() {
  const { slug = "" } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [notFound, setNotFound] = useState(false);
  const { products: allProducts } = useProducts({ publishedOnly: true });

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    setActiveImage(0);

    getProductBySlug(slug)
      .then((result) => {
        if (cancelled) return;
        if (!result || !result.published) {
          setNotFound(true);
          setProduct(null);
        } else {
          setProduct(result);
        }
      })
      .catch(() => {
        if (!cancelled) setNotFound(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const related = useMemo(
    () =>
      allProducts
        .filter((item) => item.slug !== slug)
        .slice(0, 3),
    [allProducts, slug],
  );

  const jsonLd = useMemo(() => {
    if (!product) return undefined;
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description,
      image: product.image,
      category: "Denim jeans",
      material: "Denim",
      brand: {
        "@type": "Brand",
        name: "Mercury Apparels",
      },
      manufacturer: {
        "@type": "Organization",
        name: "Mercury Apparels",
      },
    };
  }, [product]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f6f4ef] pt-40">
        <div className="container-wide grid gap-10 pb-24 lg:grid-cols-2">
          <div className="aspect-[4/5] animate-pulse bg-ink-950/[0.06]" />
          <div className="pt-6">
            <div className="h-3 w-24 animate-pulse bg-ink-950/[0.06]" />
            <div className="mt-5 h-12 w-2/3 animate-pulse bg-ink-950/[0.06]" />
            <div className="mt-6 h-20 w-full animate-pulse bg-ink-950/[0.04]" />
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f6f4ef] px-6 pt-24 text-center">
        <p className="font-serif text-7xl italic text-ink-950/15">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold uppercase tracking-tight">
          Style not found
        </h1>
        <p className="mt-3 max-w-sm text-sm text-ink-950/50">
          This product may have been unpublished or moved. Browse the collection
          to find another style.
        </p>
        <Link to="/products" className="btn-dark mt-8">
          Back to products
        </Link>
      </div>
    );
  }

  const images = [product.image, ...product.gallery].filter(
    (image, index, array) => image && array.indexOf(image) === index,
  );

  return (
    <>
      <Seo
        title={`${product.name} — ${categoryLabel(product.category)} denim`}
        description={product.description}
        image={product.image}
        type="product"
        jsonLd={jsonLd}
      />

      <section className="bg-[#f6f4ef] pb-20 pt-28 sm:pt-32">
        <div className="container-wide">
          <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-ink-950/40">
            <Link to="/products" className="transition hover:text-ink-950">
              Products
            </Link>
            <span className="h-px w-6 bg-ink-950/20" />
            <span className="text-ink-950/70">{product.name}</span>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="relative overflow-hidden bg-denim-900">
                  <SmartImage
                    src={images[activeImage]}
                    alt={`${product.name} — denim detail`}
                    loading="eager"
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <span className="absolute left-5 top-5 bg-white/90 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] backdrop-blur">
                    {categoryLabel(product.category)}
                  </span>
                </div>
              </Reveal>

              {images.length > 1 && (
                <div className="mt-3 flex gap-3 overflow-x-auto no-scrollbar">
                  {images.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      className={cn(
                        "w-20 shrink-0 overflow-hidden border-2 transition",
                        activeImage === index
                          ? "border-ink-950"
                          : "border-transparent opacity-60 hover:opacity-100",
                      )}
                      aria-label={`View image ${index + 1}`}
                    >
                      <SmartImage
                        src={image}
                        alt=""
                        className="aspect-[4/5] w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 lg:pt-4">
              <Reveal>
                <p className="text-[9px] uppercase tracking-[0.24em] text-ink-950/35">
                  Mercury Apparels · Denim
                </p>
                <h1 className="mt-4 font-display text-[clamp(2.4rem,4.5vw,4.2rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]">
                  {product.name}
                </h1>
                <div className="mt-5 flex flex-wrap gap-2">
                  {product.fits.map((fit) => (
                    <span
                      key={fit}
                      className="border border-ink-950/15 px-3 py-1.5 text-[8px] font-medium uppercase tracking-[0.16em] text-ink-950/60"
                    >
                      {fitLabel(fit)}
                    </span>
                  ))}
                  <span className="border border-ink-950/15 px-3 py-1.5 text-[8px] font-medium uppercase tracking-[0.16em] text-ink-950/60">
                    Bulk production
                  </span>
                </div>

                <p className="mt-7 text-sm leading-7 text-ink-950/60">
                  {product.description}
                </p>

                <div className="mt-8 border-y border-ink-950/10 py-6">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-ink-950/40">
                    Construction & finish
                  </p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {product.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-xs leading-5 text-ink-950/60"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-denim-700"
                          strokeWidth={1.6}
                        />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <p className="text-[9px] uppercase leading-5 tracking-[0.16em] text-ink-950/35">
                    Product details are illustrative defaults. Every style can be
                    adapted for your fabric, wash, trim and packaging.
                  </p>
                  <Link
                    to={`/bulk-orders?product=${encodeURIComponent(product.name)}`}
                    className="btn-dark mt-6 w-full"
                  >
                    Enquire about this style
                    <ArrowUpRight />
                  </Link>
                  <Link
                    to="/products"
                    className="mt-4 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-950/45 transition hover:text-ink-950"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    All products
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-20 lg:py-24">
          <div className="container-wide">
            <div className="flex items-end justify-between gap-6 border-b border-ink-950/10 pb-8">
              <div>
                <p className="eyebrow text-ink-950/40">More styles</p>
                <h2 className="mt-5 font-display text-[clamp(1.8rem,3.5vw,3rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  Continue the collection.
                </h2>
              </div>
              <Link
                to="/products"
                className="hidden items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] sm:inline-flex"
              >
                View all <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.id} delay={index * 70}>
                  <ProductCard product={item} index={index} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <PageCTA
        title="Make this style"
        accent="your own."
        description={`Use ${isPlaceholder(product.name) ? "this style" : product.name} as a starting point, or send a reference for a fully custom denim development.`}
        primaryLabel="Request bulk details"
      />
    </>
  );
}
