import type { IconName } from "@/lib/icons";

export interface Project {
    name: string;
    icon: IconName;
    status: string;
    description: string;
    tags: string[];
    href: string;
    linkLabel: string;
}

/** Shown on the projects page, in this order. */
export const projects: Project[] = [
    {
        name: "SolunaMC",
        icon: "gem",
        status: "Active",
        description: "A Minecraft network built around community, gameplay and unique experiences.",
        tags: ["Minecraft", "Network", "Community"],
        href: "https://solunamc.de",
        linkLabel: "Visit SolunaMC",
    },
    {
        name: "ShadeTools",
        icon: "tools",
        status: "Live",
        description:
            "Small browser tools that run entirely on your device, from a password generator to Minecraft gradients. No accounts, no tracking.",
        tags: ["Web", "Privacy", "Tools"],
        href: "https://shadetools.maximanu.de",
        linkLabel: "Open ShadeTools",
    },
    {
        name: "Modrinth",
        icon: "box-seam",
        status: "Published",
        description:
            "Simple, lightweight Minecraft plugins and mods. Currently: MLobbySystem, a lobby plugin for Paper, Purpur and Folia.",
        tags: ["Minecraft", "Plugins", "Java"],
        href: "https://modrinth.com/organization/maximanu.de",
        linkLabel: "View on Modrinth",
    },
];
