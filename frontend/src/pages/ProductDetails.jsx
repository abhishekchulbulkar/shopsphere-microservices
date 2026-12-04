
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

import {
  ArrowLeft,
  ShoppingCart,
  Package,
  ShieldCheck,
  Truck
} from 'lucide-react';

import api from '../services/api';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [stock, setStock] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();
const stockAvailable = stock !== null && stock > 0;
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');
        setStock(null);
        setQuantity(1);

        // Fetch product details
        const productResponse = await api.get(
          `/api/products/get/${id}`
        );

        setProduct(productResponse.data);

        // Fetch actual stock from Inventory Service
        const inventoryResponse = await api.get(
          `/api/inventory/get/${id}`
        );

        setStock(inventoryResponse.data.quantity);

      } catch (err) {
        console.error('Product details error:', err);

        if (err.response?.status === 404 &&
            err.config?.url?.includes('/api/inventory/')) {
          setStock(0);
        } else if (err.config?.url?.includes('/api/inventory/')) {
          setStock(null);
        } else {
          setError('Unable to load product details.');
        }

      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(Number(price || 0));

    
   const handleBuyNow = () => {
  if (!stockAvailable || quantity > stock) return;

  navigate('/checkout', {
    state: {
      buyNowProduct: {
        ...product,
        quantity: stock,
        cartQuantity: quantity
      }
    }
  });
};

    
  if (loading) {
    return (
      <div className="product-details-message">
        Loading product...
      </div>
    );
  }

  

  if (error || !product) {
    return (
      <div className="product-details-message">
        <p>{error || 'Product not found.'}</p>
        <button onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    );
  }

 



  return (
    <div className="product-details-page">

      <button
        className="product-details-back"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={18} />
        Back to Products
      </button>

      <div className="product-details-container">

        <div className="product-details-image">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} />
          ) : (
            <Package size={80} />
          )}
        </div>

        <div className="product-details-info">

          <span className="product-details-label">
            SHOPSPHERE PRODUCT
          </span>

          <h1>{product.name}</h1>

          <p className="product-details-description">
            {product.description}
          </p>

          <div className="product-details-price">
            {formatPrice(product.price)}
          </div>

          <div className="product-details-stock">
            {stock === null
              ? 'Stock unavailable'
              : stock > 0
                ? `${stock} units available`
                : 'Out of stock'}
          </div>

          <div className="product-details-quantity">
            <span>Quantity</span>

            <div>
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                disabled={quantity <= 1 || !stockAvailable}
              >
                −
              </button>

              <strong>{quantity}</strong>

              <button
                onClick={() =>
                  setQuantity(q => Math.min(stock, q + 1))
                }
                disabled={!stockAvailable || quantity >= stock}
              >
                +
              </button>
            </div>
          </div>

         <div className="product-details-actions">

  <button
    className="product-details-cart-button"
    disabled={!stockAvailable || quantity > stock}
    onClick={() => {
      addToCart({ ...product, quantity: stock }, quantity);
      alert(`${product.name} added to cart successfully!`);
    }}
  >
    <ShoppingCart size={17} />
    Add to Cart
  </button>

  <button
    className="product-details-buy-button"
    disabled={!stockAvailable || quantity > stock}
    onClick={handleBuyNow}
  >
    <Package size={17} />
    Buy Now
  </button>

</div>

          <div className="product-details-benefits">
            <div><ShieldCheck size={19} /> Secure shopping</div>
            <div><Truck size={19} /> Reliable delivery</div>
            <div><Package size={19} /> Quality products</div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
