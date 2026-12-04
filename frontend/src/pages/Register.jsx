import api from '../services/api';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  ShoppingCart,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff
} from 'lucide-react';

function Register() {

  // Stores registration form data.
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Controls password visibility.
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Terms and conditions checkbox.
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Registration validation message.
  const [message, setMessage] = useState('');

  // Handle input changes.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

    setMessage('');
  };

  // Validate registration form.
  
const handleSubmit = async (event) => {
  event.preventDefault();

  if (
    !formData.fullName.trim() ||
    !formData.username.trim() ||
    !formData.email.trim() ||
    !formData.password ||
    !formData.confirmPassword
  ) {
    setMessage('Please complete all fields.');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    setMessage('Please enter a valid email address.');
    return;
  }

  if (formData.password.length < 8) {
    setMessage('Password must contain at least 8 characters.');
    return;
  }

  if (formData.password !== formData.confirmPassword) {
    setMessage('Passwords do not match.');
    return;
  }

  if (!acceptTerms) {
    setMessage('Please accept the terms and conditions.');
    return;
  }

  try {
    setMessage('Creating your account...');

    const response = await api.post(
  '/auth/register',
  {
    fullName: formData.fullName.trim(),
    username: formData.username.trim(),
    email: formData.email.trim(),
    password: formData.password
  }
);
    console.log('Registration successful:', response.data);

    setMessage('Account created successfully! Please login.');

    setFormData({
      fullName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    });

    setAcceptTerms(false);

  } catch (error) {
    console.error('Registration error:', error);

    if (error.response?.status === 409) {
      setMessage('Username or email already exists.');
    } else {
      setMessage(
        error.response?.data?.message ||
        'Registration failed. Please try again.'
      );
    }
  }
};


  return (
    <div className="auth-page">

      <div className="auth-container register-container">

        {/* LEFT SIDE: Registration form */}
        <div className="auth-form-panel">

          <div className="auth-form-wrapper">

            {/* ShopSphere branding */}
            <Link to="/" className="auth-brand-logo">
              <ShoppingCart size={28} />
              ShopSphere
            </Link>

            <div className="auth-heading">
              <h2>Create Account</h2>
              <p>Join ShopSphere and start shopping today.</p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Full Name */}
              <div className="auth-input-group">
                <label htmlFor="fullName">Full Name</label>

                <div className="auth-input-wrapper">
                  <UserRound size={19} />

                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                </div>
              </div>

              {/* Username */}
              <div className="auth-input-group">
                <label htmlFor="registerUsername">Username</label>

                <div className="auth-input-wrapper">
                  <UserRound size={19} />

                  <input
                    type="text"
                    id="registerUsername"
                    name="username"
                    placeholder="Choose a username"
                    value={formData.username}
                    onChange={handleChange}
                    autoComplete="username"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="auth-input-group">
                <label htmlFor="email">Email Address</label>

                <div className="auth-input-wrapper">
                  <Mail size={19} />

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="auth-input-group">
                <label htmlFor="registerPassword">Password</label>

                <div className="auth-input-wrapper">
                  <LockKeyhole size={19} />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="registerPassword"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword
                      ? <EyeOff size={19} />
                      : <Eye size={19} />
                    }
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="auth-input-group">
                <label htmlFor="confirmPassword">
                  Confirm Password
                </label>

                <div className="auth-input-wrapper">
                  <LockKeyhole size={19} />

                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword
                      ? <EyeOff size={19} />
                      : <Eye size={19} />
                    }
                  </button>
                </div>
              </div>

              {/* Terms and conditions */}
              <label className="register-terms">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(event) =>
                    setAcceptTerms(event.target.checked)
                  }
                />

                <span>
                  I agree to the Terms and Conditions.
                </span>
              </label>

              {/* Validation message */}
              {message && (
                <div className="auth-message" role="status">
                  {message}
                </div>
              )}

              {/* Create Account button */}
              <button
                type="submit"
                className="auth-submit-button"
              >
                Create Account
              </button>

            </form>

            {/* Login navigation */}
            <p className="auth-switch-text">
              Already have an account?

              <Link to="/login">
                Login
              </Link>
            </p>

          </div>
        </div>

        {/* RIGHT SIDE: Promotional panel */}
        <div className="auth-brand-panel">

          <div className="auth-brand-content">

            <span className="auth-brand-tag">
              JOIN THE SHOPSPHERE COMMUNITY
            </span>

            <h1>
              Your Shopping
              <br />
              Journey Starts Here.
            </h1>

            <div className="auth-benefits">
              <p>✓ Discover amazing products</p>
              <p>✓ Explore your favourite brands</p>
              <p>✓ Enjoy exclusive shopping deals</p>
              <p>✓ Track all your orders easily</p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Register;
