import "./Footer.css";

import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* About */}

        <div className="footer-section">

          <h2>Tamil Nadu Tourism</h2>

          <p>
            Discover the breathtaking temples, hill stations, beaches,
            delicious cuisine and rich cultural heritage of Tamil Nadu.
          </p>

        </div>

        {/* Quick Links */}

        <div className="footer-section">

          <h3>Quick Links</h3>

          <ul>

            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/destinations">Destinations</Link>
            </li>

            <li>
              <Link to="/food">Food</Link>
            </li>

            <li>
              <Link to="/culture">Culture</Link>
            </li>

            <li>
              <Link to="/gallery">Gallery</Link>
            </li>

            <li>
              <Link to="/contact">Contact</Link>
            </li>

          </ul>

        </div>

        {/* Contact */}

        <div className="footer-section">

          <h3>Contact Us</h3>

          <p>
            <FaMapMarkerAlt /> Chennai, Tamil Nadu
          </p>

          <p>
            <FaEnvelope /> info@tntourism.com
          </p>

          <p>
            <FaPhoneAlt /> +91 98765 43210
          </p>

        </div>

        {/* Social Media */}

        <div className="footer-section">

          <h3>Follow Us</h3>

          <div className="social-icons">

            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              aria-label="Twitter"
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>

          </div>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 Tamil Nadu Tourism. All Rights Reserved.
        </p>

        <p>
          Designed with ❤️ using React.js
        </p>

      </div>

    </footer>
  );
}

export default Footer;