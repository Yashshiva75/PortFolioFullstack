# Yash Shiva · Portfolio (v3)

A formal, minimal developer portfolio themed around full-stack software engineering. Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** and **Lenis**. All content comes from the resume.

## Design

- Neutral stone palette, one blue accent, green/red only for success and failure states
- Inter for text, JetBrains Mono for technical labels
- Motion is subtle: fades, drawn lines, state transitions. No novelty effects.
- Monochrome tech logos (brand colour only on focus)

## Interactive pieces (home page)

| Component | File | What it shows |
| --- | --- | --- |
| System architecture | `components/viz/Architecture.tsx` | Client → API gateway → services, PostgreSQL, Redis and integrations, with live request packets. Hover a node for detail. |
| Payment flow | `components/viz/PaymentFlow.tsx` | Sequence diagram of a broker payment link: API → PayU/Fibe → customer checkout → callback → DB commit, with a status card and event log. Plays when scrolled into view. |
| Database transaction | `components/viz/Transaction.tsx` | Run a `BEGIN … COMMIT` and watch rows appear atomically. Toggle "Simulate a failure" to see `ROLLBACK` undo the partial write. |
| Delivery process | `components/viz/Pipeline.tsx` | CI-style pipeline: Plan → Design → Build → Integrate → Harden → Ship → Optimise. Click a stage for detail. |

The payment and transaction demos are illustrative (sample IDs and amounts), modelled on the work described in the resume.

## Pages

`/` overview · `/experience` · `/projects` and `/projects/[slug]` · `/skills` (Stack explorer) · `/about` · `/contact` (form with a live JSON request preview) · custom 404.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production: `npm run build` then `npm start`.

## Edit content

- Resume text: `data/resume.ts`
- Tech stack and "where used" notes: `lib/tech.ts`
- Colours: `app/globals.css` under `@theme`

### Placeholders to fill in

| What | Where |
| --- | --- |
| Profile photo | Add `public/profile.jpg`, set `photo: "/profile.jpg"` in `data/resume.ts` |
| Live demo links | `live: ""` on each project in `data/resume.ts` |
| Chat app repo | `github: ""` on the Real-Time Chat Application project |
| Project screenshots | Screenshot frame in `app/projects/[slug]/page.tsx` |
| Contact delivery | `send()` in `components/pages/ContactForm.tsx` opens the visitor's mail client; swap for an API route, Formspree or Resend |

## Deploy

**Vercel:** push to GitHub and import at vercel.com/new. **Netlify:** import the repo. **Static:** add `output: "export"` to `next.config.ts`, build, upload `out/`.
