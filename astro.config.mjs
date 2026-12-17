import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { rename, rm } from "node:fs/promises";

/**
 * Astro writes only the top-level 404 page as 404.html; /de/404 ends up in de/404/index.html.
 * Cloudflare serves the 404.html nearest to a missing path, so the German one moves to de/404.html.
 */
const germanNotFound = {
    name: "german-404",
    hooks: {
        "astro:build:done": async ({ dir }) => {
            await rename(new URL("de/404/index.html", dir), new URL("de/404.html", dir));
            await rm(new URL("de/404/", dir), { recursive: true });
        },
    },
};

export default defineConfig({
    site: "https://maximanu.de",

    integrations: [
        sitemap({
            // Legal and 404 pages stay out of the sitemap.
            filter: (page) => !/\/(imprint|privacy|404)\/$/.test(page),
            // Links each page to its other language (English at /, German under /de/).
            i18n: {
                defaultLocale: "en",
                locales: { en: "en", de: "de" },
            },
        }),
        germanNotFound,
    ],

    // Fonts come from the installed Fontsource packages and are served from the site itself.
    // Astro adds size-matched fallback fonts, so text doesn't jump when the web font loads.
    fonts: [
        {
            provider: fontProviders.npm({ remote: false }),
            name: "Geist Variable",
            cssVariable: "--font-geist",
            weights: ["100 900"],
            subsets: ["latin", "latin-ext"],
            fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
        },
        {
            provider: fontProviders.npm({ remote: false }),
            name: "Geist Mono Variable",
            cssVariable: "--font-geist-mono",
            weights: ["100 900"],
            subsets: ["latin", "latin-ext"],
            fallbacks: ["ui-monospace", "monospace"],
        },
    ],

    // Start loading a page when the visitor hovers over a link to it.
    prefetch: {
        prefetchAll: true,
        defaultStrategy: "hover",
    },

    // A strict Content-Security-Policy with hashes for every script and style.
    security: {
        csp: true,
    },

    // No Markdown code blocks on the site; Shiki's inline styles would clash with the CSP.
    markdown: {
        syntaxHighlight: false,
    },

    build: {
        // The CSS is small: inlining it saves a render-blocking request.
        inlineStylesheets: "always",
    },

    vite: {
        plugins: [tailwindcss()],
    },
});
