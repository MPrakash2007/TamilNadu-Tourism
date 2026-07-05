import "./DestinationModal.css";

import {
  FaStar,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaRoute,
} from "react-icons/fa";

function DestinationModal({ destination, onClose }) {

  if (!destination) return null;

  return (

    <div className="modal-overlay" onClick={onClose}>

      <div
        className="destination-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          className="close-btn"
          onClick={onClose}
        >
          ×
        </button>

        <img
          src={destination.image}
          alt={destination.title}
          className="modal-image"
        />

        <div className="modal-content">

          <h2>{destination.title}</h2>

          <p className="modal-rating">

            <FaStar />

            {destination.rating}

          </p>

          <p>

            <FaMapMarkerAlt />

            <strong> Location:</strong> {destination.location}

          </p>

          <p>

            <FaCalendarAlt />

            <strong> Best Time:</strong> {destination.bestTime}

          </p>

          <p>

            <FaRoute />

            <strong> Famous For:</strong> {destination.famousFor}

          </p>

          <div className="modal-description">

            <h3>Description</h3>

            <p>{destination.fullDescription}</p>

          </div>

        </div>

      </div>

    </div>

  );
}

export default DestinationModal;