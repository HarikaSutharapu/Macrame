import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <h3>Macrame Store</h3>
              <p>Handcrafted with Love</p>
            </div>
            <p className="company-description">
              Discover beautiful handcrafted macrame products that bring natural elegance 
              to your home. Each piece is carefully made by skilled artisans using premium 
              materials and traditional techniques.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/products?category=Home Decor">Home Decor</Link></li>
              <li><Link to="/products?category=Garden & Plants">Garden & Plants</Link></li>
              <li><Link to="/products?category=Wedding Decor">Wedding Decor</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
              <li><Link to="/orders">My Orders</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer-section">
            <h4>Customer Service</h4>
            <ul className="footer-links">
              <li><a href="#help">Help Center</a></li>
              <li><a href="#returns">Returns & Exchanges</a></li>
              <li><a href="#shipping">Shipping Info</a></li>
              <li><a href="#size-guide">Size Guide</a></li>
              <li><a href="#care">Care Instructions</a></li>
              <li><a href="#track">Track Your Order</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          {/* About */}
          <div className="footer-section">
            <h4>About</h4>
            <ul className="footer-links">
              <li><a href="#about">Our Story</a></li>
              <li><a href="#artisans">Meet Our Artisans</a></li>
              <li><a href="#sustainability">Sustainability</a></li>
              <li><a href="#quality">Quality Promise</a></li>
              <li><a href="#wholesale">Wholesale</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#press">Press</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4>Get in Touch</h4>
            <div className="contact-info">
              <div className="contact-item">
                <Mail size={16} />
                <div>
                  <span>Email Us</span>
                  <a href="mailto:hello@macramestore.com">hello@macramestore.com</a>
                </div>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <div>
                  <span>Call Us</span>
                  <a href="tel:+911234567890">+91 12345 67890</a>
                </div>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <div>
                  <span>Visit Us</span>
                  <address>
                    123 Craft Street<br />
                    Mumbai, Maharashtra 400001<br />
                    India
                  </address>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="newsletter-section">
          <div className="newsletter-content">
            <div className="newsletter-info">
              <h3>Stay Updated</h3>
              <p>Subscribe to our newsletter for exclusive offers, new arrivals, and macrame tips!</p>
            </div>
            <form className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="newsletter-input"
                required
              />
              <button type="submit" className="newsletter-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; 2024 Macrame Store. All rights reserved.</p>
            </div>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#cookies">Cookie Policy</a>
              <a href="#accessibility">Accessibility</a>
            </div>
            <div className="payment-badges">
              <span className="payment-text">We Accept:</span>
              <div className="payment-icons">
                <span className="payment-icon">💳</span>
                <span className="payment-icon">📱</span>
                <span className="payment-icon">🏦</span>
                <span className="payment-icon">💰</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="trust-badges">
          <div className="trust-badge">
            <span className="badge-icon">🔒</span>
            <div>
              <strong>Secure Payment</strong>
              <span>SSL Encrypted</span>
            </div>
          </div>
          <div className="trust-badge">
            <span className="badge-icon">🚚</span>
            <div>
              <strong>Free Shipping</strong>
              <span>Orders above ₹499</span>
            </div>
          </div>
          <div className="trust-badge">
            <span className="badge-icon">↩️</span>
            <div>
              <strong>Easy Returns</strong>
              <span>7-day return policy</span>
            </div>
          </div>
          <div className="trust-badge">
            <span className="badge-icon">🏆</span>
            <div>
              <strong>Quality Assured</strong>
              <span>Handcrafted excellence</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
