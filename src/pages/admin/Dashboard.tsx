import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  FileText,
  Inbox,
  Package,
  PackageCheck,
  Plus,
  Sparkles,
} from "lucide-react";
import { AdminLinkButton, AdminPageHeader, StatusBadge } from "@/components/admin/AdminUI";
import { SmartImage } from "@/components/ui/SmartImage";
import { getEnquiries, getProducts } from "@/lib/api";
import { useSiteContent } from "@/context/SiteContentContext";
import { isPlaceholder } from "@/lib/utils";
import type { Enquiry, Product } from "@/lib/types";

function countPlaceholders(value: unknown): number {
  if (typeof value === "string") return isPlaceholder(value) ? 1 : 0;
  if (Array.isArray(value)) {
    return value.reduce<number>((total, item) => total + countPlaceholders(item), 0);
  }
  if (value && typeof value === "object") {
    return Object.values(value as Record<string, unknown>).reduce<number>(
      (total, item) => total + countPlaceholders(item),
      0,
    );
  }
  return 0;
}

export function Dashboard() {
  const { content } = useSiteContent();
  const [products, setProducts] = useState<Product[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    Promise.all([getProducts(), getEnquiries()])
      .then(([productData, enquiryData]) => {
        if (cancelled) return;
        setProducts(productData);
        setEnquiries(enquiryData);
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const published = products.filter((product) => product.published).length;
  const featured = products.filter((product) => product.featured).length;
  const newEnquiries = enquiries.filter((enquiry) => enquiry.status === "new").length;
  const placeholders = countPlaceholders(content);
  const recentEnquiries = enquiries.slice(0, 4);
  const recentProducts = products.slice(0, 4);

  const stats = [
    {
      label: "Total products",
      value: products.length,
      note: `${published} published`,
      icon: Package,
      to: "/admin/products",
    },
    {
      label: "Featured styles",
      value: featured,
      note: "Shown on homepage",
      icon: Sparkles,
      to: "/admin/products",
    },
    {
      label: "New enquiries",
      value: newEnquiries,
      note: `${enquiries.length} total enquiries`,
      icon: Inbox,
      to: "/admin/enquiries",
    },
    {
      label: "Content to review",
      value: placeholders,
      note: "Placeholder fields",
      icon: FileText,
      to: "/admin/content",
    },
  ];

  return (
    <div>
      <AdminPageHeader
        eyebrow="Control room"
        title="Dashboard"
        description="A quick view of the catalogue, incoming enquiries and the content that still needs attention."
        action={<AdminLinkButton to="/admin/products/new">Add product</AdminLinkButton>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              to={stat.to}
              className="group admin-card transition hover:border-ink-950/30"
            >
              <div className="flex items-start justify-between">
                <Icon className="h-5 w-5 text-ink-950/30" strokeWidth={1.4} />
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-950/20 transition group-hover:text-ink-950" />
              </div>
              <p className="mt-7 font-display text-4xl font-semibold tracking-[-0.03em]">
                {loading ? "—" : String(stat.value).padStart(2, "0")}
              </p>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink-950/50">
                {stat.label}
              </p>
              <p className="mt-1 text-[9px] text-ink-950/35">{stat.note}</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <div className="admin-card">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-[8px] uppercase tracking-[0.2em] text-ink-950/30">
                Latest
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold uppercase tracking-[0.04em]">
                Recent enquiries
              </h3>
            </div>
            <Link
              to="/admin/enquiries"
              className="text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-950/40 transition hover:text-ink-950"
            >
              View all
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-14 animate-pulse bg-ink-950/[0.04]" />
              ))}
            </div>
          ) : recentEnquiries.length === 0 ? (
            <div className="flex min-h-[180px] flex-col items-center justify-center border border-dashed border-ink-950/10 p-6 text-center">
              <Inbox className="h-5 w-5 text-ink-950/20" />
              <p className="mt-3 text-xs text-ink-950/45">
                No enquiries yet. Enquiries submitted through the website will
                appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-ink-950/[0.07]">
              {recentEnquiries.map((enquiry) => (
                <Link
                  key={enquiry.id}
                  to="/admin/enquiries"
                  className="group flex items-center gap-4 py-3.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink-950/10 bg-[#f7f5f0] text-[10px] font-semibold text-ink-950/50">
                    {enquiry.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-ink-950/80 group-hover:text-ink-950">
                      {enquiry.company || enquiry.name}
                    </p>
                    <p className="truncate text-[10px] text-ink-950/35">
                      {enquiry.productType} · {enquiry.quantity} ·{" "}
                      {enquiry.country}
                    </p>
                  </div>
                  <StatusBadge status={enquiry.status} />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="admin-card">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-[8px] uppercase tracking-[0.2em] text-ink-950/30">
                Catalogue
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold uppercase tracking-[0.04em]">
                Recent products
              </h3>
            </div>
            <Link
              to="/admin/products"
              className="text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-950/40 transition hover:text-ink-950"
            >
              Manage
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-14 animate-pulse bg-ink-950/[0.04]" />
              ))}
            </div>
          ) : recentProducts.length === 0 ? (
            <div className="flex min-h-[180px] flex-col items-center justify-center border border-dashed border-ink-950/10 p-6 text-center">
              <Package className="h-5 w-5 text-ink-950/20" />
              <p className="mt-3 text-xs text-ink-950/45">
                Add your first product to populate the catalogue.
              </p>
              <Link
                to="/admin/products/new"
                className="mt-4 text-[9px] font-semibold uppercase tracking-[0.14em] text-denim-700 underline underline-offset-4"
              >
                Add product
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/admin/products/${product.id}/edit`}
                  className="group flex items-center gap-3"
                >
                  <SmartImage
                    src={product.image}
                    alt={product.name}
                    className="h-12 w-10 shrink-0 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-ink-950/80 group-hover:text-ink-950">
                      {product.name}
                    </p>
                    <p className="text-[10px] capitalize text-ink-950/35">
                      {product.category} · {product.fits.join(", ")}
                    </p>
                  </div>
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      product.published ? "bg-emerald-500" : "bg-ink-950/20"
                    }`}
                    title={product.published ? "Published" : "Draft"}
                  />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "Add a product",
            copy: "Create a new denim style with images and fit tags.",
            to: "/admin/products/new",
            icon: Plus,
          },
          {
            title: "Edit homepage",
            copy: "Update hero content, imagery and contact details.",
            to: "/admin/content",
            icon: FileText,
          },
          {
            title: "Review enquiries",
            copy: "Track and update the status of bulk enquiries.",
            to: "/admin/enquiries",
            icon: PackageCheck,
          },
        ].map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.title}
              to={action.to}
              className="group flex items-start gap-4 border border-ink-950/10 bg-white p-5 transition hover:border-ink-950/25"
            >
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-ink-950/30" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-950/70">
                  {action.title}
                </p>
                <p className="mt-1 text-[10px] leading-5 text-ink-950/40">
                  {action.copy}
                </p>
              </div>
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-ink-950/20 transition group-hover:text-ink-950" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
