import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

export const statusLabels: Record<Project["data"]["status"], string> = {
    live: "Live",
    beta: "Beta",
    "pre-launch": "Pre-launch",
    "in-progress": "In progress",
    "on-hold": "On hold",
    archived: "Archived",
};

/** Published projects, newest first. */
export async function getProjects(): Promise<Project[]> {
    const projects = await getCollection("projects", ({ data }) => !data.draft);
    return projects.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

/** Projects flagged `featured`, ordered by `featuredOrder`. */
export async function getFeaturedProjects(limit = 4): Promise<Project[]> {
    const projects = await getProjects();
    return projects
        .filter((p) => p.data.featured)
        .sort((a, b) => (a.data.featuredOrder ?? Infinity) - (b.data.featuredOrder ?? Infinity))
        .slice(0, limit);
}
