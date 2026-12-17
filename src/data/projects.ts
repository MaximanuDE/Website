import type { IconName } from "@/lib/icons";

export interface ProjectLink {
    label: string;
    href: string;
    icon: IconName;
}

/**
 * A project, shown as a card on the home page and as a short entry on /projects/.
 * To add one, add an entry here; the order here is the order on the site.
 */
export interface Project {
    /** Used as the anchor on the projects page. */
    id: string;
    name: string;
    icon: IconName;
    category: string;
    /** One line, for the cards on the home page. */
    tagline: string;
    /** Two or three sentences, for the projects page. */
    description: string;
    /** Where to find out more: website, download, source code. */
    links: ProjectLink[];
}

export const projects: Project[] = [
    {
        id: "mlobbysystem",
        name: "MLobbySystem",
        icon: "box-seam",
        category: "Minecraft plugin",
        tagline: "A lightweight lobby plugin for Paper and Folia networks.",
        description:
            "A hub plugin for servers behind a BungeeCord or Velocity proxy, with server selectors, hub PvP, launchpads and lobby protection. Everything is configurable.",
        links: [
            { label: "Modrinth", href: "https://modrinth.com/plugin/mlobbysystem", icon: "download" },
            { label: "Source code", href: "https://github.com/MaximanuDE/LobbySystem", icon: "github" },
        ],
    },
    {
        id: "shadetools",
        name: "ShadeTools",
        icon: "tools",
        category: "Browser tools",
        tagline: "Small browser tools that run entirely on your device.",
        description:
            "Tools for everyday tasks, such as a password generator and text and color generators. Everything runs in your browser, without an account and without your data leaving your device.",
        links: [
            { label: "Open ShadeTools", href: "https://shadetools.maximanu.de", icon: "box-arrow-up-right" },
            { label: "Source code", href: "https://github.com/MaximanuDE/ShadeTools", icon: "github" },
        ],
    },
    {
        id: "solunamc",
        name: "SolunaMC",
        icon: "gem",
        category: "Minecraft network",
        tagline: "A Minecraft network built around community and gameplay.",
        description: "A Minecraft server network built around community and gameplay, run by Maximanu.DE.",
        links: [],
    },
];
