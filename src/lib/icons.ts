/*
   Icons: Lucide (https://lucide.dev/icons) through its Astro package, one import per icon:
   import Mail from "@lucide/astro/icons/mail". Lucide has no brand logos; the few the site
   needs are small components in src/components/icons/, taken from the brands' own sources.
*/
import type { AstroComponent } from "@lucide/astro";
import type { AstroComponentFactory } from "astro/runtime/server/render/astro/factory.js";

/** What <Icon icon={…} /> takes: a Lucide icon or one of the logo components. */
export type IconSource = AstroComponent | AstroComponentFactory;
