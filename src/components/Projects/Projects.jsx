import "./Projects.css";
import ProjectCard from "./ProjectCard";
import projects from "../../data/projects";

function Projects() {
  return (
    <section id="Projects" className="projects-section">
      <h2>My Projects</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;