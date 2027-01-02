// This file contains data for my portfolio, including projects, about me, and contact information.
// Media assets will be found in /public (e.g. "/veil-sur.mp4")
// This data folder helps keep project files outside the app directory for routing purposes.
import type { Category, Links, Project } from "@/lib/types";


export const me = {
    name: "Cole Bowman",
    title: "Software Engineer and Game Developer",
    subtitle: "Creative / Entertainment Engineer",
    intro: "I build gameplay systems, technical lighting and creative tools. Looking for 2027 internships!",
    email: "cb935@cornell.edu",
    resume: "/resume.pdf", 
    links: {
        github: "https://github.com/cole-b216",
        linkedin: "https://www.linkedin.com/in/cole-bowman",
        itchio: "https://dgacornell.itch.io/"
    } as Links,
};


export const categories: Category[] = ["Game Development", "Web Development", "Software Development"];


const project = (
    slug: string,
    title: string,
    category: Category,
    role: string,
    tagline: string,
): Project => ({
    slug,
    title,
    category,
    role,
    tagline,
    dates: "MM/YYYY to MM/YYYY",
    media: "", // Replace with media path to image or video
    summary: "Blurb: who, what, where, why",
    team: "Size/Org",
    tools: ["Engine", "Language", "Framework"],
    links: {}, // Steam, Github, Itch, etc.
    highlights: [
        {
            heading: "Highlight Title",
            body: "Highlight description goes here.",
            media: "" // Replace with media path to image or video
        },
    ],
});


export const projects: Project[] = [
    project("Lighting + Level Design", 
        "Veil-Sur", 
        "Game Development", 
        "Programmer + Technical Art", 
        "A 3D horror-survival game with dynamic lighting and atmospheric effects."),
    project("Gameplay Development",
        "Cumulo-Climb", 
        "Game Development",
        "Gameplay Programmer", 
        "A 2D infinite platformer game with unique clouds and challenging hazards."),
    project("Chrome Extension Development",
        "SpinBoxd",
        "Web Development",
        "Solo Frontend Developer",
        "A Chrome extension that works as your Movie Night tool."),
    project("Software Development",
        "Digitial Sticker Software",
        "Software Development",
        "Developer",
        "A Java application for cutting and managing digital content with sorting algorithms."),
    project("School Website",
        "Cornell Bowers CIS Redesign",
        "Web Development",
        "Software Engineering Team",
        "A redesign of the Cornell Bowers CIS website in association with Primacy agency to improve user experience and accessibility."),
];
