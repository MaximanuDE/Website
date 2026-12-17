import { icons } from "@iconify-json/bi";

/**
 * A Bootstrap Icon name, such as "github" (https://icons.getbootstrap.com).
 * The icon set's types don't list the names, so an unknown name fails the build instead.
 */
export type IconName = string;

/** Bootstrap Icons are drawn on a 16 × 16 grid. */
const SIZE = icons.width ?? 16;

/** The SVG content of an icon, following aliases. Throws for unknown names. */
export function getIcon(name: IconName): { body: string; viewBox: string } {
    const parent = icons.aliases?.[name]?.parent;
    const icon = icons.icons[name] ?? (parent ? icons.icons[parent] : undefined);
    if (!icon) {
        throw new Error(`Unknown icon "${name}"`);
    }
    const width = icon.width ?? SIZE;
    const height = icon.height ?? icons.height ?? SIZE;
    return { body: icon.body, viewBox: `${icon.left ?? 0} ${icon.top ?? 0} ${width} ${height}` };
}
