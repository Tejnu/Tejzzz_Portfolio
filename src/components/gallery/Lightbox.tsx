"use client";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import type { Photo } from "@/content/types";
import { Picture } from "../media/Picture";
import { useModal } from "../motion/useModal";

export type LightboxPhoto = Photo & {
  category?: string;
  project?: { slug: string; title: string; year?: string };
};

const slide = {
  enter: (d: number) => ({ opacity: 0, x: d * 90 }),
  show: { opacity: 1, x: 0 },
  leave: (d: number) => ({ opacity: 0, x: d * -90 }),
};

/** Full-screen viewer. Arrow keys, Home/End, Esc, swipe, or the buttons. */
export function Lightbox({
  photos,
  index,
  direction,
  onMove,
  onClose,
}: {
  photos: LightboxPhoto[];
  index: number;
  direction: number;
  onMove: (index: number, direction: number) => void;
  onClose: () => void;
}) {
  const ref = useModal();
  const photo = photos[index];
  const count = photos.length;
  const go = (d: number) => onMove((index + d + count) % count, d);

  const button = "flex size-12 items-center justify-center rounded-full transition-colors hover:bg-paper hover:text-ink";

  return (
    <motion.dialog
      ref={ref}
      aria-label="Photo viewer"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        else if (e.key === "ArrowLeft") go(-1);
        else if (e.key === "Home") onMove(0, -1);
        else if (e.key === "End") onMove(count - 1, 1);
        else return;
        e.preventDefault();
      }}
      className="fixed inset-0 m-0 flex h-dvh w-screen flex-col overflow-hidden bg-ink text-paper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="type-small flex h-16 shrink-0 items-center justify-between pr-2 pl-5 md:pl-6">
        <p aria-live="polite">
          {index + 1} / {count}
        </p>
        <button type="button" onClick={onClose} aria-label="Close viewer" className={button}>
          <X size={22} />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={photo.src}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="show"
            exit="leave"
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragSnapToOrigin
            dragElastic={0.5}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 70 || Math.abs(info.velocity.x) > 500) go(info.offset.x < 0 ? 1 : -1);
            }}
            className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing md:inset-x-20"
          >
            <Picture photo={photo} fill sizes="100vw" className="object-contain" />
          </motion.div>
        </AnimatePresence>
        {/* Fetch the neighbours so the next press shows a photo, not a blur. */}
        <div aria-hidden className="invisible absolute inset-0 -z-10 md:inset-x-20">
          {count > 2 && [1, count - 1].map((d) => (
            <Picture key={photos[(index + d) % count].src} photo={photos[(index + d) % count]} fill sizes="100vw" decorative />
          ))}
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-6 py-4 pr-2 pl-5 md:py-5 md:pl-6">
        <div className="min-w-0">
          <p className="type-title">{photo.caption ?? photo.project?.title ?? photo.category}</p>
          <p className="type-small mt-1 text-mute">
            {photo.project ? (
              <>
                <Link href={`/work/${photo.project.slug}`} className="underline underline-offset-4 hover:text-paper">
                  {photo.project.title}
                </Link>
                {photo.project.year && `, ${photo.project.year}`}
                {photo.category && ` (${photo.category})`}
              </>
            ) : (
              photo.alt
            )}
          </p>
        </div>
        <div className="flex shrink-0">
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={button}>
            <ArrowLeft size={22} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className={button}>
            <ArrowRight size={22} />
          </button>
        </div>
      </div>
    </motion.dialog>
  );
}
