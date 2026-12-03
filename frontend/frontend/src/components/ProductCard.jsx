
import { Heart, ShoppingCart, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function ProductCard({ product, onAddToCart }) {

  const navigate = useNavigate();

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Number(price || 0));

  const stock = product.inventoryQuantity;

  return (
    <div className="product-card">

      <div className="product-image-wrapper">

        {product.originalPrice > product.price && (
          <span className="product-discount">
            {Math.round(
              ((product.originalPrice - product.price) /
                product.originalPrice) * 100
            )}% OFF
          </span>
        )}

        <button
          className="product-wishlist"
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
        >
          <Heart size={19} />
        </button>

        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            loading="lazy"
            onClick={() => navigate(`/product/${product.id}`)}
          />
        ) : (
          <Package size={60} />
        )}

      </div>

      <div className="product-info">

        <span className="product-brand">
          {product.brand || 'ShopSphere'}
        </span>

        <h5
          className="product-name"
          onClick={() => navigate(`/product/${product.id}`)}
        >
          {product.name}
        </h5>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-details-stock">
          {stock === null || stock === undefined
            ? 'Stock unavailable'
            : stock > 0
              ? `${stock} units available`
              : 'Out of stock'}
        </div>

        <div className="product-pricing">
          <span className="product-price">
            {formatPrice(product.price)}
          </span>
        </div>

        <button
          className="add-to-cart-button"
          type="button"
          disabled={stock === null || stock === undefined || stock <= 0}
          onClick={() => onAddToCart(product)}
        >
          <ShoppingCart size={17} />
          {stock > 0 ? 'Add to Cart' : 'Unavailable'}
        </button>

      </div>
    </div>
  );
}

export default ProductCard;
