import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  Loader2,
  Pencil,
  Plus,
  Power,
  Search,
  Trash2,
} from "lucide-react";
import {
  AdminEmptyState,
  AdminLinkButton,
  AdminPageHeader,
} from "@/components/admin/AdminUI";
import { SmartImage } from "@/components/ui/SmartImage";
import { useProducts } from "@/hooks/useProducts";
import { deleteProduct, saveProduct } from "@/lib/api";
import { categoryLabel, cn, fitLabel } from "@/lib/utils";
import type { Product, ProductInput } from "@/lib/types";

function toInput(product: Product): ProductInput {
  return {
    name: product.name,
    slug: product.slug,
    category: product.category,
    fits: product.fits,
    description: product.description,
    details: product.details,
    image: product.image,
    gallery: product.gallery,
    published: product.published,
    featured: product.featured,
    sortOrder: product.sortOrder,
  };
}

export function AdminProducts() {
  const { products, loading, error, refresh } = useProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesQuery =
        !normalized ||
        product.name.toLowerCase().includes(normalized) ||
        product.slug.toLowerCase().includes(normalized);
      const matchesCategory =
        category === "all" || product.category === category;
      const matchesStatus =
        status === "all" ||
        (status === "published" ? product.published : !product.published);
      return matchesQuery && matchesCategory && matchesStatus;
    });
  }, [products, query, category, status]);

  const handleTogglePublished = async (product: Product) => {
    setBusyId(product.id);
    setActionError(null);
    try {
      await saveProduct(
        { ...toInput(product), published: !product.published },
        product.id,
      );
      await refresh();
    } catch (toggleError) {
      setActionError(
        toggleError instanceof Error
          ? toggleError.message
          : "Could not update the product.",
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (product: Product) => {
    const confirmed = window.confirm(
      `Delete “${product.name}”? This cannot be undone.`,
    );
    if (!confirmed) return;
    setBusyId(product.id);
    setActionError(null);
    try {
      await deleteProduct(product.id);
      await refresh();
    } catch (deleteError) {
      setActionError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete the product.",
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <AdminPageHeader
        eyebrow="Catalogue"
        title="Products"
        description="Create, edit, publish and organise the denim styles shown on the website."
        action={<AdminLinkButton to="/admin/products/new">Add product</AdminLinkButton>}
      />

      <div className="admin-card mb-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-950/30" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products"
              className="admin-input pl-9"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="admin-input w-auto min-w-[140px] py-2 text-[11px]"
            >
              <option value="all">All categories</option>
              <option value="men">Men&apos;s</option>
              <option value="women">Women&apos;s</option>
              <option value="unisex">Unisex</option>
            </select>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="admin-input w-auto min-w-[130px] py-2 text-[11px]"
            >
              <option value="all">All statuses</option>
              <option value="published">Published</option>
              <option value="draft">Drafts</option>
            </select>
            <span className="flex items-center px-2 text-[9px] uppercase tracking-[0.14em] text-ink-950/35">
              {filtered.length} items
            </span>
          </div>
        </div>
      </div>

      {(error || actionError) && (
        <div className="mb-5 border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700">
          {actionError ?? error}
        </div>
      )}

      {loading ? (
        <div className="admin-card space-y-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="h-16 animate-pulse bg-ink-950/[0.04]" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <AdminEmptyState
          title="No products found"
          description="Try clearing the filters, or add a new denim style to get started. Drafts are only visible in the admin dashboard."
          action={
            <Link to="/admin/products/new" className="btn-dark">
              Add product
              <Plus className="h-4 w-4" />
            </Link>
          }
        />
      ) : (
        <div className="overflow-hidden border border-ink-950/10 bg-white">
          <div className="hidden grid-cols-[minmax(220px,1.4fr)_0.7fr_1fr_0.6fr_0.5fr_auto] gap-4 border-b border-ink-950/10 bg-[#f7f5f0] px-4 py-3 text-[8px] font-semibold uppercase tracking-[0.16em] text-ink-950/35 lg:grid">
            <span>Product</span>
            <span>Category</span>
            <span>Fits</span>
            <span>Status</span>
            <span>Featured</span>
            <span className="text-right">Actions</span>
          </div>

          <div className="divide-y divide-ink-950/[0.07]">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="grid gap-3 px-4 py-3.5 lg:grid-cols-[minmax(220px,1.4fr)_0.7fr_1fr_0.6fr_0.5fr_auto] lg:items-center lg:gap-4"
              >
                <div className="flex items-center gap-3">
                  <SmartImage
                    src={product.image}
                    alt={product.name}
                    className="h-14 w-11 shrink-0 object-cover"
                  />
                  <div className="min-w-0">
                    <Link
                      to={`/admin/products/${product.id}/edit`}
                      className="block truncate text-xs font-semibold text-ink-950/85 hover:text-ink-950"
                    >
                      {product.name}
                    </Link>
                    <p className="truncate text-[10px] text-ink-950/35">
                      /{product.slug}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-ink-950/55 lg:block">
                  <span className="text-ink-950/25 lg:hidden">Category:</span>
                  {categoryLabel(product.category)}
                </div>

                <div className="flex flex-wrap gap-1">
                  {product.fits.map((fit) => (
                    <span
                      key={fit}
                      className="border border-ink-950/10 px-1.5 py-0.5 text-[8px] uppercase tracking-[0.1em] text-ink-950/45"
                    >
                      {fitLabel(fit)}
                    </span>
                  ))}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => void handleTogglePublished(product)}
                    disabled={busyId === product.id}
                    className={cn(
                      "inline-flex items-center gap-1.5 border px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.1em] transition",
                      product.published
                        ? "border-emerald-600/20 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        : "border-ink-950/15 bg-[#f7f5f0] text-ink-950/45 hover:bg-white",
                    )}
                    title={
                      product.published ? "Click to unpublish" : "Click to publish"
                    }
                  >
                    {busyId === product.id ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Power className="h-3 w-3" />
                    )}
                    {product.published ? "Published" : "Draft"}
                  </button>
                </div>

                <div className="text-[10px] text-ink-950/45">
                  {product.featured ? "Yes" : "—"}
                </div>

                <div className="flex items-center gap-1.5 lg:justify-end">
                  <a
                    href={`/products/${product.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    title="View product"
                    className="flex h-8 w-8 items-center justify-center border border-ink-950/10 text-ink-950/40 transition hover:border-ink-950 hover:text-ink-950"
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    to={`/admin/products/${product.id}/edit`}
                    title="Edit product"
                    className="flex h-8 w-8 items-center justify-center border border-ink-950/10 text-ink-950/40 transition hover:border-ink-950 hover:text-ink-950"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => void handleDelete(product)}
                    disabled={busyId === product.id}
                    title="Delete product"
                    className="flex h-8 w-8 items-center justify-center border border-red-600/15 text-red-500/70 transition hover:border-red-600 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="mt-4 text-[9px] uppercase leading-5 tracking-[0.14em] text-ink-950/30">
        Published products appear on the public site immediately. Featured
        products are prioritised on the homepage.
      </p>
    </div>
  );
}
