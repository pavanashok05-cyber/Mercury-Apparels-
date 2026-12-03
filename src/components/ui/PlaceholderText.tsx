import { cn, displayValue, isPlaceholder } from "@/lib/utils";

interface PlaceholderTextProps {
  value: string;
  fallback?: string;
  className?: string;
  as?: "span" | "p" | "div";
  showHint?: boolean;
}

export function PlaceholderText({
  value,
  fallback = "Add in admin",
  className,
  as = "span",
  showHint = false,
}: PlaceholderTextProps) {
  const placeholder = isPlaceholder(value);
  const text = placeholder ? displayValue(value, fallback) : value;
  const cleaned = text.replace(/^\[|\]$/g, "");

  const Tag = as;

  return (
    <Tag
      className={cn(
        placeholder && "placeholder-text",
        className,
      )}
      title={placeholder ? "Editable placeholder — update in the admin dashboard" : undefined}
    >
      {cleaned}
      {placeholder && showHint && (
        <span className="ml-2 align-middle font-sans text-[8px] font-medium uppercase tracking-[0.2em] text-copper-500 no-underline">
          Editable
        </span>
      )}
    </Tag>
  );
}
