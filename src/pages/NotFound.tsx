import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-ink-950 pt-24 text-white">
      <div className="absolute inset-0 grain opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(69,119,166,0.2),transparent_55%)]" />
      <div className="container-wide relative py-20">
        <p className="font-serif text-[clamp(8rem,25vw,22rem)] italic leading-none text-white/[0.06]">
          404
        </p>
        <div className="-mt-8 max-w-2xl sm:-mt-16">
          <p className="eyebrow text-white/40">Page not found</p>
          <h1 className="mt-6 font-display text-[clamp(2.8rem,6vw,5.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.03em]">
            This seam leads
            <span className="font-serif font-normal normal-case italic text-copper-300">
              {" "}
              nowhere.
            </span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/50">
            The page may have moved or the address may be incorrect. Head back
            to the collection or start a conversation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn-light">
              <ArrowLeft />
              Back home
            </Link>
            <Link to="/products" className="btn-outline-light border-white/20">
              View products
              <ArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
