/**
 * Live numbers from Modrinth, fetched once when the site is built.
 * If Modrinth can't be reached, the build goes on and the numbers are left out.
 */
export interface ModrinthStats {
    downloads: number;
    followers: number;
}

const cache = new Map<string, Promise<ModrinthStats | null>>();

export function getModrinthStats(slug: string): Promise<ModrinthStats | null> {
    let stats = cache.get(slug);
    if (!stats) {
        stats = fetchStats(slug);
        cache.set(slug, stats);
    }
    return stats;
}

async function fetchStats(slug: string): Promise<ModrinthStats | null> {
    try {
        const response = await fetch(`https://api.modrinth.com/v2/project/${slug}`, {
            headers: { "User-Agent": "maximanu-website (https://maximanu.de)" },
            signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) {
            return null;
        }
        const project = (await response.json()) as { downloads: number; followers: number };
        return { downloads: project.downloads, followers: project.followers };
    } catch {
        return null;
    }
}
