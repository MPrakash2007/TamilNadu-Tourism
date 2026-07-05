import "./CultureModal.css";

import {
  FaStar,
  FaMapMarkerAlt,
  FaTheaterMasks,
  FaCalendarAlt,
} from "react-icons/fa";

function CultureModal({ culture, onClose }) {

  if (!culture) return null;

  return (

    <div className="culture-modal-overlay" onClick={onClose}>

      <div
        className="culture-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          className="culture-close-btn"
          onClick={onClose}
        >
          ×
        </button>

        <img
          src={culture.image}
          alt={culture.title}
          className="culture-modal-image"
        />

        <div className="culture-modal-content">

          <h2>{culture.title}</h2>

          <p className="culture-modal-rating">

            <FaStar />

            {culture.rating}

          </p>

          <p>

            <FaMapMarkerAlt />

            <strong> Origin:</strong> {culture.origin}

          </p>

          <p>

            <FaTheaterMasks />

            <strong> Famous For:</strong> {culture.famousFor}

          </p>

          <p>

            <FaCalendarAlt />

            <strong> Best Time:</strong> {culture.bestTime}

          </p>

          <div className="culture-description">

            <h3>Description</h3>

            <p>{culture.fullDescription}</p>

          </div>

        </div>

      </div>

    </div>

  );
}

export default CultureModal;