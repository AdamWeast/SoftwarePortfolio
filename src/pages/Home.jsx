// Import routing functionality and portrait image.
import { Link } from "react-router-dom";
import portraitImg from "../assets/personal/Portrait.jpg";

// Defines the portfolio's landing page.
function Home() {
    return (
        <main className="hero-section">

            {/* Professional introduction */}
            <div className="hero-content">
                <p className="subtitle">
                    Software Engineer • Game Developer • Web Developer
                </p>

                <h1 className="hero-title">
                    Adam <span className="highlight">Cebulski</span>
                </h1>

                <p className="hero-text">
                    I am a software developer with interests in software
                    engineering, game development, algorithm design,
                    and solving complex technical problems.
                </p>

                {/* Primary navigation actions */}
<div className="hero-buttons">
    <Link
        to="/projects"
        className="cta-button"
    >
        View Projects
    </Link>

    <Link
        to="/contact"
        className="cta-button secondary-button"
    >
        Get in Touch
    </Link>
</div>
            </div>

            {/* Professional portrait */}
            <div className="hero-image">
                <img
                    src={portraitImg}
                    alt="Portrait of Adam Cebulski"
                />
            </div>

        </main>
    );
}

export default Home;