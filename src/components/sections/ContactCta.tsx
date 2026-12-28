import { contact } from "@/content/site";
import { MarqueeTitle } from "../motion/Marquee";
import { PillLink, SectionLabel } from "../ui";

export function ContactCta({ n }: { n: number }) {
  return (
    <section>
      <SectionLabel n={n} label="Contact" kana="コンタクト" right="Bookings and collabs" />
      <div className="py-20 md:py-28">
        <MarqueeTitle text="Contact Now —" />
        <div className="gutter mt-14 flex flex-col items-center gap-6 text-center">
          <PillLink href="/contact">Get in touch</PillLink>
          <a href={`mailto:${contact.email}`} className="type-small text-mute transition-colors hover:text-paper">
            {contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}
