import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

import "./Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (

    <nav className="navbar">

      {/* Logo */}

      <div className="logo">

        <img src="/logo.png" alt="logo" />

        <span>Tamil Nadu Tourism</span>

      </div>

      {/* Mobile Menu Icon */}

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >

        {menuOpen ? <FaTimes /> : <FaBars />}

      </div>

      {/* Navigation */}

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

        <li>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/destinations" onClick={closeMenu}>
            Destinations
          </NavLink>
        </li>

        <li>
          <NavLink to="/food" onClick={closeMenu}>
            Food
          </NavLink>
        </li>

        <li>
          <NavLink to="/culture" onClick={closeMenu}>
            Culture
          </NavLink>
        </li>

        <li>
          <NavLink to="/gallery" onClick={closeMenu}>
            Gallery
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </li>

      </ul>

    </nav>

  );
}

export default Navbar;