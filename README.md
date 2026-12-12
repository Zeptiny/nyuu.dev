# nyuu.dev

The personal site: services, projects, the tech stack, education, and a contact form, plus a page
per project and a labs page for models and research. Every page comes in each language (English at `/`, Portuguese at `/pt`, Catalan at
`/ca`), rendered at build time and served from a Cloudflare Worker. It uses the **Ears Perk** design
of the Nyuu Labs boot splash, login screen and desktop (`nyuu-labs-splash`): pure black (or cream
paper in the light theme), one cream line that rises into a pair of cat ears, the Comfortaa wordmark,
and the passphrase prompt's pill.

## Running locally

```bash
npm install
cp .env.local.example .env.local   # Turnstile's test keys work on localhost
npm run dev                        # http://localhost:3000
```

`npm run check` runs the type check, ESLint, and Prettier. `npm run preview` builds the Worker with
OpenNext and runs it in workerd, as production does.

## Where things are

```text
src/
  app/          the [lang] layout, the home page, projects/[project] and labs, the contact route,
                sitemap, robots, the 404, styles.css (the Perk tokens) and the boot script
  content/      what the page lists: services, projects, labs, stack, education, contact details,
                and the GitHub and Discord marks (Simple Icons)
  locales/      every text, one file per language; en.json is the shape the others must match
  i18n/         the languages, their addresses, each page's metadata, and filling templates
  features/     the home page's sections, the project page and card (projects/), the labs page
                (labs/); contact/ and education/ hold the interactive parts
  shared/       ui/ primitives, components/ (the Perk mark and ears among them), lib/ (cn, theme,
                and perk.ts, the mark's geometry and motion)
public/         service and project screenshots (one per theme), certificates
```

- **Adding a course, project, or tool:** add it to `src/content/`, and its text under the same id in
  each file in `src/locales/`. A key missing from Portuguese or Catalan fails the type check. The
  education totals and the hero's "Now" panel are counted from the lists.
- **A project's page** (`/projects/{id}`) is built from its entry in `src/content/projects.ts` and its
  text under `projects.items.{id}` in the locales: the lead, features, how it's built, and a caption
  per screenshot. The screenshots are 1440×900 WebP files in both themes,
  `public/projects/{id}/{shot}-light.webp` and `-dark.webp`; the first one leads the page.
- **A model on the labs page** (`/labs`) is an entry in `src/content/labs.ts` (its base model, formats,
  and its Google Drive folder, which has to be shared with anyone who has the link) and its text under
  `labs.items.{id}` in the locales: what kind of work it is, a description, highlights, and the facts
  beside them, and a shorter `summary` for its card in the home page's Labs section. An entry with
  `status: "research"` is listed under In progress, without files.
- **Text people read** is never written in a component; it comes from the locales. Only the client
  components (theme, language, education filters, contact form) run in the browser, and they get
  their strings as props.
- **Styling** uses the Perk tokens only (`bg-bg`, `text-muted`, `border-rule`, `bg-field`,
  `text-13`), so the light theme is a token swap. The Perk pieces (the line, the tiny ears over a
  chosen name, a card edge that lights with its ears, a section's lit rule) are classes in
  `styles.css`.
- **The mark** (`shared/lib/perk.ts`) is the boot splash's `head_segments()` and `perk_pose()` from
  `nyuu-labs-splash/tools/build_plymouth_minimal.py`, in the splash's own units, with the same 2 s
  loop. `PerkMark` draws it in the header, the hero (whose runs grow as boot progress does) and the
  contact form, whose ears perk at each key and lie back when the form can't be sent.

## How the page works

- `next.config.ts` rewrites `/` and `/projects/*` to `/en/…` and redirects `/en/…` back, so English
  has no prefix.
- `src/app/boot-script.ts` runs before the first paint: it applies the saved theme (or the
  system's), and at `/` it sends a visitor who chose, or whose browser prefers, Portuguese or
  Catalan to that page. The choices are kept in `localStorage` under the same keys as before
  (`theme`, `language`).
- The contact form gets a Turnstile token, then `POST /api/contact` checks the fields
  (`src/features/contact/contact-rules.ts`), verifies the token, emails the message to
  `CONTACT_EMAIL_TO` with the sender as reply-to, and sends the sender a confirmation in their
  language. Refusals answer with a code the form words.

## Deploying

```bash
npm run deploy
```

It builds with OpenNext and deploys the `nyuu` Worker (`wrangler.jsonc`).
`NEXT_PUBLIC_TURNSTILE_SITE_KEY` is read at build time from `.env.production`; `RESEND_API_KEY` and
`TURNSTILE_SECRET_KEY` are Worker secrets (`npx wrangler secret put NAME`). After changing
`wrangler.jsonc`, run `npm run cf-typegen`.
