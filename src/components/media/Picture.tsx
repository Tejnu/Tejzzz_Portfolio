import Image from "next/image";
import type { Photo } from "@/content/types";

/** Every photo on the site goes through here. `sizes` is how wide it is shown. */
export function Picture({
  photo,
  sizes,
  className = "",
  fill,
  preload,
  decorative,
}: {
  photo: Photo;
  sizes: string;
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
      sizes={sizes}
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
