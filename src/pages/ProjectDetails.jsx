import { Link, useParams } from "react-router-dom";
import projects from "../config/ProjectConfig";
import MediaCard from "../components/MediaCard";

// Displays the details of the currently selected project.
function ProjectDetails() {

    // Retrieve the project identifier from the URL.
    const { projectId } = useParams();

    // Find the project matching the URL identifier.
    const project = projects.find(
        project => project.id === projectId
    );

    // Handle invalid or nonexistent project identifiers.
    if (!project) {
        return (
            <main className="page-container">
                <h1>Project Not Found</h1>

                <Link to="/projects" className="project-link">
                    Return to Projects
                </Link>
            </main>
        );
    }

    // Separate demonstrations from development logs.
    const demonstrations = project.videos.filter(
        video => video.category === "demonstration"
    );

    const devlogs = project.videos.filter(
        video => video.category === "devlog"
    );

    return (
        <main className="page-container project-details">

            {/* Return navigation */}
            <Link to="/projects" className="project-link">
                ← Back to Projects
            </Link>

            {/* Project introduction */}
            <header className="project-header">
                <p className="project-status">{project.status}</p>

                <h1 className="page-title">{project.title}</h1>

                <p className="projects-intro">
                    {project.description}
                </p>
            </header>

            {/* Technical implementation */}
            {(project.technicalDetails || project.technologies.length > 0) && (
                <section className="project-section">
                    <h2>Technical Implementation</h2>

                    {project.technicalDetails && (
                        <p>{project.technicalDetails}</p>
                    )}

                    {/* Technologies and technical concepts */}
                    {project.technologies.length > 0 && (
                        <div className="technology-section">
                            <h3>Technologies & Concepts</h3>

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
                        </div>
                    )}
                </section>
            )}

            {/* Functionality demonstrations */}
            {demonstrations.length > 0 && (
                <section className="project-section">
                    <h2>Demonstrations</h2>

                    <div className="media-list">
                        {demonstrations.map(media => (
                            <MediaCard
                                key={media.youtubeId}
                                media={media}
                            />
                        ))}
                    </div>
                </section>
            )}

            {/* Project screenshots */}
            {project.screenshots.length > 0 && (
                <section className="project-section">
                    <h2>Screenshots</h2>

                    <div className="screenshot-grid">
                        {project.screenshots.map(image => (
                            <figure
                                key={image.src}
                                className="project-screenshot"
                            >
                                <img
                                    src={image.src}
                                    alt={image.caption}
                                    loading="lazy"
                                />

                                <figcaption>
                                    {image.caption}
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </section>
            )}

            {/* Development logs */}
            {devlogs.length > 0 && (
                <section className="project-section">
                    <h2>Development Logs</h2>

                    <div className="media-list">
                        {devlogs.map(media => (
                            <MediaCard
                                key={media.youtubeId}
                                media={media}
                            />
                        ))}
                    </div>
                </section>
            )}

            {/* External project resources */}
            {project.links.length > 0 && (
                <section className="project-section">
                    <h2>External Resources</h2>

                    <div className="project-resources">
                        {project.links.map(link => (
                            <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cta-button"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </section>
            )}

        </main>
    );
}

export default ProjectDetails;