// Defines project information, media, and external resources.
const projects = [
    {
        id: "software-portfolio",
        title: "Software Engineering Portfolio",
        status: "Published",
        summary: "A responsive personal portfolio website developed using React and Vite.",
        description: "A personal website designed to showcase software engineering projects, technical skills, educational background, and professional experience.",
        technicalDetails: "The website uses reusable React components, data-driven project content, modular CSS styling, responsive layouts, and Vite for development and production builds.",
        technologies: [
            "JavaScript",
            "React",
            "JSX",
            "CSS",
            "Vite"
        ],
        coverImage: null,
        screenshots: [],
        videos: [],
        links: [
            {
                label: "GitHub Repository",
                url: "https://github.com/AdamWeast/SoftwarePortfolio"
            }
        ]
    },
    {
        id: "topology-generator",
        title: "Topology Generator",
        status: "In Development",
        summary: "A deterministic, constraint-driven topology generation system developed in Python.",
        description: "A standalone Python implementation of a procedural topology generation system originally developed in C++ using Unreal Engine 5. The project explores graph theory, deterministic randomization, and configurable graph generation.",
        technicalDetails: "The current implementation includes a SplitMix64 random stream, unbiased bounded integer generation, configurable topology policies, randomized node degree distributions, and unit testing. Future development will introduce graph construction, spatial embedding, and interactive visualization.",
        technologies: [
            "Python",
            "Graph Theory",
            "Object-Oriented Programming",
            "Unit Testing"
        ],
        coverImage: null,
        screenshots: [],
        videos: [],
        links: [
            {
                label: "GitHub Repository",
                url: "https://github.com/AdamWeast/TopologyGenerator"
            }
        ]
    }
];

export default projects;