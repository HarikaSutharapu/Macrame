import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import './Header.css';

const Header = ({ cartItems }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <div className="container">
        {/* Top Bar */}
        <div className="header-top">
          <div className="logo">
            <Link to="/">
              <span className="logo-text">Macrame</span>
              <span className="logo-subtitle">Craft Store</span>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for macrame products, wall hangings, plant hangers..."
              className="search-input"
            />
            <button className="search-btn">
              <Search size={20} />
            </button>
          </div>

          {/* Right Section */}
          <div className="header-right">
            <div className="user-menu">
              <User size={20} />
              <span>Account</span>
            </div>
            
            <Link to="/cart" className="cart-icon">
              <ShoppingCart size={20} />
              {cartItemCount > 0 && (
                <span className="cart-count">{cartItemCount}</span>
              )}
              <span>Cart</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className={`nav-menu ${isMenuOpen ? 'nav-menu-open' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Home
          </Link>
          <Link to="/products" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Products
          </Link>
          <Link to="/orders" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Orders
          </Link>
          
          {/* Category Links */}
          <div className="category-links">
            <span className="category-title">Categories:</span>
            <Link to="/products?category=Home Decor" className="category-link">
              Home Decor
            </Link>
            <Link to="/products?category=Garden & Plants" className="category-link">
              Garden & Plants
            </Link>
            <Link to="/products?category=Furniture" className="category-link">
              Furniture
            </Link>
            <Link to="/products?category=Wedding Decor" className="category-link">
              Wedding Decor
            </Link>
            <Link to="/products?category=Baby & Kids" className="category-link">
              Baby & Kids
            </Link>
            <Link to="/products?category=Accessories" className="category-link">
              Accessories
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
