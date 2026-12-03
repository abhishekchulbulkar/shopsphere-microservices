
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import api from '../services/api';
import { useCart } from '../context/CartContext';

function CategoryProducts() {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get(
          `/api/products/category/${encodeURIComponent(categoryName)}`
        );

        const categoryProducts = response.data.map((product) => ({
  ...product,
  image: product.imageUrl
}));

        const productsWithStock = await Promise.all(
          categoryProducts.map(async (product) => {
            try {
              const inventoryResponse = await api.get(
                `/api/inventory/get/${product.id}`
              );

              return {
                ...product,
                inventoryQuantity: inventoryResponse.data.quantity
              };
            } catch {
              return {
                ...product,
                inventoryQuantity: 0
              };
            }
          })
        );

        setProducts(productsWithStock);
      } catch (err) {
        console.error('Failed to fetch category products:', err);
        setError('Unable to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (categoryName) {
      fetchCategoryProducts();
    }
  }, [categoryName]);

  const handleAddToCart = (product) => {
    addToCart(
      { ...product, quantity: product.inventoryQuantity },
      1
    );
  };

  return (
    <>
      <Navbar />

      <section className="container py-5">
        <div className="mb-4">
          <h2>{categoryName} Products</h2>
          <p>Explore our {categoryName} collection</p>
        </div>

        {loading && <p>Loading products...</p>}

        {error && <p className="text-danger">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p>No products found in this category.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="row g-4">
            {products.map((product) => (
              <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                <ProductCard
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default CategoryProducts;
