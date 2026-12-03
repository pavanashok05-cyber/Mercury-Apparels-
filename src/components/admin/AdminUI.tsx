import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { EnquiryStatus } from "@/lib/types";

interface AdminPageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function AdminPageHeader({
  eyebrow,
  title,
  description,
  action,
}: AdminPageHeaderProps) {
  return (
    <div className="mb-7 flex flex-col gap-5 border-b border-ink-950/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <p className="text-[8px] font-semibold uppercase tracking-[0.22em] text-ink-950/30">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1.5 font-display text-2xl font-semibold uppercase tracking-[-0.01em] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-2xl text-xs leading-5 text-ink-950/45">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

const statusStyles: Record<EnquiryStatus, string> = {
  new: "border-blue-600/20 bg-blue-50 text-blue-700",
  "in-review": "border-amber-600/20 bg-amber-50 text-amber-700",
  quoted: "border-violet-600/20 bg-violet-50 text-violet-700",
  closed: "border-emerald-600/20 bg-emerald-50 text-emerald-700",
};

const statusLabels: Record<EnquiryStatus, string> = {
  new: "New",
  "in-review": "In review",
  quoted: "Quoted",
  closed: "Closed",
};

export function StatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span
      className={cn(
        "inline-flex border px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.12em]",
        statusStyles[status],
      )}
    >
      {statusLabels[status]}
    </span>
  );
}

export function statusLabel(status: EnquiryStatus) {
  return statusLabels[status];
}

interface AdminEmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function AdminEmptyState({
  title,
  description,
  action,
}: AdminEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-ink-950/15 bg-white px-6 py-16 text-center">
      <p className="font-serif text-3xl italic text-ink-950/25">{title}</p>
      <p className="mt-3 max-w-sm text-xs leading-5 text-ink-950/45">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function AdminLinkButton({
  to,
  children,
}: {
  to: string;
  children: ReactNode;
}) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 border border-ink-950 bg-ink-950 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-ink-950"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" />
    </Link>
  );
}
