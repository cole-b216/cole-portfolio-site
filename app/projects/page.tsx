import Projects from "@/components/Projects";
import { me, projects, categories } from "@/data/portfolio";

export default function ProjectsPage() {
  return (
    <>
    <header className="hero">
      <h1>{me.name}</h1>
      <p className="intro">
        {me.title}
        <br />
        {me.subtitle}
      </p>
      <p className="intro">
        {me.intro}
      </p>
    </header>
    <Projects projects={projects} categories={categories} />
    </>
  );
}
