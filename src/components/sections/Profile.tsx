import { about } from "@/content/site";
import { resolvePhotos } from "@/lib/media";
import { Picture } from "../media/Picture";
import { Parallax } from "../motion/Parallax";
import { ScrollText } from "../motion/ScrollText";
import { PillLink } from "../ui";

/** The statement over two drifting photographs. */
export async function Profile({ cta }: { cta?: { href: string; label: string } }) {
  const [a, b] = await resolvePhotos(about.photos);
  return (
    <div className="gutter relative isolate grid grid-cols-12 pt-16 md:pt-20">
      <Parallax amount={90} className="col-span-6 col-start-7 row-start-1 -z-10 md:col-span-4 md:col-start-2">
        <div className="relative aspect-[5/7] overflow-hidden rounded-frame brightness-75">
          <Picture photo={a} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover object-[38%_50%]" />
        </div>
      </Parallax>
      <ScrollText
        text={about.statement}
        className="type-statement col-span-12 col-start-1 row-start-1 self-center md:col-span-9 md:col-start-3 md:mt-40"
      />
      <Parallax amount={40} className="col-span-9 -z-10 mt-10 md:col-span-7 md:col-start-4 md:-mt-16">
        <div className="relative aspect-[6/5] overflow-hidden rounded-frame brightness-75">
          <Picture photo={b} fill sizes="(max-width: 768px) 75vw, 58vw" className="object-cover" />
        </div>
      </Parallax>
      {cta && (
        <div className="col-span-12 mt-16 flex justify-center md:mt-20">
          <PillLink href={cta.href}>{cta.label}</PillLink>
        </div>
      )}
    </div>
  );
}
