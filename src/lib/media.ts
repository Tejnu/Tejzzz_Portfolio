import "server-only";
import path from "node:path";
import sharp from "sharp";
import type { Photo, PhotoInput } from "@/content/types";

const cache = new Map<string, Promise<Pick<Photo, "width" | "height" | "blur">>>();

async function read(src: string) {
  const file = path.join(process.cwd(), "public", src);
  try {
    // Phone photos can be stored sideways; autoOrient gives the size as displayed.
    const { autoOrient } = await sharp(file).metadata();
    const tiny = await sharp(file).autoOrient().resize(16).jpeg({ quality: 75, chromaSubsampling: "4:4:4" }).toBuffer();
    return { ...autoOrient, blur: `data:image/jpeg;base64,${tiny.toString("base64")}` };
  } catch (cause) {
    throw new Error(`Could not read the photo "${src}". Check that it exists in /public.`, { cause });
  }
}

/** Adds the real size and a blur preview to a photo from the config. */
export async function resolvePhoto<T extends PhotoInput>(photo: T): Promise<T & Photo> {
  let meta = cache.get(photo.src);
  if (!meta) cache.set(photo.src, (meta = read(photo.src)));
  return { ...photo, ...(await meta) };
}

export const resolvePhotos = <T extends PhotoInput>(photos: T[]) => Promise.all(photos.map(resolvePhoto));
