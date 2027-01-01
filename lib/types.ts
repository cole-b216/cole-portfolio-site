export type Category = "Game Development" | "Web Development" | "Software Development";
export type Links = Record<string, string>;

export interface Highlight {
    heading: string;
    body: string;
    media: string;
}

export interface Project {
    slug: string;
    title: string;
    category: Category;
    role: string;
    tagline: string;
    dates: string;
    media: string;
    summary: string;
    team: string;
    tools: string[];
    links: Links;
    highlights: Highlight[];
}

export interface Experience {
    dates: string;
    type: "Research" | "Teaching" | "Work" | "Organization";
    role: string;
    place: string;
    detail: string;
}