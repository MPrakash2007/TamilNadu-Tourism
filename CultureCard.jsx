import "./CultureCard.css";
import { FaStar } from "react-icons/fa";

function CultureCard({
  title,
  image,
  description,
  rating = "4.8",
  onExplore,
}) {
  return (
    <div className="culture-card">

      <div className="culture-image">
        <img src={image} alt={title} />
      </div>

      <div className="culture-content">

        <h3>{title}</h3>

        <div className="culture-rating">
          <FaStar />
          <span>{rating}</span>
        </div>

        <p>{description}</p>

        <button onClick={onExplore}>
          Explore →
        </button>

      </div>

    </div>
  );
}

export default CultureCard;