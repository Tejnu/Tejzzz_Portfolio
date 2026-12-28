"use client";
import { scrollToTop } from "../motion/Providers";
import { pillClass, Roll } from "../ui";

export function BackToTop() {
  return (
    <button type="button" onClick={scrollToTop} className={pillClass}>
      <Roll>Back to top</Roll>
    </button>
  );
}
