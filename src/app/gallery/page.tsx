import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryBrowser, GalleryView } from "@/components/gallery/GalleryBrowser";
import { GalleryIntro } from "@/components/gallery/GalleryIntro";
import { SectionLabel } from "@/components/ui";
import { getGallery } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs by Tejzzz®: live events, portraits, fashion, street, travel and lifestyle.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const photos = await getGallery();
  // One photo per project or category first, so the opening shows the range.
  const source = (p: (typeof photos)[number]) => p.project?.slug ?? p.category;
  const intro = photos.filter((p, i) => photos.findIndex((q) => source(q) === source(p)) === i);
  return (
    <>
      <GalleryIntro photos={[...intro, ...photos.filter((p) => !intro.includes(p))].slice(0, 8)} />
      <section className="pt-14 md:pt-20">
        <SectionLabel n={1} label="Photographs" kana="ギャラリー" right="Select to enlarge" />
        <Suspense fallback={<GalleryView photos={photos} active={null} />}>
          <GalleryBrowser photos={photos} />
        </Suspense>
      </section>
    </>
  );
}
