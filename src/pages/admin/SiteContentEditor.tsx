import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  ExternalLink,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { SmartImage } from "@/components/ui/SmartImage";
import { useSiteContent } from "@/context/SiteContentContext";
import { uploadImage } from "@/lib/api";
import { cn, isPlaceholder } from "@/lib/utils";
import type { GalleryImage, SiteContent } from "@/lib/types";

const tabs = [
  { id: "brand", label: "Brand & SEO" },
  { id: "home", label: "Homepage" },
  { id: "pages", label: "About & manufacturing" },
  { id: "quality", label: "Quality" },
  { id: "contact", label: "Contact & social" },
  { id: "gallery", label: "Gallery" },
] as const;

type TabId = (typeof tabs)[number]["id"];

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  hint?: string;
  className?: string;
}

function Field({
  label,
  value,
  onChange,
  multiline = false,
  rows = 4,
  placeholder,
  hint,
  className,
}: FieldProps) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label className="admin-label mb-0">{label}</label>
        {isPlaceholder(value) && (
          <span className="text-[8px] uppercase tracking-[0.12em] text-copper-500">
            Placeholder
          </span>
        )}
      </div>
      {multiline ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={rows}
          placeholder={placeholder}
          className="admin-input resize-y leading-6"
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="admin-input"
        />
      )}
      {hint && <p className="mt-1 text-[9px] text-ink-950/30">{hint}</p>}
    </div>
  );
}

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="admin-card">
      <div className="mb-4 border-b border-ink-950/[0.07] pb-3">
        <h3 className="font-display text-sm font-semibold uppercase tracking-[0.06em]">
          {title}
        </h3>
        {description && (
          <p className="mt-1 text-[10px] leading-5 text-ink-950/40">
            {description}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

function GalleryItemEditor({
  item,
  index,
  total,
  onChange,
  onRemove,
  onMove,
}: {
  item: GalleryImage;
  index: number;
  total: number;
  onChange: (item: GalleryImage) => void;
  onRemove: () => void;
  onMove: (direction: -1 | 1) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      onChange({ ...item, src: await uploadImage(file) });
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Could not upload the image.",
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="border border-ink-950/10 bg-[#fbfaf7] p-3">
      <div className="grid gap-3 sm:grid-cols-[100px_1fr]">
        <div className="relative">
          <SmartImage
            src={item.src}
            alt={item.alt}
            className="aspect-square w-full object-cover"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-ink-950/65 py-1.5 text-[7px] uppercase tracking-[0.12em] text-white backdrop-blur"
          >
            {uploading ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <Upload className="h-3 w-3" />
            )}
            Replace
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => void handleFile(event.target.files?.[0])}
          />
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <div>
            <label className="admin-label">Label</label>
            <input
              value={item.label}
              onChange={(event) => onChange({ ...item, label: event.target.value })}
              className="admin-input py-2 text-[11px]"
            />
          </div>
          <div>
            <label className="admin-label">Alt text</label>
            <input
              value={item.alt}
              onChange={(event) => onChange({ ...item, alt: event.target.value })}
              className="admin-input py-2 text-[11px]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="admin-label">Image URL</label>
            <input
              value={item.src}
              onChange={(event) => onChange({ ...item, src: event.target.value })}
              className="admin-input py-2 text-[10px]"
            />
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => onMove(-1)}
            disabled={index === 0}
            className="flex h-7 w-7 items-center justify-center border border-ink-950/10 text-ink-950/40 transition hover:border-ink-950 hover:text-ink-950 disabled:opacity-25"
            aria-label="Move up"
          >
            <ArrowUp className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => onMove(1)}
            disabled={index === total - 1}
            className="flex h-7 w-7 items-center justify-center border border-ink-950/10 text-ink-950/40 transition hover:border-ink-950 hover:text-ink-950 disabled:opacity-25"
            aria-label="Move down"
          >
            <ArrowDown className="h-3 w-3" />
          </button>
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.12em] text-red-500/70 transition hover:text-red-600"
        >
          <Trash2 className="h-3 w-3" />
          Remove
        </button>
      </div>
      {error && <p className="mt-2 text-[10px] text-red-600">{error}</p>}
    </div>
  );
}

