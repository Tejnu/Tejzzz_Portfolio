"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Photo } from "@/content/types";
import { Picture } from "../media/Picture";

/** Frame sizes from the original spiral, in helix units (see --u in globals.css). */
const frames = [
  [500, 335],
  [440, 350],
  [500, 335],
  [310, 335],
  [500, 335],
];

/**
 * The "3D Space" spiral from the original site. Photos sit on a turning column, one step (45°) apart;
 * scrolling winds the column so each one swings to the front. The geometry is in globals.css (.helix).
 */
export function Helix({ photos }: { photos: Photo[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const last = photos.length - 1;
  // --p is which photo is at the front, e.g. 2.5 is halfway between the third and fourth.
  const p = useTransform(scrollYProgress, [0, 1], [0, last]);

  return (
    <>
      <div ref={ref} className="relative hidden motion-safe:block" style={{ height: `${100 + last * 38}svh` }}>
        <div className="helix sticky top-0 h-svh overflow-hidden">
          <motion.div className="helix-column" style={{ "--p": p } as React.ComponentProps<typeof motion.div>["style"]}>
            {photos.map((photo, i) => {
              const [w, h] = frames[i % frames.length];
              return (
                <div key={photo.src} className="helix-frame" style={{ "--i": i, "--w": w, "--h": h } as React.CSSProperties}>
                  <Picture photo={photo} fill sizes="(max-width: 768px) 90vw, 640px" frame={1.25} className="object-cover" />
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
      <div className="gutter grid gap-5 pt-12 motion-safe:hidden">
        {photos.slice(0, 5).map((photo) => (
          <Picture key={photo.src} photo={photo} sizes="100vw" className="h-auto w-full rounded-frame" />
        ))}
      </div>
    </>
  );
}
