import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';



import {
  ShoppingCart,
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound
} from 'lucide-react';

function Login() {

const navigate = useNavigate();
  // Stores the username and password entered by the customer.
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  // Controls password visibility.
  const [showPassword, setShowPassword] = useState(false);

  // Remember-me checkbox state.
  const [rememberMe, setRememberMe] = useState(false);

  // Stores validation and submission messages.
  const [message, setMessage] = useState('');

  // Handles changes in form fields.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

    setMessage('');
  };

  // Handles login form submission.
  
const handleSubmit = async (event) => {
  event.preventDefault();

  if (!formData.username.trim() || !formData.password) {
    setMessage('Please enter your username and password.');
    return;
  }

  try {
    setMessage('Authenticating...');
    
const response = await api.post(
  '/auth/login',
  {
    username: formData.username.trim(),
    password: formData.password
  }
);
    // Backend returns JWT as a plain String.
    const token = response.data;

    // Clear any previously stored token.
localStorage.removeItem('token');
sessionStorage.removeItem('token');

// Store the new token.
if (rememberMe) {
    localStorage.setItem('token', token);
} else {
    sessionStorage.setItem('token', token);
}
// Notify the application that the logged-in customer has changed.
window.dispatchEvent(new Event('shopsphere-auth-changed'));

    console.log('Login successful');

    setMessage('Login successful! Redirecting...');

   // Decode JWT payload to identify the logged-in role.
const payload = JSON.parse(
  atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))
);

// Redirect based on user role.
if (payload.role === 'ADMIN') {
  navigate('/admin');
} else {
  navigate('/');
}

  } catch (error) {
    console.error('Login error:', error);

    if (error.response?.status === 401) {
      setMessage('Invalid username or password.');
    } else {
      setMessage(
        error.response?.data?.message ||
        'Unable to login. Please try again.'
      );
    }
  }
};

  return (
    <div className="auth-page">

      <div className="auth-container">

        
{/* Right-side promotional image panel */}
<div className="auth-brand-panel">

  <div className="auth-brand-content">

    <span className="auth-brand-tag">
      SHOPSPHERE EXPERIENCE
    </span>

    <h1>
      Shop Anywhere,
      <br />
      Anytime.
    </h1>

    <div className="auth-benefits">

      <p>✓ Browse thousands of products</p>
      <p>✓ Secure and fast checkout</p>
      <p>✓ Track your orders</p>
      <p>✓ Exclusive deals and offers</p>

    </div>

  </div>

</div>


        {/* Right side: Login form */}
        <div className="auth-form-panel">

          <div className="auth-form-wrapper">

            <div className="auth-mobile-logo">
              <ShoppingCart size={27} />
              ShopSphere
            </div>

            <div className="auth-heading">

              <h2>Welcome Back!</h2>

              <p>
                Please enter your details to sign in.
              </p>

            </div>

            <form onSubmit={handleSubmit}>

              {/* Username field */}
              <div className="auth-input-group">

                <label htmlFor="username">
                  Username
                </label>

                <div className="auth-input-wrapper">

                  <UserRound size={19} />

                  <input
                    type="text"
                    id="username"
                    name="username"
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={handleChange}
                    autoComplete="username"
                  />

                </div>

              </div>

              {/* Password field */}
              <div className="auth-input-group">

                <label htmlFor="password">
                  Password
                </label>

                <div className="auth-input-wrapper">

                  <LockKeyhole size={19} />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />

                  {/* Show or hide password */}
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                  >
                    {showPassword
                      ? <EyeOff size={19} />
                      : <Eye size={19} />
                    }
                  </button>

                </div>

              </div>

              {/* Remember me and forgot password */}
              <div className="auth-options">

                <label className="remember-option">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) =>
                      setRememberMe(event.target.checked)
                    }
                  />

                  Remember me
                </label>

                {/* FUTURE: Add a forgot-password workflow */}
                <span className="forgot-password">
                  Forgot Password?
                </span>

              </div>

              {/* Validation and submission message */}
              {message && (
                <div className="auth-message" role="status">
                  {message}
                </div>
              )}

              {/* Login button */}
              <button
                type="submit"
                className="auth-submit-button"
              >
                Login
              </button>

            </form>

            {/* Registration navigation */}
            <p className="auth-switch-text">
              Don't have an account?

              <Link to="/register">
                Create Account
              </Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
