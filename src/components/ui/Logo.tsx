import { Link } from "react-router-dom";
import { useSiteContent } from "@/context/SiteContentContext";
import { cn, isPlaceholder } from "@/lib/utils";

interface LogoProps {
  light?: boolean;
  compact?: boolean;
  className?: string;
  to?: string;
}

export function Logo({
  light = false,
  compact = false,
  className,
  to = "/",
}: LogoProps) {
  const { content } = useSiteContent();
  const customLogo = content.logoUrl && !isPlaceholder(content.logoUrl);
  const brandName = content.brandName || "MERCURY APPARELS";
  const [firstWord, ...rest] = brandName.split(" ");
  const secondWord = rest.join(" ");

  return (
    <Link
      to={to}
      aria-label={`${brandName} — home`}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      {customLogo ? (
        <img
          src={content.logoUrl}
          alt={brandName}
          className="h-9 w-auto max-w-[170px] object-contain"
        />
      ) : (
        <>
          <svg
            viewBox="0 0 44 44"
            aria-hidden="true"
            className={cn(
              "h-9 w-9 shrink-0 transition-transform duration-500 group-hover:rotate-90",
              light ? "text-white" : "text-ink-950",
            )}
          >
            <rect
              x="1"
              y="1"
              width="42"
              height="42"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M11 30V14l11 10 11-10v16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <circle cx="22" cy="34" r="1.15" fill="currentColor" />
          </svg>
          {!compact && (
            <span className="flex flex-col leading-none">
              <span
                className={cn(
                  "font-display text-[13px] font-semibold uppercase tracking-[0.26em]",
                  light ? "text-white" : "text-ink-950",
                )}
              >
                {firstWord}
              </span>
              <span
                className={cn(
                  "mt-1 font-sans text-[9px] uppercase tracking-[0.36em]",
                  light ? "text-white/50" : "text-ink-950/50",
                )}
              >
                {secondWord || "Apparels"}
              </span>
            </span>
          )}
        </>
      )}
    </Link>
  );
}
