import { NavLink } from "react-router-dom";
import "./Navbar.css";

import logo from "../../assets/images/logo/logo.png";

function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">

        <img src={logo} alt="Tamil Nadu Tourism Logo" />

        <span>Tamil Nadu Tourism</span>

      </div>

      <nav>

        <ul className="nav-links">

          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/destinations">
              Destinations
            </NavLink>
          </li>

          <li>
            <NavLink to="/food">
              Food
            </NavLink>
          </li>

          <li>
            <NavLink to="/culture">
              Culture
            </NavLink>
          </li>

          <li>
            <NavLink to="/gallery">
              Gallery
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact">
              Contact
            </NavLink>
          </li>

        </ul>

      </nav>

    </header>
  );
}

export default Navbar;