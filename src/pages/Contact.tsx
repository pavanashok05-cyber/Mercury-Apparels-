import {
  Clock,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { useSiteContent } from "@/context/SiteContentContext";
import { Seo } from "@/lib/seo";
import { isPlaceholder } from "@/lib/utils";

const faqs = [
  {
    question: "Do you work with new brands?",
    answer:
      "We work with labels at different stages. Share your brief and current volume so we can advise on the most practical starting point.",
  },
  {
    question: "Can we use our own fabric?",
    answer:
      "Fabric requirements can be discussed as part of the brief. We will confirm what is possible for your style and quantity.",
  },
  {
    question: "Do you offer private label?",
    answer:
      "Private-label details such as labels, trims, packaging and carton marks can be built into the order specification.",
  },
  {
    question: "How do we get a quote?",
    answer:
      "Send the product type, target quantity, fit or reference, and timeline. We will review the brief and follow up with questions before quoting.",
  },
];

export function Contact() {
  const { content } = useSiteContent();

  const emailReady = !isPlaceholder(content.contactEmail);
  const phoneReady = !isPlaceholder(content.contactPhone);
  const whatsappReady = !isPlaceholder(content.contactWhatsapp);
  const mapReady =
    content.contactMapUrl && content.contactMapUrl.startsWith("https://");

  const contactCards = [
    {
      icon: Mail,
      label: "Email",
      value: content.contactEmail,
      href: emailReady ? `mailto:${content.contactEmail}` : undefined,
      fallback: "Add contact email",
    },
    {
      icon: Phone,
      label: "Phone",
      value: content.contactPhone,
      href: phoneReady ? `tel:${content.contactPhone}` : undefined,
      fallback: "Add phone number",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: content.contactWhatsapp,
      href: whatsappReady
        ? `https://wa.me/${content.contactWhatsapp.replace(/[^0-9]/g, "")}`
        : undefined,
      fallback: "Add WhatsApp number",
    },
    {
      icon: MapPin,
      label: "Factory / studio",
      value: content.contactAddress,
      fallback: "Add factory address",
    },
  ];

  return (
    <>
      <Seo
        title="Contact — Mercury Apparels denim manufacturing"
        description="Contact Mercury Apparels for denim manufacturing, bulk orders, sampling and private-label enquiries."
        image="/images/studio-1.jpg"
      />
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Start a
            <br />
            <span className="font-serif font-normal normal-case italic text-copper-300">
              conversation.
            </span>
          </>
        }
        description="Whether you have a complete tech pack or just an idea, we would like to hear about it. Send a message and the team will take it from there."
        image="/images/studio-1.jpg"
        imageAlt="Denim garments hanging in the Mercury studio"
        index="08"
      />

      <section className="bg-[#f6f4ef] py-20 lg:py-24">
        <div className="container-wide">
          <div className="grid gap-px border border-ink-950/10 bg-ink-950/10 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card, index) => {
              const Icon = card.icon;
              const contentNode = (
                <>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-5 w-5 text-ink-950/30"
                      strokeWidth={1.3}
                    />
                    <span className="font-serif text-xs italic text-ink-950/25">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-8 text-[8px] uppercase tracking-[0.2em] text-ink-950/35">
                    {card.label}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-ink-950/70">
                    <PlaceholderText
                      value={card.value}
                      fallback={card.fallback}
                      showHint
                    />
                  </p>
                </>
              );

              return (
                <Reveal key={card.label} delay={index * 50}>
                  {card.href ? (
                    <a
                      href={card.href}
                      target={card.label === "WhatsApp" ? "_blank" : undefined}
                      rel={card.label === "WhatsApp" ? "noreferrer" : undefined}
                      className="block h-full bg-white p-5 transition-colors hover:bg-[#faf8f4]"
                    >
                      {contentNode}
                    </a>
                  ) : (
                    <div className="h-full bg-white p-5">{contentNode}</div>
                  )}
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow text-ink-950/40">Working hours</p>
                <div className="mt-5 flex items-start gap-3 border-b border-ink-950/10 pb-6">
                  <Clock className="mt-1 h-4 w-4 text-ink-950/30" strokeWidth={1.3} />
                  <p className="text-sm leading-6 text-ink-950/60">
                    <PlaceholderText
                      value={content.contactHours}
                      fallback="Add working hours"
                      showHint
                    />
                  </p>
                </div>

                <h2 className="mt-9 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                  Questions,
                  <span className="font-serif font-normal normal-case italic text-denim-700">
                    {" "}
                    answered.
                  </span>
                </h2>
                <div className="mt-6 divide-y divide-ink-950/10 border-y border-ink-950/10">
                  {faqs.map((faq) => (
                    <details key={faq.question} className="group py-4">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-ink-950/80">
                        {faq.question}
                        <span className="text-lg leading-none text-ink-950/30 transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-2 pr-8 text-xs leading-6 text-ink-950/50">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>

                <div className="mt-8">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-ink-950/35">
                    Follow
                  </p>
                  <div className="mt-3 flex gap-3">
                    {content.instagramUrl && !isPlaceholder(content.instagramUrl) ? (
                      <a
                        href={content.instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex h-10 w-10 items-center justify-center border border-ink-950/15 text-ink-950/50 transition hover:border-ink-950 hover:text-ink-950"
                        aria-label="Instagram"
                      >
                        <Instagram className="h-4 w-4" />
                      </a>
                    ) : (
                      <span
                        className="flex h-10 w-10 items-center justify-center border border-dashed border-ink-950/15 text-ink-950/25"
                        title="Add Instagram link in admin"
                      >
                        <Instagram className="h-4 w-4" />
                      </span>
                    )}
                    {content.linkedinUrl && !isPlaceholder(content.linkedinUrl) ? (
                      <a
                        href={content.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex h-10 w-10 items-center justify-center border border-ink-950/15 text-ink-950/50 transition hover:border-ink-950 hover:text-ink-950"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    ) : (
                      <span
                        className="flex h-10 w-10 items-center justify-center border border-dashed border-ink-950/15 text-ink-950/25"
                        title="Add LinkedIn link in admin"
                      >
                        <Linkedin className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal variant="right">
                <EnquiryForm context="contact" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-wide">
          <div className="flex flex-col gap-6 border-b border-ink-950/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-ink-950/40">Find us</p>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                The factory floor.
              </h2>
            </div>
            <p className="max-w-xs text-[9px] uppercase leading-5 tracking-[0.14em] text-ink-950/35">
              Map and address are placeholders until added in the admin
              dashboard.
            </p>
          </div>

          <Reveal>
            <div className="relative mt-8 min-h-[340px] overflow-hidden border border-ink-950/10 bg-[#efece5]">
              {mapReady ? (
                <iframe
                  src={content.contactMapUrl}
                  title="Mercury Apparels location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[420px] w-full grayscale"
                />
              ) : (
                <div className="flex min-h-[340px] flex-col items-center justify-center p-8 text-center">
                  <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,#07090d_1px,transparent_1px),linear-gradient(to_bottom,#07090d_1px,transparent_1px)] [background-size:48px_48px]" />
                  <div className="relative flex h-14 w-14 items-center justify-center border border-ink-950/20 bg-white">
                    <MapPin className="h-6 w-6 text-ink-950/40" strokeWidth={1.3} />
                  </div>
                  <p className="relative mt-5 font-serif text-2xl italic text-ink-950/60">
                    Map placeholder
                  </p>
                  <p className="relative mt-2 max-w-md text-xs leading-5 text-ink-950/40">
                    Add a Google Maps embed URL and your verified factory
                    address in Admin → Site Content.
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
