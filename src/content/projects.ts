import type { FilmPlaceholder, ProjectInput } from "./types";

/**
 * EVERY PROJECT LIVES HERE.
 *
 * To add one: put the photos in /public/media/<slug>/, copy a block below and edit it.
 * The project then appears in Work, the Gallery or Films, the sitemap, and gets its own page.
 * Order here is the order on the site.
 */
export const projects: ProjectInput[] = [
  {
    type: "photo",
    slug: "campus-beats",
    title: "Campus Beats",
    category: "Promotions & Marketing",
    year: "2026",
    date: "30 April 2026",
    client: "ISAC",
    location: "Bennett University, Greater Noida",
    duration: "4 hours",
    description: "Promotional event for the series Campus Beats Returns, followed from the campus walk to the stage.",
    featured: true,
    cover: {
      src: "/media/campus-beats/02.jpg",
      alt: "Four people in Campus Beats jerseys laughing together outside a glass building",
    },
    gallery: [
      { src: "/media/campus-beats/01.jpg", alt: "Performer in a Campus Beats jersey in mid-leap on stage as castmates react behind" },
      { src: "/media/campus-beats/03.jpg", alt: "Group in Campus Beats jerseys walking through the university campus" },
      { src: "/media/campus-beats/04.jpg", alt: "Four people in Campus Beats jerseys posing side by side against a pale wall" },
      { src: "/media/campus-beats/05.jpg", alt: "Two people in Campus Beats jerseys laughing on stage in front of the series poster" },
      { src: "/media/campus-beats/06.jpg", alt: "Two people in Campus Beats jerseys playing up to each other on stage with microphones" },
      { src: "/media/campus-beats/07.jpg", alt: "Two people in Campus Beats jerseys dancing on stage with students behind them" },
      {
        src: "/media/campus-beats/08.jpg",
        alt: "Four people seen from behind facing a packed hall, jerseys reading Paras Kalnawat, Shruti Sinha, Shantanu and Sahaj, one making a heart with both hands",
        caption: "Facing the crowd",
      },
    ],
  },
  {
    type: "photo",
    slug: "fashion",
    title: "Fashion",
    category: "Fashion",
    client: "PANACHE",
    location: "Bennett University, Greater Noida",
    duration: "4 hours",
    description: "Fashion portraits with hand-painted faces, hard light and strong colour.",
    featured: true,
    cover: {
      src: "/media/fashion/collar.jpg",
      alt: "Model with a red painted motif by one eye, pulling a brown leather collar up over the mouth",
    },
    gallery: [
      { src: "/media/fashion/leather.jpg", alt: "Model in a brown crocodile-texture leather jacket looking up, one hand at the temple" },
      { src: "/media/fashion/motion.jpg", alt: "Model in a black beanie and brown jumper, blurred by movement against green" },
      { src: "/media/fashion/neon.jpg", alt: "Model in a fluffy jumper with painted eyes, in orange and electric blue" },
      { src: "/media/fashion/monochrome.jpg", alt: "Black and white portrait of a model with chin-length dark hair looking to one side" },
      { src: "/media/fashion/pair.jpg", alt: "Two models with painted faces, one holding the other's chin, against a grey-green backdrop" },
    ],
  },
  {
    type: "photo",
    slug: "harrdy-sandhu",
    title: "Harrdy Sandhu",
    category: "Events",
    year: "2026",
    date: "February 2026",
    client: "Uphoria 2K26",
    location: "Bennett University, Greater Noida",
    duration: "4 hours",
    description: "Harrdy Sandhu live at Uphoria, Bennett University. A black and white series.",
    video: "https://www.youtube.com/watch?v=36ijFVzEG-4",
    featured: true,
    cover: {
      src: "/media/harrdy-sandhu/01.jpg",
      alt: "Harrdy Sandhu in sunglasses and a black vest, smiling on stage, in black and white",
    },
    gallery: [
      { src: "/media/harrdy-sandhu/02.jpg", alt: "Harrdy Sandhu singing into the microphone under the tent roof, in black and white" },
      { src: "/media/harrdy-sandhu/03.jpg", alt: "Harrdy Sandhu performing beside another performer who is clapping" },
      { src: "/media/harrdy-sandhu/04.jpg", alt: "Harrdy Sandhu singing with the microphone held high" },
      { src: "/media/harrdy-sandhu/05.jpg", alt: "Harrdy Sandhu centre stage in bright backlight with a guitarist behind" },
    ],
  },
  {
    type: "photo",
    slug: "bismil",
    title: "Bismil",
    category: "Events",
    year: "2026",
    date: "15 February 2026",
    client: "Uphoria 2K26",
    location: "Bennett University, Greater Noida",
    duration: "4 hours",
    description: "Bismil live at Uphoria 2K26, Bennett University. A black and white series.",
    featured: true,
    cover: {
      src: "/media/bismil/01.jpg",
      alt: "Bismil smiling in an embroidered black kurta under stage rigging, in black and white",
    },
    gallery: [
      { src: "/media/bismil/02.jpg", alt: "Bismil on stage as confetti falls and a flag waves over the crowd" },
      { src: "/media/bismil/03.jpg", alt: "Bismil singing with a starburst of stage light behind him" },
      { src: "/media/bismil/04.jpg", alt: "Bismil singing in profile through haze and light beams" },
      { src: "/media/bismil/05.jpg", alt: "Performer on stage with one arm raised to a packed crowd, lit by a single bright light" },
    ],
  },
  {
    type: "photo",
    slug: "simar-kaur",
    title: "Simar Kaur",
    category: "Events",
    year: "2025",
    date: "13 September 2025",
    client: "ISAC",
    location: "Bennett University, Greater Noida",
    duration: "12 hours",
    description: "Full-day event coverage for ISAC at Bennett University, built around Simar Kaur's live set.",
    featured: true,
    cover: {
      src: "/media/simar-kaur/01.jpg",
      alt: "Simar Kaur singing in a blue satin jacket against a deep blue backdrop",
    },
    gallery: [
      { src: "/media/simar-kaur/02.jpg", alt: "Simar Kaur leaning over a lyric stand mid-song, her name lit on the screen behind" },
      { src: "/media/simar-kaur/03.jpg", alt: "Simar Kaur with both arms thrown wide in front of red stage screens" },
      { src: "/media/simar-kaur/04.jpg", alt: "Simar Kaur in glasses singing in soft violet light" },
      { src: "/media/simar-kaur/05.jpg", alt: "Simar Kaur singing with one hand to her face, red light behind her" },
      { src: "/media/simar-kaur/06.jpg", alt: "Silhouette making a heart shape overhead against a patterned red screen", caption: "Closing the set" },
    ],
  },
  {
    type: "photo",
    slug: "byob-live",
    title: "BYOB.live",
    category: "Events",
    year: "2026",
    date: "15 April 2026",
    client: "ISAC",
    location: "Bennett University, Greater Noida",
    duration: "2 hours",
    description: "BYOB.live on an open-air stage at Bennett University, with the campus buildings as the backdrop.",
    featured: true,
    cover: {
      src: "/media/byob-live/01.jpg",
      alt: "Guitarist in profile, silhouetted against golden stage haze and a row of lights",
    },
    gallery: [
      { src: "/media/byob-live/02.jpg", alt: "Singer with an acoustic guitar and amber glasses, smiling at the microphone" },
      { src: "/media/byob-live/03.jpg", alt: "Singer in a black cap and sunglasses under red light, lit building windows behind" },
      { src: "/media/byob-live/04.jpg", alt: "Guitarist seen from behind, looking out over the crowd in warm light" },
      { src: "/media/byob-live/05.jpg", alt: "Two singers with arms outstretched beneath a tall building, one with an acoustic guitar" },
    ],
  },
  {
    type: "photo",
    slug: "nanditha-tiwari",
    title: "Nanditha Tiwari",
    category: "Events",
    year: "2025",
    date: "13 September 2025",
    client: "ISAC",
    location: "Bennett University, Greater Noida",
    duration: "4 hours",
    description: "Live performance coverage of Nanditha Tiwari at Bennett University, photographed for ISAC.",
    featured: true,
    cover: {
      src: "/media/nanditha-tiwari/02.jpg",
      alt: "Nanditha Tiwari seen from behind on stage, arm outstretched towards a crowd holding up phone lights",
      caption: "Facing the crowd",
    },
    gallery: [
      { src: "/media/nanditha-tiwari/01.jpg", alt: "Nanditha Tiwari singing in profile under violet stage light" },
      { src: "/media/nanditha-tiwari/03.jpg", alt: "Nanditha Tiwari singing with eyes closed in purple haze" },
      { src: "/media/nanditha-tiwari/04.jpg", alt: "Close view of Nanditha Tiwari singing against green stage lights" },
    ],
  },
  {
    type: "film",
    slug: "imbox-protection",
    title: "IMBOX Protection",
    category: "Brand Video",
    year: "2026",
    client: "IMBOX Protection",
    duration: "0:25",
    description: "Product film for IMBOX Protection, showing its shoe treatment on a pair of Skechers GO WALK.",
    credits: [{ role: "Edit", name: "Tejzzz®" }],
    video: "/media/imbox-protection/film.mp4",
    featured: true,
    cover: {
      src: "/media/imbox-protection/01.jpg",
      alt: "Knitted slip-on shoe standing on a rock beneath the IMBOX Protection logo",
    },
    gallery: [
      { src: "/media/imbox-protection/02.jpg", alt: "Brown liquid beading and running off the toe of a pale knitted shoe" },
      { src: "/media/imbox-protection/03.jpg", alt: "Jet of dark liquid splashing against a knitted shoe" },
      { src: "/media/imbox-protection/04.jpg", alt: "Water washing mud from the toe of a knitted shoe" },
    ],
  },
  {
    type: "film",
    slug: "harrdy-sandhu-film",
    title: "Harrdy Sandhu Cut",
    category: "Artist Performance",
    year: "2026",
    client: "Uphoria 2K26",
    location: "Bennett University, Greater Noida",
    duration: "0:37",
    description: "A 37-second performance cut of Harrdy Sandhu live at Uphoria.",
    video: "https://www.youtube.com/watch?v=36ijFVzEG-4",
    featured: true,
    cover: {
      src: "/media/harrdy-sandhu/05.jpg",
      alt: "Harrdy Sandhu centre stage in bright backlight with a guitarist behind",
    },
    gallery: [
      { src: "/media/harrdy-sandhu/03.jpg", alt: "Harrdy Sandhu performing beside another performer who is clapping" },
      { src: "/media/harrdy-sandhu/04.jpg", alt: "Harrdy Sandhu singing with the microphone held high" },
    ],
  },
];

/**
 * Empty slots on the Films page, labelled as placeholders so nobody mistakes them for work.
 * Delete a line once you have added a real film in that category.
 */
export const filmPlaceholders: FilmPlaceholder[] = [
  { category: "Event Aftermovie", description: "Slot for an event aftermovie." },
  { category: "Travel Film", description: "Slot for a cinematic travel film." },
  { category: "Short-form", description: "Slot for a reel or short." },
  { category: "Creative Project", description: "Slot for a personal or experimental piece." },
];
