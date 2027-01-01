import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Faq } from "@/components/contact/Faq";
import { Pricing } from "@/components/contact/Pricing";
import { Picture } from "@/components/media/Picture";
import { LetterTitle, Reveal } from "@/components/motion/Reveal";
import { SectionLabel, Ticker } from "@/components/ui";
import { contact, socials } from "@/content/site";
import { resolvePhotos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book Tejzzz® for event coverage, portraits, brand films or editing, or propose a collaboration.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [photo, small] = await resolvePhotos([
    { src: "/media/singles/canyon.jpg", alt: "Person in a white hoodie looking out over a golden canyon" },
    { src: "/media/singles/stage-lights.jpg", alt: "" },
  ]);
  const rows = [
    { label: contact.cities },
    ...socials.map((s) => ({ label: s.label, href: s.href, external: true })),
    { label: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    { label: contact.email, href: `mailto:${contact.email}` },
  ];
  return (
    <>
      <section className="relative">
        <div className="gutter relative z-10 grid gap-8 pt-6 md:grid-cols-12">
          <div className="relative aspect-[3/2] overflow-hidden rounded-frame md:col-span-4 md:aspect-auto md:min-h-88">
            <Picture photo={photo} fill preload sizes="(max-width: 768px) 100vw, 34vw" frame={[3 / 2, 1]} className="object-cover object-[78%_50%]" />
          </div>
          <ul className="type-title md:col-span-5 md:col-start-8 md:pt-4">
            {rows.map((r) => (
              <li key={r.label} className="border-b border-line">
                {"href" in r ? (
                  <a
                    href={r.href}
                    className="group flex items-center justify-between py-3"
                    {...("external" in r && { target: "_blank", rel: "noreferrer" })}
                  >
                    {r.label}
                    <ArrowUpRight size={20} aria-hidden className="transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                ) : (
                  <span className="block py-3 text-mute">{r.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <Ticker className="mt-10 md:-mt-14" words={["Bookings", "Call Me", "Collaborations", "Remote"]} />
        <div className="gutter overflow-hidden border-b border-line pt-14 pb-10 md:pt-24 md:pb-14">
          <LetterTitle as="h1" text="Contact Now" className="text-[16.4vw]! md:whitespace-nowrap" />
        </div>
      </section>

      <section className="gutter grid gap-10 pt-14 md:grid-cols-12 md:pt-20">
        <h2 className="type-heading md:col-span-5">Booking and collaboration enquiries</h2>
        <div className="md:col-span-6 md:col-start-7">
          <EnquiryForm />
        </div>
      </section>

      <div className="pt-28 md:pt-40">
        <Pricing n={2} />
      </div>

      <section className="pt-28 md:pt-40">
        <SectionLabel n={3} label="Help center" kana="ヘルプ" right="Clarifications" />
        <div className="gutter grid gap-12 pt-14 md:grid-cols-[45%_1fr] md:pt-24">
          <Reveal>
            <div className="relative h-52 w-34 overflow-hidden rounded-frame">
              <Picture photo={small} fill sizes="140px" frame={0.65} className="object-cover" />
            </div>
            <h2 className="type-heading -mt-7 relative max-w-[11.5em]">Clarifying Deliverables Before They Begin with Real Process and Honest アンサー.</h2>
          </Reveal>
          <Faq />
        </div>
      </section>
    </>
  );
}
