import "./FeaturedDestinations.css";

import destinations from "../../data/destinations";
import DestinationCard from "../DestinationCard/DestinationCard";

function FeaturedDestinations() {
  return (
    <section className="featured-destinations">

      <div className="featured-container">

        <h2>Popular Destinations</h2>

        <p className="featured-description">
          Explore some of the most beautiful tourist destinations in Tamil Nadu.
        </p>

        <div className="destinations-grid">

          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              title={destination.title}
              description={destination.description}
              image={destination.image}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedDestinations;