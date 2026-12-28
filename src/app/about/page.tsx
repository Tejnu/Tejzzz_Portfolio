import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Picture } from "@/components/media/Picture";
import { MarqueeTitle } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { ContactCta } from "@/components/sections/ContactCta";
import { Experience } from "@/components/sections/Experience";
import { Profile } from "@/components/sections/Profile";
import { Services } from "@/components/sections/Services";
import { SectionLabel } from "@/components/ui";
import { about, site, socials } from "@/content/site";
import { resolvePhoto } from "@/lib/media";

export const metadata: Metadata = {
  title: "About",
  description: about.lead,
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const photo = await resolvePhoto(about.photo);
  return (
    <>
      <div className="border-b border-line py-12 md:py-16">
        <MarqueeTitle as="h1" text={`About ${site.name} —`} />
      </div>
      <section className="gutter grid gap-10 pt-6 md:grid-cols-12 md:gap-5">
        <div className="relative aspect-[4/5] overflow-hidden rounded-frame md:col-span-5">
          <Picture photo={photo} fill preload sizes="(max-width: 768px) 100vw, 42vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-between gap-14 md:col-span-6 md:col-start-7">
          <p className="type-heading">{about.lead}</p>
          <div>
            {about.sections.map((s) => (
              <Reveal key={s.title} className="grid gap-3 border-t border-line py-7 md:grid-cols-[34%_1fr]">
                <h2 className="type-title">{s.title}</h2>
                <p className="type-body text-mute">{s.text}</p>
              </Reveal>
            ))}
            <ul className="border-t border-line">
              {socials.map((s) => (
                <li key={s.href} className="border-b border-line">
                  <a href={s.href} target="_blank" rel="noreferrer" className="type-title group flex items-center justify-between py-4">
                    {s.label}
                    <ArrowUpRight size={20} aria-hidden className="transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="pt-28 md:pt-40">
        <SectionLabel n={2} label="Personal profile" kana="プロフィール" right="Visual thinker" />
        <Profile />
      </section>
      <div className="pt-28 md:pt-44">
        <Services n={3} />
      </div>
      <div className="pt-28 md:pt-40">
        <Experience n={4} />
      </div>
      <div className="pt-28 md:pt-40">
        <ContactCta n={5} />
      </div>
    </>
  );
}
