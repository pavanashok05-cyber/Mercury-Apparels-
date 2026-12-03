import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { createEnquiry } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { EnquiryInput } from "@/lib/types";

const productTypes = [
  "Men's jeans",
  "Women's jeans",
  "Straight fit",
  "Slim fit",
  "Relaxed fit",
  "Baggy fit",
  "Wide-leg jeans",
  "Denim jacket",
  "Custom denim garment",
  "General enquiry",
];

const timelines = [
  "As soon as possible",
  "Within 1–3 months",
  "Within 3–6 months",
  "Flexible / planning ahead",
];

const emptyForm: EnquiryInput = {
  name: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  productType: "Men's jeans",
  quantity: "",
  timeline: "Within 1–3 months",
  message: "",
};

interface EnquiryFormProps {
  initialProductType?: string;
  compact?: boolean;
  context?: "bulk" | "contact";
  className?: string;
}

type FormErrors = Partial<Record<keyof EnquiryInput | "form", string>>;

export function EnquiryForm({
  initialProductType,
  compact = false,
  context = "bulk",
  className,
}: EnquiryFormProps) {
  const isContact = context === "contact";
  const startingProduct = isContact
    ? initialProductType && productTypes.includes(initialProductType)
      ? initialProductType
      : "General enquiry"
    : initialProductType && productTypes.includes(initialProductType)
      ? initialProductType
      : initialProductType
        ? "Custom denim garment"
        : emptyForm.productType;

  const [form, setForm] = useState<EnquiryInput>({
    ...emptyForm,
    productType: startingProduct,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState("");
  const [website, setWebsite] = useState("");

  const update = (key: keyof EnquiryInput, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined, form: undefined }));
  };

  const validate = () => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please add your name.";
    if (!form.company.trim()) next.company = "Please add your company or brand.";
    if (!form.email.trim()) next.email = "Please add your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please check the email address.";
    }
    if (!form.country.trim()) next.country = "Please add your country.";
    if (!isContact && !form.quantity.trim()) {
      next.quantity = "Please add an estimated quantity.";
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (website.trim()) return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setErrors({});
    try {
      const enquiry = await createEnquiry({
        ...form,
        name: form.name.trim(),
        company: form.company.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        country: form.country.trim(),
        quantity: form.quantity.trim(),
        message: form.message.trim(),
      });
      setSubmittedName(form.name.split(" ")[0] || form.name);
      setReference(enquiry.id.slice(0, 8).toUpperCase());
      setForm({ ...emptyForm, productType: startingProduct });
    } catch (submitError) {
      setErrors({
        form:
          submitError instanceof Error
            ? submitError.message
            : "Something went wrong. Please try again or contact us directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (reference) {
    return (
      <div
        className={cn(
          "flex min-h-[420px] flex-col items-start justify-center border border-ink-950/10 bg-white p-8 sm:p-10",
          className,
        )}
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-denim-700/30 bg-denim-50 text-denim-700">
          <Check className="h-6 w-6" strokeWidth={1.5} />
        </span>
        <p className="mt-7 text-[9px] font-semibold uppercase tracking-[0.22em] text-ink-950/40">
          Enquiry received
        </p>
        <h3 className="mt-3 font-display text-3xl font-semibold uppercase leading-[0.95] tracking-[-0.02em] sm:text-4xl">
          Thank you, {submittedName}.
        </h3>
        <p className="mt-4 max-w-md text-sm leading-7 text-ink-950/55">
          Your enquiry has been logged with reference{" "}
          <strong className="font-semibold text-ink-950">MA-{reference}</strong>.
          The team will review the brief and respond using the details you
          provided.
        </p>
        <p className="mt-3 text-[9px] uppercase tracking-[0.16em] text-ink-950/30">
          Contact details are placeholders until added in the admin dashboard.
        </p>
        <button
          type="button"
          onClick={() => setReference(null)}
          className="btn-dark mt-8"
        >
          Send another enquiry
          <ArrowUpRight />
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "border border-ink-950/10 bg-white p-6 sm:p-8",
        compact && "sm:p-6",
        className,
      )}
    >
      <div className="mb-7">
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-ink-950/40">
          {isContact ? "Send a message" : "Bulk order enquiry"}
        </p>
        <h3 className="mt-2 font-display text-2xl font-semibold uppercase leading-[0.95] tracking-[-0.02em] sm:text-3xl">
          {isContact ? "How can we help?" : "Tell us about the project."}
        </h3>
        <p className="mt-2 text-xs leading-5 text-ink-950/45">
          {isContact
            ? "Ask about products, manufacturing, sampling or anything else. Fields marked with * are required."
            : "Fields marked with * are required. Share as much or as little as you have — we can fill in the gaps together."}
        </p>
      </div>

      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <div>
          <label htmlFor="enquiry-name" className="field-label">
            Your name *
          </label>
          <input
            id="enquiry-name"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            className={cn("field-input", errors.name && "border-red-500")}
            placeholder="Full name"
            autoComplete="name"
          />
          {errors.name && <p className="mt-1 text-[10px] text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-company" className="field-label">
            Company / brand *
          </label>
          <input
            id="enquiry-company"
            value={form.company}
            onChange={(event) => update("company", event.target.value)}
            className={cn("field-input", errors.company && "border-red-500")}
            placeholder="Brand or business name"
            autoComplete="organization"
          />
          {errors.company && (
            <p className="mt-1 text-[10px] text-red-600">{errors.company}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="field-label">
            Email *
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            className={cn("field-input", errors.email && "border-red-500")}
            placeholder="you@company.com"
            autoComplete="email"
          />
          {errors.email && (
            <p className="mt-1 text-[10px] text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="field-label">
            Phone / WhatsApp
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            className="field-input"
            placeholder="Include country code"
            autoComplete="tel"
          />
        </div>

        <div>
          <label htmlFor="enquiry-country" className="field-label">
            Country *
          </label>
          <input
            id="enquiry-country"
            value={form.country}
            onChange={(event) => update("country", event.target.value)}
            className={cn("field-input", errors.country && "border-red-500")}
            placeholder="Where are you based?"
            autoComplete="country-name"
          />
          {errors.country && (
            <p className="mt-1 text-[10px] text-red-600">{errors.country}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-quantity" className="field-label">
            {isContact ? "Estimated quantity" : "Estimated quantity *"}
          </label>
          <input
            id="enquiry-quantity"
            value={form.quantity}
            onChange={(event) => update("quantity", event.target.value)}
            className={cn("field-input", errors.quantity && "border-red-500")}
            placeholder="e.g. 500 units"
            inputMode="numeric"
          />
          {errors.quantity && (
            <p className="mt-1 text-[10px] text-red-600">{errors.quantity}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-product" className="field-label">
            {isContact ? "Interested in" : "Product type *"}
          </label>
          <select
            id="enquiry-product"
            value={form.productType}
            onChange={(event) => update("productType", event.target.value)}
            className="field-select"
          >
            {productTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-timeline" className="field-label">
            Timeline
          </label>
          <select
            id="enquiry-timeline"
            value={form.timeline}
            onChange={(event) => update("timeline", event.target.value)}
            className="field-select"
          >
            {timelines.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
        </div>

        <div className={cn(!compact && "sm:col-span-2")}>
          <label htmlFor="enquiry-message" className="field-label">
            {isContact ? "Your message" : "Project notes"}
          </label>
          <textarea
            id="enquiry-message"
            value={form.message}
            onChange={(event) => update("message", event.target.value)}
            className="field-textarea min-h-[110px]"
            placeholder={
              isContact
                ? "How can we help?"
                : "Fit, fabric, wash, trim, reference styles, packaging — anything useful."
            }
          />
        </div>
      </div>

      <div className="mt-4 hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {errors.form && (
        <p className="mt-4 border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700">
          {errors.form}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[18rem] text-[9px] uppercase leading-5 tracking-[0.13em] text-ink-950/30">
          Your details are used only to respond to this enquiry.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="btn-dark shrink-0 disabled:cursor-wait disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="animate-spin" />
              Sending
            </>
          ) : (
            <>
              {isContact ? "Send message" : "Send enquiry"}
              <ArrowUpRight />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
