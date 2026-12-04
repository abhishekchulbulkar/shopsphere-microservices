
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/categories';

function CategorySection() {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(`/category/${encodeURIComponent(categoryName)}`);
  };

  return (
    <section className="category-section">
      <div className="container">

        <div className="section-heading">
          <div>
            <h2>Shop by Category</h2>
            <p>Explore our wide range of collections</p>
          </div>

          <button
            className="view-all-button"
            type="button"
            onClick={() => navigate('/categories')}
          >
            View All →
          </button>
        </div>

        <div className="row g-3">
          {categories.map((category) => (
            <div
              className="col-6 col-md-4 col-lg-3"
              key={category.id}
            >
              <div
                className="category-card"
                role="button"
                tabIndex={0}
                onClick={() => handleCategoryClick(category.name)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCategoryClick(category.name);
                  }
                }}
              >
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
