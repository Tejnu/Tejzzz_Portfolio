import Link from "next/link";
import { achievements, collaborations, experience } from "@/content/site";
import { Reveal } from "../motion/Reveal";
import { WordCycle } from "../motion/WordCycle";
import { SectionLabel, Ticker } from "../ui";

export function Experience({ n }: { n: number }) {
  return (
    <section>
      <SectionLabel n={n} label="Experience" kana="エクスペリエンス" right="Visual craft" />
      <div className="gutter pt-20 pb-14 md:pt-24">
        <WordCycle words={["Practice.", "Craft.", "Tenure."]} label="Experience" />
      </div>
      <Ticker words={["Live Events", "Creative Collabs", "Studio", "Creative Partnerships"]} />
      <div className="gutter mt-14 md:mt-20">
        <ul>
          {experience.map((e) => (
            <li key={e.name + e.role} className="type-body grid grid-cols-2 gap-y-5 border-t border-line py-5 md:grid-cols-4">
              <span>{e.name}</span>
              <span className="text-right md:text-left">{e.period}</span>
              <span>{e.role}</span>
              <span className="text-right">{e.place}</span>
            </li>
          ))}
        </ul>
        <h3 className="type-small mt-16 mb-6 text-mute">Selected collaborations</h3>
        <ul>
          {collaborations.map((c) => (
            <li key={c.name} className="border-t border-line last:border-b">
              <Reveal>
                <Link href={`/work/${c.slug}`} data-cursor="View" className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-6 md:py-8">
                  <span className="type-statement transition-transform duration-500 ease-out group-hover:translate-x-4">{c.name}</span>
                  <span className="type-title text-mute transition-colors duration-500 group-hover:text-paper">{c.work}</span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        {achievements.length > 0 && (
          <>
            <h3 className="type-small mt-16 mb-6 text-mute">Achievements</h3>
            <ul>
              {achievements.map((a) => (
                <li key={a.title} className="type-body grid gap-y-2 border-t border-line py-5 md:grid-cols-[2fr_2fr_auto]">
                  <span>{a.title}</span>
                  <span className="text-mute">{a.detail}</span>
                  <span>{a.year}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
