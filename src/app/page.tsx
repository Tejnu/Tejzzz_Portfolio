import { FilmPoster } from "@/components/film/FilmPoster";
import { PlayFilm } from "@/components/film/PlayFilm";
import { Picture } from "@/components/media/Picture";
import { MarqueeTitle } from "@/components/motion/Marquee";
import { Parallax } from "@/components/motion/Parallax";
import { LetterTitle, Reveal } from "@/components/motion/Reveal";
import { HeroTilt, Tilt } from "@/components/motion/Tilt";
import { ContactCta } from "@/components/sections/ContactCta";
import { Experience } from "@/components/sections/Experience";
import { Helix } from "@/components/sections/Helix";
import { Profile } from "@/components/sections/Profile";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Services } from "@/components/sections/Services";
import { PillLink, SectionLabel, Ticker } from "@/components/ui";
import { home, site } from "@/content/site";
import type { Project } from "@/content/types";
import { resolvePhoto, resolvePhotos } from "@/lib/media";
import { getGallery, getProjects } from "@/lib/projects";

/** Staggered positions from the original "Featured Works" layout, repeated if there are more projects. */
const layout = [
  { box: "md:col-span-6", aspect: "aspect-[4/5] md:aspect-[1/1]", sizes: "50vw", drift: 0 },
  { box: "md:col-span-4 md:col-start-9 md:-mt-25", aspect: "aspect-[4/5] md:aspect-[12/11]", sizes: "34vw", drift: 50 },
  { box: "md:col-span-8 md:col-start-5 md:mt-36", aspect: "aspect-[4/5] md:aspect-[18/13]", sizes: "66vw", drift: 30 },
  { box: "md:col-span-8 md:mt-40", aspect: "aspect-[4/5] md:aspect-[2/1]", sizes: "66vw", drift: 0 },
  { box: "md:col-span-4 md:col-start-9 md:mt-28", aspect: "aspect-[4/5]", sizes: "34vw", drift: 50 },
];

export default async function Home() {
  const [projects, gallery, hero, intro] = await Promise.all([
    getProjects(),
    getGallery(),
    resolvePhoto(home.heroPhoto),
    resolvePhotos(home.introPhotos),
  ]);
  const works = projects.filter((p) => p.featured && p.type === "photo");
  const films = projects.filter((p) => p.featured && p.type === "film" && p.video);
  const heroFilm = projects.find((p) => p.slug === home.heroFilm && p.video);
  const wide = gallery.filter((p) => !p.project && p.width > p.height).slice(0, 8);

  return (
    <>
      <Hero hero={hero} film={heroFilm} />

      <section className="pt-10 md:pt-0">
        <div className="mt-14 md:mt-24">
          <SectionLabel n={2} label="Introduction" kana="ビジュアル" right="Visual creator" />
        </div>
        <div className="relative">
          <div className="gutter relative z-10 grid gap-10 pt-10 md:grid-cols-[33.5%_1fr] md:gap-9 md:pt-14">
            <Reveal>
              <div className="relative aspect-[3/4] overflow-hidden rounded-frame md:aspect-[4/7]">
                <Picture photo={intro[0]} fill sizes="(max-width: 768px) 100vw, 34vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="type-heading max-w-[18.5em]">{home.intro}</p>
              <p className="type-body mt-6 max-w-md text-mute">{site.description}</p>
              <div className="mt-9">
                <PillLink href="/contact">Contact</PillLink>
              </div>
            </Reveal>
          </div>
          <Ticker className="mt-14 md:absolute md:inset-x-0 md:top-[46%] md:mt-0" words={["Visual", "Freelancer", "Live Events", "Post-production"]} />
          <Parallax amount={50} className="gutter relative z-10 mt-14 md:-mt-[24vw] md:pl-[46.6%]">
            <Picture photo={intro[1]} sizes="(max-width: 768px) 100vw, 42vw" className="h-auto w-full rounded-frame md:w-[80%]" />
          </Parallax>
        </div>
      </section>

      <section className="pt-28 md:pt-40">
        <SectionLabel n={3} label="Featured projects" kana="プロジェクト" right="Photography" />
        <div className="border-b border-line py-16 md:py-20">
          <MarqueeTitle text="Featured Works©" />
        </div>
        <Reveal className="gutter pt-14 md:pt-20">
          <p className="type-lead max-w-[23.5em] indent-[6em]">{home.worksIntro}</p>
          <div className="mt-9">
            <PillLink href="/work">See works</PillLink>
          </div>
        </Reveal>
        <div className="gutter mt-16 grid items-start gap-x-5 gap-y-14 md:grid-cols-12 md:gap-y-0">
          {works.map((p, i) => {
            const l = layout[i % layout.length];
            return (
              <Parallax key={p.slug} amount={l.drift} className={l.box}>
                <ProjectCard project={p} n={i + 1} aspect={l.aspect} sizes={`(max-width: 768px) 100vw, ${l.sizes}`} />
              </Parallax>
            );
          })}
        </div>
      </section>

      <section className="pt-28 md:pt-52">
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

function Hero({ hero, film }: { hero: Awaited<ReturnType<typeof resolvePhoto>>; film?: Project }) {
  const mark = (
    <>
      Tejzzz<span className="align-[0.42em] text-[0.42em] leading-none tracking-normal">®</span>
    </>
  );
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden border-b border-line md:min-h-[calc(100svh-5.5rem)]">
      <div className="photo-open absolute inset-0 -z-10 bg-ink">
        <Picture photo={hero} fill sizes="100vw" preload className="object-cover object-[50%_60%] opacity-65" />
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
        {film && (
          <div className="tile-swing w-52 self-end md:mr-[5%] md:w-[clamp(15rem,24vw,26rem)] md:self-start md:pt-3">
            <PlayFilm film={{ title: film.title, meta: [film.category, film.year].filter(Boolean).join(", "), video: film.video!, poster: film.cover.src }}>
              <Tilt max={14}>
                <span className="relative block aspect-video overflow-hidden rounded-frame">
                  <Picture photo={film.cover} fill sizes="24vw" decorative className="object-cover" />
                </span>
              </Tilt>
              <span className="type-small mt-2 flex justify-between">
                <span>Play film</span>
                <span>{film.duration}</span>
              </span>
            </PlayFilm>
          </div>
        )}
      </div>
      <div className="strip-in">
        <Ticker words={["Photography", "Film", "Creative Direction", "Editing"]} />
      </div>
      <HeroTilt>
        <div aria-hidden className="name-land relative py-[0.09em] text-center text-[min(26vw,39svh)] leading-[0.98] font-semibold tracking-[-0.0573em] whitespace-nowrap text-red">
          <p className="name-ghost">{mark}</p>
          <p className="name-wipe absolute inset-0 py-[0.09em]">{mark}</p>
        </div>
      </HeroTilt>
    </section>
  );
}
