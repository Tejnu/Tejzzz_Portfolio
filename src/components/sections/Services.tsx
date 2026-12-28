import { services } from "@/content/site";
import { LetterTitle, Reveal } from "../motion/Reveal";
import { SectionLabel, Ticker } from "../ui";

export function Services({ n }: { n: number }) {
  return (
    <section id="services">
      <SectionLabel n={n} label="Capabilities" kana="サービス内容" right="Photo and film" />
      <div className="gutter flex items-start gap-2 pt-20 pb-16 md:pt-24">
        <LetterTitle text="Services" />
        <span className="type-heading" aria-hidden>
          ({services.length})
        </span>
      </div>
      <Ticker words={["Precise", "Structured", "Focused", "Visual Language"]} />
      <ol className="gutter mt-14 md:mt-20 md:pl-[37.6%]">
        {services.map((s, i) => (
          <li key={s.title} className="border-t border-line last:border-b">
            <Reveal className="group grid grid-cols-2 gap-x-5 py-8 md:grid-cols-[18%_42%_40%] md:gap-0 md:py-11">
              <span className="type-small hidden pt-1 md:block">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="type-title pr-4 transition-transform duration-500 ease-out group-hover:translate-x-3">{s.title}</h3>
              <p className="type-small text-mute transition-colors duration-500 group-hover:text-paper">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
