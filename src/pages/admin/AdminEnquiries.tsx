import { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  Download,
  Inbox,
  Loader2,
  Mail,
  Phone,
  Search,
  Trash2,
} from "lucide-react";
import {
  AdminEmptyState,
  AdminPageHeader,
  StatusBadge,
} from "@/components/admin/AdminUI";
import {
  deleteEnquiry,
  getEnquiries,
  updateEnquiryStatus,
} from "@/lib/api";
import { cn, formatDate } from "@/lib/utils";
import type { Enquiry, EnquiryStatus } from "@/lib/types";

const statuses: EnquiryStatus[] = ["new", "in-review", "quoted", "closed"];

function csvEscape(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

export function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | EnquiryStatus>("all");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setEnquiries(await getEnquiries());
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Could not load enquiries.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return enquiries.filter((enquiry) => {
      const matchesStatus = filter === "all" || enquiry.status === filter;
      const matchesQuery =
        !normalized ||
        enquiry.name.toLowerCase().includes(normalized) ||
        enquiry.company.toLowerCase().includes(normalized) ||
        enquiry.email.toLowerCase().includes(normalized) ||
        enquiry.country.toLowerCase().includes(normalized) ||
        enquiry.productType.toLowerCase().includes(normalized);
      return matchesStatus && matchesQuery;
    });
  }, [enquiries, filter, query]);

  const counts = useMemo(
    () => ({
      all: enquiries.length,
      new: enquiries.filter((enquiry) => enquiry.status === "new").length,
      "in-review": enquiries.filter((enquiry) => enquiry.status === "in-review")
        .length,
      quoted: enquiries.filter((enquiry) => enquiry.status === "quoted").length,
      closed: enquiries.filter((enquiry) => enquiry.status === "closed").length,
    }),
    [enquiries],
  );

  const handleStatus = async (id: string, status: EnquiryStatus) => {
    setBusyId(id);
    setError(null);
    try {
      await updateEnquiryStatus(id, status);
      setEnquiries((current) =>
        current.map((enquiry) =>
          enquiry.id === id ? { ...enquiry, status } : enquiry,
        ),
      );
    } catch (statusError) {
      setError(
        statusError instanceof Error
          ? statusError.message
          : "Could not update the enquiry.",
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (enquiry: Enquiry) => {
    if (
      !window.confirm(
        `Delete the enquiry from ${enquiry.name} at ${enquiry.company}? This cannot be undone.`,
      )
    ) {
      return;
    }
    setBusyId(enquiry.id);
    setError(null);
    try {
      await deleteEnquiry(enquiry.id);
      setEnquiries((current) =>
        current.filter((item) => item.id !== enquiry.id),
      );
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete the enquiry.",
      );
    } finally {
      setBusyId(null);
    }
  };

  const exportCsv = () => {
    const header = [
      "Created",
      "Status",
      "Name",
      "Company",
      "Email",
      "Phone",
      "Country",
      "Product type",
      "Quantity",
      "Timeline",
      "Message",
    ];
    const rows = filtered.map((enquiry) => [
      new Date(enquiry.createdAt).toISOString(),
      enquiry.status,
      enquiry.name,
      enquiry.company,
      enquiry.email,
      enquiry.phone,
      enquiry.country,
      enquiry.productType,
      enquiry.quantity,
      enquiry.timeline,
      enquiry.message,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => csvEscape(String(cell))).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mercury-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <AdminPageHeader
        eyebrow="Sales pipeline"
        title="Enquiries"
        description="Every bulk order and contact enquiry submitted through the website. Update the status as you work through the pipeline."
        action={
          <button
            type="button"
            onClick={exportCsv}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-2 border border-ink-950/15 bg-white px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-950/55 transition hover:border-ink-950 hover:text-ink-950 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        }
      />

      <div className="admin-card mb-5">
        <div className="flex flex-col gap-4">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-950/30" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, company, country..."
              className="admin-input pl-9"
            />
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {(["all", ...statuses] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                className={cn(
                  "shrink-0 border px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] transition",
                  filter === status
                    ? "border-ink-950 bg-ink-950 text-white"
                    : "border-ink-950/10 bg-white text-ink-950/45 hover:border-ink-950/30",
                )}
              >
                {status === "all" ? "All" : status.replace("-", " ")}
                <span className="ml-1.5 opacity-50">{counts[status]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-5 border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-20 animate-pulse bg-white" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <AdminEmptyState
          title="No enquiries here"
          description={
            enquiries.length === 0
              ? "Bulk order and contact enquiries submitted through the website will appear here. Try the form on the public site to test the flow."
              : "No enquiries match this filter. Try another status or clear the search."
          }
          action={
            <a
              href="/bulk-orders"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-ink-950 bg-ink-950 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-ink-950"
            >
              <Inbox className="h-3.5 w-3.5" />
              Open enquiry form
            </a>
          }
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((enquiry) => {
            const isOpen = expanded === enquiry.id;
            return (
              <div
                key={enquiry.id}
                className="overflow-hidden border border-ink-950/10 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : enquiry.id)}
                  className="grid w-full gap-3 px-4 py-4 text-left sm:grid-cols-[1.4fr_1fr_0.7fr_auto_auto] sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink-950/10 bg-[#f7f5f0] text-[10px] font-semibold text-ink-950/45">
                      {enquiry.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-ink-950/85">
                        {enquiry.name}
                      </p>
                      <p className="truncate text-[10px] text-ink-950/40">
                        {enquiry.company} · {enquiry.country}
                      </p>
                    </div>
                  </div>
                  <div className="text-[10px] text-ink-950/50">
                    <span className="text-ink-950/25 sm:hidden">Product: </span>
                    {enquiry.productType}
                  </div>
                  <div className="text-[10px] text-ink-950/50">
                    <span className="text-ink-950/25 sm:hidden">Qty: </span>
                    {enquiry.quantity}
                  </div>
                  <StatusBadge status={enquiry.status} />
                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <span className="text-[9px] text-ink-950/30">
                      {formatDate(enquiry.createdAt)}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-ink-950/30 transition-transform",
                        isOpen && "rotate-180",
                      )}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-ink-950/[0.07] bg-[#fbfaf7] px-4 py-5">
                    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                      <div>
                        <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-ink-950/30">
                          Message
                        </p>
                        <p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-ink-950/60">
                          {enquiry.message || "No project notes were provided."}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <a
                            href={`mailto:${enquiry.email}`}
                            className="inline-flex items-center gap-2 border border-ink-950/10 bg-white px-3 py-2 text-[9px] uppercase tracking-[0.12em] text-ink-950/55 transition hover:border-ink-950 hover:text-ink-950"
                          >
                            <Mail className="h-3 w-3" />
                            {enquiry.email}
                          </a>
                          {enquiry.phone && (
                            <a
                              href={`tel:${enquiry.phone}`}
                              className="inline-flex items-center gap-2 border border-ink-950/10 bg-white px-3 py-2 text-[9px] uppercase tracking-[0.12em] text-ink-950/55 transition hover:border-ink-950 hover:text-ink-950"
                            >
                              <Phone className="h-3 w-3" />
                              {enquiry.phone}
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="admin-label">Status</label>
                          <div className="flex items-center gap-2">
                            <select
                              value={enquiry.status}
                              onChange={(event) =>
                                void handleStatus(
                                  enquiry.id,
                                  event.target.value as EnquiryStatus,
                                )
                              }
                              disabled={busyId === enquiry.id}
                              className="admin-input py-2 text-[11px]"
                            >
                              {statuses.map((status) => (
                                <option key={status} value={status}>
                                  {status.replace("-", " ")}
                                </option>
                              ))}
                            </select>
                            {busyId === enquiry.id && (
                              <Loader2 className="h-4 w-4 animate-spin text-ink-950/30" />
                            )}
                          </div>
                        </div>
                        <div className="text-[10px] leading-5 text-ink-950/40">
                          <p>
                            Timeline:{" "}
                            <span className="text-ink-950/60">
                              {enquiry.timeline}
                            </span>
                          </p>
                          <p>
                            Reference:{" "}
                            <span className="text-ink-950/60">
                              MA-{enquiry.id.slice(0, 8).toUpperCase()}
                            </span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDelete(enquiry)}
                          disabled={busyId === enquiry.id}
                          className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-red-500/70 transition hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
