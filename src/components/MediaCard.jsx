import { useState } from "react";

// Displays a reusable media card with a title and description.
function MediaCard(props) {
    const media = props.media;

    // Tracks whether the embedded media player should be loaded.
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <article className="media-card">

            {/* Media player or clickable preview */}
            <div className="media-player">
                {isLoaded ? (
                    <iframe
                        src={`https://www.youtube-nocookie.com/embed/${media.youtubeId}`}
                        title={media.title}
                        allowFullScreen
                    />
                ) : (
                    <button
                        type="button"
                        className="media-preview"
                        onClick={() => setIsLoaded(true)}
                    >
                        Load Video
                    </button>
                )}
            </div>

            {/* Media information */}
            <h3>{media.title}</h3>

            <p>{media.description}</p>

            {/* External media link */}
            <a
                href={`https://www.youtube.com/watch?v=${media.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
            >
                Watch on YouTube
            </a>

        </article>
    );
}

export default MediaCard;