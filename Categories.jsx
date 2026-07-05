import "./Categories.css";
import CategoryCard from "../CategoryCard/CategoryCard";
import categories from "../../data/categories";

function Categories() {
  return (
    <section className="categories">
      <div className="categories-container">

        <h2>Browse by Categories</h2>

        <p className="section-description">
          Discover Tamil Nadu through its hill stations, beaches,
          temples, waterfalls, delicious food and rich culture.
        </p>

        <div className="categories-grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              title={category.title}
              icon={category.icon}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Categories;