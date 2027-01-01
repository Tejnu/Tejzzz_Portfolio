import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Picture } from "@/components/media/Picture";
import { MarqueeTitle } from "@/components/motion/Marquee";
import { Parallax } from "@/components/motion/Parallax";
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
      <Parallax amount={30} className="overflow-hidden">
        <Picture photo={photo} preload sizes="(max-width: 768px) 100vw, 100vw" frame={[0.7, 1.6]} className="-my-8 h-[62svh] w-full object-cover object-[45%_15%] md:h-[92svh]" />
      </Parallax>
      <section className="gutter grid gap-10 pt-12 md:grid-cols-12 md:gap-5 md:pt-20">
        <p className="type-heading md:col-span-5">{about.lead}</p>
        <div className="md:col-span-6 md:col-start-7">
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
