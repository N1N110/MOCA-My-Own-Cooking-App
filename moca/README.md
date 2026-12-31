# MOCA, My Own Cooking App

Keep your recipes, scale them to the table and cook one step at a time.

Built with Next.js, React, TypeScript and Tailwind. Supabase (accounts, database and photos) is prepared but not switched on yet.

## Run it

In this folder (`moca`):

```
npm install
npm run dev
```

Then open http://localhost:3000. Before sharing a change, run `npm run lint` and `npm run build`.

## Where things are

| Folder | What is in it |
| --- | --- |
| `app/` | One folder per page. `layout.tsx` holds the header, footer and glass background |
| `app/moca.css`, `app/glass.css` | The look: layout and type, then the frosted glass on top |
| `components/home`, `cuisines`, `recipes`, `cook`, `auth` | The screens |
| `components/info`, `app/help`, `privacy`, `terms` | The footer pages. Keep Privacy true whenever MOCA starts collecting anything |
| `components/recipe-bits.tsx` | Small pieces that several pages share |
| `lib/sample-recipes.ts`, `cuisines.ts`, `palettes.ts` | The 56 sample recipes, 8 cuisines and 5 themes |
| `lib/scale.ts` | Serving sizes. Always works from the original amounts and never changes them |
| `lib/timers.ts`, `use-wake-lock.ts` | Cook Mode timers and keeping the screen on |
| `lib/store.ts` | Everything you add or change |
| `lib/supabase/` | The Supabase connection, ready for later |
| `public/img/` | Photos |

## What is saved where

For now, recipes, photos, favourites, collections and timers are kept in the browser you use (`lib/store.ts`). Another device, or clearing the browser's data, starts from the samples again. Sign-in stays off until Supabase is connected.

## Keys and passwords

Never commit them. This repository is public. They go in `moca/.env.local`, which Git ignores, and in Vercel's settings. `.env.example` lists the names. Leave it as it is until you have a Supabase project: placeholder values stop the app from starting.

## Photos

Most are from Wikimedia Commons under their own licences, listed in `lib/photo-credits.ts` and on the Photo credits page. Keep the credits with the photos. Eight dishes are drawings until you replace them with your own photos.
