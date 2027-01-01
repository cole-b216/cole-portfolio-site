"use client";
import Link from "next/link";
import { useState } from "react";
import type { Category, Project } from "@/lib/types";
import Media from "./Media";

type ProjectProps = { projects: Project[]; categories: Category[] };

export default function Projects({ projects, categories }: ProjectProps) {
    const [filter, setFilter] = useState<Category | "All">("All");
    return (
        <section id = "work">
            <h2>Projects</h2>
            <div className="tabs">
                {(["All", ...categories] as const).map((c) => (
                    <button
                        key={c}
                        aria-pressed={c === filter}
                        onClick={() => setFilter(c)}
                    >
                        {c}
                    </button>
                ))}
            </div>
            <div className="folder">
                {projects
                    .filter((p) => filter === "All" || p.category === filter)
                    .map((p) => (
                        <article key={p.slug} className="project">
                            <Media src={p.media} alt={p.title} />
                            <div>
                                <h3>
                                    <Link href={`/work/${p.slug}`}>{p.title}</Link>
                                </h3>
                                <p>{p.tagline}</p>
                                <p className="muted">
                                    {p.role}, {p.dates}
                                </p>
                                <p className="muted">Built with {p.tools.join(", ")}</p>
                            </div>
                        </article>
                    ))}
            </div>
        </section>
    )
}