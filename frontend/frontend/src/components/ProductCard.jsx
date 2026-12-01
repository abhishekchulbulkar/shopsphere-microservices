
import { Heart, Star, ShoppingCart } from 'lucide-react';

function ProductCard({ product, onAddToCart }) {

  // Calculate discount percentage from the product prices.
  const discount = Math.round(
    ((product.originalPrice - product.price) /
      product.originalPrice) * 100
  );

  // Format prices in Indian Rupees.
  const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);

  return (
    <div className="product-card">

      {/* Product image and discount badge */}
      <div className="product-image-wrapper">

        {discount > 0 && (
          <span className="product-discount">
            {discount}% OFF
          </span>
        )}

        {/* Future: Connect wishlist to customer account */}
        <button
          className="product-wishlist"
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
        >
          <Heart size={19} />
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
      </div>

      {/* Product information */}
      <div className="product-info">

        <span className="product-brand">
          {product.brand}
        </span>

        <h5 className="product-name">
          {product.name}
        </h5>

        <p className="product-description">
          {product.description}
        </p>

        {/* Product rating */}
        <div className="product-rating">
          <Star size={15} fill="#ff9f00" color="#ff9f00" />
          <span>{product.rating}</span>
          <span className="product-reviews">
            ({product.reviews.toLocaleString('en-IN')})
          </span>
        </div>

        {/* Product pricing */}
        <div className="product-pricing">
          <span className="product-price">
            {formatPrice(product.price)}
          </span>

          <span className="product-original-price">
            {formatPrice(product.originalPrice)}
          </span>
        </div>

        {/* Temporary local cart action.
            Later, connect this callback to the shared cart context. */}
        <button
          className="add-to-cart-button"
          type="button"
          onClick={() => onAddToCart(product)}
        >
          <ShoppingCart size={17} />
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;
