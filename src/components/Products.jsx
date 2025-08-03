import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Star, ShoppingCart, Filter, Grid, List, Search } from 'lucide-react';
import './Products.css';

const Products = ({ products, addToCart }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 10000]);

  // Handle URL query parameters for category filtering
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam && categoryParam !== selectedCategory) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  const categories = ['All', 'Home Decor', 'Garden & Plants', 'Furniture', 'Wedding Decor', 'Baby & Kids', 'Accessories', 'Electronics'];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    
    return matchesCategory && matchesSearch && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'discount':
        return b.discount - a.discount;
      case 'newest':
        return b.id - a.id;
      default:
        return 0;
    }
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={12}
        className={index < Math.floor(rating) ? 'star-filled' : 'star-empty'}
      />
    ));
  };

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchTerm('');
    setPriceRange([0, 10000]);
    setSortBy('featured');
  };

  return (
    <div className="products-page">
      <div className="container">
        <div className="page-header">
          <h1>All Products</h1>
          <p>Discover our complete collection of handcrafted macrame and home decor items</p>
        </div>

        <div className="products-content">
          {/* Advanced Filters Sidebar */}
          <aside className="filters-sidebar">
            <div className="filter-section">
              <h3><Filter size={18} /> Advanced Filters</h3>
              
              {/* Search Filter */}
              <div className="filter-group">
                <h4>Search Products</h4>
                <div className="search-filter">
                  <Search size={16} />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="filter-group">
                <h4>Category</h4>
                <div className="category-filters">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedCategory(category);
                        // Update URL parameters
                        if (category === 'All') {
                          setSearchParams({});
                        } else {
                          setSearchParams({ category });
                        }
                      }}
                    >
                      {category}
                      <span className="count">
                        ({category === 'All' ? products.length : products.filter(p => p.category === category).length})
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="filter-group">
                <h4>Price Range</h4>
                <div className="price-filter">
                  <div className="price-inputs">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                      className="price-input"
                    />
                    <span>to</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 10000])}
                      className="price-input"
                    />
                  </div>
                  <div className="price-range-display">
                    {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                  </div>
                </div>
              </div>

              {/* Clear Filters */}
              <button className="clear-filters-btn" onClick={clearFilters}>
                Clear All Filters
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="main-content">
            {/* Toolbar */}
            <div className="products-toolbar">
              <div className="results-info">
                <h2>
                  {selectedCategory === 'All' ? 'All Products' : selectedCategory}
                  <span className="count">({sortedProducts.length} items)</span>
                </h2>
                {searchTerm && (
                  <p className="search-results">
                    Search results for "{searchTerm}"
                  </p>
                )}
              </div>

              <div className="toolbar-controls">
                <div className="sort-controls">
                  <label>Sort by:</label>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="sort-select"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Customer Rating</option>
                    <option value="discount">Discount</option>
                  </select>
                </div>

                <div className="view-controls">
                  <button
                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    onClick={() => setViewMode('grid')}
                    title="Grid View"
                  >
                    <Grid size={16} />
                  </button>
                  <button
                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                    onClick={() => setViewMode('list')}
                    title="List View"
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className={`products-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
              {sortedProducts.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <Link to={`/product/${product.id}`}>
                      <img src={product.image} alt={product.title} />
                    </Link>
                    {product.discount && (
                      <div className="discount-badge">{product.discount}% OFF</div>
                    )}
                    <div className="product-actions">
                      <button
                        className="quick-add-btn"
                        onClick={() => addToCart(product)}
                        title="Quick Add to Cart"
                      >
                        <ShoppingCart size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="product-info">
                    <Link to={`/product/${product.id}`} className="product-title">
                      {product.title}
                    </Link>
                    
                    <div className="product-rating">
                      <div className="stars">
                        {renderStars(product.rating)}
                      </div>
                      <span className="rating-text">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>

                    <div className="product-price">
                      <span className="current-price">{formatPrice(product.price)}</span>
                      {product.originalPrice && (
                        <span className="original-price">{formatPrice(product.originalPrice)}</span>
                      )}
                      {product.discount && (
                        <span className="discount-text">{product.discount}% off</span>
                      )}
                    </div>

                    <div className="product-meta">
                      <span className="brand">{product.brand}</span>
                      <span className="category">{product.category}</span>
                    </div>

                    {product.description && (
                      <p className="product-description">
                        {product.description.substring(0, 100)}...
                      </p>
                    )}

                    <button
                      className="add-to-cart-btn"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart size={16} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* No Products Found */}
            {sortedProducts.length === 0 && (
              <div className="no-products">
                <div className="no-products-icon">
                  <Search size={48} />
                </div>
                <h3>No products found</h3>
                <p>
                  {searchTerm 
                    ? `No products match your search "${searchTerm}"`
                    : 'No products match your current filters'
                  }
                </p>
                <button 
                  className="clear-filters-btn"
                  onClick={clearFilters}
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Products Summary */}
            {sortedProducts.length > 0 && (
              <div className="products-summary">
                <p>
                  Showing {sortedProducts.length} of {products.length} products
                  {selectedCategory !== 'All' && ` in ${selectedCategory}`}
                  {searchTerm && ` matching "${searchTerm}"`}
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;
