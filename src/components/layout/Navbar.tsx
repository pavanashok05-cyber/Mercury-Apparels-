import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useSiteContent } from "@/context/SiteContentContext";
import { navLinks } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { content } = useSiteContent();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            "overflow-hidden border-b border-white/10 bg-ink-950 text-white transition-all duration-500",
            scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100",
          )}
        >
          <div className="container-wide flex h-9 items-center justify-between">
            <p className="truncate text-[9px] uppercase tracking-[0.22em] text-white/55">
              {content.announcement}
            </p>
            <Link
              to="/bulk-orders"
              className="ml-6 hidden shrink-0 items-center gap-2 text-[9px] uppercase tracking-[0.22em] text-white/70 transition hover:text-white sm:flex"
            >
              Enquire now <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        <nav
          className={cn(
            "border-b transition-all duration-500",
            scrolled
              ? "border-white/10 bg-ink-950/90 backdrop-blur-xl"
              : "border-white/10 bg-transparent",
          )}
          aria-label="Main navigation"
        >
          <div className="container-wide flex h-[72px] items-center justify-between gap-6">
            <Logo light />

            <div className="hidden items-center gap-7 lg:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      "relative py-2 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors",
                      isActive ? "text-white" : "text-white/55 hover:text-white",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        className={cn(
                          "absolute -bottom-0.5 left-0 h-px bg-copper-400 transition-all duration-500",
                          isActive ? "w-full" : "w-0",
                        )}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/bulk-orders"
                className="hidden items-center gap-2 border border-white/25 px-5 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-ink-950 sm:inline-flex"
              >
                Bulk orders
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition hover:border-white/60 lg:hidden"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" strokeWidth={1.5} />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-ink-950 pt-28 text-white transition-all duration-500 lg:hidden",
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0",
        )}
        aria-hidden={!menuOpen}
      >
        <div className="absolute inset-0 grain opacity-40" />
        <div className="container-wide relative flex flex-1 flex-col overflow-y-auto pb-10">
          <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            <NavLink
              to="/"
              className="flex items-baseline justify-between py-4"
              onClick={() => setMenuOpen(false)}
            >
              <span className="flex items-baseline gap-3">
                <span className="font-serif text-xs italic text-white/30">01</span>
                <span className="font-display text-3xl font-medium uppercase tracking-tight">
                  Home
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/30" />
            </NavLink>
            {navLinks.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="flex items-baseline justify-between py-4"
                onClick={() => setMenuOpen(false)}
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-serif text-xs italic text-white/30">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <span className="font-display text-3xl font-medium uppercase tracking-tight">
                    {link.label}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-white/30" />
              </NavLink>
            ))}
          </div>

          <div className="mt-auto pt-10">
            <Link
              to="/bulk-orders"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-between bg-white px-6 py-5 text-ink-950"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Start a bulk enquiry
              </span>
              <ArrowUpRight className="h-5 w-5" />
            </Link>
            <div className="mt-7 flex flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-white/40">
              <Link to="/admin" onClick={() => setMenuOpen(false)}>
                Admin dashboard
              </Link>
              <a href={`mailto:${content.contactEmail}`}>
                {content.contactEmail.startsWith("[")
                  ? "Add contact email"
                  : content.contactEmail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
