export type ProductCategory = "men" | "women" | "unisex";

export type ProductFit =
  | "straight"
  | "slim"
  | "relaxed"
  | "baggy"
  | "wide-leg"
  | "custom";

export type EnquiryStatus = "new" | "in-review" | "quoted" | "closed";

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  fits: ProductFit[];
  description: string;
  details: string[];
  image: string;
  gallery: string[];
  published: boolean;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductInput {
  name: string;
  slug: string;
  category: ProductCategory;
  fits: ProductFit[];
  description: string;
  details: string[];
  image: string;
  gallery: string[];
  published: boolean;
  featured: boolean;
  sortOrder: number;
}

export interface Enquiry {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  productType: string;
  quantity: string;
  timeline: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface EnquiryInput {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  productType: string;
  quantity: string;
  timeline: string;
  message: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  label: string;
}

export interface SiteContent {
  brandName: string;
  tagline: string;
  announcement: string;
  logoUrl: string;

  heroEyebrow: string;
  heroLineOne: string;
  heroLineTwo: string;
  heroLineThree: string;
  heroDescription: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImage: string;
  heroImageAlt: string;

  introEyebrow: string;
  introHeading: string;
  introAccent: string;
  introBody: string;
  introSecondBody: string;
  introImage: string;
  introImageAlt: string;

  factOneLabel: string;
  factOneValue: string;
  factTwoLabel: string;
  factTwoValue: string;
  factThreeLabel: string;
  factThreeValue: string;
  factsNote: string;

  aboutEyebrow: string;
  aboutHeading: string;
  aboutBody: string;
  aboutSecondBody: string;
  aboutImage: string;
  aboutImageAlt: string;

  manufacturingEyebrow: string;
  manufacturingHeading: string;
  manufacturingBody: string;
  manufacturingImage: string;
  manufacturingImageAlt: string;
  machineryNote: string;
  capacityNote: string;
  certificationNote: string;

  qualityEyebrow: string;
  qualityHeading: string;
  qualityBody: string;
  qualityImage: string;
  qualityImageAlt: string;

  contactEmail: string;
  contactPhone: string;
  contactWhatsapp: string;
  contactAddress: string;
  contactHours: string;
  contactMapUrl: string;
  instagramUrl: string;
  linkedinUrl: string;

  seoTitle: string;
  seoDescription: string;

  gallery: GalleryImage[];
}

export interface MediaItem {
  name: string;
  url: string;
  path?: string;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
}
