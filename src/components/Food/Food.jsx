import "./Food.css";

import { useState } from "react";

import foods from "../../data/foods";

import FoodCard from "../FoodCard/FoodCard";
import FoodModal from "../FoodModal/FoodModal";

function Food() {

  const [selectedFood, setSelectedFood] = useState(null);

  return (
    <section className="food">

      <h2>Famous Foods of Tamil Nadu</h2>

      <p className="food-subtitle">
        Taste the authentic flavors of Tamil Nadu.
      </p>

      <div className="food-grid">

        {foods.map((food) => (

          <FoodCard
            key={food.id}
            title={food.title}
            image={food.image}
            rating={food.rating}
            description={food.description}
            onReadMore={() => setSelectedFood(food)}
          />

        ))}

      </div>

      <FoodModal
        food={selectedFood}
        onClose={() => setSelectedFood(null)}
      />

    </section>
  );
}

export default Food;