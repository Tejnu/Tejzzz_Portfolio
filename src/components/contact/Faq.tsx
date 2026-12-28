"use client";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { faq } from "@/content/site";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ol>
      {faq.map((f, i) => (
        <li key={f.q} className="border-t border-line last:border-b">
          <h3>
            <button
              type="button"
              aria-expanded={open === i}
              aria-controls={`faq-${i}`}
              onClick={() => setOpen(open === i ? null : i)}
              className="grid w-full grid-cols-[1fr_auto] items-center gap-4 py-8 text-left md:grid-cols-[24.5%_1fr_auto] md:py-10"
            >
              <span className="type-small hidden md:block">{String(i + 1).padStart(2, "0")}</span>
              <span className="type-title">{f.q}</span>
              <Plus size={20} aria-hidden className={`transition-transform duration-500 ease-out ${open === i ? "rotate-45" : ""}`} />
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                id={`faq-${i}`}
                className="overflow-hidden md:ml-[24.5%]"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="type-body max-w-md pb-9 text-mute">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ol>
  );
}
