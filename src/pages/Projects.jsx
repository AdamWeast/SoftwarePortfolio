import ProjectCard from "../components/ProjectCard";
import projects from "../config/ProjectConfig";

// Displays the collection of available projects.
function Projects() {
    return (
        <main className="page-container projects-page">

            {/* Page introduction */}
            <h1 className="page-title">Projects</h1>

            <p className="projects-intro">
                A collection of my software engineering,
                game development, and academic projects.
            </p>

            {/* Generate project cards from the configuration */}
            <div className="projects-grid">
                {projects.map(project => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                    />
                ))}
            </div>

        </main>
    );
}

export default Projects;