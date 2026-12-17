# Maximanu.DE

The website of [Maximanu.DE](https://maximanu.de).

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com),
written in TypeScript and hosted on [Cloudflare](https://developers.cloudflare.com/workers/static-assets/).
The output is plain static HTML with a few lines of JavaScript (theme toggle, mobile menu).
Fonts ([Geist](https://vercel.com/font)) and icons ([Lucide](https://lucide.dev); the GitHub and Discord logos from the brands' own sources)
are served from the site itself, so a visit makes no requests to other servers.

## Development

Requires Node.js 26.15.1 or newer.

```sh
npm install
npm run dev                 # local preview with live reload on http://localhost:4321
npm run check               # type-check (.ts and .astro files) and check formatting
npm run format              # format all files with Prettier
npm run build               # type-check, then build into dist/
npm run preview             # serve the production build locally
npm run preview:cloudflare  # build and serve it with Cloudflare's runtime, including _headers
```

## Structure

```text
src/
  pages/[...lang]/    One file per page, built in English (/about/) and German (/de/about/)
  pages/404.astro     404 pages (de/404.astro for German)
  legal/              Imprint and privacy policy, one file per language
  layouts/
    BaseLayout.astro  <head>, meta tags, language and theme scripts, header and footer
    LegalLayout.astro Long-form text pages (imprint, privacy)
  components/         Header, Footer, PageHeader, SectionHeader, ProjectCard,
                      ProjectSection, Icon; icons/ holds the GitHub and Discord logos
  data/
    site.ts           Site name, navigation, contact links
    projects.ts       All projects: names, short texts and links (home + /projects/)
  lib/i18n.ts         Languages, paths and the texts shared by every page
  lib/icons.ts        Icon type: a Lucide icon or a logo component
  styles/global.css   Tailwind setup, color tokens, shared classes (.btn, .card, .section, …)
public/               Files copied as-is (icons, robots.txt)
public/_headers       Security headers and caching rules for Cloudflare
astro.config.mjs      Site URL, sitemap, fonts, Content-Security-Policy, Tailwind
wrangler.jsonc        Cloudflare config: serves dist/ with 404.html for unknown paths
```

### Common changes

- **Add a page:** create `src/pages/[...lang]/name.astro` using `BaseLayout`, with
  `export const getStaticPaths = langPaths;` and its texts for `en` and `de` (see the other pages).
  It's added to the sitemap automatically. For the menu, add it to `nav` in `src/data/site.ts`.
- **Languages:** English is at the root, German under `/de/`. Visitors without a choice get the
  language of their browser; the EN/DE button in the header switches and remembers it.
- **Add a project:** add an entry to `src/data/projects.ts`; it appears on the home page and
  on /projects/.
- **Use an icon:** import it from Lucide and pass it to `Icon`:
  `import Mail from "@lucide/astro/icons/mail"`, then `<Icon icon={Mail} />`
  ([all icons](https://lucide.dev/icons)). Brand logos are components in `src/components/icons/`.

## Deployment

Cloudflare builds and publishes every push to `main`:

- Build command: `npm run build`
- Output directory: `dist`
- Node.js version: taken from `.node-version` (`26`, so the newest Node 26 Cloudflare offers)
