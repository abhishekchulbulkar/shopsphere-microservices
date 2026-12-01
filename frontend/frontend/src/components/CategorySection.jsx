
import { categories } from '../data/categories';

function CategorySection() {
  return (
    <section className="category-section">
      <div className="container">

        {/* Section heading */}
        <div className="section-heading">
          <div>
            <h2>Shop by Category</h2>
            <p>Explore our wide range of collections</p>
          </div>

          {/* Future: Navigate to the complete category listing */}
          <button className="view-all-button" type="button">
            View All →
          </button>
        </div>

        {/* Category cards generated from categories.js */}
        <div className="row g-3">

          {categories.map((category) => (
            <div
              className="col-6 col-md-4 col-lg-3"
              key={category.id}
            >
              <div className="category-card">

                {/* Replace image URL in categories.js to change image */}
                <div className="category-image-wrapper">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="category-image"
                    loading="lazy"
                  />
                </div>

                <div className="category-details">
                  <h5>{category.name}</h5>
                  <p>{category.description}</p>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default CategorySection;
