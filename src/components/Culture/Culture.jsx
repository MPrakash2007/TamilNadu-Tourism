import "./Culture.css";

import { useState } from "react";

import CultureCard from "../CultureCard/CultureCard";
import CultureModal from "../CultureModal/CultureModal";

function Culture({ cultures }) {

  const [selectedCulture, setSelectedCulture] = useState(null);

  return (
    <section className="culture">

      <div className="culture-grid">

        {cultures.length > 0 ? (

          cultures.map((item) => (

            <CultureCard
  key={item.id}
  title={item.title}
  image={item.image}
  description={item.description}
  rating={item.rating}
  onExplore={() => setSelectedCulture(item)}
/>

          ))

        ) : (

          <div className="no-culture">

            <h2>No Culture Found</h2>

            <p>Try searching something else.</p>

          </div>

        )}

      </div>

      <CultureModal
        culture={selectedCulture}
        onClose={() => setSelectedCulture(null)}
      />

    </section>
  );
}

export default Culture;