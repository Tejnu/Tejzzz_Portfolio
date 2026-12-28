# Tejzzz® Portfolio

Photography and film portfolio. Next.js, TypeScript, Tailwind CSS, Framer Motion.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` makes the production version.

## Add a project

1. Put the photos in `public/media/<slug>/`. JPG, about 2048 px on the long side.
2. Open `src/content/projects.ts`, copy a block and edit it:

```ts
{
  type: "photo",            // or "film"
  slug: "my-project",       // page address: /work/my-project
  title: "My Project",
  category: "Travel",       // your editor lists the allowed values
  year: "2026",
  description: "One or two sentences.",
  cover: { src: "/media/my-project/01.jpg", alt: "What the photo shows" },
  gallery: [{ src: "/media/my-project/02.jpg", alt: "…", caption: "Optional" }],
  video: "https://www.youtube.com/watch?v=…",  // YouTube, Vimeo or /media/film.mp4
  featured: true,           // show on the homepage
}
```

Image sizes and blur previews are read from the files. A wrong path stops the build and names the file.

## Where things live

| What | File |
| --- | --- |
| Projects, films, film placeholders | `src/content/projects.ts` |
| Single gallery photos | `src/content/gallery.ts` |
| Contact details, services, about, prices, FAQ | `src/content/site.ts` |
| Categories | `src/content/types.ts` |
| Colours, type sizes, name reveal, 3D spiral and film deck | `src/app/globals.css` |

## Make the enquiry form send email

The form posts to `/api/enquiry`, which sends through [Resend](https://resend.com). Copy `.env.example` to `.env.local` and fill it in, then set the same values on your host. Until then, visitors who submit the form are offered a pre-filled email instead.

Set `NEXT_PUBLIC_SITE_URL` to your live address before building, so search and sharing tags are right.
