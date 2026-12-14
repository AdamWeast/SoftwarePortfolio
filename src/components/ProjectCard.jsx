import { Link } from "react-router-dom";

// Displays an individual project preview.
function ProjectCard(props) {
    const project = props.project;

    return (
        <article className="project-card">

            {/* Project thumbnail */}
            <div className="project-thumbnail">
                {project.coverImage ? (
                    <img
                        src={project.coverImage}
                        alt={project.title}
                        loading="lazy"
                    />
                ) : (
                    <span>{project.title}</span>
                )}
            </div>

            {/* Project information */}
            <p className="project-status">{project.status}</p>

            <h2>{project.title}</h2>

            <p>{project.summary}</p>

            {/* Technologies used */}
            <div className="technology-list">
                {project.technologies.map(technology => (
                    <span
                        key={technology}
                        className="technology-tag"
                    >
                        {technology}
                    </span>
                ))}
            </div>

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