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
            <li key={e.role} className="border-t border-line last:border-b">
              <Reveal className="group grid items-baseline gap-x-5 gap-y-2 py-7 md:grid-cols-[1fr_2.2fr_auto] md:py-10">
                <p className="type-title order-2 text-mute md:order-none">{e.name}</p>
                <p className="text-[clamp(2.5rem,7.4vw,9rem)] leading-[0.95] font-semibold tracking-[-0.04em] transition-transform duration-700 ease-out group-hover:translate-x-4">
                  {e.role}
                </p>
                <p className="type-title order-3 flex items-center gap-3 tabular-nums md:order-none">
                  {e.now && (
                    <span className="relative flex size-2.5">
                      <span className="absolute inset-0 animate-ping rounded-full bg-red" />
                      <span className="size-2.5 rounded-full bg-red" />
                      <span className="sr-only">Current role:</span>
                    </span>
                  )}
                  {e.period}
                </p>
              </Reveal>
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
