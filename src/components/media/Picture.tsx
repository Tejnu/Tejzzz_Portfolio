import Image from "next/image";
import type { Photo } from "@/content/types";

/**
 * A wide photo cropped into a taller box is drawn wider than the box, so it needs a bigger file than
 * the box's width suggests. This scales every width in `sizes` by that amount.
 */
function sizesForCrop(sizes: string, photo: Photo, frame: number | [phone: number, desktop: number]) {
  const ratio = photo.width / photo.height;
  const [phone, desktop] = Array.isArray(frame) ? frame : [frame, frame];
  return sizes
    .split(",")
    .map((entry) => {
      const box = entry.includes("max-width") ? phone : desktop;
      return entry.replace(/([\d.]+)(vw|px)\s*$/, (_, n, unit) => `${Math.ceil(n * Math.max(1, ratio / box))}${unit}`);
    })
    .join(",");
}

/**
 * Every photo on the site goes through here. `sizes` is how wide its box is; for a cropped photo also
 * give `frame`, the box's width ÷ height (or one for phones and one for larger screens).
 */
export function Picture({
  photo,
  sizes,
  frame,
  className = "",
  fill,
  preload,
  decorative,
}: {
  photo: Photo;
  sizes: string;
  frame?: number | [phone: number, desktop: number];
  className?: string;
  fill?: boolean;
  preload?: boolean;
  /** The same photo is already described nearby. */
  decorative?: boolean;
}) {
  return (
    <Image
      src={photo.src}
      alt={decorative ? "" : photo.alt}
      sizes={frame ? sizesForCrop(sizes, photo, frame) : sizes}
      quality={85}
      placeholder="blur"
      blurDataURL={photo.blur}
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      draggable={false}
      className={className}
      {...(fill ? { fill: true } : { width: photo.width, height: photo.height })}
    />
  );
}