export function SiteContentEditor() {
  const { content, updateContent, reset } = useSiteContent();
  const [draft, setDraft] = useState<SiteContent>(content);
  const [tab, setTab] = useState<TabId>("brand");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [addUrl, setAddUrl] = useState("");
  const addFileRef = useRef<HTMLInputElement>(null);
  const [addingImage, setAddingImage] = useState(false);

  useEffect(() => {
    setDraft(content);
  }, [content]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const dirty = JSON.stringify(draft) !== JSON.stringify(content);

  useEffect(() => {
    const handler = (event: BeforeUnloadEvent) => {
      if (!dirty) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const update = <Key extends keyof SiteContent>(
    key: Key,
    value: SiteContent[Key],
  ) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setError(null);
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      await updateContent(draft);
      setToast("Website content saved. The live site is up to date.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save the content.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (
      !window.confirm(
        "Reset all website content to the default placeholders? Your current content changes will be lost. Products and enquiries are not affected.",
      )
    ) {
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await reset();
      setToast("Content reset to defaults.");
    } catch (resetError) {
      setError(
        resetError instanceof Error
          ? resetError.message
          : "Could not reset the content.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleAddImageFile = async (file: File | undefined) => {
    if (!file) return;
    setAddingImage(true);
    setError(null);
    try {
      const url = await uploadImage(file);
      update("gallery", [
        ...draft.gallery,
        { src: url, alt: "", label: "New image" },
      ]);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Could not upload the image.",
      );
    } finally {
      setAddingImage(false);
      if (addFileRef.current) addFileRef.current.value = "";
    }
  };

  const updateGallery = (index: number, item: GalleryImage) => {
    update(
      "gallery",
      draft.gallery.map((image, itemIndex) =>
        itemIndex === index ? item : image,
      ),
    );
  };

  const moveGallery = (index: number, direction: -1 | 1) => {
    const next = [...draft.gallery];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    update("gallery", next);
  };

  return (
    <div className="pb-24">
      <AdminPageHeader
        eyebrow="Website"
        title="Site content"
        description="Edit the copy, imagery, contact details and gallery used across the public website. Changes are saved to the whole site."
        action={
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-ink-950/15 bg-white px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-950/55 transition hover:border-ink-950 hover:text-ink-950"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View site
            </a>
            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={saving || !dirty}
              className="inline-flex items-center gap-2 border border-ink-950 bg-ink-950 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-ink-950 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              Save changes
            </button>
          </div>
        }
      />

      <div className="no-scrollbar mb-5 flex gap-1 overflow-x-auto border-b border-ink-950/10">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "shrink-0 border-b-2 px-3.5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] transition",
              tab === item.id
                ? "border-ink-950 text-ink-950"
                : "border-transparent text-ink-950/35 hover:text-ink-950/70",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-5 border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700">
          {error}
        </div>
      )}

      {tab === "brand" && (
        <div className="grid gap-5 xl:grid-cols-2">
          <SectionCard
            title="Brand identity"
            description="The name, tagline and announcement shown across the website."
          >
            <div className="space-y-4">
              <Field
                label="Brand name"
                value={draft.brandName}
                onChange={(value) => update("brandName", value)}
              />
              <Field
                label="Tagline"
                value={draft.tagline}
                onChange={(value) => update("tagline", value)}
              />
              <Field
                label="Announcement bar"
                value={draft.announcement}
                onChange={(value) => update("announcement", value)}
                hint="Shown at the very top of the website."
              />
              <ImageUploader
                label="Logo"
                value={draft.logoUrl}
                onChange={(value) => update("logoUrl", value)}
                aspect="logo"
                helper="Upload a transparent PNG or SVG. Leave empty to use the Mercury monogram."
              />
            </div>
          </SectionCard>

          <SectionCard
            title="SEO defaults"
            description="The homepage title and description used by search engines and social sharing."
          >
            <div className="space-y-4">
              <Field
                label="SEO title"
                value={draft.seoTitle}
                onChange={(value) => update("seoTitle", value)}
                hint={`${draft.seoTitle.length} characters`}
              />
              <Field
                label="SEO description"
                value={draft.seoDescription}
                onChange={(value) => update("seoDescription", value)}
                multiline
                rows={4}
                hint={`${draft.seoDescription.length} characters — aim for 120–160.`}
              />
              <div className="border border-ink-950/10 bg-[#fbfaf7] p-3">
                <p className="text-[8px] uppercase tracking-[0.16em] text-ink-950/30">
                  Search preview
                </p>
                <p className="mt-2 text-sm text-[#1a0dab]">
                  {draft.seoTitle || "Mercury Apparels"}
                </p>
                <p className="text-[10px] text-[#006621]">
                  https://your-domain.com
                </p>
                <p className="mt-1 line-clamp-2 text-[10px] leading-5 text-ink-950/45">
                  {draft.seoDescription}
                </p>
              </div>
            </div>
          </SectionCard>
        </div>
      )}

      {tab === "home" && (
        <div className="space-y-5">
          <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
            <SectionCard
              title="Hero section"
              description="The first thing visitors see. Keep the headline short and impactful."
            >
              <div className="space-y-4">
                <Field
                  label="Eyebrow"
                  value={draft.heroEyebrow}
                  onChange={(value) => update("heroEyebrow", value)}
                />
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field
                    label="Headline line 1"
                    value={draft.heroLineOne}
                    onChange={(value) => update("heroLineOne", value)}
                  />
                  <Field
                    label="Headline line 2"
                    value={draft.heroLineTwo}
                    onChange={(value) => update("heroLineTwo", value)}
                  />
                  <Field
                    label="Italic accent line"
                    value={draft.heroLineThree}
                    onChange={(value) => update("heroLineThree", value)}
                  />
                </div>
                <Field
                  label="Hero description"
                  value={draft.heroDescription}
                  onChange={(value) => update("heroDescription", value)}
                  multiline
                  rows={4}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Primary button"
                    value={draft.heroPrimaryCta}
                    onChange={(value) => update("heroPrimaryCta", value)}
                  />
                  <Field
                    label="Secondary button"
                    value={draft.heroSecondaryCta}
                    onChange={(value) => update("heroSecondaryCta", value)}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Hero image alt text"
                    value={draft.heroImageAlt}
                    onChange={(value) => update("heroImageAlt", value)}
                  />
                  <Field
                    label="Intro image alt text"
                    value={draft.introImageAlt}
                    onChange={(value) => update("introImageAlt", value)}
                  />
                </div>
              </div>
            </SectionCard>

            <div className="space-y-5">
              <SectionCard title="Hero image">
                <ImageUploader
                  label="Hero image"
                  value={draft.heroImage}
                  onChange={(value) => update("heroImage", value)}
                  aspect="portrait"
                />
              </SectionCard>
              <SectionCard title="Facts strip" description="Shown at the bottom of the hero and in the intro. Leave placeholders until verified.">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Fact 1 label"
                    value={draft.factOneLabel}
                    onChange={(value) => update("factOneLabel", value)}
                  />
                  <Field
                    label="Fact 1 value"
                    value={draft.factOneValue}
                    onChange={(value) => update("factOneValue", value)}
                  />
                  <Field
                    label="Fact 2 label"
                    value={draft.factTwoLabel}
                    onChange={(value) => update("factTwoLabel", value)}
                  />
                  <Field
                    label="Fact 2 value"
                    value={draft.factTwoValue}
                    onChange={(value) => update("factTwoValue", value)}
                  />
                  <Field
                    label="Fact 3 label"
                    value={draft.factThreeLabel}
                    onChange={(value) => update("factThreeLabel", value)}
                  />
                  <Field
                    label="Fact 3 value"
                    value={draft.factThreeValue}
                    onChange={(value) => update("factThreeValue", value)}
                  />
                </div>
                <Field
                  label="Facts note"
                  className="mt-4"
                  value={draft.factsNote}
                  onChange={(value) => update("factsNote", value)}
                  multiline
                  rows={2}
                />
              </SectionCard>
            </div>
          </div>

          <SectionCard
            title="Intro / manifesto"
            description="The editorial statement below the hero on the homepage."
          >
            <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
              <div className="space-y-4">
                <Field
                  label="Eyebrow"
                  value={draft.introEyebrow}
                  onChange={(value) => update("introEyebrow", value)}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Heading"
                    value={draft.introHeading}
                    onChange={(value) => update("introHeading", value)}
                  />
                  <Field
                    label="Italic accent"
                    value={draft.introAccent}
                    onChange={(value) => update("introAccent", value)}
                  />
                </div>
                <Field
                  label="Body paragraph 1"
                  value={draft.introBody}
                  onChange={(value) => update("introBody", value)}
                  multiline
                />
                <Field
                  label="Body paragraph 2"
                  value={draft.introSecondBody}
                  onChange={(value) => update("introSecondBody", value)}
                  multiline
                />
              </div>
              <ImageUploader
                label="Intro image"
                value={draft.introImage}
                onChange={(value) => update("introImage", value)}
                aspect="portrait"
              />
            </div>
          </SectionCard>
        </div>
      )}

      {tab === "pages" && (
        <div className="space-y-5">
          <SectionCard
            title="About page"
            description="Used on the About page and in the homepage introduction."
          >
            <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-4">
                <Field
                  label="Eyebrow"
                  value={draft.aboutEyebrow}
                  onChange={(value) => update("aboutEyebrow", value)}
                />
                <Field
                  label="Heading"
                  value={draft.aboutHeading}
                  onChange={(value) => update("aboutHeading", value)}
                />
                <Field
                  label="Body paragraph 1"
                  value={draft.aboutBody}
                  onChange={(value) => update("aboutBody", value)}
                  multiline
                />
                <Field
                  label="Body paragraph 2"
                  value={draft.aboutSecondBody}
                  onChange={(value) => update("aboutSecondBody", value)}
                  multiline
                />
                <Field
                  label="Image alt text"
                  value={draft.aboutImageAlt}
                  onChange={(value) => update("aboutImageAlt", value)}
                />
              </div>
              <ImageUploader
                label="About image"
                value={draft.aboutImage}
                onChange={(value) => update("aboutImage", value)}
                aspect="portrait"
              />
            </div>
          </SectionCard>

          <SectionCard
            title="Manufacturing page"
            description="The manufacturing story and verified facility details."
          >
            <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Eyebrow"
                    value={draft.manufacturingEyebrow}
                    onChange={(value) => update("manufacturingEyebrow", value)}
                  />
                  <Field
                    label="Heading"
                    value={draft.manufacturingHeading}
                    onChange={(value) => update("manufacturingHeading", value)}
                  />
                </div>
                <Field
                  label="Manufacturing body"
                  value={draft.manufacturingBody}
                  onChange={(value) => update("manufacturingBody", value)}
                  multiline
                />
                <div className="space-y-4 border border-dashed border-copper-500/40 bg-copper-300/[0.06] p-3">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-copper-500">
                    Verified facility details — keep as placeholders until confirmed
                  </p>
                  <Field
                    label="Machinery note"
                    value={draft.machineryNote}
                    onChange={(value) => update("machineryNote", value)}
                    multiline
                    rows={2}
                  />
                  <Field
                    label="Capacity note"
                    value={draft.capacityNote}
                    onChange={(value) => update("capacityNote", value)}
                    multiline
                    rows={2}
                  />
                  <Field
                    label="Certification note"
                    value={draft.certificationNote}
                    onChange={(value) => update("certificationNote", value)}
                    multiline
                    rows={2}
                  />
                </div>
                <Field
                  label="Image alt text"
                  value={draft.manufacturingImageAlt}
                  onChange={(value) => update("manufacturingImageAlt", value)}
                />
              </div>
              <ImageUploader
                label="Manufacturing image"
                value={draft.manufacturingImage}
                onChange={(value) => update("manufacturingImage", value)}
                aspect="portrait"
              />
            </div>
          </SectionCard>
        </div>
      )}

      {tab === "quality" && (
        <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
          <SectionCard
            title="Quality control page"
            description="The quality statement shown on the Quality Control page and homepage."
          >
            <div className="space-y-4">
              <Field
                label="Eyebrow"
                value={draft.qualityEyebrow}
                onChange={(value) => update("qualityEyebrow", value)}
              />
              <Field
                label="Heading"
                value={draft.qualityHeading}
                onChange={(value) => update("qualityHeading", value)}
              />
              <Field
                label="Body"
                value={draft.qualityBody}
                onChange={(value) => update("qualityBody", value)}
                multiline
                rows={5}
              />
              <Field
                label="Image alt text"
                value={draft.qualityImageAlt}
                onChange={(value) => update("qualityImageAlt", value)}
              />
              <div className="border border-dashed border-copper-500/40 bg-copper-300/[0.06] p-3">
                <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-copper-500">
                  Certification placeholder
                </p>
                <p className="mt-1.5 text-[10px] leading-5 text-ink-950/45">
                  Edit this in the About & manufacturing tab. Do not claim
                  certifications until verified.
                </p>
              </div>
            </div>
          </SectionCard>
          <SectionCard title="Quality image">
            <ImageUploader
              label="Quality image"
              value={draft.qualityImage}
              onChange={(value) => update("qualityImage", value)}
              aspect="portrait"
            />
          </SectionCard>
        </div>
      )}

      {tab === "contact" && (
        <div className="grid gap-5 xl:grid-cols-2">
          <SectionCard
            title="Contact details"
            description="These appear on the contact page, footer, enquiry pages and admin payment prompts. Keep placeholders until details are verified."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Email"
                value={draft.contactEmail}
                onChange={(value) => update("contactEmail", value)}
              />
              <Field
                label="Phone"
                value={draft.contactPhone}
                onChange={(value) => update("contactPhone", value)}
              />
              <Field
                label="WhatsApp"
                value={draft.contactWhatsapp}
                onChange={(value) => update("contactWhatsapp", value)}
              />
              <Field
                label="Working hours"
                value={draft.contactHours}
                onChange={(value) => update("contactHours", value)}
              />
              <Field
                label="Factory / studio address"
                className="sm:col-span-2"
                value={draft.contactAddress}
                onChange={(value) => update("contactAddress", value)}
                multiline
                rows={3}
              />
              <Field
                label="Google Maps embed URL"
                className="sm:col-span-2"
                value={draft.contactMapUrl}
                onChange={(value) => update("contactMapUrl", value)}
                placeholder="https://www.google.com/maps/embed?pb=..."
                hint="Paste the src URL from a Google Maps embed code. Leave empty to show the map placeholder."
              />
            </div>
          </SectionCard>

          <SectionCard
            title="Social links"
            description="Add full URLs. Empty or placeholder values show a muted icon on the public site."
          >
            <div className="space-y-4">
              <Field
                label="Instagram URL"
                value={draft.instagramUrl}
                onChange={(value) => update("instagramUrl", value)}
                placeholder="https://instagram.com/yourbrand"
              />
              <Field
                label="LinkedIn URL"
                value={draft.linkedinUrl}
                onChange={(value) => update("linkedinUrl", value)}
                placeholder="https://linkedin.com/company/yourbrand"
              />
              <div className="border border-ink-950/10 bg-[#fbfaf7] p-3">
                <p className="text-[8px] uppercase tracking-[0.16em] text-ink-950/30">
                  Contact form destination
                </p>
                <p className="mt-2 text-[10px] leading-5 text-ink-950/45">
                  Enquiries are stored in the dashboard. Email notifications are
                  not included in the free stack. Connect a free email service
                  later if required.
                </p>
              </div>
            </div>
          </SectionCard>
        </div>
      )}

      {tab === "gallery" && (
        <SectionCard
          title="Gallery images"
          description="These images appear on the homepage gallery preview and the Gallery page. Drag order matters — the first image is used as the large feature image."
        >
          <div className="space-y-3">
            {draft.gallery.map((image, index) => (
              <GalleryItemEditor
                key={`${image.src}-${index}`}
                item={image}
                index={index}
                total={draft.gallery.length}
                onChange={(next) => updateGallery(index, next)}
                onRemove={() =>
                  update(
                    "gallery",
                    draft.gallery.filter((_, itemIndex) => itemIndex !== index),
                  )
                }
                onMove={(direction) => moveGallery(index, direction)}
              />
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => addFileRef.current?.click()}
              disabled={addingImage}
              className="inline-flex items-center justify-center gap-2 border border-dashed border-ink-950/25 px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-950/50 transition hover:border-ink-950 hover:text-ink-950"
            >
              {addingImage ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              Upload image
            </button>
            <div className="flex flex-1 gap-2">
              <input
                value={addUrl}
                onChange={(event) => setAddUrl(event.target.value)}
                placeholder="Or paste an image URL"
                className="admin-input py-2 text-[11px]"
              />
              <button
                type="button"
                onClick={() => {
                  if (!addUrl.trim()) return;
                  update("gallery", [
                    ...draft.gallery,
                    { src: addUrl.trim(), alt: "", label: "New image" },
                  ]);
                  setAddUrl("");
                }}
                className="flex h-[38px] w-10 shrink-0 items-center justify-center border border-ink-950/15 text-ink-950/50 transition hover:border-ink-950 hover:text-ink-950"
                aria-label="Add image URL"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
          <input
            ref={addFileRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => void handleAddImageFile(event.target.files?.[0])}
          />
        </SectionCard>
      )}

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-950/10 bg-[#f4f2ed]/95 backdrop-blur lg:left-[262px]">
        <div className="flex flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                dirty ? "bg-copper-500" : "bg-emerald-500",
              )}
            />
            <p className="text-[9px] uppercase tracking-[0.14em] text-ink-950/40">
              {dirty ? "Unsaved changes" : "All changes saved"}
            </p>
            {toast && (
              <span className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.12em] text-emerald-700">
                <Check className="h-3 w-3" />
                {toast}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleReset()}
              disabled={saving}
              className="inline-flex items-center gap-2 border border-ink-950/15 bg-white px-3.5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-950/45 transition hover:border-ink-950 hover:text-ink-950 disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset defaults
            </button>
            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={saving || !dirty}
              className="inline-flex items-center gap-2 border border-ink-950 bg-ink-950 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-ink-950 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
