"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { contact, nav, site, socials } from "@/content/site";
import { useModal } from "../motion/useModal";
import { Roll } from "../ui";

const isActive = (href: string, path: string) =>
  href === "/" ? path === "/" : path.startsWith(href);

export function Header() {
  const path = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  // On a first load of the homepage the header waits for the name to land.
  const [intro] = useState(path === "/");

  useMotionValueEvent(scrollY, "change", (y) => {
    const diff = y - (scrollY.getPrevious() ?? 0);
    if (y < 80) setHidden(false);
    else if (Math.abs(diff) > 4) setHidden(diff > 0);
  });

  return (
    <>
      <header
        className={`${intro ? "header-in" : "rise"} fixed inset-x-0 top-0 z-40 border-b border-line bg-ink transition-[translate] duration-500 ease-out focus-within:translate-y-0 ${hidden ? "-translate-y-full" : ""}`}
      >
        <div className="gutter flex h-16 items-center md:h-22">
          <Link href="/" className="font-neue text-[1.375rem] leading-none tracking-[-0.0136em] lg:w-[41.5%]">
            {site.name}
          </Link>
          <nav aria-label="Main" className="type-small hidden w-[28%] lg:block">
            <p>Quick Links</p>
            <ul className="group/nav mt-0.5 flex text-mute">
              {nav.map((n, i) => (
                <li key={n.href} className="transition-opacity duration-300 group-hover/nav:opacity-40 hover:opacity-100!">
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href, path) ? "page" : undefined}
                    className="group inline-block py-0.5 aria-[current=page]:text-paper"
                  >
                    <Roll>{n.label}</Roll>
                    {i < nav.length - 1 && <span aria-hidden>,&nbsp;</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="type-small hidden whitespace-nowrap lg:block">
            <p>{site.basedIn}</p>
            <p className="mt-1 text-mute">{site.roles.join(" + ")}</p>
          </div>
          <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="type-small ml-auto h-11 px-2 lg:hidden">
            Menu
          </button>
        </div>
      </header>
      <AnimatePresence>{open && <Menu path={path} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}

function Menu({ path, onClose }: { path: string; onClose: () => void }) {
  const ref = useModal();
  return (
    <motion.dialog
      ref={ref}
      aria-label="Menu"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 flex h-dvh w-screen flex-col bg-ink text-paper"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="gutter flex h-16 shrink-0 items-center justify-between border-b border-line">
        <span className="font-neue text-[1.375rem]">{site.name}</span>
        <button type="button" onClick={onClose} className="type-small h-11 px-2">
          Close
        </button>
      </div>
      <nav aria-label="Main" className="gutter flex flex-1 items-center">
        <ul>
          {nav.map((n, i) => (
            <li key={n.href} className="overflow-hidden">
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 + i * 0.06 }}
              >
                <Link
                  href={n.href}
                  onClick={onClose}
                  aria-current={isActive(n.href, path) ? "page" : undefined}
                  className="block py-1 text-[clamp(3rem,16vw,5rem)] leading-[1.05] font-semibold tracking-[-0.0385em] aria-[current=page]:text-red"
                >
                  {n.label}
                </Link>
              </motion.div>
            </li>
          ))}
        </ul>
      </nav>
      <div className="type-small gutter flex justify-between gap-6 border-t border-line py-6 text-mute">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={socials[0].href}>{socials[0].label}</a>
      </div>
    </motion.dialog>
  );
}
