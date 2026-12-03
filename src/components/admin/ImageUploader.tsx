import { useRef, useState, type DragEvent } from "react";
import { ImagePlus, Loader2, Trash2, Upload } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { uploadImage } from "@/lib/api";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  helper?: string;
  aspect?: "square" | "portrait" | "wide" | "logo";
  className?: string;
}

const aspectClasses = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  wide: "aspect-[16/9]",
  logo: "aspect-[3/1]",
};

export function ImageUploader({
  value,
  onChange,
  label = "Image",
  helper = "Upload a JPG, PNG or WebP. Images are optimised automatically.",
  aspect = "wide",
  className,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const url = await uploadImage(file);
      onChange(url);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Could not upload that image.",
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    void handleFile(event.dataTransfer.files?.[0]);
  };

  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="admin-label mb-0">{label}</label>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.12em] text-red-600/70 transition hover:text-red-600"
          >
            <Trash2 className="h-3 w-3" />
            Remove
          </button>
        )}
      </div>

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          "relative overflow-hidden border border-dashed bg-[#f7f5f0] transition-colors",
          dragging ? "border-denim-600 bg-denim-50" : "border-ink-950/20",
          aspectClasses[aspect],
        )}
      >
        {value ? (
          <>
            <SmartImage
              src={value}
              alt=""
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="absolute inset-0 flex items-center justify-center bg-ink-950/0 opacity-0 transition-all hover:bg-ink-950/40 hover:opacity-100"
            >
              <span className="inline-flex items-center gap-2 border border-white/40 bg-ink-950/60 px-3 py-2 text-[9px] uppercase tracking-[0.14em] text-white backdrop-blur">
                <Upload className="h-3 w-3" />
                Replace
              </span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-full w-full flex-col items-center justify-center gap-3 p-4 text-center"
          >
            <span className="flex h-10 w-10 items-center justify-center border border-ink-950/15 bg-white text-ink-950/40">
              <ImagePlus className="h-4 w-4" />
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ink-950/45">
              Click or drop image
            </span>
            <span className="max-w-[15rem] text-[9px] leading-4 text-ink-950/30">
              {helper}
            </span>
          </button>
        )}

        {uploading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/80 backdrop-blur-sm">
            <Loader2 className="h-5 w-5 animate-spin text-ink-950/50" />
            <span className="text-[9px] uppercase tracking-[0.14em] text-ink-950/40">
              Uploading
            </span>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(event) => void handleFile(event.target.files?.[0])}
      />

      <div className="mt-2">
        <label className="admin-label mb-1 text-[8px]">Or image URL</label>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="/images/denim-texture.jpg or https://..."
          className="admin-input py-2 text-[11px]"
        />
      </div>

      {error && (
        <p className="mt-2 border border-red-200 bg-red-50 px-2.5 py-2 text-[10px] leading-4 text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
