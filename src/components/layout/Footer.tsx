import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { Reveal } from "@/components/ui/Reveal";
import { useSiteContent } from "@/context/SiteContentContext";
import { isPlaceholder } from "@/lib/utils";

const collections = [
  { label: "Men's jeans", to: "/products?category=men" },
  { label: "Women's jeans", to: "/products?category=women" },
  { label: "Straight fit", to: "/products?fit=straight" },
  { label: "Slim fit", to: "/products?fit=slim" },
  { label: "Relaxed fit", to: "/products?fit=relaxed" },
  { label: "Wide-leg jeans", to: "/products?fit=wide-leg" },
  { label: "Custom denim", to: "/products?fit=custom" },
];

const company = [
  { label: "About us", to: "/about" },
  { label: "Manufacturing", to: "/manufacturing" },
  { label: "Production process", to: "/production-process" },
  { label: "Quality control", to: "/quality-control" },
  { label: "Gallery", to: "/gallery" },
  { label: "Bulk orders", to: "/bulk-orders" },
  { label: "Contact", to: "/contact" },
];

export function Footer() {
  const { content } = useSiteContent();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white">
      <div className="absolute inset-0 grain opacity-50" />

      <div className="container-wide relative">
        <Reveal>
          <div className="grid gap-8 border-b border-white/10 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-widest2 text-white/40">
                <span className="h-px w-8 bg-white/20" />
                Let's make something lasting
              </p>
              <h2 className="max-w-3xl font-display text-[clamp(2.6rem,7vw,6rem)] font-semibold uppercase leading-[0.9] tracking-[-0.03em]">
                Denim with
                <span className="font-serif font-normal italic text-copper-300">
                  {" "}
                  intent.
                </span>
              </h2>
            </div>
            <Link
              to="/bulk-orders"
              className="group inline-flex w-fit items-center gap-5 border border-white/20 px-7 py-5 text-[11px] uppercase tracking-[0.2em] transition hover:border-white hover:bg-white hover:text-ink-950"
            >
              Start a bulk enquiry
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs text-sm leading-6 text-white/45">
              {content.tagline}
            </p>
            <div className="mt-8 flex items-center gap-3">
              {!isPlaceholder(content.instagramUrl) && content.instagramUrl ? (
                <a
                  href={content.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/60 transition hover:border-white hover:text-white"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              ) : (
                <span
                  className="flex h-10 w-10 items-center justify-center border border-dashed border-white/15 text-white/25"
                  title="Add Instagram link in Admin → Site Content"
                >
                  <Instagram className="h-4 w-4" />
                </span>
              )}
              {!isPlaceholder(content.linkedinUrl) && content.linkedinUrl ? (
                <a
                  href={content.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/60 transition hover:border-white hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              ) : (
                <span
                  className="flex h-10 w-10 items-center justify-center border border-dashed border-white/15 text-white/25"
                  title="Add LinkedIn link in Admin → Site Content"
                >
                  <Linkedin className="h-4 w-4" />
                </span>
              )}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-[10px] font-medium uppercase tracking-widest2 text-white/35">
              Collections
            </h3>
            <ul className="space-y-3">
              {collections.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[13px] text-white/55 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-[10px] font-medium uppercase tracking-widest2 text-white/35">
              Company
            </h3>
            <ul className="space-y-3">
              {company.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[13px] text-white/55 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-[10px] font-medium uppercase tracking-widest2 text-white/35">
              Contact
            </h3>
            <ul className="space-y-4 text-[13px] text-white/55">
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/30" />
                {isPlaceholder(content.contactEmail) ? (
                  <PlaceholderText value={content.contactEmail} fallback="Add contact email" />
                ) : (
                  <a
                    href={`mailto:${content.contactEmail}`}
                    className="transition hover:text-white"
                  >
                    {content.contactEmail}
                  </a>
                )}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/30" />
                {isPlaceholder(content.contactPhone) ? (
                  <PlaceholderText value={content.contactPhone} fallback="Add phone number" />
                ) : (
                  <a
                    href={`tel:${content.contactPhone}`}
                    className="transition hover:text-white"
                  >
                    {content.contactPhone}
                  </a>
                )}
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/30" />
                <PlaceholderText
                  value={content.contactAddress}
                  fallback="Add factory address"
                />
              </li>
            </ul>
            <p className="mt-5 text-[9px] uppercase leading-4 tracking-[0.16em] text-white/25">
              Contact details are placeholders until added in the admin
              dashboard.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-[9px] uppercase tracking-[0.18em] text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {content.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/admin" className="transition hover:text-white/70">
              Admin dashboard
            </Link>
            <span>Denim. Crafted. Redefined.</span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden pb-2"
        >
          <p className="translate-y-[18%] whitespace-nowrap text-center font-display text-[16.5vw] font-semibold uppercase leading-none tracking-[-0.06em] text-white/[0.035]">
            Mercury
          </p>
        </div>
      </div>
    </footer>
  );
}
