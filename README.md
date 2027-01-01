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

When you replace a photo, give the new file a new name, or visitors may keep seeing the old one for a while. Image sizes and blur previews are read from the files. A wrong path stops the build and names the file.

## The opening reel

When the site opens, every film with a `background` block plays silently behind the name, in the order they appear in `src/content/projects.ts`, then starts again. To add one, make the web versions with [ffmpeg](https://ffmpeg.org), replacing `my-film`:

```bash
ffmpeg -i edit.mov -an -vf scale=1600:-2,format=yuv420p -c:v libx264 -crf 25 -maxrate 4500k -bufsize 9M -preset slow -tune fastdecode -movflags +faststart public/media/my-film/loop.mp4
ffmpeg -i edit.mov -an -vf scale=960:-2,format=yuv420p -c:v libx264 -crf 26 -maxrate 1600k -bufsize 3200k -preset slow -tune fastdecode -movflags +faststart public/media/my-film/loop-small.mp4
ffmpeg -i edit.mov -c:v libx264 -crf 20 -maxrate 9M -bufsize 18M -preset slow -tune fastdecode -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart public/media/my-film/film.mp4
ffmpeg -ss 0.1 -i edit.mov -frames:v 1 -q:v 3 public/media/my-film/first-frame.jpg
```

Then copy the `background` block from another film. Films that only exist on YouTube or Vimeo can't join the reel.

## Where things live

| What | File |
| --- | --- |
| Projects, films, film placeholders | `src/content/projects.ts` |
| Single gallery photos | `src/content/gallery.ts` |
| Contact details, services, about, prices, FAQ, spiral photos | `src/content/site.ts` |
| Categories | `src/content/types.ts` |
| Colours, type sizes, name reveal, 3D spiral and film deck | `src/app/globals.css` |

## Make the enquiry form send email

The form posts to `/api/enquiry`, which sends through [Resend](https://resend.com). Copy `.env.example` to `.env.local` and fill it in, then set the same values on your host. Until then, visitors who submit the form are offered a pre-filled email instead.

Set `NEXT_PUBLIC_SITE_URL` to your live address before building, so search and sharing tags are right.
