# McMaster PMOS Society website

Next.js 15 (App Router) + TypeScript + Tailwind + shadcn/ui. Live at https://macpcos.netlify.app/.
The app lives in `client/`; run every npm command from there.

```bash
cd client
npm install
npm run dev     # http://localhost:3000
npm run build   # run before pushing
```

There are no tests, and the build skips type checking and linting (`next.config.mjs`), so a passing build does not prove a page is right. Look at changed pages in the browser.

## Git

- Commit straight to `main` and push. No branches or PRs unless asked.
- Commit messages start with a lower case letter, 10 words max, one line, no body. Example: `added the 2 new articles`
- No co-author, "Generated with" or session link lines in commits or PRs.

## Where content lives

All content is hardcoded; there is no CMS or database.

| Content | File |
| --- | --- |
| Articles | `client/app/research/articles/<slug>/page.tsx` |
| Article list, FAQ | `client/app/research/page.tsx` |
| Article images | `client/public/articles/` |
| Events | `client/public/events.json` |
| HerVoices stories | both `client/app/hervoices/page.tsx` and `client/components/stories-carousel.tsx` (keep in sync) |
| Team | `client/app/about/page.tsx`, photos in `client/public/team/` |

The API routes in `client/app/api/` only log submissions; nothing is saved.

## Adding an article

Articles usually arrive as a .docx or PDF.

1. Extract the images from the document (don't screenshot them), apply any crop the document uses, and save them in `client/public/articles/` with descriptive snake_case names.
2. Create `client/app/research/articles/<snake_case_slug>/page.tsx`. Copy the layout from a recent one such as `pcos_to_pmos_name_change`: back button, title, `By: <author>`, one `<section>` per heading, `<figure>` with alt text and `<figcaption>`, then references.
3. Add an entry at the top of the `articles` array (newest first) in `client/app/research/page.tsx`: `slug`, `title`, `author`, and `date` (month added to the site, e.g. `Dec 2026`). The "Latest" tag follows the newest date automatically.
4. Run the build and check the page and its images in the browser.

Content rules:

- Keep the author's wording. Fix only obvious typos, and report them along with anything that looks wrong.
- Never guess an author. If the document names none, leave out the byline and ask.
- Keep the document's citation style: numbered `<sup>` citations go with an `<ol>` titled "Bibliography"; author-date citations go with a `<ul>` titled "References".
- Reference links open in a new tab (`target="_blank" rel="noopener noreferrer"`). Remove tracking parameters such as `utm_source`.
- Escape quotes and apostrophes in JSX text (`&apos;`, `&quot;`).

## Naming

The condition is now called PMOS (Polyendocrine Metabolic Ovarian Syndrome), and the club is the McMaster PMOS Society. Use PMOS in new copy. Keep "PCOS" where it refers to the old name, in titles of cited works, and in URLs. The repo name and the site's domain still say pcos.
