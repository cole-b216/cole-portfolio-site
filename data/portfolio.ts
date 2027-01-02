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


export const projects: Project[] = [
  {
    slug: "veil-sur",
    title: "Veil-Sur",
    category: "Game Development",
    role: "Programmer + Technical Art",
    tagline: "A 3D horror-survival game with dynamic lighting and atmospheric effects.",
    dates: "08/2026 to Present",
    media: "/projects/veil-sur.png",
    summary:
      "Veil-Sur is a 3D horror-survival game where I work on programming and technical art, including its lighting and atmosphere.",
    team: "DGA Studios, Credited Project Team",
    tools: ["Unity Engine", "C#", "ShaderLab", "ProBuilder"],
    links: {"Coming Soon": ""},
    highlights: [
        {
            heading: "Lighting for tension",
            body: "I was given the task of creating dynamic lighting and atmospheric effects to enhance the tension and horror elements of the game. Using a mix of post-processing effects, baked and real-time lights, and local and global volumes, I achieved a unique look for the game.",
            media: "/projects/veil-sur/lighting.png",
        },
    ],
  },
  {
    slug: "cumulo-climb",
    title: "Cumulo-Climb",
    category: "Game Development",
    role: "Gameplay Programmer",
    tagline: "A 2D infinite platformer game with unique clouds and challenging hazards.",
    dates: "July 2026",
    media: "/projects/cumulo-climb.png",
    summary:
      "Cumulo-Climb is a 2D infinite platformer about climbing across unique clouds while avoiding hazards. I worked on gameplay programming.",
    team: "DGA Summer Project, 8-people in 1 month spring",
    tools: ["Unity Engine", "C#"],
    links: {"Play Now!": "https://dgacornell.itch.io/cumulo-climb"},
    highlights: [],
  },
  {
    slug: "spinboxd",
    title: "SpinBoxd",
    category: "Web Development",
    role: "Solo Frontend Developer",
    tagline: "A Chrome extension that works as your Movie Night tool.",
    dates: "August 2026 to Present",
    media: "/projects/spinboxd/extension.png",
    summary:
      "SpinBoxd is a Chrome extension built to help with movie night. I developed its frontend on my own.",
    team: "Solo",
    tools: ["Chrome Extensions API", "Manifest V3", "JavaScript", "TMDb API"],
    links: { "GitHub": "https://github.com/cole-b216/Spinboxd-Extension" },
    highlights: [{
            heading: "Film night fun",
            body: "My watchlist is massive, and I can never decide what to pick. SpinBoxd helps facilitate the decision-making process for movie night by scraping the user's Letterboxd watchlist.",
            media: "/projects/spinboxd/spinboxd.mp4",
        },
    ],
  },
  {
    slug: "sticker-software",
    title: "Digital Sticker Software",
    category: "Software Development",
    role: "Developer",
    tagline: "A Java application for cutting and managing digital content with sorting algorithms.",
    dates: "March 2024 to May 2024",
    media: "/projects/sticker.png",
    summary:
      "A Java application that lets users cut and manage digital content, using sorting algorithms to organize it.",
    team: "Partner Project",
    tools: ["Java", "SwingWorker", "Dijkstra Algorithm"],
    links: {},
    highlights: [],
  },
  {
    slug: "bowers-cis",
    title: "Cornell Bowers CIS Redesign",
    category: "Web Development",
    role: "Software Engineering Team",
    tagline:
      "A redesign of the Cornell Bowers CIS website to improve user experience and accessibility.",
    dates: "September 2024 to December 2024",
    media: "/projects/cis_site.png",
    summary:
      "A redesign of the Cornell Bowers CIS website, in association with the Primacy agency, focused on user experience and accessibility.",
    team: "Team Project in partnership with the Primacy agency",
    tools: ["Next.js", "React", "TypeScript", "HTML", "CSS"],
    links: {"View Project": "https://bowers.cornell.edu/"},
    highlights: [],
  },
];