import { notFound } from "next/navigation";
import Media from "@/components/Media";
import { projects } from "@/data/portfolio";
import { Suspense } from "react";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<p className="muted">Loading project…</p>}>
      <ProjectDetails params={params} />
    </Suspense>
  );
}

async function ProjectDetails({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <article className="detail">
      <h1>{p.title}</h1>
      <p className="intro">{p.tagline}</p>
      <Media src={p.media} alt={p.title} />
      <p>{p.summary}</p>
      <dl>
        <dt>Role</dt><dd>{p.role}</dd>
        <dt>Dates</dt><dd>{p.dates}</dd>
        <dt>Team</dt><dd>{p.team}</dd>
        <dt>Built with</dt><dd>{p.tools.join(", ")}</dd>
      </dl>
      <p className="filters">
        {Object.entries(p.links).map(([name, url]) => (
          <a key={name} href={url}>{name}</a>
        ))}
      </p>
      {p.highlights.map((h) => (
        <section key={h.heading}>
          <h2>{h.heading}</h2>
          <p>{h.body}</p>
          <Media src={h.media} alt={h.heading} />
        </section>
      ))}
    </article>
  );
}