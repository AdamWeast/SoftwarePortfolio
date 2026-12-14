import { NavLink } from "react-router-dom";

// Defines a reusable navigation item with a destination and display label.
function NavItem(props) {
    return (
        <li className="nav-item">
            <NavLink to={props.to}>{props.label}</NavLink>
        </li>
    );
}

export default NavItem;