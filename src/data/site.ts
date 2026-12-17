import type { IconName } from "@/lib/icons";

export const site = {
    name: "Maximanu.DE",
    url: "https://maximanu.de",
    themeColor: "#2563eb",
    email: "solunamcde@gmail.com",
    github: "https://github.com/MaximanuDE",
    discord: "https://dsc.gg/maximanu",
    modrinth: "https://modrinth.com/organization/maximanu.de",
} as const;

/** A URL as shown to visitors, without "https://". */
const displayUrl = (url: string) => url.replace(/^https?:\/\//, "");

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

export interface ContactChannel {
    icon: IconName;
    label: string;
    /** What this channel is the right choice for. */
    bestFor: string;
    href: string;
    /** The address as shown to the visitor. */
    display: string;
    action: string;
    external?: boolean;
}

export const contactChannels: ContactChannel[] = [
    {
        icon: "envelope",
        label: "Email",
        bestFor: "Questions, collaboration, and privacy or legal requests.",
        href: `mailto:${site.email}`,
        display: site.email,
        action: "Write an email",
    },
    {
        icon: "github",
        label: "GitHub",
        bestFor: "Bug reports and feature requests for the plugins and tools.",
        href: site.github,
        display: displayUrl(site.github),
        action: "Open GitHub",
        external: true,
    },
    {
        icon: "discord",
        label: "Discord",
        bestFor: "The community, quick questions and news.",
        href: site.discord,
        display: displayUrl(site.discord),
        action: "Join the server",
        external: true,
    },
];
