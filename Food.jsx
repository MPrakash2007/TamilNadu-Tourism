import { useState } from "react";

import Layout from "../components/Layout/Layout";
import Food from "../components/Food/Food";

import foods from "../data/foods";

import "../styles/food.css";

function FoodPage() {

  const [searchTerm, setSearchTerm] = useState("");

  const filteredFoods = foods.filter((food) =>
    food.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>

      <section className="food-page">

        <div className="page-header">

          <h1>Famous Foods of Tamil Nadu</h1>

          <p>
            Experience the authentic taste of Tamil Nadu through its traditional
            dishes and beverages.
          </p>

        </div>

        <div className="food-search">

          <input
            type="text"
            placeholder="Search foods..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

        </div>

        <div className="search-info">

          <p>
            Showing {filteredFoods.length} of {foods.length} foods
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

        <Food foods={filteredFoods} />

      </section>

    </Layout>
  );
}

export default FoodPage;