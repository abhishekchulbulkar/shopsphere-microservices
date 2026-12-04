
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useWishlist } from '../context/WishlistContext';
import { Heart, Trash2, ShoppingCart, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

function Wishlist() {
  const {
    wishlistItems,
    removeFromWishlist
  } = useWishlist();

  const { addToCart } = useCart();
const navigate = useNavigate();

const handleAddToCart = (product) => {
  const stock = Number(product.inventoryQuantity ?? product.quantity ?? 0);

  if (stock <= 0) {
    alert('This product is currently out of stock.');
    return;
  }

  addToCart(
    {
      ...product,
      quantity: stock
    },
    1
  );

  alert('Product added to cart successfully!');
};
  const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Number(price || 0));

  return (
    <>
      <Navbar />

      <main className="wishlist-page">
        <div className="container">

          <div className="wishlist-header">
            <div>
              <span className="wishlist-eyebrow">
                YOUR FAVOURITES
              </span>
              <h1>My Wishlist <Heart size={27} /></h1>
              <p>All your favourite products in one place.</p>
            </div>

            <span className="wishlist-count">
              {wishlistItems.length} Products
            </span>
          </div>

          {wishlistItems.length === 0 ? (
            <div className="wishlist-empty">
              <Heart size={65} />
              <h3>Your Wishlist is Empty</h3>
              <p>Explore our products and save your favourites here.</p>
            </div>
          ) : (
            <div className="wishlist-grid">
              {wishlistItems.map(product => (
                <div className="wishlist-card" key={product.id}>

                  <div className="wishlist-image-wrapper">
                    {product.imageUrl || product.image ? (
                      <img
                        src={product.imageUrl || product.image}
                        alt={product.name}
                        className="wishlist-product-image"
                      />
                    ) : (
                      <Package size={55} />
                    )}
                  </div>

                  <div className="wishlist-product-info">
                    <span className="wishlist-brand">
                      {product.brand || 'ShopSphere'}
                    </span>

                    <h3>{product.name}</h3>

                    <p className="wishlist-description">
                      {product.description}
                    </p>

                    <div className="wishlist-price">
                      {formatPrice(product.price)}
                    </div>

                    <div className="wishlist-actions">
  <button
    className="wishlist-add-btn"
    onClick={() => handleAddToCart(product)}
  >
    <ShoppingCart size={16} />
    Add to Cart
  </button>

  <button
    className="wishlist-remove-btn"
    onClick={() => removeFromWishlist(product.id)}
  >
    <Trash2 size={16} />
    Remove
  </button>
</div>
                  </div>

                </div>
              ))}
            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Wishlist;
