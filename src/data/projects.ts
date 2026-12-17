import type { IconSource } from "@/lib/icons";
import Download from "@lucide/astro/icons/download";
import ExternalLink from "@lucide/astro/icons/external-link";
import Gem from "@lucide/astro/icons/gem";
import Package from "@lucide/astro/icons/package";
import Wrench from "@lucide/astro/icons/wrench";
import GitHub from "@/components/icons/GitHub.astro";
import type { Localized } from "@/lib/i18n";

export interface ProjectLink {
    label: Localized;
    href: string;
    icon: IconSource;
}

/**
 * A project, shown as a card on the home page and as a short entry on /projects/.
 * To add one, add an entry here; the order here is the order on the site.
 */
export interface Project {
    /** Used as the anchor on the projects page. */
    id: string;
    name: string;
    icon: IconSource;
    category: Localized;
    /** One line, for the cards on the home page. */
    tagline: Localized;
    /** Two or three sentences, for the projects page. */
    description: Localized;
    /** Where to find out more: website, download, source code. */
    links: ProjectLink[];
}

const sourceCode: Localized = { en: "Source code", de: "Quellcode" };

export const projects: Project[] = [
    {
        id: "mlobbysystem",
        name: "MLobbySystem",
        icon: Package,
        category: { en: "Minecraft plugin", de: "Minecraft-Plugin" },
        tagline: {
            en: "A lightweight lobby plugin for Paper and Folia networks.",
            de: "Ein schlankes Lobby-Plugin für Paper- und Folia-Netzwerke.",
        },
        description: {
            en: "A hub plugin for servers behind a BungeeCord or Velocity proxy, with server selectors, hub PvP, launchpads and lobby protection. Everything is configurable.",
            de: "Ein Hub-Plugin für Server hinter einem BungeeCord- oder Velocity-Proxy, mit Server-Auswahl, Hub-PvP, Launchpads und Lobby-Schutz. Alles ist konfigurierbar.",
        },
        links: [
            {
                label: { en: "Modrinth", de: "Modrinth" },
                href: "https://modrinth.com/plugin/mlobbysystem",
                icon: Download,
            },
            { label: sourceCode, href: "https://github.com/MaximanuDE/LobbySystem", icon: GitHub },
        ],
    },
    {
        id: "shadetools",
        name: "ShadeTools",
        icon: Wrench,
        category: { en: "Browser tools", de: "Browser-Tools" },
        tagline: {
            en: "Small browser tools that run entirely on your device.",
            de: "Kleine Browser-Tools, die komplett auf deinem Gerät laufen.",
        },
        description: {
            en: "Tools for everyday tasks, such as a password generator and text and color generators. Everything runs in your browser, without an account and without your data leaving your device.",
            de: "Tools für alltägliche Aufgaben, etwa ein Passwort-Generator sowie Text- und Farbgeneratoren. Alles läuft in deinem Browser, ohne Konto und ohne dass deine Daten dein Gerät verlassen.",
        },
        links: [
            {
                label: { en: "Open ShadeTools", de: "ShadeTools öffnen" },
                href: "https://shadetools.maximanu.de",
                icon: ExternalLink,
            },
            { label: sourceCode, href: "https://github.com/MaximanuDE/ShadeTools", icon: GitHub },
        ],
    },
    {
        id: "solunamc",
        name: "SolunaMC",
        icon: Gem,
        category: { en: "Minecraft network", de: "Minecraft-Netzwerk" },
        tagline: {
            en: "A Minecraft network built around community and gameplay.",
            de: "Ein Minecraft-Netzwerk rund um Community und Gameplay.",
        },
        description: {
            en: "A Minecraft server network built around community and gameplay, run by Maximanu.DE.",
            de: "Ein Minecraft-Servernetzwerk rund um Community und Gameplay, betrieben von Maximanu.DE.",
        },
        links: [
            {
                label: { en: "Visit SolunaMC", de: "SolunaMC besuchen" },
                href: "https://solunamc.de",
                icon: ExternalLink,
            },
        ],
    },
];
