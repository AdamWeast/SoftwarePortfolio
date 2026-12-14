import { Link } from "react-router-dom";
import NavItem from "./NavItem";
import pages from "../config/PageConfig";

// Defines the application's navigation bar.
function NavBar() {
    return (
        <nav className="nav-bar">

            {/* Branding and home navigation */}
            <Link
                to="/"
                className="nav-logo"
                aria-label="Adam Cebulski — Home"
            >
                AC
            </Link>

            {/* Generate navigation links from the page configuration */}
            <ul className="nav-links">
                {pages
                    .filter(page => page.showInNavbar)
                    .map(page => (
                        <NavItem
                            key={page.path}
                            to={page.path}
                            label={page.label}
                        />
                    ))}
            </ul>

        </nav>
    );
}

export default NavBar;