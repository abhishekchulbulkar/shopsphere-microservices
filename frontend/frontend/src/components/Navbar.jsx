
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

function Navbar() {

  const navigate = useNavigate();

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

    navigate('/login');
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

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/products">Products</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/categories">Categories</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/deals">Deals</Link>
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

            <button className="nav-icon" aria-label="Wishlist">
              <Heart size={22} />
            </button>

            <button className="nav-icon cart-icon" aria-label="Cart">
              <ShoppingCart size={22} />
              <span className="cart-count">0</span>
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
