import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, Truck, Shield, ArrowLeft, Check } from 'lucide-react';
import './Checkout.css';

const Checkout = ({ cartItems, updateQuantity, removeFromCart }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    phone: '',
    pincode: '',
    address: '',
    locality: '',
    city: '',
    state: '',
    addressType: 'home'
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryCharge = subtotal > 500 ? 0 : 40;
  const packagingFee = 25;
  const total = subtotal + deliveryCharge + packagingFee;

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    setCurrentStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setCurrentStep(3);
  };

  const handlePlaceOrder = () => {
    // Simulate order placement
    setTimeout(() => {
      setOrderPlaced(true);
      // Clear cart after successful order
      cartItems.forEach(item => removeFromCart(item.id));
    }, 2000);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="checkout-empty">
        <div className="container">
          <div className="empty-checkout-content">
            <h2>Your cart is empty</h2>
            <p>Add items to your cart to proceed with checkout</p>
            <Link to="/products" className="continue-shopping-btn">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="order-success">
        <div className="container">
          <div className="success-content">
            <div className="success-icon">
              <Check size={64} />
            </div>
            <h1>Order Placed Successfully!</h1>
            <p>Thank you for your purchase. Your order has been confirmed.</p>
            <div className="order-details">
              <p><strong>Order ID:</strong> ORD-2024-{Math.floor(Math.random() * 1000).toString().padStart(3, '0')}</p>
              <p><strong>Total Amount:</strong> {formatPrice(total)}</p>
              <p><strong>Estimated Delivery:</strong> 3-5 business days</p>
            </div>
            <div className="success-actions">
              <Link to="/orders" className="view-orders-btn">
                View My Orders
              </Link>
              <Link to="/products" className="continue-shopping-btn">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        {/* Header */}
        <div className="checkout-header">
          <Link to="/cart" className="back-btn">
            <ArrowLeft size={20} />
            Back to Cart
          </Link>
          <h1>Checkout</h1>
        </div>

        {/* Progress Steps */}
        <div className="checkout-steps">
          <div className={`step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
            <div className="step-number">1</div>
            <span>Address</span>
          </div>
          <div className={`step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
            <div className="step-number">2</div>
            <span>Payment</span>
          </div>
          <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <span>Review</span>
          </div>
        </div>

        <div className="checkout-content">
          {/* Main Content */}
          <div className="checkout-main">
            {/* Step 1: Address */}
            {currentStep === 1 && (
              <div className="address-section">
                <h2><MapPin size={20} /> Delivery Address</h2>
                <form onSubmit={handleAddressSubmit} className="address-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        value={shippingAddress.fullName}
                        onChange={(e) => setShippingAddress({...shippingAddress, fullName: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        value={shippingAddress.phone}
                        onChange={(e) => setShippingAddress({...shippingAddress, phone: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Pincode *</label>
                      <input
                        type="text"
                        value={shippingAddress.pincode}
                        onChange={(e) => setShippingAddress({...shippingAddress, pincode: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>City *</label>
                      <input
                        type="text"
                        value={shippingAddress.city}
                        onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Address (House No, Building, Street, Area) *</label>
                    <textarea
                      value={shippingAddress.address}
                      onChange={(e) => setShippingAddress({...shippingAddress, address: e.target.value})}
                      required
                      rows="3"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Locality/Town</label>
                      <input
                        type="text"
                        value={shippingAddress.locality}
                        onChange={(e) => setShippingAddress({...shippingAddress, locality: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label>State *</label>
                      <select
                        value={shippingAddress.state}
                        onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})}
                        required
                      >
                        <option value="">Select State</option>
                        <option value="Karnataka">Karnataka</option>
                        <option value="Maharashtra">Maharashtra</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Tamil Nadu">Tamil Nadu</option>
                        <option value="Gujarat">Gujarat</option>
                        <option value="Rajasthan">Rajasthan</option>
                      </select>
                    </div>
                  </div>

                  <div className="address-type">
                    <label>Address Type:</label>
                    <div className="radio-group">
                      <label className="radio-option">
                        <input
                          type="radio"
                          value="home"
                          checked={shippingAddress.addressType === 'home'}
                          onChange={(e) => setShippingAddress({...shippingAddress, addressType: e.target.value})}
                        />
                        <span>Home</span>
                      </label>
                      <label className="radio-option">
                        <input
                          type="radio"
                          value="work"
                          checked={shippingAddress.addressType === 'work'}
                          onChange={(e) => setShippingAddress({...shippingAddress, addressType: e.target.value})}
                        />
                        <span>Work</span>
                      </label>
                    </div>
                  </div>

                  <button type="submit" className="continue-btn">
                    Continue to Payment
                  </button>
                </form>
              </div>
            )}

            {/* Step 2: Payment */}
            {currentStep === 2 && (
              <div className="payment-section">
                <h2><CreditCard size={20} /> Payment Method</h2>
                
                <div className="payment-methods">
                  <label className="payment-option">
                    <input
                      type="radio"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-info">
                      <CreditCard size={20} />
                      <span>Credit/Debit Card</span>
                    </div>
                  </label>

                  <label className="payment-option">
                    <input
                      type="radio"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-info">
                      <span>💳</span>
                      <span>UPI</span>
                    </div>
                  </label>

                  <label className="payment-option">
                    <input
                      type="radio"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-info">
                      <span>💵</span>
                      <span>Cash on Delivery</span>
                    </div>
                  </label>
                </div>

                {paymentMethod === 'card' && (
                  <form onSubmit={handlePaymentSubmit} className="card-form">
                    <div className="form-group">
                      <label>Card Number *</label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        value={cardDetails.number}
                        onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Expiry Date *</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardDetails.expiry}
                          onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>CVV *</label>
                        <input
                          type="text"
                          placeholder="123"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Cardholder Name *</label>
                      <input
                        type="text"
                        value={cardDetails.name}
                        onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
                        required
                      />
                    </div>
                    <button type="submit" className="continue-btn">
                      Review Order
                    </button>
                  </form>
                )}

                {paymentMethod !== 'card' && (
                  <button onClick={() => setCurrentStep(3)} className="continue-btn">
                    Review Order
                  </button>
                )}
              </div>
            )}

            {/* Step 3: Review */}
            {currentStep === 3 && (
              <div className="review-section">
                <h2>Review Your Order</h2>
                
                <div className="review-address">
                  <h3>Delivery Address</h3>
                  <div className="address-card">
                    <p><strong>{shippingAddress.fullName}</strong></p>
                    <p>{shippingAddress.address}</p>
                    <p>{shippingAddress.locality}, {shippingAddress.city}</p>
                    <p>{shippingAddress.state} - {shippingAddress.pincode}</p>
                    <p>Phone: {shippingAddress.phone}</p>
                  </div>
                </div>

                <div className="review-payment">
                  <h3>Payment Method</h3>
                  <p>{paymentMethod === 'card' ? 'Credit/Debit Card' : 
                      paymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery'}</p>
                </div>

                <button onClick={handlePlaceOrder} className="place-order-btn">
                  <Shield size={20} />
                  Place Order
                </button>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="order-summary">
            <h3>Order Summary</h3>
            
            <div className="summary-items">
              {cartItems.map(item => (
                <div key={item.id} className="summary-item">
                  <img src={item.image} alt={item.title} />
                  <div className="item-info">
                    <p className="item-title">{item.title}</p>
                    <p className="item-price">
                      {formatPrice(item.price)} × {item.quantity}
                    </p>
                  </div>
                  <div className="item-total">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-calculations">
              <div className="summary-row">
                <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Charges</span>
                <span className={deliveryCharge === 0 ? 'free' : ''}>
                  {deliveryCharge === 0 ? 'FREE' : formatPrice(deliveryCharge)}
                </span>
              </div>
              <div className="summary-row">
                <span>Packaging Fee</span>
                <span>{formatPrice(packagingFee)}</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>Total Amount</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="delivery-info">
              <Truck size={16} />
              <span>Estimated delivery: 3-5 business days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
