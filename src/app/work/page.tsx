import type { Metadata } from "next";
import { LetterTitle, Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Every photography and film project by Tejzzz®.",
  alternates: { canonical: "/work" },
};

/** The original "All Works" page: a pinned title with the projects scrolling past. */
export default async function WorkPage() {
  const projects = await getProjects();
  return (
    <div className="grid border-b border-line md:grid-cols-2">
      <div className="gutter md:border-r md:border-line">
        <div className="flex items-end py-14 md:sticky md:top-22 md:h-[calc(100svh-5.5rem)] md:pb-10">
          <div className="flex items-end gap-1">
            <LetterTitle as="h1" text="All Works" className="max-w-[3.6em] leading-[0.95]" />
            <span aria-hidden className="type-heading pb-[8.4vw]">
              ({projects.length})
            </span>
          </div>
        </div>
      </div>
      <div className="gutter grid gap-14 pb-16 md:py-6">
        {projects.map((p, i) => (
          <Reveal key={p.slug}>
            <ProjectCard
              project={p}
              n={i + 1}
              sizes="(max-width: 768px) 100vw, 50vw"
              aspect={p.cover.height > p.cover.width ? "aspect-[4/5]" : "aspect-[5/4]"}
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
