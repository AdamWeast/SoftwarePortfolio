// Defines the developer's background, experience, education, and skills.
function About() {
    return (
        <main className="page-container about-page">

            {/* Page introduction */}
            <h1 className="page-title">About Me</h1>

            <p className="about-intro">
                I am Adam Cebulski, a software developer with a Master's
                degree in Software Development from Boston University
                and a professional background in engineering and
                project controls. My technical interests include software
                architecture, systems design, algorithm development,
                and game development.
            </p>

            {/* Two-column content layout */}
            <div className="about-section">

                {/* Professional background and interests */}
                <section className="about-text">
                    <h2>Professional Background</h2>

                    <p>
                        My professional background began in civil
                        engineering and project controls, where I developed
                        experience in analytical problem-solving, data
                        analysis, process automation, and the management
                        of complex engineering projects.
                    </p>

                    <p>
                        My interest in programming and technology led me
                        to pursue graduate education in software development,
                        complementing my engineering background with
                        knowledge of software design, programming,
                        and computational problem-solving.
                    </p>

                    <h2>Software Development</h2>

                    <p>
                        My development interests include object-oriented
                        programming, software architecture, data structures,
                        algorithms, backend systems, and machine learning.
                        I enjoy designing modular, maintainable systems
                        and exploring solutions to complex technical problems.
                    </p>

                    <h2>Independent Game Development</h2>

                    <p>
                        I independently develop projects in Unreal Engine 5,
                        with a particular interest in procedural generation,
                        graph theory, gameplay systems, and scalable
                        software architecture.
                    </p>

                    <h2>Personal Interests</h2>

                    <p>
                        Outside of software development, I enjoy video games,
                        tabletop gaming, miniature painting, and drawing.
                    </p>
                </section>

                {/* Education and technical qualifications */}
                <section className="about-details">
                    <h2>Education</h2>

                    <h3>Boston University</h3>
                    <p>MS in Software Development</p>

                    <h3>University of New Hampshire</h3>
                    <p>BS in Civil Engineering</p>

                    <h2>Technical Skills</h2>

                    <h3>Programming Languages</h3>
                    <ul>
                        <li>C++</li>
                        <li>Python</li>
                        <li>Java</li>
                        <li>JavaScript</li>
                        <li>SQL</li>
                    </ul>

                    <h3>Software Engineering</h3>
                    <ul>
                        <li>Object-Oriented Programming</li>
                        <li>Data Structures and Algorithms</li>
                        <li>Software Design Patterns</li>
                        <li>Automated Testing</li>
                        <li>Debugging</li>
                    </ul>

                    <h3>Web Development</h3>
                    <ul>
                        <li>HTML5 and CSS3</li>
                        <li>React</li>
                        <li>React Router</li>
                        <li>Node.js</li>
                    </ul>

                    <h3>Machine Learning</h3>
                    <ul>
                        <li>TensorFlow</li>
                        <li>Keras</li>
                        <li>scikit-learn</li>
                    </ul>

                    <h3>Development Tools</h3>
                    <ul>
                        <li>Unreal Engine 5</li>
                        <li>Git and GitHub</li>
                        <li>Visual Studio</li>
                        <li>JetBrains IDEs</li>
                        <li>Vite</li>
                        <li>Netlify</li>
                    </ul>
                </section>

            </div>
        </main>
    );
}

export default About;