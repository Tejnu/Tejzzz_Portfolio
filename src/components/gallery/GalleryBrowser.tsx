"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { photoCategories, type GalleryPhoto, type PhotoCategory } from "@/content/types";
import { PhotoSet } from "./PhotoSet";

const slug = (c: string) => c.toLowerCase().replace(/[^a-z]+/g, "-");

/** Category filter and photo grid. The filter lives in the URL, so a filtered view can be shared. */
export function GalleryBrowser({ photos }: { photos: GalleryPhoto[] }) {
  const wanted = useSearchParams().get("category");
  return <GalleryView photos={photos} active={photoCategories.find((c) => slug(c) === wanted) ?? null} />;
}

export function GalleryView({ photos, active }: { photos: GalleryPhoto[]; active: PhotoCategory | null }) {
  const shown = active ? photos.filter((p) => p.category === active) : photos;
  const options = [
    { label: "All", value: null as PhotoCategory | null, count: photos.length },
    ...photoCategories.map((c) => ({ label: c, value: c, count: photos.filter((p) => p.category === c).length })),
  ];
  const pick = (c: PhotoCategory | null) =>
    window.history.replaceState(null, "", c ? `?category=${slug(c)}` : window.location.pathname);

  return (
    <>
      <div role="group" aria-label="Filter by category" className="gutter flex flex-wrap gap-x-6 gap-y-1 pt-12 pb-10 md:gap-x-9 md:pt-16 md:pb-14">
        {options.map((o) => (
          <button
            key={o.label}
            type="button"
            aria-pressed={active === o.value}
            onClick={() => pick(o.value)}
            className="type-heading group flex items-start gap-1 py-1 text-[#6e6e6e] transition-colors duration-300 hover:text-paper aria-pressed:text-paper"
          >
            {o.label}
            <span className="type-small pt-0.5">{o.count}</span>
          </button>
        ))}
      </div>
      <div className="gutter min-h-[60vh]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active ?? "all"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {shown.length ? (
              <PhotoSet photos={shown} />
            ) : (
              <div className="hatch flex aspect-[3/2] max-h-[70vh] w-full flex-col items-center justify-center gap-2 rounded-frame border border-line p-6 text-center">
                <p className="type-title">Placeholder</p>
                <p className="type-small text-mute">{active} photographs will be added here.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
