
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/categories';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useEffect, useState } from 'react';
import api from '../services/api';

function Categories() {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOrder, setSortOrder] = useState('az');
    const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

 const getProductCount = (categoryName) => {
  return products.filter(
    (product) =>
      product.category?.trim().toLowerCase() ===
      categoryName.trim().toLowerCase()
  ).length;
};
const sortedCategories = [...filteredCategories].sort((a, b) => {
  switch (sortOrder) {
    case 'za':
      return b.name.localeCompare(a.name);

    case 'most':
      return getProductCount(b.name) - getProductCount(a.name);

    case 'least':
      return getProductCount(a.name) - getProductCount(b.name);

    default:
      return a.name.localeCompare(b.name);
  }
});

  const handleCategoryClick = (categoryName) => {
    navigate(`/category/${encodeURIComponent(categoryName)}`);
  };


  

useEffect(() => {
  const fetchProducts = async () => {
    try {
      const response = await api.get('/api/products/getall');
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };
  

  fetchProducts();
}, []);

  return (
    <>
      <Navbar />

      <section className="category-section categories-page">
        <div className="container">

          {/* Page Heading */}
          <div className="categories-heading">
            <div>
              <h2>Explore All Categories</h2>
              <p>Find everything you need, all in one place.</p>
            </div>

            <span>{filteredCategories.length} Categories</span>
          </div>

          {/* Search Bar */}
          <div className="category-search-wrapper">
            <input
              type="text"
              placeholder="Search for a category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="category-toolbar">
  <span>Showing {sortedCategories.length} categories</span>

  <select
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
  >
    <option value="az">Name: A to Z</option>
    <option value="za">Name: Z to A</option>
    <option value="most">Most Products</option>
    <option value="least">Fewest Products</option>
  </select>
</div>

          {/* Category Grid */}
          <div className="row g-4">

        {sortedCategories.map((category) => (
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

  <span className="category-product-count">
    {getProductCount(category.name)} Products
  </span>
</div>
                </div>
              </div>
            ))}

            {filteredCategories.length === 0 && (
              <div className="col-12 text-center py-5">
                <h5>No categories found</h5>
                <p>Try searching with another category name.</p>
              </div>
            )}

            

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Categories;
