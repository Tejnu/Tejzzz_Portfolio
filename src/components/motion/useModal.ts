import { useEffect, useRef } from "react";
import { lockScroll } from "./Providers";

/** Opens a <dialog> as a modal while mounted: page scroll is frozen, and focus goes back where it was on close. */
export function useModal() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const before = document.activeElement;
    ref.current?.showModal();
    const unlock = lockScroll();
    return () => {
      unlock();
      if (before instanceof HTMLElement) before.focus({ preventScroll: true });
    };
  }, []);
  return ref;
}
