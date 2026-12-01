
import { useEffect, useState } from 'react';

import api from '../services/api';
import ProductCard from './ProductCard';
import { products as sampleProducts } from '../data/products';

function ProductSection() {

  const [cartCount, setCartCount] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/api/products/getall');

        const backendProducts = response.data.map((product, index) => ({
          ...product,
          brand: 'ShopSphere',
          image: product.imageUrl || sampleProducts[index % sampleProducts.length]?.image || '',
          originalPrice: Number(product.price),
          rating: 0,
          reviews: 0,
          isFeatured: true
        }));

        setProducts(backendProducts);

      } catch (error) {
        console.error('Failed to fetch products:', error);
        setError('Unable to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    setCartCount((previousCount) => previousCount + 1);
    console.log(`${product.name} added to cart`);
  };

  if (loading) {
    return <section className="product-section">Loading products...</section>;
  }

  if (error) {
    return <section className="product-section">{error}</section>;
  }

  return (
    <section className="product-section">
      <div className="container">

        <div className="section-heading">
          <div>
            <h2>Trending Products</h2>
            <p>Discover products loved by our customers</p>
          </div>

          <div className="product-section-actions">
            <span className="demo-cart-count">
              Cart: {cartCount}
            </span>

            <button className="view-all-button" type="button">
              View All →
            </button>
          </div>
        </div>

        <div className="row g-4">
          {products.map((product) => (
            <div
              className="col-6 col-md-4 col-lg-3"
              key={product.id}
            >
              <ProductCard
                product={product}
                onAddToCart={handleAddToCart}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ProductSection;
