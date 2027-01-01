import { FilmPoster } from "@/components/film/FilmPoster";
import { Picture } from "@/components/media/Picture";
import { MarqueeTitle } from "@/components/motion/Marquee";
import { LetterTitle, Reveal } from "@/components/motion/Reveal";
import { HeroTilt } from "@/components/motion/Tilt";
import { ContactCta } from "@/components/sections/ContactCta";
import { Experience } from "@/components/sections/Experience";
import { Helix } from "@/components/sections/Helix";
import { HeroReel, ReelBackground, ReelButton } from "@/components/sections/HeroReel";
import { Profile } from "@/components/sections/Profile";
import { PullBack } from "@/components/sections/PullBack";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Services } from "@/components/sections/Services";
import { PillLink, SectionLabel, Ticker } from "@/components/ui";
import { home, site } from "@/content/site";
import type { Project } from "@/content/types";
import { resolvePhoto } from "@/lib/media";
import { getGallery, getProjects } from "@/lib/projects";
import { tileSpans } from "@/lib/tiles";

/** Written out in full so Tailwind can find the class names. */
const tileWidth: Record<number, string> = {
  4: "md:col-span-4",
  5: "md:col-span-5",
  7: "md:col-span-7",
  12: "md:col-span-12",
};

export default async function Home() {
  const [projects, gallery, intro, footageStill] = await Promise.all([
    getProjects(),
    getGallery(),
    resolvePhoto(home.introPhoto),
    resolvePhoto(home.cameraStill),
  ]);
  const works = projects.filter((p) => p.featured && p.type === "photo");
  const spans = tileSpans(works.length);
  const films = projects.filter((p) => p.featured && p.type === "film" && p.video);
  const wide = gallery.filter((p) => !p.project && p.width > p.height).slice(0, 8);

  return (
    <>
      <Hero reel={projects.filter((p) => p.video && p.background)} />

      <section>
        <div className="pt-14 md:pt-20">
          <SectionLabel n={2} label="Introduction" kana="ビジュアル" right="Behind the camera" />
        </div>
        <PullBack photo={intro} screen={home.cameraScreen} video={home.cameraFootage} poster={footageStill}>
          <div className="grid items-end gap-6 md:grid-cols-[1.9fr_1fr] md:gap-10">
            <h2 className="text-[clamp(2rem,min(5vw,8.4svh),5.75rem)] leading-none font-medium tracking-[-0.03em]">{home.intro}</h2>
            <div>
              <p className="type-body max-w-md text-soft">{site.description}</p>
              <div className="mt-5 md:mt-7">
                <PillLink href="/contact">Contact</PillLink>
              </div>
            </div>
          </div>
        </PullBack>
        <Ticker words={["Visual", "Freelancer", "Live Events", "Post-production"]} />
      </section>

      <section className="pt-28 md:pt-40">
        <SectionLabel n={3} label="Featured projects" kana="プロジェクト" right="Photos" />
        <div className="border-b border-line py-16 md:py-20">
          <MarqueeTitle text="Featured Works©" />
        </div>
        <Reveal className="gutter pt-14 md:pt-20">
          <p className="type-lead max-w-[23.5em] indent-[6em]">{home.worksIntro}</p>
          <div className="mt-9">
            <PillLink href="/work">See works</PillLink>
          </div>
        </Reveal>
        <div className="gutter mt-16 grid gap-x-5 gap-y-12 md:mt-20 md:grid-cols-12 md:gap-y-14">
          {works.map((p, i) => (
            <Reveal key={p.slug} className={tileWidth[spans[i]]}>
              <ProjectCard
                project={p}
                n={i + 1}
                aspect="aspect-[4/5] md:aspect-auto md:h-[40vw]"
                frame={[4 / 5, ((spans[i] / 12) * 100) / 40]}
                sizes={`(max-width: 768px) 100vw, ${Math.round((spans[i] / 12) * 100)}vw`}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pt-28 md:pt-40">
        <SectionLabel n={4} label="Photographs" kana="フォト" right="Travel, street, live" />
        <Helix photos={wide} />
        <div className="flex justify-center pt-12 md:pt-4">
          <PillLink href="/gallery">Open gallery</PillLink>
        </div>
      </section>

      <section className="pt-28 md:pt-40">
        <SectionLabel n={5} label="Filmmaking" kana="フィルム" right="Motion and edit" />
        <div className="gutter flex items-end justify-between gap-6 pt-20 pb-12 md:pt-24">
          <LetterTitle text="Films" />
          <div className="hidden pb-3 md:block">
            <PillLink href="/films">See films</PillLink>
          </div>
        </div>
        {films.map((f) => (
          <Reveal key={f.slug} className="mb-12 md:px-6">
            <FilmPoster project={f} aspect="aspect-[4/3] max-md:rounded-none md:aspect-[21/10]" />
            <div className="type-title mt-3 flex justify-between gap-6 max-md:px-5">
              <h3>{f.title}</h3>
              <p className="text-right text-mute">{[f.category, f.year].filter(Boolean).join(", ")}</p>
            </div>
          </Reveal>
        ))}
        <div className="gutter md:hidden">
          <PillLink href="/films">See films</PillLink>
        </div>
      </section>

      <div className="pt-28 md:pt-40">
        <Services n={6} />
      </div>

      <section className="pt-28 md:pt-44">
        <SectionLabel n={7} label="Personal profile" kana="プロフィール" right="Visual thinker" />
        <Profile cta={{ href: "/about", label: "About Tejzzz" }} />
      </section>

      <div className="pt-28 md:pt-44">
        <Experience n={8} />
      </div>
      <div className="pt-28 md:pt-40">
        <ContactCta n={9} />
      </div>
    </>
  );
}

async function Hero({ reel }: { reel: Project[] }) {
  const still = await resolvePhoto(reel[0]?.background?.firstFrame ?? home.introPhoto);
  const films = reel.map((p) => ({
    title: p.title,
    duration: p.duration,
    video: p.video!,
    poster: p.cover.src,
    loop: p.background!.loop,
    loopSmall: p.background!.loopSmall,
  }));
  const mark = (
    <>
      Tejzzz<span className="align-[0.42em] text-[0.42em] leading-none tracking-normal">®</span>
    </>
  );
  return (
    <HeroReel films={films}>
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden border-b border-line md:min-h-[calc(100svh-5.5rem)]">
        <div className="photo-open absolute inset-0 isolate -z-10 bg-ink">
          <Picture photo={still} fill sizes="100vw" preload decorative className="-z-10 object-cover" />
          {films.length > 0 && <ReelBackground />}
          {/* Holds the footage back so the headline stays readable over bright shots. */}
          <div className="absolute inset-0 -z-10 bg-ink/50" />
        </div>
        <div className="gutter flex flex-1 flex-col justify-between gap-8 pt-6 pb-8 md:flex-row md:pt-5">
          <h1 className="type-heading">
            {home.headline.map((line, i) => (
              <span key={line} className="-mb-[0.18em] block overflow-hidden pb-[0.18em]">
                <span className="line-up block" style={{ "--n": i } as React.CSSProperties}>
                  {line}{" "}
                </span>
              </span>
            ))}
            <span className="sr-only">
              {site.name}, {site.roles.join(", ")}
            </span>
          </h1>
          <div className="tile-swing self-end md:self-start md:pt-2">{films.length > 0 && <ReelButton />}</div>
        </div>
        <div className="strip-in">
          <Ticker words={["Photography", "Film", "Creative Direction", "Editing"]} />
        </div>
        <HeroTilt>
          <div
            aria-hidden
            className="name-land relative py-[0.09em] text-center text-[min(26vw,39svh)] leading-[0.98] font-semibold tracking-[-0.0573em] whitespace-nowrap text-red"
          >
            <p className="name-ghost">{mark}</p>
            <p className="name-wipe absolute inset-0 py-[0.09em]">{mark}</p>
          </div>
        </HeroTilt>
      </section>
    </HeroReel>
  );
}
