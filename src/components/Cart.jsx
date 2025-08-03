import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import './Cart.css';

const Cart = ({ cartItems, updateQuantity, removeFromCart }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateSavings = () => {
    return cartItems.reduce((total, item) => {
      if (item.originalPrice) {
        return total + ((item.originalPrice - item.price) * item.quantity);
      }
      return total;
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const savings = calculateSavings();
  const deliveryFee = subtotal > 499 ? 0 : 40;
  const total = subtotal + deliveryFee;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart-icon">
              <ShoppingBag size={80} />
            </div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <Link to="/products" className="continue-shopping-btn">
              <ArrowLeft size={20} />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <span className="cart-count">({cartItems.length} items)</span>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            <div className="cart-items-header">
              <h3>Your Items</h3>
              <Link to="/products" className="continue-shopping">
                <ArrowLeft size={16} />
                Continue Shopping
              </Link>
            </div>

            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <Link to={`/product/${item.id}`}>
                      <img src={item.image} alt={item.title} />
                    </Link>
                  </div>

                  <div className="item-details">
                    <Link to={`/product/${item.id}`} className="item-title">
                      {item.title}
                    </Link>
                    <div className="item-meta">
                      <span className="item-brand">{item.brand}</span>
                      <span className="item-category">{item.category}</span>
                    </div>
                    <div className="item-price">
                      <span className="current-price">{formatPrice(item.price)}</span>
                      {item.originalPrice && (
                        <>
                          <span className="original-price">{formatPrice(item.originalPrice)}</span>
                          <span className="discount-text">{item.discount}% off</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="item-actions">
                    <div className="quantity-controls">
                      <button
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <div className="item-total">
                      {formatPrice(item.price * item.quantity)}
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                      title="Remove from cart"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cart-summary">
            <div className="summary-card">
              <h3>Order Summary</h3>
              
              <div className="summary-details">
                <div className="summary-row">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                
                {savings > 0 && (
                  <div className="summary-row savings">
                    <span>You Save</span>
                    <span>-{formatPrice(savings)}</span>
                  </div>
                )}
                
                <div className="summary-row">
                  <span>Delivery Fee</span>
                  <span>
                    {deliveryFee === 0 ? (
                      <span className="free-delivery">FREE</span>
                    ) : (
                      formatPrice(deliveryFee)
                    )}
                  </span>
                </div>
                
                {subtotal < 499 && (
                  <div className="delivery-info">
                    <p>Add {formatPrice(499 - subtotal)} more for FREE delivery!</p>
                  </div>
                )}
                
                <div className="summary-divider"></div>
                
                <div className="summary-row total">
                  <span>Total Amount</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <div className="checkout-section">
                <Link to="/checkout" className="checkout-btn">
                  Proceed to Checkout
                </Link>
                <p className="secure-checkout">
                  🔒 Secure checkout with SSL encryption
                </p>
              </div>
            </div>

            <div className="benefits-card">
              <h4>Why shop with us?</h4>
              <ul className="benefits-list">
                <li>✓ Free delivery on orders above ₹499</li>
                <li>✓ 7-day easy return policy</li>
                <li>✓ 100% authentic handcrafted products</li>
                <li>✓ Secure payment options</li>
                <li>✓ 24/7 customer support</li>
              </ul>
            </div>

            <div className="payment-options">
              <h4>We Accept</h4>
              <div className="payment-methods">
                <div className="payment-method">💳 Credit/Debit Cards</div>
                <div className="payment-method">📱 UPI</div>
                <div className="payment-method">🏦 Net Banking</div>
                <div className="payment-method">💰 Cash on Delivery</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
