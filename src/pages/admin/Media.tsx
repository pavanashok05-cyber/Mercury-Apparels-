import { useEffect, useRef, useState, type DragEvent } from "react";
import {
  Check,
  Copy,
  ImagePlus,
  Loader2,
  Trash2,
  Upload,
} from "lucide-react";
import { AdminEmptyState, AdminPageHeader } from "@/components/admin/AdminUI";
import { SmartImage } from "@/components/ui/SmartImage";
import {
  deleteMediaItem,
  getMediaLibrary,
  uploadImage,
} from "@/lib/api";
import { cn, formatDate } from "@/lib/utils";
import type { MediaItem } from "@/lib/types";

export function Media() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setItems(await getMediaLibrary());
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Could not load the media library.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      for (const file of Array.from(files)) {
        await uploadImage(file);
      }
      await load();
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Could not upload these images.",
      );
      await load();
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    void handleFiles(event.dataTransfer.files);
  };

  const handleCopy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(url);
    } catch {
      setError("Could not copy to the clipboard. Select the URL manually.");
    }
  };

  const handleDelete = async (item: MediaItem) => {
    if (
      !window.confirm(
        `Remove “${item.name}” from the media library? Images already used on the website will not be changed.`,
      )
    ) {
      return;
    }
    setError(null);
    try {
      await deleteMediaItem(item);
      setItems((current) => current.filter((entry) => entry.url !== item.url));
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete the image.",
      );
    }
  };

  return (
    <div>
      <AdminPageHeader
        eyebrow="Assets"
        title="Media library"
        description="Upload images once, then reuse their URLs in products, content and the gallery."
        action={
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 border border-ink-950 bg-ink-950 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-ink-950 disabled:cursor-wait disabled:opacity-60"
          >
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5" />
            )}
            Upload images
          </button>
        }
      />

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={(event) => void handleFiles(event.target.files)}
      />

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "mb-5 flex min-h-[160px] flex-col items-center justify-center border border-dashed px-6 py-10 text-center transition",
          dragging
            ? "border-denim-600 bg-denim-50"
            : "border-ink-950/15 bg-white",
        )}
      >
        <span className="flex h-11 w-11 items-center justify-center border border-ink-950/15 text-ink-950/35">
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <ImagePlus className="h-5 w-5" strokeWidth={1.4} />
          )}
        </span>
        <p className="mt-4 text-xs font-medium text-ink-950/60">
          {uploading ? "Uploading images..." : "Drop images here"}
        </p>
        <p className="mt-1 max-w-sm text-[10px] leading-5 text-ink-950/35">
          JPG, PNG or WebP. Uploads are optimised to keep the site fast. Images
          are stored in Supabase Storage when connected, or in this browser in
          demo mode.
        </p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="mt-4 text-[9px] font-semibold uppercase tracking-[0.14em] text-denim-700 underline underline-offset-4 disabled:opacity-40"
        >
          Choose files
        </button>
      </div>

      {error && (
        <div className="mb-5 border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="aspect-[4/3] animate-pulse bg-white" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <AdminEmptyState
          title="No images yet"
          description="Upload product and lifestyle images here. Uploads made from the product or content editors also appear in this library."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.url}
              className="group overflow-hidden border border-ink-950/10 bg-white"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-950/[0.04]">
                <SmartImage
                  src={item.url}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-ink-950/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => void handleCopy(item.url)}
                    className="flex h-9 items-center gap-2 border border-white/30 bg-ink-950/40 px-3 text-[8px] uppercase tracking-[0.12em] text-white backdrop-blur transition hover:bg-white hover:text-ink-950"
                  >
                    {copied === item.url ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copied === item.url ? "Copied" : "Copy URL"}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(item)}
                    className="flex h-9 w-9 items-center justify-center border border-white/30 bg-ink-950/40 text-white backdrop-blur transition hover:border-red-400 hover:bg-red-600"
                    aria-label="Delete image"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="p-3">
                <p className="truncate text-[11px] font-medium text-ink-950/70">
                  {item.name}
                </p>
                <p className="mt-0.5 text-[9px] text-ink-950/30">
                  {formatDate(item.createdAt)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="mt-5 text-[9px] uppercase leading-5 tracking-[0.14em] text-ink-950/30">
        Deleting an image from the library does not remove it from existing
        products or content that already reference its URL.
      </p>
    </div>
  );
}
