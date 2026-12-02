# Muhammad Bilal Shaikh — Portfolio

Personal developer portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Tech stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Theme:** `next-themes` (dark by default, with a light/dark toggle)
- **Icons:** `lucide-react`

## Project structure

```
src/
  app/              # Routes, layout, metadata, OG image, favicon
  components/       # UI components (Navbar, Hero, Projects, Contact, ...)
  data/             # Single source of truth for content (easy to update)
    profile.ts      # Name, bio, contact links, resume path
    skills.ts       # Skill groups
    experience.ts   # Work experience timeline
    education.ts    # Education entries
    projects.ts     # Featured project cards
  lib/              # Small hooks/utilities (active-section tracking)
public/
  Muhammad_Bilal_Shaikh_CV.pdf   # Placeholder — replace with your real CV
```

To update the site's content, edit the files in `src/data/` — nothing else needs to change.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # lint the project
```

## Contact form (Formspree)

The contact form posts to [Formspree](https://formspree.io) from the client.

1. Create a free account at [formspree.io](https://formspree.io) and create a new form.
2. Copy the form endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
3. Create a `.env.local` file in the project root (copy `.env.example`) and set:

   ```
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/abcdwxyz
   ```

4. Restart the dev server. Submissions will now arrive in your Formspree dashboard/email.

If the env var isn't set, the form will show a friendly error pointing visitors to your email instead of failing silently.

## Replacing placeholders

- **CV:** replace `public/Muhammad_Bilal_Shaikh_CV.pdf` with your real resume (keep the same filename, or update `resumeUrl` in `src/data/profile.ts`).
- **Project screenshots:** project cards currently use gradient placeholder mockups (`src/components/project-card.tsx`). Drop real screenshots into `public/projects/` and swap the gradient block for an `<Image>` once you have them.
- **Favicon / OG image:** generated dynamically from `src/app/icon.tsx` and `src/app/opengraph-image.tsx` — edit those files to change the look, no image assets required.
- **Domain:** update `siteUrl` in `src/app/layout.tsx` once you have a production domain, so Open Graph/Twitter tags point to the right place.

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected).
4. Add the environment variable `NEXT_PUBLIC_FORMSPREE_ENDPOINT` under Project Settings → Environment Variables.
5. Deploy. Vercel will build and host the site automatically, and every push to `main` redeploys it.

## Accessibility & SEO

- Semantic headings, labeled form fields, and visible focus states throughout.
- Metadata, Open Graph, and Twitter card tags are set in `src/app/layout.tsx`.
- Dynamically generated favicon (`icon.tsx`) and OG image (`opengraph-image.tsx`) — no binary assets to keep in sync.
