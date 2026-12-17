/*
   Icons: Lucide (https://lucide.dev/icons) through its Astro package, one import per icon:
   import Mail from "@lucide/astro/icons/mail". Lucide has no brand logos, so GitHub and
   Discord come from Simple Icons (https://simpleicons.org) and are re-exported here.
*/
import type { AstroComponent } from "@lucide/astro";
import type { SimpleIcon } from "simple-icons";

export { siDiscord as discord, siGithub as github } from "simple-icons";

/** What <Icon icon={…} /> takes: a Lucide icon component or a Simple Icons logo. */
export type IconSource = AstroComponent | SimpleIcon;
