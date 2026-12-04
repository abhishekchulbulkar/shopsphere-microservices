
import { useNavigate } from 'react-router-dom';

import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShieldCheck
} from 'lucide-react';

import { useCart } from '../context/CartContext';

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    subtotal
  } = useCart();

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(Number(price || 0));

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <ShoppingBag size={65} />

          <h2>Your Cart is Empty</h2>

          <p>
            Looks like you haven't added anything to your cart yet.
          </p>

          <button onClick={() => navigate('/')}>
            <ArrowLeft size={18} />
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">

      <div className="cart-header">
        <div>
          <h1>Shopping Cart</h1>
          <p>{totalItems} items in your cart</p>
        </div>

        <button
          className="cart-clear-button"
          onClick={clearCart}
        >
          <Trash2 size={17} />
          Clear Cart
        </button>
      </div>

      <div className="cart-layout">

        {/* Cart Products */}
        <div className="cart-items-section">

          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>

              <div className="cart-item-image">
                {(item.imageUrl || item.image) ? (
                  <img
                    src={item.imageUrl || item.image}
                    alt={item.name}
                  />
                ) : (
                  <ShoppingBag size={35} />
                )}
              </div>

              <div className="cart-item-details">

                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <strong className="cart-item-price">
                  {formatPrice(item.price)}
                </strong>

                <div className="cart-item-actions">

                  <div className="cart-quantity-control">

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.cartQuantity - 1
                        )
                      }
                      disabled={item.cartQuantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={15} />
                    </button>

                    <span>{item.cartQuantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.cartQuantity + 1
                        )
                      }
                      disabled={
                        item.cartQuantity >= item.quantity
                      }
                      aria-label="Increase quantity"
                    >
                      <Plus size={15} />
                    </button>

                  </div>

                  <button
                    className="cart-remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>

                </div>

              </div>

              <div className="cart-item-total">
                {formatPrice(
                  Number(item.price) * item.cartQuantity
                )}
              </div>

            </div>
          ))}

          <button
            className="cart-continue-button"
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={17} />
            Continue Shopping
          </button>

        </div>

        {/* Order Summary */}
        <aside className="cart-summary">

          <h2>Order Summary</h2>

          <div className="cart-summary-row">
            <span>Total Items</span>
            <strong>{totalItems}</strong>
          </div>

          <div className="cart-summary-row">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>

          <div className="cart-summary-row">
            <span>Delivery</span>
            <strong className="cart-free-delivery">
              Free
            </strong>
          </div>

          <div className="cart-summary-divider" />

          <div className="cart-summary-total">
            <span>Order Total</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>

         <button
  className="cart-checkout-button"
  onClick={() => navigate('/checkout')}
>
  Proceed to Checkout
</button>

          <div className="cart-security-note">
            <ShieldCheck size={18} />
            Secure shopping with ShopSphere
          </div>

        </aside>

      </div>
    </div>
  );
}

export default Cart;
