import "./FoodModal.css";

import {
  FaStar,
  FaMapMarkerAlt,
  FaUtensils,
  FaLeaf,
} from "react-icons/fa";

function FoodModal({ food, onClose }) {

  if (!food) return null;

  return (

    <div className="food-modal-overlay" onClick={onClose}>

      <div
        className="food-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          className="food-close-btn"
          onClick={onClose}
        >
          ×
        </button>

        <img
          src={food.image}
          alt={food.title}
          className="food-modal-image"
        />

        <div className="food-modal-content">

          <h2>{food.title}</h2>

          <p className="food-modal-rating">
            <FaStar />
            {food.rating}
          </p>

          <p>
            <FaMapMarkerAlt />
            <strong> Origin:</strong> {food.origin}
          </p>

          <p>
            <FaUtensils />
            <strong> Best Served:</strong> {food.bestServed}
          </p>

          <p>
            <FaLeaf />
            <strong> Ingredients:</strong> {food.ingredients}
          </p>

          <div className="food-description">

            <h3>Description</h3>

            <p>{food.fullDescription}</p>

          </div>

        </div>

      </div>

    </div>

  );
}

export default FoodModal;