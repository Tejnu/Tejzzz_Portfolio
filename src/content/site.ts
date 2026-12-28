/** All site copy that isn't a project: brand, contact details, services, about, pricing, FAQ. */

export const site = {
  name: "Tejzzz®",
  code: "TJZ®",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  title: "Tejzzz® — Photographer, Videographer, Video Editor",
  description:
    "Tejzzz® is a photographer, videographer and video editor based in India, covering live events, artists, fashion and brands.",
  basedIn: "Based in INDIA",
  roles: ["Photographer", "Videographer", "Video Editor"],
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Films", href: "/films" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const contact = {
  email: "Bhanutej773@gmail.com",
  phone: "+91 7386452919",
  cities: "Hyderabad/Delhi",
};

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/focus.tejzzz/" },
  { label: "YouTube", href: "https://www.youtube.com/@killerbhanutej2768" },
];

export const home = {
  headline: ["Frames, Motion,", "and Stories That", "Connect and Leave a", "Bold イメージ."],
  /** The edit that plays full screen when the site opens. See "Change the opening film" in the README. */
  heroFilm: {
    title: "IMBOX Protection",
    duration: "0:25",
    /** Silent versions for the background: about 1600 px wide, and 960 px for phones. */
    loop: "/media/hero/loop.mp4",
    loopSmall: "/media/hero/loop-small.mp4",
    /** Full quality with sound, for the player. A YouTube or Vimeo link also works. */
    full: "/media/imbox-protection/film.mp4",
    /** First frame, shown while the film loads. */
    poster: { src: "/media/hero/poster.jpg", alt: "Close view of the label on a knitted shoe" },
  },
  intro: "3+ years™ of discipline behind every frame, pressure behind every pixel.",
  introPhotos: [
    { src: "/media/profile/jacket.jpg", alt: "Man in sunglasses and a green varsity jacket with headphones around his neck" },
    { src: "/media/profile/viewpoint.jpg", alt: "Man leaning on a railing in silhouette, looking over misty hills" },
  ],
  worksIntro: "From frame to final cut, every project is crafted to transform moments into visually sharp, intentional stories.",
};

export const services = [
  { title: "Event Photography", text: "From opening moments to closing frames, every visual decision is shaped to preserve emotion, scale, and story." },
  { title: "Event Videography", text: "Live events filmed with the edit in mind, then cut into an aftermovie people can feel." },
  { title: "Artist and Performance Coverage", text: "Close coverage that holds the light, the crowd and the artist in one frame." },
  { title: "Fashion and Portrait Photography", text: "Using fashion photography to define form, mood, and presence with deliberate visual direction." },
  { title: "Brand Films", text: "Short films for brands, taken from first idea through shoot and final grade." },
  { title: "Video Editing and Post-production", text: "Frame-accurate editing that transforms raw visuals into refined narratives with control and purpose." },
];

export const about = {
  statement: "Thoughtful photography, videography, and editing built with structure, flow, and visual purpose.",
  lead: "Tejzzz® is a photographer, videographer and video editor from India, working between Hyderabad and Delhi.",
  photo: home.introPhotos[0],
  photos: [
    { src: "/media/singles/goose-grass.jpg", alt: "Goose with its beak in the grass at dusk" },
    { src: "/media/singles/goose-water.jpg", alt: "Goose standing in shallow water with red reflections behind" },
  ],
  sections: [
    {
      title: "Photography",
      text: "Three-plus years of photographing live sets, campus events and the crowds around them, alongside portraits, fashion, the street and the road.",
    },
    {
      title: "Video and editing",
      text: "Shooting, cutting, colour grading, sound design and motion graphics, all finished in DaVinci Resolve. Formats run from 25-second shorts to five-minute aftermovies.",
    },
    {
      title: "Philosophy",
      text: "From concept to final cut, creative direction and execution stay aligned, to produce visuals that move with purpose and precision.",
    },
  ],
};

export const experience = [
  { name: "ISAC", period: "2025 - present", role: "Joint Secretary", place: "INDIA" },
];

/** Organisations you have worked with. `slug` links to the project. */
export const collaborations = [
  { name: "ISAC", work: "Nanditha Tiwari, Simar Kaur", slug: "nanditha-tiwari" },
  { name: "Uphoria 2K26", work: "Harrdy Sandhu, Bismil", slug: "bismil" },
  { name: "PANACHE", work: "Fashion", slug: "fashion" },
  { name: "IMBOX Protection", work: "Product film", slug: "imbox-protection" },
];

/** Awards, features, exhibitions. The section stays hidden while this is empty. */
export const achievements: { title: string; detail: string; year: string }[] = [];

export const pricing = [
  {
    price: "₹799",
    unit: "per video",
    name: "Short Form Video",
    text: "For reels and shorts that need a fast turnaround.",
    includes: ["Up to 25 seconds", "Short-form editing", "Automated captions", "One round of revisions", "Delivery within 3 days"],
    excludes: ["Colour grading", "Motion graphics (Fusion)"],
  },
  {
    price: "₹1,500",
    unit: "per video",
    name: "Growth Plan",
    text: "Designed for growing brands that need flexibility.",
    includes: ["Up to 60 seconds", "Automated captions", "Sound effects and design", "Colour grading with one free revision", "Delivery within 3 days"],
    excludes: ["Motion graphics (Fusion)", "3 free revisions"],
  },
  {
    price: "₹2,100",
    unit: "per video",
    name: "After Movie Plan",
    text: "For events and teams that need a complete, structured edit.",
    includes: ["3 to 5 minutes", "Automated captions", "Sound effects and design", "Motion graphics (Fusion)", "Colour grading with two free revisions", "3 free revisions", "Delivery within 5 days"],
    excludes: [],
  },
];

export const faq = [
  { q: "What services do you offer?", a: "Photography, videography, and professional video editing." },
  { q: "What is your typical turnaround time?", a: "It depends on the scope, but most projects are delivered within 3 to 4 days." },
  { q: "Where do you edit videos?", a: "DaVinci Resolve." },
  { q: "Do you do photo and video shoots?", a: "Yes. Call the number on this page or send an enquiry." },
  { q: "What’s your process like?", a: "Each project begins with a call, followed by planning, the shoot or edit, and a review with you." },
];

/** Photos in the moving strip above the footer. */
export const closingStrip = [
  { src: "/media/fashion/04.jpg", alt: "" },
  { src: "/media/singles/bus-window.jpg", alt: "" },
  { src: "/media/simar-kaur/06.jpg", alt: "" },
  { src: "/media/singles/lake-hills.jpg", alt: "" },
  { src: "/media/singles/waterfall-lit.jpg", alt: "" },
  { src: "/media/singles/cyclist.jpg", alt: "" },
  { src: "/media/singles/shawl.jpg", alt: "" },
  { src: "/media/singles/dj.jpg", alt: "" },
];

export const closing = "Photography, film and editing for events, artists, fashion and brands. Based in India, available for bookings and collaborations.";
