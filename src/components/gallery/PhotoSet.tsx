"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Picture } from "../media/Picture";
import { Lightbox, type LightboxPhoto } from "./Lightbox";

/** How wide each row runs, as total width ÷ height. Varying it varies the row height. */
const rhythm = [3, 4.4, 1.5, 3.2, 4.6];

function toRows(photos: LightboxPhoto[]) {
  const rows: { photo: LightboxPhoto; index: number }[][] = [];
  let row: { photo: LightboxPhoto; index: number }[] = [];
  let sum = 0;
  photos.forEach((photo, index) => {
    row.push({ photo, index });
    sum += photo.width / photo.height;
    if (sum >= rhythm[rows.length % rhythm.length] - 0.35) {
      rows.push(row);
      row = [];
      sum = 0;
    }
  });
  // A single leftover joins the row above rather than closing the page alone.
  if (row.length === 1 && rows.length) rows[rows.length - 1].push(row[0]);
  else if (row.length) rows.push(row);
  return rows;
}

/**
 * Uncropped photos in rows of changing height, with the full-screen viewer attached.
 * `stack` sets them one per row, for project pages.
 */
export function PhotoSet({ photos, stack }: { photos: LightboxPhoto[]; stack?: boolean }) {
  const [open, setOpen] = useState<{ index: number; direction: number } | null>(null);
  const rows = useMemo(
    () => (stack ? photos.map((photo, index) => [{ photo, index }]) : toRows(photos)),
    [photos, stack],
  );

  return (
    <>
      <div className="grid gap-3 md:gap-5">
        {rows.map((row) => {
          const total = row.reduce((s, r) => s + r.photo.width / r.photo.height, 0);
          return (
            <div key={row[0].photo.src} className="flex flex-wrap gap-3 md:flex-nowrap md:gap-5">
              {row.map(({ photo, index }) => {
                const ratio = photo.width / photo.height;
                const share = Math.round((ratio / Math.max(total, stack ? 0 : 1.4)) * 100);
                return (
                  <motion.button
                    key={photo.src}
                    type="button"
                    data-reveal
                    data-cursor="Open"
                    aria-label={`Open photo: ${photo.alt}`}
                    onClick={() => setOpen({ index, direction: 1 })}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -5% 0px" }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    // On phones wide photos take the full row and tall ones pair up.
                    className={`group relative block min-w-0 overflow-hidden rounded-frame md:basis-0 ${ratio >= 1 || stack ? "basis-full" : "basis-[calc(50%-0.375rem)]"}`}
                    // Scaled up so a lone photo still grows to fill its row.
                    style={{ flexGrow: ratio * 10, aspectRatio: `${photo.width} / ${photo.height}` }}
                  >
                    <Picture
                      photo={photo}
                      sizes={stack ? "(max-width: 768px) 100vw, 60vw" : `(max-width: 768px) 100vw, ${share}vw`}
                      className="size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.035]"
                    />
                  </motion.button>
                );
              })}
              {/* Keeps a lone tall photo from being blown up to full width. */}
              {!stack && total < 1.4 && (
                <span aria-hidden className="hidden md:block" style={{ flexGrow: (3 - total) * 10 }} />
              )}
            </div>
          );
        })}
      </div>
      <AnimatePresence>
        {open && (
          <Lightbox
            photos={photos}
            index={open.index}
            direction={open.direction}
            onMove={(index, direction) => setOpen({ index, direction })}
            onClose={() => setOpen(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
