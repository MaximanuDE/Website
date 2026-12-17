import type { IconName } from "@/lib/icons";

/** Minecraft versions MLobbySystem supports; shown on the home page and the projects page. */
export const mlobbyVersions = "1.21.11 – 26.3";

export interface ProjectLink {
    label: string;
    href: string;
    icon: IconName;
}

export interface ProjectFeature {
    icon: IconName;
    title: string;
    text: string;
}

export interface Project {
    /** Used as the anchor on the projects page. */
    id: string;
    name: string;
    icon: IconName;
    category: string;
    /** One line, for cards. */
    tagline: string;
    /** A short paragraph, for the projects page. */
    description: string;
    tags: string[];
    /** The first link is the main one. */
    links: ProjectLink[];
    features?: ProjectFeature[];
    /** Short facts, shown as a list of label/value pairs. */
    facts?: { label: string; value: string }[];
    /** Modrinth project slug, to show live download numbers. */
    modrinth?: string;
}

export const projects: Project[] = [
    {
        id: "mlobbysystem",
        name: "MLobbySystem",
        icon: "box-seam",
        category: "Minecraft plugin",
        tagline: "A lightweight lobby plugin for Paper and Folia networks.",
        description:
            "A hub plugin for servers behind a BungeeCord or Velocity proxy: server and lobby selectors with live player counts, hub PvP, double jump, launchpads and full lobby protection. Every item, menu, text and sound is configurable.",
        tags: ["Java", "Paper", "Folia", "GPL-3.0"],
        links: [
            { label: "Download on Modrinth", href: "https://modrinth.com/plugin/mlobbysystem", icon: "download" },
            { label: "Source code", href: "https://github.com/MaximanuDE/LobbySystem", icon: "github" },
            { label: "Wiki", href: "https://github.com/MaximanuDE/LobbySystem/wiki", icon: "book" },
            { label: "Report a bug", href: "https://github.com/MaximanuDE/LobbySystem/issues", icon: "bug" },
        ],
        features: [
            {
                icon: "compass",
                title: "Server selector",
                text: "One icon per game server, with live online counts. Click to join.",
            },
            {
                icon: "house-door",
                title: "Lobby selector",
                text: "Switch between hub servers; the one you're on is highlighted.",
            },
            {
                icon: "lightning-charge",
                title: "Hub PvP",
                text: "Hold the sword to fight, put it away to stop. No death screen, just back to spawn.",
            },
            {
                icon: "arrow-up-circle",
                title: "Double jump & launchpads",
                text: "Jump again in mid-air, and pressure plates that fling players forward.",
            },
            {
                icon: "shield-check",
                title: "Lobby protection",
                text: "No damage, hunger, item moving or griefing. Every rule can be switched off.",
            },
            {
                icon: "sliders",
                title: "Fully configurable",
                text: "Items, menus, slots, MiniMessage texts and sounds, all in two YAML files.",
            },
        ],
        facts: [
            { label: "Platforms", value: "Paper, Purpur, Folia" },
            { label: "Versions", value: mlobbyVersions },
            { label: "Proxies", value: "BungeeCord, Velocity" },
            { label: "License", value: "GPL-3.0" },
        ],
        modrinth: "mlobbysystem",
    },
    {
        id: "shadetools",
        name: "ShadeTools",
        icon: "tools",
        category: "Browser tools",
        tagline: "Small browser tools that run entirely on your device.",
        description:
            "A growing set of tools for everyday tasks that don't need an account, a server or your data leaving your device. Everything runs client-side: open a page and it works.",
        tags: ["JavaScript", "Privacy", "No tracking"],
        links: [
            { label: "Open ShadeTools", href: "https://shadetools.maximanu.de", icon: "box-arrow-up-right" },
            { label: "Source code", href: "https://github.com/MaximanuDE/ShadeTools", icon: "github" },
        ],
        features: [
            {
                icon: "key",
                title: "Password Generator",
                text: "Random passwords or readable passphrases from a secure random source, with a strength estimate.",
            },
            {
                icon: "type",
                title: "Small Caps Generator",
                text: "Turns text into small caps with look-alike Unicode characters, for bios and usernames.",
            },
            {
                icon: "palette",
                title: "Minecraft Gradient Generator",
                text: "Multi-color hex gradients with RGB, HSL or OKLab blending for MOTDs, tab lists and plugin messages.",
            },
            {
                icon: "film",
                title: "Animated Gradient Generator",
                text: "Scanning gradient animations, exported as ready-to-paste frames for the TAB plugin.",
            },
        ],
    },
    {
        id: "solunamc",
        name: "SolunaMC",
        icon: "gem",
        category: "Minecraft network",
        tagline: "A Minecraft network built around community and gameplay.",
        description:
            "A Minecraft server network built around community, gameplay and unique experiences, run and maintained by Maximanu.DE.",
        tags: ["Minecraft", "Network", "Community"],
        links: [],
    },
];

export function getProject(id: string): Project {
    const project = projects.find((p) => p.id === id);
    if (!project) {
        throw new Error(`Unknown project "${id}"`);
    }
    return project;
}

/** Number of tools on ShadeTools, for the stats. */
export const shadeToolsCount = getProject("shadetools").features?.length ?? 0;
