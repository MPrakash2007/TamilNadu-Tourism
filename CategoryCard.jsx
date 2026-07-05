import "./CategoryCard.css";

function CategoryCard({ title, icon: Icon }) {
  return (
    <div className="category-card">

      <div className="category-icon-wrapper">
        <Icon className="category-icon" />
      </div>

      <h3>{title}</h3>

      <p>
        Explore the best of Tamil Nadu in this category.
      </p>

    </div>
  );
}

export default CategoryCard;