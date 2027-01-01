import Link from "next/link";
import { closing, closingStrip, nav, socials } from "@/content/site";
import { resolvePhotos } from "@/lib/media";
import { Picture } from "../media/Picture";
import { Marquee } from "../motion/Marquee";
import { SectionLabel, Ticker } from "../ui";
import { BackToTop } from "./BackToTop";

/** Widths of the moving photos, repeated in order. Heights follow each photo or its crop. */
const shapes = [
  "w-28 aspect-[2/3] md:w-34",
  "w-34 aspect-[7/5] md:w-40",
  "w-32 aspect-[7/9] md:w-38",
  "w-34 aspect-[2/3] md:w-42",
  "w-34 aspect-[7/5] md:w-40",
  "w-28 aspect-[2/3] md:w-34",
  "w-40 aspect-[7/5] md:w-48",
  "w-40 aspect-square md:w-48",
];

export async function Footer() {
  const strip = await resolvePhotos(closingStrip);
  const links = [...nav.slice(0, 2), { label: "Work", href: "/work" }, ...nav.slice(2)];
  return (
    <footer className="pt-28 md:pt-40">
      <SectionLabel n={12} label="Final section" kana="クロージング" right="Studio wrap" />
      <Marquee time={50} className="mt-10 md:mt-16">
        {strip.map((photo, i) => (
          <div key={photo.src} className={`relative mr-3 shrink-0 self-start overflow-hidden rounded-frame ${shapes[i % shapes.length]}`}>
            <Picture photo={photo} fill sizes="200px" frame={0.66} className="object-cover" decorative />
          </div>
        ))}
      </Marquee>
      <Ticker className="mt-20 md:mt-28" words={["Independent", "Photography", "Multidisciplinary", "Film"]} />
      <div className="gutter mx-auto mt-20 flex max-w-150 flex-col items-center gap-8 text-center">
        <p className="type-small">{closing}</p>
        <BackToTop />
      </div>
      <div className="type-small gutter mt-20 flex flex-col justify-between gap-8 border-b border-line pb-6 md:flex-row">
        <LinkList title="Quick Links" links={links} />
        <LinkList title="Networks" links={socials} right />
      </div>
      <p className="py-[0.12em] text-center text-[31.2vw] leading-[0.9] font-semibold tracking-[-0.0477em]" style={{ fontFamily: "'Inter Year', var(--font-inter)" }}>
        ©{new Date().getFullYear()}
      </p>
    </footer>
  );
}

function LinkList({ title, links, right }: { title: string; links: { label: string; href: string }[]; right?: boolean }) {
  return (
    <div className={right ? "md:text-right" : ""}>
      <p>{title}</p>
      <ul className={`mt-0.5 flex flex-wrap text-mute ${right ? "md:justify-end" : ""}`}>
        {links.map((l, i) => {
          const external = l.href.startsWith("http");
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-block py-1.5 transition-colors hover:text-paper md:py-0.5"
                {...(external && { target: "_blank", rel: "noreferrer" })}
              >
                {l.label}
              </Link>
              {i < links.length - 1 && <span aria-hidden>,&nbsp;</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
