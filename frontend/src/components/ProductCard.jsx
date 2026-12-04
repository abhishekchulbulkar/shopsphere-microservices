
import { useState } from 'react';
import {
  Heart, ShoppingCart, Package, Check
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';

function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist
  } = useWishlist();

  const wishlisted = isInWishlist(product.id);

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Number(price || 0));

  const stock = product.inventoryQuantity;

  const handleWishlist = () => {
    if (wishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = () => {
    onAddToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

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
          className={`product-wishlist ${wishlisted ? 'wishlisted' : ''}`}
          type="button"
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          onClick={handleWishlist}
        >
          <Heart
            size={19}
            fill={wishlisted ? '#ff4d6d' : 'none'}
            color={wishlisted ? '#ff4d6d' : 'currentColor'}
          />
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
          className={`add-to-cart-button ${added ? 'added-success' : ''}`}
          type="button"
          disabled={stock === null || stock === undefined || stock <= 0}
          onClick={handleAddToCart}
        >
          {added ? <Check size={17} /> : <ShoppingCart size={17} />}
          {stock > 0
            ? added ? 'Added Successfully!' : 'Add to Cart'
            : 'Unavailable'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
