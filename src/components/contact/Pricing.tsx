import { Check, Minus } from "lucide-react";
import { pricing } from "@/content/site";
import { LetterTitle, Reveal } from "../motion/Reveal";
import { SectionLabel, Ticker } from "../ui";

export function Pricing({ n }: { n: number }) {
  return (
    <section id="pricing">
      <SectionLabel n={n} label="Editing prices" kana="プラン" right="Custom quotes" />
      <div className="gutter pt-20 pb-16 md:pt-24">
        <LetterTitle text="Pick Plans." />
      </div>
      <Ticker words={["Custom Options", "Transparent", "Editing Packages", "Pricing Tiers"]} />
      <ul className="gutter mt-14 grid gap-5 md:mt-20 lg:grid-cols-3">
        {pricing.map((p, i) => (
          <li key={p.name}>
            <Reveal delay={i * 0.08} className="h-full rounded-frame border border-line transition-colors duration-500 hover:border-mute">
              <div className="border-b border-line p-5">
                <p className="flex items-baseline">
                  <span className="type-statement">{p.price}</span>
                  <span className="type-body text-mute">{p.unit}</span>
                </p>
                <h3 className="type-title mt-6">{p.name}</h3>
                <p className="type-body mt-2 text-mute">{p.text}</p>
              </div>
              <ul className="type-body grid gap-3 p-5 py-7">
                {p.includes.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check size={18} className="mt-0.5 shrink-0" aria-hidden /> {f}
                  </li>
                ))}
                {p.excludes.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[#777]">
                    <Minus size={18} className="mt-0.5 shrink-0" aria-hidden />
                    <span><span className="sr-only">Not included: </span>{f}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
