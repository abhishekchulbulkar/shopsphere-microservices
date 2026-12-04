import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';


import api from '../services/api';

import {
  MapPin,
  User,
  Phone,
  Home,
  ShoppingBag,
  ShieldCheck,
  ArrowLeft,
  CreditCard
} from 'lucide-react';

import { useCart } from '../context/CartContext';

function Checkout() {
  const navigate = useNavigate();

  const { cartItems, totalItems, subtotal, clearCart } = useCart();
  const location = useLocation();
  
  const buyNowProduct = location.state?.buyNowProduct;
  const checkoutItems = buyNowProduct
    ? [buyNowProduct]
    : cartItems;

  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    addressLine: '',
    city: '',
    state: '',
    pincode: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('COD');

  const [errors, setErrors] = useState({});

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(Number(price || 0));

  const handleChange = (event) => {
    const { name, value } = event.target;

    setAddress((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ''
    }));
  };

  const validateAddress = () => {
    const newErrors = {};

    if (!address.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!/^[6-9]\d{9}$/.test(address.phone)) {
      newErrors.phone = 'Enter a valid 10-digit mobile number';
    }

    if (!address.addressLine.trim()) {
      newErrors.addressLine = 'Delivery address is required';
    }

    if (!address.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!address.state.trim()) {
      newErrors.state = 'State is required';
    }

    if (!/^\d{6}$/.test(address.pincode)) {
      newErrors.pincode = 'Enter a valid 6-digit PIN code';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

const handlePlaceOrder = async () => {
  if (checkoutItems.length === 0) {
    navigate('/cart');
    return;
  }

  if (!validateAddress()) return;

  if (paymentMethod !== 'COD') {
    alert('Currently, only Cash on Delivery is available.');
    return;
  }

  try {
   for (const item of checkoutItems) {
      const orderRequest = {
        productId: item.id,
        quantity: item.cartQuantity,
        fullName: address.fullName,
        phone: address.phone,
        addressLine: address.addressLine,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
        paymentMethod: 'COD'
      };

      await api.post('/api/order/create', orderRequest);
    }
const checkoutTotalItems = checkoutItems.reduce(
  (total, item) => total + (item.cartQuantity || 1),
  0
);

const checkoutSubtotal = checkoutItems.reduce(
  (total, item) =>
    total + Number(item.price) * (item.cartQuantity || 1),
  0
);
    if (!buyNowProduct) {
  clearCart();
}

    alert('Your order has been placed successfully!');
    navigate('/');

  } catch (error) {
    console.error('Order placement failed:', error);

    alert(
      error.response?.data?.message ||
      'Unable to place your order. Please try again.'
    );
  }
};


  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <ShoppingBag size={55} />
          <h2>Your cart is empty</h2>
          <button onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      <div className="checkout-header">
        <button
          className="checkout-back-button"
          onClick={() => navigate('/cart')}
        >
          <ArrowLeft size={18} />
          Back to Cart
        </button>

        <h1>Secure Checkout</h1>
        <p>Complete your delivery details and review your order.</p>
      </div>

      <div className="checkout-layout">

        {/* Delivery Address */}
        <div className="checkout-main">

          <section className="checkout-card">

            <div className="checkout-section-heading">
              <MapPin size={21} />
              <h2>Delivery Address</h2>
            </div>

            <div className="checkout-form-grid">

              <div className="checkout-field full-width">
                <label>Full Name</label>
                <div className="checkout-input-wrapper">
                  <User size={18} />
                  <input
                    name="fullName"
                    value={address.fullName}
                    onChange={handleChange}
                    placeholder="Enter recipient name"
                  />
                </div>
                {errors.fullName && (
                  <small>{errors.fullName}</small>
                )}
              </div>

              <div className="checkout-field full-width">
                <label>Mobile Number</label>
                <div className="checkout-input-wrapper">
                  <Phone size={18} />
                  <input
                    name="phone"
                    type="tel"
                    maxLength={10}
                    value={address.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                  />
                </div>
                {errors.phone && (
                  <small>{errors.phone}</small>
                )}
              </div>

              <div className="checkout-field full-width">
                <label>House / Street Address</label>
                <div className="checkout-input-wrapper">
                  <Home size={18} />
                  <input
                    name="addressLine"
                    value={address.addressLine}
                    onChange={handleChange}
                    placeholder="House number, street, area"
                  />
                </div>
                {errors.addressLine && (
                  <small>{errors.addressLine}</small>
                )}
              </div>

              <div className="checkout-field">
                <label>City</label>
                <input
                  name="city"
                  value={address.city}
                  onChange={handleChange}
                  placeholder="City"
                />
                {errors.city && <small>{errors.city}</small>}
              </div>

              <div className="checkout-field">
                <label>State</label>
                <input
                  name="state"
                  value={address.state}
                  onChange={handleChange}
                  placeholder="State"
                />
                {errors.state && <small>{errors.state}</small>}
              </div>

              <div className="checkout-field full-width">
                <label>PIN Code</label>
                <input
                  name="pincode"
                  type="text"
                  maxLength={6}
                  value={address.pincode}
                  onChange={handleChange}
                  placeholder="6-digit PIN code"
                />
                {errors.pincode && (
                  <small>{errors.pincode}</small>
                )}
              </div>

            </div>
          </section>

         
{/* Payment Method */}
<section className="checkout-card">

  <div className="checkout-section-heading">
    <CreditCard size={21} />
    <h2>Payment Method</h2>
  </div>

  {/* Cash on Delivery */}
  <label className={`checkout-payment-option ${paymentMethod === 'COD' ? 'selected' : ''}`}>

    <input
      type="radio"
      name="paymentMethod"
      value="COD"
      checked={paymentMethod === 'COD'}
      onChange={(event) => setPaymentMethod(event.target.value)}
    />

    <div>
      <strong>Cash on Delivery</strong>
      <p>Pay when your order arrives.</p>
    </div>

    <span className="cod-label">COD</span>

  </label>

  {/* UPI Payment */}
  <label className={`checkout-payment-option ${paymentMethod === 'UPI' ? 'selected' : ''}`}>

    <input
      type="radio"
      name="paymentMethod"
      value="UPI"
      checked={paymentMethod === 'UPI'}
      onChange={(event) => setPaymentMethod(event.target.value)}
    />

    <div>
      <strong>UPI Payment</strong>
      <p>Pay securely using your UPI application.</p>

      {paymentMethod === 'UPI' && (
        <div className="upi-apps">
          <span>Google Pay</span>
          <span>PhonePe</span>
          <span>Paytm</span>
        </div>
      )}
    </div>

    <span className="upi-label">UPI</span>

  </label>

</section>


        </div>

        {/* Order Summary */}
        <aside className="checkout-summary">

          <h2>Order Summary</h2>

          <div className="checkout-summary-items">

           {checkoutItems.map((item) => (
              <div
                className="checkout-summary-product"
                key={item.id}
              >
                <div className="checkout-summary-image">
                  {(item.imageUrl || item.image) ? (
                    <img
                      src={item.imageUrl || item.image}
                      alt={item.name}
                    />
                  ) : (
                    <ShoppingBag size={22} />
                  )}
                 <span>{item.cartQuantity || 1}</span>
                </div>

                <div className="checkout-summary-product-info">
                  <strong>{item.name}</strong>
                  <span>{formatPrice(item.price)}</span>
                </div>

                <strong>
                  {formatPrice(
                Number(item.price) * (item.cartQuantity || 1)
                  )}
                </strong>
              </div>
            ))}

          </div>

          <div className="checkout-summary-row">
            <span>Total Items</span>
            <strong>{totalItems}</strong>
          </div>

          <div className="checkout-summary-row">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>

          <div className="checkout-summary-row">
            <span>Delivery</span>
            <strong className="checkout-free">Free</strong>
          </div>

          <div className="checkout-total">
            <span>Total Amount</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>

          <button
            className="place-order-button"
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>

          <div className="checkout-security">
            <ShieldCheck size={18} />
            Secure checkout with ShopSphere
          </div>

        </aside>

      </div>
    </div>
  );
}

export default Checkout;
