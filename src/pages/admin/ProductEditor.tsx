import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ImagePlus,
  Loader2,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { SmartImage } from "@/components/ui/SmartImage";
import {
  deleteProduct,
  getProducts,
  saveProduct,
  uploadImage,
} from "@/lib/api";
import { fitLabel, slugify } from "@/lib/utils";
import type { ProductFit, ProductInput } from "@/lib/types";

const fitOptions: ProductFit[] = [
  "straight",
  "slim",
  "relaxed",
  "baggy",
  "wide-leg",
  "custom",
];

const emptyForm: ProductInput = {
  name: "",
  slug: "",
  category: "unisex",
  fits: [],
  description: "",
  details: [],
  image: "",
  gallery: [],
  published: true,
  featured: false,
  sortOrder: 0,
};

export function ProductEditor() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<ProductInput>(emptyForm);
  const [detailsText, setDetailsText] = useState("");
  const [slugEdited, setSlugEdited] = useState(isEditing);
  const [galleryInput, setGalleryInput] = useState("");
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setForm(emptyForm);
      setDetailsText("");
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    getProducts()
      .then((products) => {
        if (cancelled) return;
        const product = products.find((item) => item.id === id);
        if (!product) {
          setLoadError("Product not found.");
          return;
        }
        const { createdAt, updatedAt, id: productId, ...input } = product;
        void createdAt;
        void updatedAt;
        void productId;
        setForm(input);
        setDetailsText(product.details.join("\n"));
        setSlugEdited(true);
      })
      .catch((loadFailure) => {
        if (!cancelled) {
          setLoadError(
            loadFailure instanceof Error
              ? loadFailure.message
              : "Could not load this product.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const update = <Key extends keyof ProductInput>(
    key: Key,
    value: ProductInput[Key],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
    setError(null);
  };

  const handleNameChange = (value: string) => {
    setForm((current) => ({
      ...current,
      name: value,
      slug: slugEdited ? current.slug : slugify(value),
    }));
    setError(null);
  };

  const toggleFit = (fit: ProductFit) => {
    setForm((current) => ({
      ...current,
      fits: current.fits.includes(fit)
        ? current.fits.filter((item) => item !== fit)
        : [...current.fits, fit],
    }));
  };

  const addGalleryImage = (url: string) => {
    if (!url.trim()) return;
    setForm((current) => ({
      ...current,
      gallery: [...current.gallery, url.trim()],
    }));
  };

  const handleGalleryFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingGallery(true);
    setError(null);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        urls.push(await uploadImage(file));
      }
      setForm((current) => ({
        ...current,
        gallery: [...current.gallery, ...urls],
      }));
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Could not upload the gallery images.",
      );
    } finally {
      setUploadingGallery(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError("Please add a product name.");
      return;
    }
    if (!form.slug.trim()) {
      setError("Please add a URL slug.");
      return;
    }
    if (!form.description.trim()) {
      setError("Please add a product description.");
      return;
    }
    if (form.fits.length === 0) {
      setError("Select at least one fit.");
      return;
    }
    if (!form.image.trim()) {
      setError("Please add a main product image.");
      return;
    }

    setSaving(true);
    try {
      const products = await getProducts();
      const duplicate = products.find(
        (product) =>
          product.slug === form.slug.trim() && product.id !== id,
      );
      if (duplicate) {
        setError("That slug is already used by another product.");
        setSaving(false);
        return;
      }

      await saveProduct(
        {
          ...form,
          name: form.name.trim(),
          slug: slugify(form.slug),
          description: form.description.trim(),
          details: detailsText
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean),
        },
        id,
      );
      navigate("/admin/products");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save the product.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    if (!window.confirm("Delete this product? This cannot be undone.")) return;
    setSaving(true);
    try {
      await deleteProduct(id);
      navigate("/admin/products");
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete this product.",
      );
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-ink-950/30" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div>
        <AdminPageHeader title="Product not found" />
        <Link to="/admin/products" className="btn-dark">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <form id="product-form" onSubmit={handleSubmit}>
      <AdminPageHeader
        eyebrow={isEditing ? "Edit product" : "New product"}
        title={isEditing ? form.name || "Edit product" : "Add a product"}
        description="Products can be saved as a draft or published to the live site. Gallery images are optional."
        action={
          <div className="flex items-center gap-2">
            <Link
              to="/admin/products"
              className="inline-flex items-center gap-2 border border-ink-950/15 bg-white px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-950/55 transition hover:border-ink-950 hover:text-ink-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 border border-ink-950 bg-ink-950 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-ink-950 disabled:cursor-wait disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              Save product
            </button>
          </div>
        }
      />

      {error && (
        <div className="mb-5 border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <div className="space-y-5">
          <div className="admin-card">
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.06em]">
              Product information
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="admin-label">Product name *</label>
                <input
                  value={form.name}
                  onChange={(event) => handleNameChange(event.target.value)}
                  className="admin-input"
                  placeholder="e.g. The Indigo Straight"
                />
              </div>
              <div>
                <label className="admin-label">URL slug *</label>
                <input
                  value={form.slug}
                  onChange={(event) => {
                    setSlugEdited(true);
                    update("slug", event.target.value);
                  }}
                  className="admin-input"
                  placeholder="indigo-straight"
                />
                <p className="mt-1 text-[9px] text-ink-950/30">
                  /products/{slugify(form.slug) || "your-slug"}
                </p>
              </div>
              <div>
                <label className="admin-label">Category</label>
                <select
                  value={form.category}
                  onChange={(event) =>
                    update(
                      "category",
                      event.target.value as ProductInput["category"],
                    )
                  }
                  className="admin-input"
                >
                  <option value="men">Men&apos;s</option>
                  <option value="women">Women&apos;s</option>
                  <option value="unisex">Unisex</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="admin-label">Fits *</label>
              <div className="flex flex-wrap gap-2">
                {fitOptions.map((fit) => {
                  const active = form.fits.includes(fit);
                  return (
                    <button
                      key={fit}
                      type="button"
                      onClick={() => toggleFit(fit)}
                      className={`border px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.12em] transition ${
                        active
                          ? "border-ink-950 bg-ink-950 text-white"
                          : "border-ink-950/15 bg-white text-ink-950/50 hover:border-ink-950/40"
                      }`}
                    >
                      {fitLabel(fit)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <label className="admin-label">Description *</label>
              <textarea
                value={form.description}
                onChange={(event) => update("description", event.target.value)}
                className="admin-input min-h-[110px] resize-y"
                placeholder="Describe the fit, fabrication and character of the style."
              />
            </div>

            <div className="mt-4">
              <label className="admin-label">Construction details</label>
              <textarea
                value={detailsText}
                onChange={(event) => setDetailsText(event.target.value)}
                className="admin-input min-h-[100px] resize-y"
                placeholder={"Mid rise\nStraight leg\nFive-pocket construction"}
              />
              <p className="mt-1 text-[9px] text-ink-950/30">
                One detail per line. These appear as a checklist on the product
                page.
              </p>
            </div>
          </div>

          <div className="admin-card">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.06em]">
                  Gallery
                </h3>
                <p className="mt-1 text-[10px] text-ink-950/40">
                  Optional additional product images.
                </p>
              </div>
              <span className="text-[9px] uppercase tracking-[0.14em] text-ink-950/30">
                {form.gallery.length} images
              </span>
            </div>

            {form.gallery.length > 0 && (
              <div className="mb-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {form.gallery.map((image, index) => (
                  <div key={`${image}-${index}`} className="group relative">
                    <SmartImage
                      src={image}
                      alt=""
                      className="aspect-[4/5] w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        update(
                          "gallery",
                          form.gallery.filter((_, itemIndex) => itemIndex !== index),
                        )
                      }
                      className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center bg-ink-950/70 text-white opacity-0 transition group-hover:opacity-100"
                      aria-label="Remove image"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingGallery}
                className="inline-flex items-center justify-center gap-2 border border-dashed border-ink-950/25 px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-950/50 transition hover:border-ink-950 hover:text-ink-950"
              >
                {uploadingGallery ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <ImagePlus className="h-3.5 w-3.5" />
                )}
                Upload images
              </button>
              <div className="flex flex-1 gap-2">
                <input
                  value={galleryInput}
                  onChange={(event) => setGalleryInput(event.target.value)}
                  placeholder="Paste an image URL"
                  className="admin-input py-2 text-[11px]"
                />
                <button
                  type="button"
                  onClick={() => {
                    addGalleryImage(galleryInput);
                    setGalleryInput("");
                  }}
                  className="flex h-[38px] w-10 shrink-0 items-center justify-center border border-ink-950/15 text-ink-950/50 transition hover:border-ink-950 hover:text-ink-950"
                  aria-label="Add image URL"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(event) => void handleGalleryFiles(event.target.files)}
            />
          </div>
        </div>

        <div className="space-y-5">
          <div className="admin-card">
            <ImageUploader
              value={form.image}
              onChange={(value) => update("image", value)}
              label="Main product image"
              aspect="portrait"
            />
          </div>

          <div className="admin-card">
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.06em]">
              Publishing
            </h3>
            <div className="space-y-3">
              <label className="flex cursor-pointer items-center justify-between gap-4 border border-ink-950/10 px-3.5 py-3">
                <span>
                  <span className="block text-[11px] font-medium text-ink-950/75">
                    Published
                  </span>
                  <span className="mt-0.5 block text-[9px] text-ink-950/35">
                    Visible on the public website
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(event) => update("published", event.target.checked)}
                  className="h-4 w-4 accent-ink-950"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between gap-4 border border-ink-950/10 px-3.5 py-3">
                <span>
                  <span className="block text-[11px] font-medium text-ink-950/75">
                    Featured
                  </span>
                  <span className="mt-0.5 block text-[9px] text-ink-950/35">
                    Prioritised on the homepage
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(event) => update("featured", event.target.checked)}
                  className="h-4 w-4 accent-ink-950"
                />
              </label>
              <div>
                <label className="admin-label">Sort order</label>
                <input
                  type="number"
                  value={form.sortOrder}
                  onChange={(event) =>
                    update("sortOrder", Number(event.target.value) || 0)
                  }
                  className="admin-input"
                />
                <p className="mt-1 text-[9px] text-ink-950/30">
                  Lower numbers appear first.
                </p>
              </div>
            </div>
          </div>

          <div className="admin-card">
            <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.06em]">
              Actions
            </h3>
            <div className="flex flex-col gap-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-2 bg-ink-950 px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-denim-800 disabled:cursor-wait disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                Save product
              </button>
              {isEditing && (
                <button
                  type="button"
                  onClick={() => void handleDelete()}
                  disabled={saving}
                  className="inline-flex w-full items-center justify-center gap-2 border border-red-600/20 px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-red-600/70 transition hover:border-red-600 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete product
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
