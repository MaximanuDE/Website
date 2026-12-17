import { icons as lucide } from "@iconify-json/lucide";
import { icons as simpleIcons } from "@iconify-json/simple-icons";

/**
 * An icon name: a Lucide icon such as "mail" (https://lucide.dev/icons), or one of the
 * brand logos below. The icon sets' types don't list the names, so an unknown name fails
 * the build instead.
 */
export type IconName = string;

/** Lucide has no brand logos; these come from Simple Icons (https://simpleicons.org). */
const brands = new Set(["github", "discord"]);

/** The SVG content of an icon, following aliases. Throws for unknown names. */
export function getIcon(name: IconName): { body: string; viewBox: string } {
    const set = brands.has(name) ? simpleIcons : lucide;
    const parent = set.aliases?.[name]?.parent;
    const icon = set.icons[name] ?? (parent ? set.icons[parent] : undefined);
    if (!icon) {
        throw new Error(`Unknown icon "${name}"`);
    }
    // Both sets are drawn on a 24 × 24 grid.
    const width = icon.width ?? set.width ?? 24;
    const height = icon.height ?? set.height ?? 24;
    return { body: icon.body, viewBox: `${icon.left ?? 0} ${icon.top ?? 0} ${width} ${height}` };
}
