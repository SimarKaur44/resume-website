# Simarpreet Kaur, portfolio

One Next.js app: `/`, `/research`, `/industry`, and a page per project at `/research/<name>`.
Project text lives in `lib/projects.ts`.

## Run it
    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production check
Needs Node 20.9 or newer.

## Deploy to Vercel (one project)
1. Put this folder in a GitHub repository.
2. On vercel.com choose "Add New > Project", import it, keep the defaults, Deploy.

## Add your missing files (no code changes; redeploy afterwards)
| What | Put it here |
| --- | --- |
| Academic CV | `public/documents/academic-cv.pdf` |
| Industry resume | `public/documents/industry-resume.pdf` |
| Patent page image and/or PDF | `public/credentials/patent.jpg` (.png/.webp), `patent.pdf` |
| Notebook pages | `public/notebooks/oil-spill/`, `flood/` in filename order; topics in `lib/projects.ts` |
| What you did on each project | `lib/content.ts` |

## Please confirm before publishing
- **Notes are public once deployed.** The core pitch and vessel example lines are taped over, and pages with show-through are trimmed. Check the oil-spill pages, radar and vessel images with any co-authors.
- The patent screenshot has the agent's email addresses blanked.
- Spectra-SR: the public repository lists six team members with separate roles. Make sure the "built from scratch" wording matches.
- Flood results are the held-out test from your old site; add the Bolivia figures in `lib/projects.ts`.
- The oil-spill page names two case-study vessels and shows preliminary findings; check with co-authors.
- Wording drafted for you in `lib/projects.ts`: "Why it matters", limitations, next questions.

## Where things live
`app/` pages and `globals.css` (colours and type at the top) · `components/` · `lib/content.ts` contact details.
