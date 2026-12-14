// Defines the portfolio's professional contact page.
function Contact() {
    return (
        <main className="page-container contact-page">

            {/* Page introduction */}
            <h1 className="page-title">Contact</h1>

            <p className="contact-intro">
                Interested in professional opportunities, collaboration,
                or discussing my projects? Feel free to reach out.
            </p>

            {/* Contact methods */}
            <div className="contact-grid">

                {/* Email contact */}
                <section className="contact-card">
                    <h2>Email</h2>

                    <p>
                        For professional inquiries, project discussions,
                        and general correspondence.
                    </p>

                    <a
                        href="mailto:a.d.cebulski@outlook.com"
                        className="cta-button"
                    >
                        Email Me
                    </a>
                </section>

                {/* LinkedIn contact */}
                <section className="contact-card">
                    <h2>LinkedIn</h2>

                    <p>
                        Connect with me professionally and learn more
                        about my background and experience.
                    </p>

                    <a
                        href="https://www.linkedin.com/in/adamcebulski/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-button"
                    >
                        View Profile
                    </a>
                </section>

            </div>
        </main>
    );
}

export default Contact;