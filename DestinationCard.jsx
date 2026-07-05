import "./DestinationCard.css";

import { FaStar, FaHeart } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

function DestinationCard({
  image,
  title,
  description,
  rating,
  onExplore,
}) {
  return (
    <div className="destination-card">

      <div className="card-image">

        <img src={image} alt={title} />

        <span className="rating">

          <FaStar className="star-icon" />

          {rating}

        </span>

        <span className="favorite">

          <FaHeart />

        </span>

      </div>

      <div className="card-content">

        <h2>{title}</h2>

        <p className="location">

          <FaLocationDot className="location-icon" />

          Tamil Nadu

        </p>

        <p className="description">

          {description}

        </p>

        <button onClick={onExplore}>

          Explore →

        </button>

      </div>

    </div>
  );
}

export default DestinationCard;