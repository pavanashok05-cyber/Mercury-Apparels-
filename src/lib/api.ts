import { MEDIA_BUCKET, supabase, supabaseConfigured } from "./supabase";
import { defaultContent } from "./content";
import { seedProducts } from "./seed";
import { newId, slugify } from "./utils";
import type {
  Enquiry,
  EnquiryInput,
  EnquiryStatus,
  MediaItem,
  Product,
  ProductInput,
  SiteContent,
} from "./types";

const KEYS = {
  products: "mercury.products.v1",
  enquiries: "mercury.enquiries.v1",
  content: "mercury.content.v1",
  media: "mercury.media.v1",
};

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function ensureLocalProducts(): Product[] {
  const existing = readLocal<Product[]>(KEYS.products, []);
  if (existing.length > 0) return existing;
  writeLocal(KEYS.products, seedProducts);
  return seedProducts;
}

function normalizeContent(content: Partial<SiteContent> | null): SiteContent {
  return {
    ...defaultContent,
    ...(content ?? {}),
    gallery:
      content?.gallery && content.gallery.length > 0
        ? content.gallery
        : defaultContent.gallery,
  };
}

function mapProductRow(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    slug: String(row.slug ?? ""),
    category: (row.category as Product["category"]) ?? "unisex",
    fits: Array.isArray(row.fits) ? (row.fits as Product["fits"]) : [],
    description: String(row.description ?? ""),
    details: Array.isArray(row.details) ? (row.details as string[]) : [],
    image: String(row.image ?? ""),
    gallery: Array.isArray(row.gallery) ? (row.gallery as string[]) : [],
    published: Boolean(row.published),
    featured: Boolean(row.featured),
    sortOrder: Number(row.sort_order ?? 0),
    createdAt: String(row.created_at ?? new Date().toISOString()),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

function productToRow(product: Product) {
  return {
    id: product.id,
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
    sort_order: product.sortOrder,
    created_at: product.createdAt,
    updated_at: product.updatedAt,
  };
}

function mapEnquiryRow(row: Record<string, unknown>): Enquiry {
  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    company: String(row.company ?? ""),
    email: String(row.email ?? ""),
    phone: String(row.phone ?? ""),
    country: String(row.country ?? ""),
    productType: String(row.product_type ?? ""),
    quantity: String(row.quantity ?? ""),
    timeline: String(row.timeline ?? ""),
    message: String(row.message ?? ""),
    status: (row.status as EnquiryStatus) ?? "new",
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

export const dataMode = supabaseConfigured ? "supabase" : "local";

export async function getProducts(options?: {
  publishedOnly?: boolean;
}): Promise<Product[]> {
  if (supabase) {
    let query = supabase
      .from("products")
      .select("*")
      .order("sort_order", { ascending: true });
    if (options?.publishedOnly) query = query.eq("published", true);
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []).map((row) => mapProductRow(row as Record<string, unknown>));
  }

  const products = ensureLocalProducts();
  return [...products]
    .filter((product) => (options?.publishedOnly ? product.published : true))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (supabase) {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (error) throw error;
    return data ? mapProductRow(data as Record<string, unknown>) : null;
  }
  const products = ensureLocalProducts();
  return products.find((product) => product.slug === slug) ?? null;
}

export async function saveProduct(
  input: ProductInput,
  existingId?: string,
): Promise<Product> {
  const now = new Date().toISOString();

  if (supabase) {
    if (existingId) {
      const existing = await getProducts();
      const current = existing.find((product) => product.id === existingId);
      const product: Product = {
        ...input,
        id: existingId,
        createdAt: current?.createdAt ?? now,
        updatedAt: now,
      };
      const { data, error } = await supabase
        .from("products")
        .update(productToRow(product))
        .eq("id", existingId)
        .select("*")
        .single();
      if (error) throw error;
      return mapProductRow(data as Record<string, unknown>);
    }

    const product: Product = {
      ...input,
      id: newId(),
      createdAt: now,
      updatedAt: now,
    };
    const { data, error } = await supabase
      .from("products")
      .insert(productToRow(product))
      .select("*")
      .single();
    if (error) throw error;
    return mapProductRow(data as Record<string, unknown>);
  }

  const products = ensureLocalProducts();
  if (existingId) {
    const index = products.findIndex((product) => product.id === existingId);
    if (index === -1) throw new Error("Product not found");
    const updated: Product = {
      ...products[index],
      ...input,
      updatedAt: now,
    };
    products[index] = updated;
    writeLocal(KEYS.products, products);
    return updated;
  }

  const product: Product = {
    ...input,
    id: newId(),
    createdAt: now,
    updatedAt: now,
  };
  writeLocal(KEYS.products, [product, ...products]);
  return product;
}

export async function deleteProduct(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) throw error;
    return;
  }
  const products = ensureLocalProducts().filter((product) => product.id !== id);
  writeLocal(KEYS.products, products);
}

export async function getEnquiries(): Promise<Enquiry[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((row) =>
      mapEnquiryRow(row as Record<string, unknown>),
    );
  }
  return readLocal<Enquiry[]>(KEYS.enquiries, []).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
}

