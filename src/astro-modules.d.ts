// tsc doesn't understand .astro files, and Astro no longer declares them for it.
// @lucide/astro ships TypeScript sources that import its Icon.astro: this lets tsc check them.
declare module "*.astro" {
    const component: import("astro/runtime/server/render/astro/factory.js").AstroComponentFactory;
    export default component;
}
