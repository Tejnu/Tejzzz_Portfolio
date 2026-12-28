import Link from "next/link";
import { site } from "@/content/site";
import { Marquee } from "./motion/Marquee";

/** Text that flips over in 3D to a copy of itself when its `group` is hovered. */
export function Roll({ children }: { children: string }) {
  return (
    <span className="relative inline-block align-top perspective-[300px]">
      <span className="block origin-bottom transition duration-500 ease-out group-hover:-translate-y-full group-hover:rotate-x-90 group-hover:opacity-0">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 origin-top translate-y-full -rotate-x-90 opacity-0 transition duration-500 ease-out group-hover:translate-y-0 group-hover:rotate-x-0 group-hover:opacity-100"
      >
        {children}
      </span>
    </span>
  );
}

export const pillClass =
  "group inline-flex h-11 items-center rounded-full border-2 border-paper px-4 text-[1.375rem] leading-none font-bold tracking-[-0.02em] whitespace-nowrap uppercase transition-colors duration-300 hover:bg-paper hover:text-ink disabled:opacity-50";

export function PillLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className={pillClass}>
      <Roll>{children}</Roll>
    </Link>
  );
}

/** The © label row that opens every section. */
export function SectionLabel({ n, label, kana, right }: { n: number; label: string; kana: string; right: string }) {
  return (
    <div className="type-label gutter flex justify-between gap-4 border-b border-line pb-4">
      <p className="whitespace-nowrap md:flex-1">
        © {label} <span lang="ja">{kana}</span>
      </p>
      <p className="hidden flex-1 text-soft md:block">
        ({site.code} — {String(n).padStart(2, "0")})
      </p>
      <p className="text-right whitespace-nowrap text-soft max-sm:overflow-hidden max-sm:text-ellipsis md:flex-1">{right}</p>
    </div>
  );
}

/** White strip of moving keywords. */
export function Ticker({ words, className = "" }: { words: string[]; className?: string }) {
  return (
    <Marquee time={36} className={`bg-paper text-ink ${className}`}>
      {words.map((w) => (
        <span key={w} className="px-10 text-base leading-6 font-semibold whitespace-nowrap md:px-24">
          {w}
        </span>
      ))}
    </Marquee>
  );
}
