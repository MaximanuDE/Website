import { icons } from "@iconify-json/bi";

/**
 * A Bootstrap Icon name, such as "github" (https://icons.getbootstrap.com).
 * The icon set's types don't list the names, so an unknown name fails the build instead.
 */
export type IconName = string;

/** Bootstrap Icons are drawn on a 16 × 16 grid. */
const SIZE = icons.width ?? 16;

/**
 * Icons from outside Bootstrap Icons, used instead of the Bootstrap one of the same name.
 * "translate" is the Material Icons symbol (Apache License 2.0), drawn on a 24 × 24 grid.
 */
const extraIcons: Record<string, { body: string; viewBox: string }> = {
    translate: {
        viewBox: "0 0 24 24",
        body: '<path fill="currentColor" d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7 1.62-4.33L19.12 17h-3.24z"/>',
    },
};

/** The SVG content of an icon, following aliases. Throws for unknown names. */
export function getIcon(name: IconName): { body: string; viewBox: string } {
    const extra = extraIcons[name];
    if (extra) {
        return extra;
    }
    const parent = icons.aliases?.[name]?.parent;
    const icon = icons.icons[name] ?? (parent ? icons.icons[parent] : undefined);
    if (!icon) {
        throw new Error(`Unknown icon "${name}"`);
    }
    const width = icon.width ?? SIZE;
    const height = icon.height ?? icons.height ?? SIZE;
    return { body: icon.body, viewBox: `${icon.left ?? 0} ${icon.top ?? 0} ${width} ${height}` };
}
