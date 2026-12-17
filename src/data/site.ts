import type { IconName } from "@/lib/icons";

export const site = {
    name: "Maximanu.DE",
    url: "https://maximanu.de",
    themeColor: "#ea580c",
    email: "solunamcde@gmail.com",
    github: "https://github.com/MaximanuDE",
    discord: "https://dsc.gg/maximanu",
} as const;

/** Main navigation, shown in the header. */
export const nav = [
    { href: "/", label: "Home" },
    { href: "/projects/", label: "Projects" },
    { href: "/about/", label: "About" },
    { href: "/contact/", label: "Contact" },
] as const;

/** Links in the footer. */
export const legalNav = [
    { href: "/imprint/", label: "Imprint" },
    { href: "/privacy/", label: "Privacy Policy" },
] as const;

export interface ContactLink {
    icon: IconName;
    label: string;
    href: string;
    /** The address as shown to the visitor. */
    display: string;
    external?: boolean;
}

export const contactLinks: ContactLink[] = [
    {
        icon: "envelope",
        label: "Email",
        href: `mailto:${site.email}`,
        display: site.email,
    },
    {
        icon: "github",
        label: "GitHub",
        href: site.github,
        display: "github.com/MaximanuDE",
        external: true,
    },
    {
        icon: "discord",
        label: "Discord",
        href: site.discord,
        display: "dsc.gg/maximanu",
        external: true,
    },
];
