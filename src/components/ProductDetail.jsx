import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw, Award, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import './ProductDetail.css';

const ProductDetail = ({ products, addToCart }) => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [sliderInterval, setSliderInterval] = useState(null);

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>The product you're looking for doesn't exist.</p>
        <Link to="/products" className="back-to-products">
          Back to Products
        </Link>
      </div>
    );
  }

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
        size={16}
        className={index < Math.floor(rating) ? 'star-filled' : 'star-empty'}
      />
    ));
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  // Use product images array if available, fallback to single image
  const productImages = product.images || [product.image, product.image, product.image, product.image];

  // Image slider functionality
  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlay(!isAutoPlay);
  };

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlay && productImages.length > 1) {
      const interval = setInterval(() => {
        nextImage();
      }, 3000); // Change image every 3 seconds
      setSliderInterval(interval);
      return () => clearInterval(interval);
    } else if (sliderInterval) {
      clearInterval(sliderInterval);
      setSliderInterval(null);
    }
  }, [isAutoPlay, productImages.length]);

  // Cleanup interval on component unmount
  useEffect(() => {
    return () => {
      if (sliderInterval) {
        clearInterval(sliderInterval);
      }
    };
  }, [sliderInterval]);

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Products</Link>
          <span>/</span>
          <Link to={`/products?category=${product.category}`}>{product.category}</Link>
          <span>/</span>
          <span>{product.title}</span>
        </nav>

        <div className="product-detail-content">
          {/* Product Images with Slider */}
          <div className="product-images">
            <div className="main-image-slider">
              <div className="slider-container">
                <img 
                  src={productImages[selectedImage]} 
                  alt={product.title}
                  className="main-product-image"
                />
                {product.discount && (
                  <div className="discount-badge">{product.discount}% OFF</div>
                )}
                
                {/* Navigation Arrows */}
                {productImages.length > 1 && (
                  <>
                    <button 
                      className="slider-nav prev" 
                      onClick={prevImage}
                      title="Previous Image"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button 
                      className="slider-nav next" 
                      onClick={nextImage}
                      title="Next Image"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </>
                )}
                
                {/* Auto-play Control */}
                {productImages.length > 1 && (
                  <button 
                    className="auto-play-btn" 
                    onClick={toggleAutoPlay}
                    title={isAutoPlay ? 'Pause Auto-play' : 'Start Auto-play'}
                  >
                    {isAutoPlay ? <Pause size={16} /> : <Play size={16} />}
                  </button>
                )}
                
                {/* Image Counter */}
                {productImages.length > 1 && (
                  <div className="image-counter">
                    {selectedImage + 1} / {productImages.length}
                  </div>
                )}
              </div>
            </div>
            
            {/* Thumbnails */}
            <div className="image-thumbnails">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={image} alt={`${product.title} ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info">
            <div className="product-header">
              <h1 className="product-title">{product.title}</h1>
              <div className="product-actions">
                <button className="action-btn" title="Add to Wishlist">
                  <Heart size={20} />
                </button>
                <button className="action-btn" title="Share Product">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            <div className="product-rating">
              <div className="stars">
                {renderStars(product.rating)}
              </div>
              <span className="rating-text">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <div className="product-price">
              <span className="current-price">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="original-price">{formatPrice(product.originalPrice)}</span>
                  <span className="discount-text">{product.discount}% off</span>
                </>
              )}
            </div>

            <div className="product-meta">
              <div className="meta-item">
                <span className="label">Brand:</span>
                <span className="value">{product.brand}</span>
              </div>
              <div className="meta-item">
                <span className="label">Category:</span>
                <span className="value">{product.category}</span>
              </div>
              <div className="meta-item">
                <span className="label">SKU:</span>
                <span className="value">MAC-{product.id.toString().padStart(4, '0')}</span>
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="purchase-section">
              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="qty-btn"
                  >
                    -
                  </button>
                  <span className="quantity">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="qty-btn"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="purchase-buttons">
                <button 
                  className="add-to-cart-btn"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
                <Link to="/checkout" className="buy-now-btn">
                  Buy Now
                </Link>
              </div>
            </div>

            {/* Features */}
            <div className="product-features">
              <div className="feature">
                <Truck size={20} />
                <div>
                  <strong>Free Delivery</strong>
                  <span>On orders above ₹499</span>
                </div>
              </div>
              <div className="feature">
                <RotateCcw size={20} />
                <div>
                  <strong>7 Days Return</strong>
                  <span>Easy return policy</span>
                </div>
              </div>
              <div className="feature">
                <Shield size={20} />
                <div>
                  <strong>Secure Payment</strong>
                  <span>100% secure payment</span>
                </div>
              </div>
              <div className="feature">
                <Award size={20} />
                <div>
                  <strong>Handcrafted</strong>
                  <span>Authentic macrame art</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="product-tabs">
          <div className="tab-headers">
            <button 
              className={`tab-header ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`tab-header ${activeTab === 'specifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('specifications')}
            >
              Specifications
            </button>
            <button 
              className={`tab-header ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({product.reviews})
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'description' && (
              <div className="description-content">
                <h3>Product Description</h3>
                <p>
                  {product.description || `This beautiful ${product.title.toLowerCase()} is handcrafted with premium quality materials. 
                  Each piece is unique and made with attention to detail, bringing natural elegance to your space. 
                  Perfect for modern homes, this macrame piece combines traditional craftsmanship with contemporary design.`}
                </p>
                <h4>Features:</h4>
                <ul>
                  <li>100% handcrafted macrame design</li>
                  <li>Made with premium cotton cord</li>
                  <li>Durable and long-lasting</li>
                  <li>Easy to hang and maintain</li>
                  <li>Adds natural texture to any space</li>
                  <li>Perfect for both indoor and covered outdoor use</li>
                </ul>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="specifications-content">
                <h3>Product Specifications</h3>
                <div className="spec-grid">
                  {product.specifications ? (
                    Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="spec-item">
                        <span className="spec-label">{key}:</span>
                        <span className="spec-value">{value}</span>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="spec-item">
                        <span className="spec-label">Material:</span>
                        <span className="spec-value">Premium Cotton Cord</span>
                      </div>
                      <div className="spec-item">
                        <span className="spec-label">Color:</span>
                        <span className="spec-value">Natural Beige</span>
                      </div>
                      <div className="spec-item">
                        <span className="spec-label">Care Instructions:</span>
                        <span className="spec-value">Spot clean with damp cloth</span>
                      </div>
                      <div className="spec-item">
                        <span className="spec-label">Origin:</span>
                        <span className="spec-value">Handmade in India</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="reviews-content">
                <h3>Customer Reviews</h3>
                <div className="reviews-summary">
                  <div className="rating-breakdown">
                    <div className="overall-rating">
                      <span className="rating-number">{product.rating}</span>
                      <div className="stars">
                        {renderStars(product.rating)}
                      </div>
                      <span className="total-reviews">Based on {product.reviews} reviews</span>
                    </div>
                  </div>
                </div>
                
                <div className="review-list">
                  {/* Mock reviews */}
                  <div className="review-item">
                    <div className="review-header">
                      <div className="reviewer-name">Priya S.</div>
                      <div className="review-rating">
                        {renderStars(5)}
                      </div>
                    </div>
                    <p className="review-text">
                      "Beautiful craftsmanship! The quality is excellent and it looks exactly as shown in the pictures. 
                      Highly recommend for anyone looking to add a boho touch to their home."
                    </p>
                  </div>
                  
                  <div className="review-item">
                    <div className="review-header">
                      <div className="reviewer-name">Rahul M.</div>
                      <div className="review-rating">
                        {renderStars(4)}
                      </div>
                    </div>
                    <p className="review-text">
                      "Good quality product. Delivery was quick and packaging was secure. 
                      The size is perfect for my living room wall."
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="related-products">
            <h3>Related Products</h3>
            <div className="related-grid">
              {relatedProducts.map(relatedProduct => (
                <Link 
                  key={relatedProduct.id} 
                  to={`/product/${relatedProduct.id}`}
                  className="related-product-card"
                >
                  <img src={relatedProduct.image} alt={relatedProduct.title} />
                  <div className="related-product-info">
                    <h4>{relatedProduct.title}</h4>
                    <div className="related-product-price">
                      {formatPrice(relatedProduct.price)}
                    </div>
                    <div className="related-product-rating">
                      <div className="stars">
                        {renderStars(relatedProduct.rating)}
                      </div>
                      <span>({relatedProduct.reviews})</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
