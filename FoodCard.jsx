import "./FoodCard.css";

import { FaStar } from "react-icons/fa";

function FoodCard({
  title,
  image,
  rating,
  description,
  onReadMore,
}) {

  return (
    <div className="food-card">

      <img src={image} alt={title} />

      <div className="food-content">

        <h3>{title}</h3>

        <div className="food-rating">

          <FaStar />

          <span>{rating}</span>

        </div>

        <p>{description}</p>

        <button onClick={onReadMore}>
          Read More
        </button>

      </div>

    </div>
  );
}

export default FoodCard;