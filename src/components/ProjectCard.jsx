import { Link } from "react-router-dom";

// Displays an individual project preview.
function ProjectCard(props) {
    const project = props.project;

    return (
        <article className="project-card">

            {/* Optional project thumbnail */}
            {project.coverImage && (
                <div className="project-thumbnail">
                    <img
                        src={project.coverImage}
                        alt={project.title}
                        loading="lazy"
                    />
                </div>
            )}

            {/* Project information */}
            <p className="project-status">{project.status}</p>

            <h2>{project.title}</h2>

            <p>{project.summary}</p>

            {/* Navigate to the project's detail page */}
            <Link
                to={`/projects/${project.id}`}
                className="project-link"
            >
                View Project →
            </Link>

        </article>
    );
}

export default ProjectCard;