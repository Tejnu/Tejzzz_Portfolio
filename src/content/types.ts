export const photoCategories = [
  "Events",
  "Portraits",
  "Fashion",
  "Street Photography",
  "Travel",
  "Lifestyle",
  "Promotions & Marketing",
  "Commercial",
] as const;

export const filmCategories = [
  "Event Aftermovie",
  "Artist Performance",
  "Travel Film",
  "Brand Video",
  "Short-form",
  "Creative Project",
] as const;

export type PhotoCategory = (typeof photoCategories)[number];
export type FilmCategory = (typeof filmCategories)[number];

/** What you write in the config. Size and blur preview are read from the file at build time. */
export interface PhotoInput {
  /** Path under /public, e.g. "/media/bismil/01.jpg". */
  src: string;
  /** What the photo shows, for screen readers and search engines. */
  alt: string;
  caption?: string;
  /** Gallery category, when it differs from the project's own. */
  category?: PhotoCategory;
}

interface ProjectBase {
  /** The page address: /work/<slug> */
  slug: string;
  title: string;
  year?: string;
  description: string;
  cover: PhotoInput;
  /** Extra photos. The cover is added first automatically. */
  gallery?: PhotoInput[];
  /** YouTube link, Vimeo link, or a file such as "/media/film.mp4". */
  video?: string;
  date?: string;
  client?: string;
  location?: string;
  duration?: string;
  credits?: { role: string; name: string }[];
  /** Silent copies of a film. Give a film these and it joins the reel that plays when the site opens. */
  background?: {
    /** About 1600 px wide. */
    loop: string;
    /** About 960 px wide, for phones. */
    loopSmall: string;
    /** First frame, shown while the reel loads. Only the first film's is used. */
    firstFrame: PhotoInput;
  };
  /** Show on the homepage. */
  featured?: boolean;
}

export type PhotoProject = ProjectBase & { type: "photo"; category: PhotoCategory };
export type FilmProject = ProjectBase & { type: "film"; category: FilmCategory };
export type ProjectInput = PhotoProject | FilmProject;

/** Part of the personal statement: words, or a photo or silent clip set into the line. */
export type StatementInput = { text: string } | { photo: PhotoInput } | { video: string };

/** A labelled empty slot on the Films page. It has no page of its own. */
export interface FilmPlaceholder {
  category: FilmCategory;
  description: string;
}

/** A photo after the build has read its size and made a blur preview. */
export interface Photo extends PhotoInput {
  width: number;
  height: number;
  blur: string;
}

export type Project = Omit<ProjectInput, "cover" | "gallery"> & {
  cover: Photo;
  /** Cover first, then the gallery. */
  photos: Photo[];
};

export interface GalleryPhoto extends Photo {
  category: PhotoCategory;
  project?: { slug: string; title: string; year?: string };
}
