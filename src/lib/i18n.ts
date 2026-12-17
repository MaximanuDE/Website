/*
   Languages. English lives at the root (/projects/), German under /de/ (/de/projects/).
   Every page in src/pages/[...lang]/ is built once per language; the page and its
   components read the language from the URL with langFromUrl().
*/

export const langs = ["en", "de"] as const;
export type Lang = (typeof langs)[number];

/** The language of pages without a prefix, and the fallback for search engines. */
export const defaultLang: Lang = "en";

/** A text in every language. */
export type Localized<T = string> = Record<Lang, T>;

/** Language names, each in its own language. */
export const langNames: Localized = { en: "English", de: "Deutsch" };

/** Locales for og:locale. */
export const ogLocales: Localized = { en: "en_US", de: "de_DE" };

/** The language of a page: anything under /de/ is German, everything else English. */
export function langFromUrl(url: URL): Lang {
    return /^\/de(\/|$)/.test(url.pathname) ? "de" : "en";
}

/** A site path in a language: localize("/projects/", "de") is "/de/projects/". */
export function localize(path: string, lang: Lang): string {
    return lang === defaultLang ? path : `/${lang}${path}`;
}

/** The same page in another language. A 404 page links to the home page instead. */
export function translatePath(pathname: string, lang: Lang): string {
    const path = pathname.replace(/^\/de(?=\/|$)/, "") || "/";
    return localize(/^\/404\/?$/.test(path) ? "/" : path, lang);
}

/** getStaticPaths for src/pages/[...lang]/: one page per language, English without a prefix. */
export function langPaths() {
    return langs.map((lang) => ({ params: { lang: lang === defaultLang ? undefined : lang } }));
}

/** Texts shared by every page: header, footer and the like. */
const ui = {
    en: {
        skipToContent: "Skip to content",
        mainNav: "Main",
        legalNav: "Legal",
        onGitHub: "on GitHub",
        darkTheme: "Dark theme",
        menu: "Menu",
        switchLanguage: "Deutsch",
    },
    de: {
        skipToContent: "Zum Inhalt springen",
        mainNav: "Hauptmenü",
        legalNav: "Rechtliches",
        onGitHub: "auf GitHub",
        darkTheme: "Dunkles Design",
        menu: "Menü",
        switchLanguage: "English",
    },
} satisfies Localized<Record<string, string>>;

/** The shared texts in a language. */
export const t = (lang: Lang) => ui[lang];
