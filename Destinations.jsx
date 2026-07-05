import { useState } from "react";

import Layout from "../components/Layout/Layout";
import SearchBar from "../components/SearchBar/SearchBar";
import DestinationCard from "../components/DestinationCard/DestinationCard";
import DestinationModal from "../components/DestinationModal/DestinationModal";

import destinations from "../data/destinations";

import "../styles/destinations.css";

function Destinations() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDestination, setSelectedDestination] = useState(null);

  const filteredDestinations = destinations.filter((destination) =>
    destination.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>

      <section className="destinations-page">

        <div className="page-header">

          <h1>Explore Destinations</h1>

          <p>
            Discover the breathtaking tourist attractions across Tamil Nadu.
          </p>

        </div>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <div className="search-info">

          <p>
            Showing {filteredDestinations.length} of {destinations.length} destinations
          </p>

          {searchTerm && (
            <button
              className="clear-search"
              onClick={() => setSearchTerm("")}
            >
              Clear Search
            </button>
          )}

        </div>

        {filteredDestinations.length > 0 ? (

          <div className="destinations-grid">

            {filteredDestinations.map((destination) => (

              <DestinationCard
                key={destination.id}
                image={destination.image}
                title={destination.title}
                description={destination.description}
                rating={destination.rating}
                onExplore={() => setSelectedDestination(destination)}
              />

            ))}

          </div>

        ) : (

          <div className="no-results">

            <h2>No Destinations Found</h2>

            <p>
              Try searching with another destination.
            </p>

          </div>

        )}

      </section>

      <DestinationModal
        destination={selectedDestination}
        onClose={() => setSelectedDestination(null)}
      />

    </Layout>
  );
}

export default Destinations;