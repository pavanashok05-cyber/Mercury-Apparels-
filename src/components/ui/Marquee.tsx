import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
  light?: boolean;
}

export function Marquee({ items, className, light = false }: MarqueeProps) {
  const loop = [...items, ...items];
  return (
    <div
      className={cn(
        "relative flex overflow-hidden border-y py-3.5",
        light
          ? "border-white/10 bg-ink-950 text-white/50"
          : "border-ink-950/10 bg-white text-ink-950/55",
        className,
      )}
      aria-hidden="true"
    >
      <div className="flex min-w-max animate-marquee items-center [animation-play-state:running] hover:[animation-play-state:paused]">
        {loop.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center">
            <span className="px-6 font-sans text-[10px] font-medium uppercase tracking-widest2">
              {item}
            </span>
            <span className="h-1 w-1 rotate-45 bg-copper-500/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
