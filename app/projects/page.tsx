import Projects from "@/components/Projects";
import { me, projects, categories } from "@/data/portfolio";

export default function ProjectsPage() {
  return (
    <>
    <h1>Welcome to My Projects</h1>
    <Projects projects={projects} categories={categories} />
    </>
  );
}
