import type { IconSource } from "@/lib/icons";
import Mail from "@lucide/astro/icons/mail";
import Discord from "@/components/icons/Discord.astro";
import GitHub from "@/components/icons/GitHub.astro";
import type { Localized } from "@/lib/i18n";

export const site = {
    name: "Maximanu.DE",
    url: "https://maximanu.de",
    themeColor: "#2a63e0",
    email: "solunamcde@gmail.com",
    github: "https://github.com/MaximanuDE",
    discord: "https://dsc.gg/maximanu",
    modrinth: "https://modrinth.com/organization/maximanu.de",
} as const;

/** A URL as shown to visitors, without "https://". */
const displayUrl = (url: string) => url.replace(/^https?:\/\//, "");

/** A link to a page of the site. The path is the English one; localize() adds the /de/ prefix. */
export interface NavLink {
    href: string;
    label: Localized;
}

/** Main navigation, shown in the header. */
export const nav: NavLink[] = [
    { href: "/", label: { en: "Home", de: "Start" } },
    { href: "/projects/", label: { en: "Projects", de: "Projekte" } },
    { href: "/about/", label: { en: "About", de: "Über" } },
    { href: "/contact/", label: { en: "Contact", de: "Kontakt" } },
];

/** Links in the footer. */
export const legalNav: NavLink[] = [
    { href: "/imprint/", label: { en: "Imprint", de: "Impressum" } },
    { href: "/privacy/", label: { en: "Privacy Policy", de: "Datenschutz" } },
];

export interface ContactChannel {
    icon: IconSource;
    label: Localized;
    /** What this channel is the right choice for. */
    bestFor: Localized;
    href: string;
    /** The address as shown to the visitor. */
    display: string;
    external?: boolean;
}

export const contactChannels: ContactChannel[] = [
    {
        icon: Mail,
        label: { en: "Email", de: "E-Mail" },
        bestFor: {
            en: "Questions, collaboration, and privacy or legal requests.",
            de: "Fragen, Zusammenarbeit sowie Anfragen zu Datenschutz und Rechtlichem.",
        },
        href: `mailto:${site.email}`,
        display: site.email,
    },
    {
        icon: GitHub,
        label: { en: "GitHub", de: "GitHub" },
        bestFor: {
            en: "Source code, bug reports and feature requests.",
            de: "Quellcode, Fehlermeldungen und Feature-Wünsche.",
        },
        href: site.github,
        display: displayUrl(site.github),
        external: true,
    },
    {
        icon: Discord,
        label: { en: "Discord", de: "Discord" },
        bestFor: {
            en: "The community, quick questions and news.",
            de: "Die Community, schnelle Fragen und Neuigkeiten.",
        },
        href: site.discord,
        display: displayUrl(site.discord),
        external: true,
    },
];
