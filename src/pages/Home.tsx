import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { CollectionPreview } from "@/components/home/CollectionPreview";
import { Capabilities } from "@/components/home/Capabilities";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { QualityPreview } from "@/components/home/QualityPreview";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { BulkCTA } from "@/components/home/BulkCTA";
import { Marquee } from "@/components/ui/Marquee";
import { useSiteContent } from "@/context/SiteContentContext";
import { Seo } from "@/lib/seo";

const marqueeItems = [
  "Denim manufacturing",
  "Men's jeans",
  "Women's jeans",
  "Straight · Slim · Relaxed",
  "Baggy · Wide-leg",
  "Custom denim programmes",
  "Bulk orders",
  "Quality control",
];

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mercury Apparels",
  alternateName: "Mercury Apparels Denim Manufacturing",
  slogan: "Denim. Crafted. Redefined.",
  description:
    "Denim-first garment manufacturer producing jeans, fits and custom denim programmes for bulk orders.",
  url: "https://your-domain.com",
  logo: "https://your-domain.com/favicon.svg",
  knowsAbout: [
    "Denim garment manufacturing",
    "Jeans production",
    "Private label denim",
    "Bulk denim orders",
  ],
};

export function Home() {
  const { content } = useSiteContent();

  return (
    <>
      <Seo
        title={content.seoTitle}
        description={content.seoDescription}
        image={content.heroImage}
        jsonLd={homeJsonLd}
      />
      <Hero />
      <Marquee items={marqueeItems} light />
      <Intro />
      <CollectionPreview />
      <Capabilities />
      <ProcessPreview />
      <QualityPreview />
      <GalleryPreview />
      <BulkCTA />
    </>
  );
}
