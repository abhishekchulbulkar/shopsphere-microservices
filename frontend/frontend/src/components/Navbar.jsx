
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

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

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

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

          </ul>

          {/* Search */}
          <form className="navbar-search d-flex">
            <input
              type="search"
              placeholder="Search for products, brands and more..."
            />

            <button type="button">
              <Search size={19} />
            </button>
          </form>

          {/* User Actions */}
          <div className="navbar-actions">
{isLoggedIn && isAdmin && (
<Link to="/admin" className="admin-dashboard-btn">
    <UserCircle size={22} />
    <span>Admin Dashboard</span>
  </Link>
)}
            <button className="nav-icon" aria-label="Wishlist">
              <Heart size={22} />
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
