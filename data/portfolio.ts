// This file contains data for my portfolio, including projects, about me, and contact information.
// Media assets will be found in /public (e.g. "/veil-sur.mp4")
// This data folder helps keep project files outside the app directory for routing purposes.
import type { Links } from "@/lib/types";

export const me = {
    name: "Cole Bowman",
    title: "Software Engineer and Game Developer",
    subtitle: "Creative / Entertainment Engineer",
    intro: "I build gameplay systems, technical lighting and creative tools. Looking for 2027 internships!",
    email: "cb935@cornell.edu",
    links: {
        github: "https://github.com/cole-b216",
        linkedin: "https://www.linkedin.com/in/cole-bowman",
        itchio: "https://dgacornell.itch.io/"
    } as Links,
};
