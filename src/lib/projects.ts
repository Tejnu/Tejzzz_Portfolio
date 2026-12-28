import "server-only";
import { cache } from "react";
import { singles } from "@/content/gallery";
import { projects as inputs } from "@/content/projects";
import type { GalleryPhoto, PhotoCategory, Project } from "@/content/types";
import { resolvePhotos } from "./media";

export const getProjects = cache(
  (): Promise<Project[]> =>
    Promise.all(
      inputs.map(async ({ gallery = [], ...project }) => {
        const photos = await resolvePhotos([project.cover, ...gallery]);
        return { ...project, cover: photos[0], photos };
      }),
    ),
);

export async function getProject(slug: string) {
  const all = await getProjects();
  const i = all.findIndex((p) => p.slug === slug);
  if (i < 0) return null;
  const at = (n: number) => all[(n + all.length) % all.length];
  return { project: all[i], previous: at(i - 1), next: at(i + 1) };
}

/** Project photos and singles, alternated so the unfiltered gallery doesn't clump by project. */
export async function getGallery(): Promise<GalleryPhoto[]> {
  const fromProjects = (await getProjects())
    .filter((p) => p.type === "photo")
    .map((p) =>
      p.photos.map((photo) => ({
        ...photo,
        category: photo.category ?? (p.category as PhotoCategory),
        project: { slug: p.slug, title: p.title, year: p.year },
      })),
    );
  const groups: GalleryPhoto[][] = [...fromProjects, await resolvePhotos(singles)];

  // Each photo sits at its relative position within its group; sorting by that interleaves them.
  return groups
    .flatMap((g) => g.map((photo, i) => ({ photo, at: (i + 0.5) / g.length })))
    .sort((a, b) => a.at - b.at)
    .map(({ photo }) => photo);
}