export async function createEnquiry(input: EnquiryInput): Promise<Enquiry> {
  const enquiry: Enquiry = {
    ...input,
    id: newId(),
    status: "new",
    createdAt: new Date().toISOString(),
  };

  if (supabase) {
    const { data, error } = await supabase
      .from("enquiries")
      .insert({
        id: enquiry.id,
        name: enquiry.name,
        company: enquiry.company,
        email: enquiry.email,
        phone: enquiry.phone,
        country: enquiry.country,
        product_type: enquiry.productType,
        quantity: enquiry.quantity,
        timeline: enquiry.timeline,
        message: enquiry.message,
        status: enquiry.status,
        created_at: enquiry.createdAt,
      })
      .select("*")
      .single();
    if (error) throw error;
    return mapEnquiryRow(data as Record<string, unknown>);
  }

  const enquiries = readLocal<Enquiry[]>(KEYS.enquiries, []);
  writeLocal(KEYS.enquiries, [enquiry, ...enquiries]);
  return enquiry;
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus,
): Promise<void> {
  if (supabase) {
    const { error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id);
    if (error) throw error;
    return;
  }
  const enquiries = readLocal<Enquiry[]>(KEYS.enquiries, []).map((enquiry) =>
    enquiry.id === id ? { ...enquiry, status } : enquiry,
  );
  writeLocal(KEYS.enquiries, enquiries);
}

export async function deleteEnquiry(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from("enquiries").delete().eq("id", id);
    if (error) throw error;
    return;
  }
  const enquiries = readLocal<Enquiry[]>(KEYS.enquiries, []).filter(
    (enquiry) => enquiry.id !== id,
  );
  writeLocal(KEYS.enquiries, enquiries);
}

export async function getSiteContent(): Promise<SiteContent> {
  if (supabase) {
    const { data, error } = await supabase
      .from("site_content")
      .select("content")
      .eq("id", 1)
      .maybeSingle();
    if (error) {
      console.warn("Could not load site content from Supabase:", error.message);
      return normalizeContent(readLocal<Partial<SiteContent>>(KEYS.content, {}));
    }
    if (!data?.content) return defaultContent;
    return normalizeContent(data.content as Partial<SiteContent>);
  }
  return normalizeContent(
    readLocal<Partial<SiteContent>>(KEYS.content, defaultContent),
  );
}

export async function saveSiteContent(content: SiteContent): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from("site_content").upsert({
      id: 1,
      content,
      updated_at: new Date().toISOString(),
    });
    if (error) throw error;
    return;
  }
  writeLocal(KEYS.content, content);
}

export async function resetSiteContent(): Promise<SiteContent> {
  if (supabase) {
    await saveSiteContent(defaultContent);
    return defaultContent;
  }
  writeLocal(KEYS.content, defaultContent);
  return defaultContent;
}

async function optimizeImage(file: File): Promise<Blob> {
  if (
    !file.type.startsWith("image/") ||
    file.type === "image/svg+xml" ||
    file.size < 220_000
  ) {
    return file;
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Could not read this image."));
      element.src = objectUrl;
    });

    const maxWidth = 1800;
    const scale = Math.min(1, maxWidth / image.width);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", 0.84),
    );
    return blob ?? file;
  } catch {
    return file;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not convert the image."));
    reader.readAsDataURL(blob);
  });
}

export async function uploadImage(file: File): Promise<string> {
  const optimized = await optimizeImage(file);

  if (supabase) {
    const extension = optimized.type === "image/webp" ? "webp" : "jpg";
    const base = slugify(file.name.replace(/\.[^.]+$/, "")) || "image";
    const path = `uploads/${Date.now()}-${base}.${extension}`;
    const { error } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(path, optimized, {
        cacheControl: "31536000",
        upsert: false,
        contentType: optimized.type || "image/jpeg",
      });
    if (error) throw error;
    const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);
    return data.publicUrl;
  }

  const dataUrl = await blobToDataUrl(optimized);
  if (dataUrl.length > 2_400_000) {
    throw new Error(
      "That image is too large for local demo storage. Use a smaller image or connect Supabase.",
    );
  }
  registerLocalMedia(file.name, dataUrl);
  return dataUrl;
}

function registerLocalMedia(name: string, url: string) {
  try {
    const items = readLocal<MediaItem[]>(KEYS.media, []);
    const next = [
      { name, url, createdAt: new Date().toISOString() },
      ...items.filter((item) => item.url !== url),
    ].slice(0, 16);
    writeLocal(KEYS.media, next);
  } catch {
    // Local storage can fill up quickly with data URLs. The image URL still
    // works in the form that triggered the upload, so we fail silently here.
  }
}

export async function getMediaLibrary(): Promise<MediaItem[]> {
  if (supabase) {
    const client = supabase;
    const { data, error } = await client.storage
      .from(MEDIA_BUCKET)
      .list("uploads", {
        limit: 100,
        sortBy: { column: "created_at", order: "desc" },
      });
    if (error) throw error;
    return (data ?? [])
      .filter((file) => file.name !== ".emptyFolderPlaceholder")
      .map((file) => {
        const path = `uploads/${file.name}`;
        const { data: publicData } = client.storage
          .from(MEDIA_BUCKET)
          .getPublicUrl(path);
        return {
          name: file.name,
          url: publicData.publicUrl,
          path,
          createdAt: file.created_at ?? new Date().toISOString(),
        };
      });
  }
  return readLocal<MediaItem[]>(KEYS.media, []);
}

export async function deleteMediaItem(item: MediaItem): Promise<void> {
  if (supabase) {
    const { error } = await supabase.storage
      .from(MEDIA_BUCKET)
      .remove([item.path ?? `uploads/${item.name}`]);
    if (error) throw error;
    return;
  }
  const items = readLocal<MediaItem[]>(KEYS.media, []).filter(
    (entry) => entry.url !== item.url,
  );
  writeLocal(KEYS.media, items);
}

export async function clearLocalDemoData(): Promise<void> {
  Object.values(KEYS).forEach((key) => window.localStorage.removeItem(key));
  window.localStorage.removeItem("mercury.session.v1");
}
