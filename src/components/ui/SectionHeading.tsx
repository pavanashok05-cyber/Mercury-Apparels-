import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-4xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-5 flex items-center gap-3 text-[10px] font-medium uppercase tracking-widest2",
            align === "center" && "justify-center",
            light ? "text-white/50" : "text-ink-950/50",
          )}
        >
          <span
            className={cn(
              "h-px w-8",
              light ? "bg-white/30" : "bg-ink-950/30",
            )}
          />
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          "font-display text-balance text-[clamp(2rem,4.8vw,4.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.02em]",
          light ? "text-white" : "text-ink-950",
        )}
      >
        {title}
      </h2>
      {description && (
        <div
          className={cn(
            "mt-6 max-w-2xl text-[15px] leading-7",
            align === "center" && "mx-auto",
            light ? "text-white/60" : "text-ink-950/60",
          )}
        >
          {description}
        </div>
      )}
    </div>
  );
}
