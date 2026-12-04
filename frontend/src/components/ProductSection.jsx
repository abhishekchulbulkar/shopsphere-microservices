
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import api from '../services/api';
import { useCart } from '../context/CartContext';
import ProductCard from './ProductCard';

import { ShoppingCart, Check } from 'lucide-react';
function ProductSection() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
const [cartMessage, setCartMessage] = useState('');

  const { hash } = useLocation();
  const { addToCart, totalItems } = useCart();
  

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/api/products/getall');

        const productsWithStock = await Promise.all(
          response.data.map(async (product) => {
            try {
              const inventoryResponse = await api.get(
                `/api/inventory/get/${product.id}`
              );

              return {
                ...product,
                brand: 'ShopSphere',
                image: product.imageUrl || '',
                originalPrice: Number(product.price),
                inventoryQuantity: inventoryResponse.data.quantity
              };

            } catch (inventoryError) {
              console.error(
                `Inventory fetch failed for product ${product.id}`,
                inventoryError
              );

              return {
                ...product,
                brand: 'ShopSphere',
                image: product.imageUrl || '',
                originalPrice: Number(product.price),
                inventoryQuantity: null
              };
            }
          })
        );

        setProducts(productsWithStock);

      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError('Unable to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    if (!loading && hash === '#products') {
      document.getElementById('products')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, [loading, hash]);

const handleAddToCart = (product) => {
  addToCart(
    {
      ...product,
      quantity: product.inventoryQuantity
    },
    1
  );

  setCartMessage(`${product.name} added to cart successfully!`);

  setTimeout(() => {
    setCartMessage('');
  }, 2500);
};

  if (loading) {
    return (
      <section className="product-section">
        <div className="container">Loading products...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="product-section">
        <div className="container">{error}</div>
      </section>
    );
  }

  return (
    <section className="product-section" id="products">
      {cartMessage && (
  <div className="cart-success-toast">
    <Check size={18} />
    {cartMessage}
  </div>
)}
      <div className="container">

        <div className="section-heading">
          <div>
            <h2>Trending Products</h2>
            <p>Discover products loved by our customers</p>
          </div>

          <div className="product-section-actions">
            <span className="demo-cart-count">
              Cart: {totalItems}
            </span>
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
