
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import api from '../services/api';
import {
  ShoppingCart,
  Search,
  Heart,
  UserCircle,
  Menu,
  LogOut
} from 'lucide-react';

import { useCart } from '../context/CartContext';

function Navbar() {

  const navigate = useNavigate();

  // Get live cart count from shared Cart Context.
  const { totalItems } = useCart();
  const { wishlistItems } = useWishlist();
const wishlistCount = wishlistItems.length;
const [searchTerm, setSearchTerm] = useState('');
const [searchResults, setSearchResults] = useState([]);
const [searchLoading, setSearchLoading] = useState(false);
const [searchError, setSearchError] = useState('');
  // Check whether a JWT token exists.
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!(
      localStorage.getItem('token') ||
      sessionStorage.getItem('token')
    )
  );

  // Handle customer logout.
 const handleLogout = () => {
  localStorage.removeItem('token');
  sessionStorage.removeItem('token');

  setIsLoggedIn(false);
  setIsAdmin(false);

  window.dispatchEvent(new Event('shopsphere-auth-changed'));

  navigate('/login');
};
  const [isAdmin, setIsAdmin] = useState(() => {
  const token = localStorage.getItem('token') ||
                sessionStorage.getItem('token');

  if (!token) return false;

  try {
    const payload = JSON.parse(
      atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))
    );

    return payload.role === 'ADMIN';
  } catch {
    return false;
  }
});

const handleSearch = async (e) => {
  e.preventDefault();

  const query = searchTerm.trim().toLowerCase();

  if (!query) {
    setSearchResults([]);
    return;
  }

  try {
    setSearchLoading(true);
    setSearchError('');

    const response = await api.get('/api/products/getall');

    const filtered = response.data.filter((product) =>
      [
        product.name,
        product.description,
        product.category
      ].some((value) =>
        value?.toLowerCase().includes(query)
      )
    );

    setSearchResults(filtered);

  } catch (error) {
    console.error('Product search failed:', error);
    setSearchError('Unable to search products. Please try again.');
    setSearchResults([]);
  } finally {
    setSearchLoading(false);
  }
};

const handleResultClick = (productId) => {
  setSearchTerm('');
  setSearchResults([]);
  navigate(`/product/${productId}`);
};

  return (
    <nav className="navbar navbar-expand-lg shopsphere-navbar">
      <div className="container-fluid px-4">

        {/* Brand Logo */}
        <Link className="navbar-brand shopsphere-logo" to="/">
          <ShoppingCart size={25} />
          ShopSphere
        </Link>

        {/* Mobile Menu */}
        <button
          className="navbar-toggler bg-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <Menu size={23} />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">

          {/* Navigation Links */}
          <ul className="navbar-nav mx-auto">

           <Link
  to="/"
  onClick={() => window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })}
>
  Home
</Link>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/#products"
                onClick={(event) => {
                  if (window.location.pathname === '/') {
                    event.preventDefault();

                    document.getElementById('products')?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                  }
                }}
              >
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/categories">
                Categories
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/deals">
                Deals
              </Link>
            </li>
            <li className="nav-item">
 <Link className="nav-link" to="/about#founder">
  About
</Link>
</li>

          </ul>

          {/* Search */}
          <div className="navbar-search-container">
  <form className="navbar-search d-flex" onSubmit={handleSearch}>
    <input
      type="search"
      placeholder="Search for products, brands and more..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />

    <button type="submit" disabled={searchLoading}>
      <Search size={19} />
    </button>
  </form>

  {searchTerm.trim() && (
    <div className="navbar-search-results">
      {searchLoading ? (
        <p>Searching products...</p>
      ) : searchError ? (
        <p>{searchError}</p>
      ) : searchResults.length > 0 ? (
        searchResults.slice(0, 6).map((product) => (
          <button
            type="button"
            key={product.id}
            onClick={() => handleResultClick(product.id)}
          >
            {product.imageUrl && (
              <img src={product.imageUrl} alt={product.name} />
            )}
            <span>{product.name}</span>
          </button>
        ))
      ) : (
        <p>
          Press Enter or click Search to find products.
        </p>
      )}
    </div>
  )}
</div>

          {/* User Actions */}
          <div className="navbar-actions">
{isLoggedIn && isAdmin && (
<Link to="/admin" className="admin-dashboard-btn">
    <UserCircle size={22} />
    <span>Admin Dashboard</span>
  </Link>
)}

{isLoggedIn && (
  <Link
    to="/account"
    className="profile-button"
    title="My Account"
  >
    <UserCircle size={22} />
    <span>My Account</span>
  </Link>
)}

           <button
  className="nav-icon wishlist-icon"
  aria-label={`Wishlist with ${wishlistCount} products`}
  onClick={() => navigate('/wishlist')}
  type="button"
>
  <Heart size={22} />

  {wishlistCount > 0 && (
    <span className="wishlist-nav-count">
      {wishlistCount}
    </span>
  )}
</button>
            {/* Dynamic Cart Count */}
           <button
  className="nav-icon cart-icon"
  aria-label={`Shopping cart with ${totalItems} items`}
  onClick={() => navigate('/cart')}
  type="button"
>
  <ShoppingCart size={22} />
  <span className="cart-count">{totalItems}</span>
</button>

            {isLoggedIn ? (

              <button
                className="profile-button"
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut size={22} />
                <span>Logout</span>
              </button>

            ) : (

              <>
                <Link to="/login" className="profile-button">
                  <UserCircle size={22} />
                  <span>Login</span>
                </Link>

                <Link to="/register" className="profile-button">
                  <span>Register</span>
                </Link>
              </>

            )}

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
