# drakkar2027

Source code of the website for the **2027 DRAKKAR Ocean Modelling Workshop** (25th edition, 1-3 February 2027, IMAG Building, Grenoble, France).

Static site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), designed to be hosted on **GitHub Pages**.

## Quick start

```bash
npm install
npm run dev
```

Then open http://localhost:4321/drakkar2027

## Where to edit content

| Content | Location |
| --- | --- |
| Dates, venue, links, committees, intro text | `src/config.ts` |
| Program (one file per day; keynote slots derive their speaker, title and abstract from the keynote files) | `src/content/program/*.json` |
| Keynote speakers (talk title, abstract, bio, related papers) | `src/content/keynotes/*.json` |
| Poster list (one file per poster; abstract as the body) | `src/content/posters/*.md` |
| Practical information | `src/pages/practical.astro` |

Registration and abstract-submission links are set in `src/config.ts` (`SITE.links.registration` and `SITE.links.abstractSubmission`). Abstract submission is now closed (`abstractSubmission` is empty); registration is open via Azur-Colloque.

Poster PDFs: set an optional `pdf` field in a poster's frontmatter (filename only) and place the corresponding file in `public/posters/` to show a download button on the poster page.

`public/programme-widget.html` is not part of the public site: it is a Grist custom widget that renders the `Abstracts` table of the `programme-2027` Grist doc as a live review page (used from Grist via "Add widget to page" → Custom URL). It reads the table through the Grist plugin API and contains no data itself; the session-to-day map (sessions 1-3 Monday, 4-6 Tuesday, 7-8 Wednesday) is hardcoded in the file.

`public/mailing-widget.html` follows the same pattern: a Grist custom widget rendering the `Contacts` table of the same doc as copy-paste-ready mailing lists (contributors / keynotes / participants), excluding rows flagged `Exclude` or lacking an email.

## Deploy to GitHub Pages

1. In the GitHub repository, go to **Settings -> Pages** and set **Source** to *GitHub Actions*.
2. Push to `main`: the workflow in `.github/workflows/deploy.yml` builds and deploys the site.
3. The site is served at `https://drakkar-workshop.github.io/drakkar2027/`.

If the repository is renamed, update `site` and `base` in `astro.config.mjs` to match the new name.
