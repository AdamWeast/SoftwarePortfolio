import Home from "../pages/Home";
import About from "../pages/About";
import Projects from "../pages/Projects";
import ProjectDetails from "../pages/ProjectDetails";
import Contact from "../pages/Contact";

// Defines the application's page routes and navigation settings.
const pages = [
    {
        path: "/",
        label: "Home",
        component: Home,
        showInNavbar: true
    },
    {
        path: "/about",
        label: "About",
        component: About,
        showInNavbar: true
    },
    {
        path: "/projects",
        label: "Projects",
        component: Projects,
        showInNavbar: true
    },
    {
        path: "/projects/:projectId",
        label: "Project Details",
        component: ProjectDetails,
        showInNavbar: false
    },
    {
        path: "/contact",
        label: "Contact",
        component: Contact,
        showInNavbar: true
    }
];

export default pages;