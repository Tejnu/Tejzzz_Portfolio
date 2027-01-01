import Link from "next/link";
import type { Project } from "@/content/types";
import { Picture } from "../media/Picture";
import { Tilt } from "../motion/Tilt";
import { Roll } from "../ui";

/**
 * Project card from the original site: the photo with a smaller copy of itself inset.
 * The card turns towards the pointer with the inset and name strip floating above it; on hover the
 * inset opens to the full frame.
 */
export function ProjectCard({ project, n, sizes, aspect, frame }: { project: Project; n: number; sizes: string; aspect: string; frame: number | [number, number] }) {
  return (
    <Link href={`/work/${project.slug}`} data-cursor="View" className="group block">
      <Tilt max={5}>
        <div className={`relative transform-3d ${aspect}`}>
          <div className="absolute inset-0 overflow-hidden rounded-frame">
            <Picture photo={project.cover} fill sizes={sizes} frame={frame} className="object-cover object-[50%_38%]" />
          </div>
          <div className="absolute inset-0 translate-z-3 transition-[clip-path] duration-700 ease-out [clip-path:inset(25%_25%_25%_25%_round_10px)] group-hover:[clip-path:inset(0%_0%_0%_0%_round_10px)] group-focus-visible:[clip-path:inset(0%_0%_0%_0%_round_10px)]">
          <Picture photo={project.cover} fill sizes={sizes} frame={frame} decorative className="scale-[0.52] object-cover object-[50%_38%] transition-transform duration-700 ease-out group-hover:scale-100 group-focus-visible:scale-100" />
        </div>
          <span aria-hidden className="absolute inset-x-0 top-[calc(50%-0.75rem)] h-6 translate-z-8 scale-y-0 bg-paper text-center text-base leading-6 font-semibold text-ink transition-transform duration-500 ease-out group-hover:scale-y-100">
            {project.title}
          </span>
        </div>
      </Tilt>
      <div className="mt-5">
        <div className="type-title flex justify-between gap-4">
          <h3>
            <Roll>{project.title}</Roll>
          </h3>
          <span aria-hidden>({String(n).padStart(2, "0")})</span>
        </div>
        <p className="type-small mt-1 text-mute">
          {/* A project named after its category shows its client instead of repeating itself. */}
          {[project.title === project.category ? project.client : project.category, project.year].filter(Boolean).join(", ")}
        </p>
      </div>
    </Link>
  );
}
