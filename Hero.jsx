import "./Hero.css";
import heroImage from "../../assets/images/hero/hero.jpg";
import { useNavigate } from "react-router-dom";

function Hero() {

  const navigate = useNavigate();

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${heroImage})`,
      }}
    >
      <div className="hero-overlay">

        <div className="hero-content">

          <p className="hero-subtitle">
            Welcome to Tamil Nadu Tourism
          </p>

          <h1>
            Explore the Beauty of Tamil Nadu
          </h1>

          <p className="hero-description">
            Discover breathtaking temples, misty hill stations,
            scenic beaches, waterfalls, delicious cuisine,
            and vibrant traditions waiting to be explored.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => navigate("/destinations")}
            >
              Explore Destinations
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/gallery")}
            >
              View Gallery
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;