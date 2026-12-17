import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    site: "https://maximanu.de",
    integrations: [
        sitemap({
            // Legal pages stay reachable but are left out of the sitemap.
            filter: (page) => !/\/(imprint|privacy)\/$/.test(page),
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});
