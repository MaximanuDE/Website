# Maximanu.DE

The website of [Maximanu.DE](https://maximanu.de).

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com),
written in TypeScript and hosted on [Cloudflare](https://developers.cloudflare.com/workers/static-assets/).
The output is plain static HTML with a few lines of JavaScript (theme toggle, mobile menu).
Fonts ([Geist](https://vercel.com/font)) and icons ([Bootstrap Icons](https://icons.getbootstrap.com))
are served from the site itself, so a visit makes no requests to other servers.

## Development

Requires Node.js 26 (see `.nvmrc`).

```sh
npm install
npm run dev                 # local preview with live reload on http://localhost:4321
npm run check               # type-check (.astro files are checked in the editor) and check formatting
npm run format              # format all files with Prettier
npm run build               # type-check, then build into dist/
npm run preview             # serve the production build locally
npm run preview:cloudflare  # build and serve it with Cloudflare's runtime, including _headers
```

Dependabot opens one pull request a week with all dependency updates.

## Structure

```text
src/
  pages/              One file per page; the file name is the URL (about.astro → /about/)
  layouts/
    BaseLayout.astro  <head>, meta tags, theme script, header and footer
    LegalLayout.astro Long-form text pages (imprint, privacy)
  components/         Header, Footer, PageHeader, SectionHeader, ProjectCard,
                      ProjectSection, FeatureCard, Icon
  data/
    site.ts           Site name, navigation, contact links
    projects.ts       All projects: texts, features, facts and links (home + /projects/)
  lib/icons.ts        Icon set
  lib/modrinth.ts     Download numbers from Modrinth, fetched at build time
  styles/global.css   Tailwind setup, color tokens, shared classes (.btn, .card, .section, …)
public/               Files copied as-is (icons, social image, robots.txt)
public/_headers       Security headers and caching rules for Cloudflare
astro.config.mjs      Site URL, sitemap, fonts, Content-Security-Policy, Tailwind
wrangler.jsonc        Cloudflare config: serves dist/ with 404.html for unknown paths
```

### Common changes

- **Add a page:** create `src/pages/name.astro` using `BaseLayout`. It's added to the
  sitemap automatically. For the menu, add it to `nav` in `src/data/site.ts`.
- **Add a project:** add an entry to `src/data/projects.ts`; it appears on the home page and
  on /projects/. Set `modrinth` to its Modrinth slug to show live download numbers.
- **Use an icon:** `<Icon name="github" />` with any name from
  [Bootstrap Icons](https://icons.getbootstrap.com). An unknown name fails the build.

## Deployment

Cloudflare builds and publishes every push to `main`:

- Build command: `npm run build`
- Output directory: `dist`
- Node.js version: taken from `.nvmrc`
