import type { PhotoCategory, PhotoInput } from "./types";

/**
 * Single photographs that don't belong to a project.
 * Project photos join the Gallery automatically, so don't repeat them here.
 */
export const singles: (PhotoInput & { category: PhotoCategory })[] = [
  { src: "/media/singles/boat-orange.jpg", category: "Travel", alt: "Boatman sitting on an orange wooden boat on a calm green river" },
  { src: "/media/singles/shawl.jpg", category: "Portraits", alt: "Elderly man in a green shawl standing in open country, hands clasped" },
  { src: "/media/singles/cyclist.jpg", category: "Street Photography", alt: "Man in a blue shirt cycling past roadside shops" },
  { src: "/media/singles/courtyard.jpg", category: "Street Photography", alt: "Elderly woman with an orange scarf talking to a girl outside a house" },
  { src: "/media/singles/canyon.jpg", category: "Travel", alt: "Person in a white hoodie looking out over a golden canyon" },
  { src: "/media/singles/red-top.jpg", category: "Events", alt: "Performer in a red top singing under teal stage light" },
  { src: "/media/singles/spotlight.jpg", category: "Events", alt: "Singer under a single spotlight, in black and white" },
  { src: "/media/singles/river-boat.jpg", category: "Travel", alt: "Lone figure on a narrow boat below dark river cliffs" },
  { src: "/media/singles/cat.jpg", category: "Lifestyle", alt: "Close black and white portrait of a tabby cat" },
  { src: "/media/singles/lake-hills.jpg", category: "Travel", alt: "Small boat crossing a wide lake beneath misty blue hills" },
  { src: "/media/singles/waterfall-lit.jpg", category: "Travel", alt: "Waterfall lit against dark rock and trees" },
  { src: "/media/singles/bus-window.jpg", category: "Street Photography", alt: "Landscape and a passer-by seen through a dusty bus window" },
  { src: "/media/singles/dj.jpg", category: "Events", alt: "DJ at the decks in near darkness" },
  { src: "/media/singles/crowd-stage.jpg", category: "Events", alt: "Crowd silhouetted with raised hands before a white-lit stage" },
  { src: "/media/singles/horses.jpg", category: "Travel", alt: "Two saddled horses and their handlers on a hilltop, in black and white" },
  { src: "/media/singles/goose-water.jpg", category: "Lifestyle", alt: "Goose standing in shallow water with red reflections behind" },
  { src: "/media/singles/stage-lights.jpg", category: "Events", alt: "Singer on a smoky stage with a row of lights behind" },
  { src: "/media/singles/fisherman.jpg", category: "Travel", alt: "Fisherman in a wide hat casting from a boat, in black and white" },
  { src: "/media/singles/lake-tree.jpg", category: "Travel", alt: "Lake framed by an overhanging tree in soft light" },
  { src: "/media/singles/goose-grass.jpg", category: "Lifestyle", alt: "Goose with its beak in the grass at dusk" },
  { src: "/media/singles/waterfall-dark.jpg", category: "Travel", alt: "Thin waterfall falling into a dark pool" },
];
