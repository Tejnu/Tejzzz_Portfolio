"use client";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import type { Photo } from "@/content/types";
import { Picture } from "../media/Picture";
import { LetterTitle } from "../motion/Reveal";

/** Resting place, size and depth of each floating photo. Deeper photos drift further. */
const spots = [
  "left-[2%] top-[34%] w-[15vw] aspect-[7/6]",
  "left-[29%] top-[13%] max-md:left-[14%] w-[10.5vw] aspect-[7/9]",
  "right-[25%] top-[16%] w-[12vw] aspect-[1]",
  "right-[2%] top-[38%] w-[12.5vw] aspect-[7/5]",
  "left-[5%] bottom-[10%] max-md:bottom-[24%] w-[15vw] aspect-[1]",
  "left-[31%] bottom-[7%] max-md:left-[22%] w-[12.5vw] aspect-[7/5]",
  "max-md:hidden right-[32%] bottom-[9%] w-[13vw] aspect-[5/4]",
  "right-[10%] bottom-[8%] w-[9.5vw] aspect-[3/4]",
];
const depth = [34, 60, 26, 48, 22, 54, 38, 64];

function Floating({ photo, i, x, y }: { photo: Photo; i: number; x: MotionValue<number>; y: MotionValue<number> }) {
  const tx = useTransform(x, (v) => v * -depth[i]);
  const ty = useTransform(y, (v) => v * -depth[i]);
  return (
    <motion.div style={{ x: tx, y: ty, z: depth[i] * 2 }} className={`absolute max-md:min-w-22 ${spots[i]}`}>
      <div className="rise relative size-full overflow-hidden rounded-frame" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>
        <Picture photo={photo} fill sizes="(max-width: 768px) 25vw, 15vw" frame={0.75} className="object-cover" decorative preload={i < 2} />
      </div>
    </motion.div>
  );
}

/** "Gallery©" with photographs floating around it, following the pointer. */
export function GalleryIntro({ photos }: { photos: Photo[] }) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 60, damping: 18 });
  const y = useSpring(py, { stiffness: 60, damping: 18 });
  const rotateY = useTransform(x, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(y, [-0.5, 0.5], [10, -10]);
  return (
    <section
      className="relative perspective-[1100px] h-[calc(100svh-4rem)] overflow-hidden border-b border-line md:h-[calc(100svh-5.5rem)]"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        px.set(e.clientX / window.innerWidth - 0.5);
        py.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <motion.div className="absolute inset-0 flex items-center justify-center transform-3d" style={{ rotateX, rotateY }}>
      {photos.slice(0, spots.length).map((p, i) => (
        <Floating key={p.src} photo={p} i={i} x={x} y={y} />
      ))}
      <LetterTitle as="h1" text="Gallery©" className="pointer-events-none relative translate-z-34" />
      </motion.div>
    </section>
  );
}
