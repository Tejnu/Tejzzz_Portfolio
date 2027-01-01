import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FilmPoster } from "@/components/film/FilmPoster";
import { PhotoSet } from "@/components/gallery/PhotoSet";
import { Picture } from "@/components/media/Picture";
import { MarqueeTitle } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { PillLink, SectionLabel } from "@/components/ui";
import type { Project } from "@/content/types";
import { getProject, getProjects } from "@/lib/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getProject((await params).slug);
  if (!found) return {};
  const { title, description, slug, cover, type } = found.project;
  return {
    title: type === "film" ? `${title} (film)` : title,
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title, description, images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const found = await getProject((await params).slug);
  if (!found) notFound();
  const { project, previous, next } = found;
  const { cover, photos } = project;
  const isFilm = project.type === "film";
  const rest = photos.slice(1);
  // The last wide photo closes the page at full width, or fronts the film when there is one.
  const closing = rest.length > 2 ? rest.findLast((p) => p.width > p.height) : undefined;
  const beside = rest.filter((p) => p !== closing);

  const facts = [
    ["Category", project.category],
    ["Date", project.date ?? project.year],
    ["Client", project.client],
    [isFilm ? "Length" : "Duration", project.duration],
    ["Location", project.location],
    ...(project.credits ?? []).map((c) => [c.role, c.name]),
  ].filter((f): f is [string, string] => Boolean(f[1]));

  return (
    <article>
      <div className="border-b border-line py-12 md:py-16">
        <MarqueeTitle as="h1" text={`${project.title} —`} />
      </div>

      <div className="p-5 md:p-6">
        {isFilm && project.video ? (
          <FilmPoster project={project} preload aspect="aspect-[4/3] md:aspect-video" />
        ) : (
          <div className={`relative overflow-hidden rounded-frame ${cover.height > cover.width ? "aspect-[4/5] md:aspect-[16/11]" : "aspect-[3/2]"}`}>
            <Picture photo={cover} fill sizes="(max-width: 768px) 100vw, 100vw" frame={cover.height > cover.width ? [4 / 5, 16 / 11] : 3 / 2} preload className="object-cover object-[50%_35%]" />
          </div>
        )}
      </div>

      <div className="grid border-y border-line md:grid-cols-[40%_60%]">
        <div className="gutter md:border-r md:border-line">
          <div className="py-10 md:sticky md:top-24">
            <p className="type-heading max-w-[17em]">{project.description}</p>
            <dl className="type-small mt-10">
              {facts.map(([k, v]) => (
                <div key={k} className="flex gap-2 border-b border-line py-4">
                  <dt>{k}:</dt>
                  <dd className="text-mute">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9">
              <PillLink href="/contact">Book similar</PillLink>
            </div>
          </div>
        </div>
        <div className="p-5 md:p-6">
          <PhotoSet photos={beside.length ? beside : [cover]} stack />
        </div>
      </div>

      {!isFilm && project.video && (
        <section className="pt-24 md:pt-32">
          <SectionLabel n={2} label="Film" kana="フィルム" right="From the same show" />
          <Reveal className="p-5 md:p-6">
            <FilmPoster project={{ ...project, cover: closing ?? cover }} aspect="aspect-[4/3] md:aspect-video" />
          </Reveal>
        </section>
      )}

      {closing && (isFilm || !project.video) && (
        <Reveal className="mt-20 md:mt-28">
          <Picture photo={closing} sizes="100vw" className="h-auto w-full" />
        </Reveal>
      )}

      <nav aria-label="More projects" className="mt-24 grid grid-cols-2 border-y border-line md:mt-32">
        <Neighbour project={previous} label="Previous" />
        <Neighbour project={next} label="Next" right />
      </nav>
    </article>
  );
}

function Neighbour({ project, label, right }: { project: Project; label: string; right?: boolean }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor={label}
      className={`group relative isolate flex min-h-[44vw] flex-col justify-between overflow-hidden p-5 md:min-h-[26vw] md:p-6 ${right ? "items-end border-l border-line text-right" : ""}`}
    >
      <Picture
        photo={project.cover}
        fill
        sizes="(max-width: 768px) 50vw, 50vw"
        frame={[1, 1.9]}
        decorative
        className="-z-10 object-cover opacity-30 transition-[opacity,scale] duration-700 ease-out group-hover:scale-105 group-hover:opacity-75 group-focus-visible:opacity-75"
      />
      <span className="type-small">{label}</span>
      <span className="type-heading">
        {project.title}
        <span className="type-small block pt-1">{project.type === "film" ? "Film" : project.category}</span>
      </span>
    </Link>
  );
}
