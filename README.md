# Merit Leaders

A premium, responsive marketing site for a scholarship consultancy serving undergraduate,
graduate, postgraduate and international students.

## Founder

Merit Leaders was founded by **Ambe Joel Moiwo** ([@Jayjoe20](https://github.com/Jayjoe20)).

## Stack

- **React 18** with **react-router-dom** for multi-page routing
- **Tailwind CSS** for styling
- **Framer Motion** for page, scroll and hover animation
- **React Hook Form** for the consultation form
- **Vite** for dev server and builds
- **Supabase-ready** — `src/lib/supabase.js` falls back to demo mode until credentials are supplied

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # serve the production build locally
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — hero, benefits, services, categories, process, alerts sign-up |
| `/about` | Who we are and how we work |
| `/services` | The seven consultancy services |
| `/scholarships` | Searchable award database — level, country and funding filters, sort, live deadline status (filters are kept in the URL, e.g. `?type=Undergraduate`) |
| `/scholarships/:slug` | Full award page — quick facts, overview, eligibility, benefits, documents, step-by-step application, key dates, FAQ, share buttons, related awards |
| (every detail page) | Downloadable 1080×1350 flyer: logo, title, country, key facts, who can apply, benefits, apply link + QR code (`src/lib/flyerImage.js`) |
| `/grants`, `/grants/:slug` | Grants listing and detail pages (same layout as scholarships) |
| `/internships`, `/internships/:slug` | Internships listing and detail pages |
| `/countries` | Study destinations |
| `/faq` | Accordion FAQ |
| `/packages` | Application-writing packages and prices (USD / FCFA) |
| `/book-consultation` | Consultation form, WhatsApp and email (`/contact` redirects here) |

Unknown paths render a styled 404.

## Structure

```
src/
  components/
    layout/     Navbar, Footer, RootLayout, PageHeader, FloatingActions, Seo
    sections/   Composable page sections (Hero, Services, FAQ, Contact, …)
    ui/         Button, Card, Badge, Icon, Logo, Reveal and other primitives
  data/site.js  All copy and placeholder content in one place
  hooks/        useScroll, useCountUp
  lib/          Supabase client
  pages/        One file per route
```

Listings live in `src/data/scholarships.js`, `grants.js` and `internships.js`; `src/data/opportunities.js` holds the per-type copy and filters. Add `image: '/flyers/<name>.jpg'` to any listing to show an official flyer instead of the generated one. Social links go in `company.socials` in `site.js` (empty ones stay hidden). The language menu uses Google Translate (`src/lib/translate.js`). Use ISO dates (`YYYY-MM-DD`) for `deadline` and `verified`; open, closing-soon and closed status is computed from them automatically.

All other content lives in `src/data/site.js` — company details, navigation, services,
scholarships, countries, testimonials and FAQs. Edit there rather than in components.

## Admin dashboard

Open `/admin` (for example `https://meritleaders.com/admin`). From there you can:

- read and reply to consultation requests (WhatsApp / email), set their status and keep notes
- see and export alert subscribers
- add, edit, hide or delete scholarships, grants and internships, including uploading flyers
- change package prices and add-ons
- change contact details and social media links

Without Supabase the dashboard runs in **demo mode**: any email and password signs in and
everything is saved only in that browser. To go live:

1. Create a free project at [supabase.com](https://supabase.com).
2. In **SQL Editor**, paste and run `supabase/schema.sql`. It creates the tables, the flyer
   storage bucket and the security rules.
3. In the same editor run, with your own email:
   `insert into public.admins (email) values ('you@example.com');`
4. In **Authentication → Users → Add user**, create that email with a password.
5. Copy `.env.example` to `.env` (and add the same two variables in your hosting provider)
   using the values from **Project Settings → API**, then rebuild and redeploy.
6. Sign in at `/admin`, then in Scholarships, Grants and Internships click
   **Import the built-in…** so the existing listings become editable.

Only emails in the `admins` table can read requests or change anything; this is enforced by
the database, not just the dashboard.

## Deployment

This is a single-page app, so the host must serve `index.html` for unknown paths or
refreshing a route like `/countries` will 404.

- **Netlify** — add `/* /index.html 200` to a `_redirects` file in `public/`
- **Vercel** — add a rewrite of `/(.*)` to `/index.html`
- **nginx** — `try_files $uri $uri/ /index.html;`

## Notes

The hero photograph (`public/hero-graduation.jpg`) is an Unsplash image used as a
placeholder. Replace it with licensed or original photography before a commercial launch.
