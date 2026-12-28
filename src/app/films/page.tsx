import type { Metadata } from "next";
import { FilmDeck } from "@/components/film/FilmDeck";
import { MarqueeTitle } from "@/components/motion/Marquee";
import { Ticker } from "@/components/ui";
import { filmPlaceholders } from "@/content/projects";
import { filmCategories } from "@/content/types";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Films",
  description: "Films by Tejzzz®: artist performances, event aftermovies, travel films, brand videos and short-form edits.",
  alternates: { canonical: "/films" },
};

export default async function FilmsPage() {
  const films = (await getProjects()).filter((p) => p.type === "film" && p.video);
  return (
    <>
      <div className="border-b border-line py-12 md:py-16">
        <MarqueeTitle as="h1" text="Films©" time={18} />
      </div>
      <Ticker words={[...filmCategories]} />
      <div className="overflow-x-clip pt-12 md:pt-20">
        <FilmDeck films={films} slots={filmPlaceholders} />
      </div>
    </>
  );
}
