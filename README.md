# MOCA, My Own Cooking App

Keep your recipes, scale them to the table and cook one step at a time.

Live at https://moca-nsh11.vercel.app. Every push to `main` updates it.

Built with Next.js, React, TypeScript and Tailwind. Supabase (accounts, database and photos) is prepared but not switched on yet.

## Run it

```
cd moca
npm install
npm run dev
```

Then open http://localhost:3000. Before sharing a change, run `npm run lint` and `npm run build`.

## Where things are

Everything is in the `moca` folder.

| Folder                                                   | What is in it                                                        |
| -------------------------------------------------------- | -------------------------------------------------------------------- |
| `app/`                                                   | One folder per page. `layout.tsx` holds what every page shares       |
| `components/home`, `cuisines`, `recipes`, `cook`, `auth` | The screens                                                          |
| `components/info`                                        | About and Photo credits. Help, Privacy and Terms are in `app/`       |
| `components/layout`                                      | Header, footer, background, page changes and themes                  |
| `components/shared`                                      | Small pieces that several pages use                                  |
| `lib/data/`                                              | The 56 sample recipes, 8 cuisines, 5 themes and photo credits        |
| `lib/hooks/`                                             | Tab titles, page classes and keeping the screen on                   |
| `lib/scale.ts`, `lib/timers.ts`                          | Serving sizes and Cook Mode timers                                   |
| `lib/store.ts`                                           | Everything you add or change                                         |
| `lib/supabase/`                                          | The Supabase connection, ready for later                             |
| `styles/`                                                | `moca` (layout and type), `glass`, `hover` and `screens` (all sizes) |
| `public/img/`                                            | Photos. Run `python scripts/photos.py` after adding one              |

## What is saved where

For now, recipes, photos, favourites, collections and timers are kept in the browser you use. Another device, or clearing the browser's data, starts from the samples again. Sign-in stays off until Supabase is connected.

## Keys and passwords

Never commit them. This repository is public. They go in `moca/.env.local`, which Git ignores, and in Vercel's settings. `.env.example` lists the names. Leave it as it is until you have a Supabase project: placeholder values stop the app from starting.

## Photos

Most are from Wikimedia Commons under their own licences, listed in `lib/data/photo-credits.ts` and on the Photo credits page. Keep the credits with the photos. Cou-cou and flying fish is a drawing until there is a photo to use.
