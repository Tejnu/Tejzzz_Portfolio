import type { Project } from "@/content/types";
import { Picture } from "../media/Picture";
import { PlayFilm } from "./PlayFilm";

const meta = (p: Project) => [p.category, p.year].filter(Boolean).join(", ");

/** Wide still that plays the film. The white strip along the middle is the play control. */
export function FilmPoster({ project, sizes = "(max-width: 768px) 100vw, 100vw", aspect = "aspect-video", preload }: { project: Project; sizes?: string; aspect?: string; preload?: boolean }) {
  return (
    <PlayFilm film={{ title: project.title, meta: meta(project), video: project.video!, poster: project.cover.src }}>
      <span className={`relative block overflow-hidden rounded-frame ${aspect}`}>
        <Picture photo={project.cover} fill sizes={sizes} frame={[4 / 3, 16 / 9]} preload={preload} decorative className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]" />
        <span className="absolute inset-x-0 top-1/2 flex h-6 -translate-y-1/2 items-center justify-between bg-paper px-5 text-base leading-6 font-semibold text-ink transition-[height] duration-500 ease-out group-hover:h-14 md:px-10">
          <span>Play film</span>
          <span className="max-sm:hidden">{project.title}</span>
          <span>{project.type === "film" ? project.duration : "Film"}</span>
        </span>
      </span>
    </PlayFilm>
  );
}
