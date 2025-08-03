import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import Products from './components/Products';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Orders from './components/Orders';
import Checkout from './components/Checkout';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);

  // Mock product data with macrame products
  const products = [
    {
      id: 1,
      title: 'Boho Macrame Wall Hanging - Large',
      price: 2499,
      originalPrice: 3499,
      discount: 29,
      rating: 4.5,
      reviews: 234,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80&sat=-20'
      ],
      category: 'Home Decor',
      brand: 'BohoVibes',
      description: 'Beautiful handcrafted macrame wall hanging perfect for bohemian home decor. Made with premium cotton cord and wooden dowel.',
      features: ['100% Cotton Cord', 'Handcrafted', 'Easy to Hang', 'Boho Style'],
      specifications: {
        material: '100% Natural Cotton Cord',
        size: '90cm x 120cm',
        weight: '800g',
        color: 'Natural Cream',
        care: 'Gentle hand wash, air dry',
        installation: 'Wall mount with included wooden dowel'
      }
    },
    {
      id: 2,
      title: 'Macrame Plant Hanger - Set of 3',
      price: 1899,
      originalPrice: 2499,
      discount: 24,
      rating: 4.7,
      reviews: 189,
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=500&fit=crop&auto=format&q=80',
      images: [
        'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=500&fit=crop&auto=format&q=80&brightness=10',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=500&fit=crop&auto=format&q=80&contrast=20'
      ],
      category: 'Garden & Plants',
      brand: 'GreenSpace',
      description: 'Set of 3 macrame plant hangers in different sizes. Perfect for creating a vertical garden indoors.',
      features: ['Set of 3 Different Sizes', 'Adjustable Length', 'Strong Support', 'Indoor/Outdoor Use'],
      specifications: {
        material: 'Premium Jute Rope',
        sizes: 'Small: 60cm, Medium: 80cm, Large: 100cm',
        weight: '450g total',
        capacity: 'Up to 5kg per hanger',
        care: 'Spot clean only',
        installation: 'Ceiling hook required (not included)'
      }
    },
    {
      id: 3,
      title: 'Macrame Dream Catcher - Feathered',
      price: 899,
      originalPrice: 1299,
      discount: 31,
      rating: 4.3,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop&auto=format&q=80',
      images: [
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop&auto=format&q=80&sepia=30',
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=500&fit=crop&auto=format&q=80'
      ],
      category: 'Home Decor',
      brand: 'DreamWeaver',
      description: 'Traditional macrame dream catcher with natural feathers and beads. Brings positive energy to your space.',
      features: ['Natural Feathers', 'Wooden Beads', 'Traditional Design', 'Handmade'],
      specifications: {
        material: 'Cotton Cord, Natural Feathers, Wood Beads',
        size: '25cm diameter',
        weight: '150g',
        color: 'Natural with White Feathers',
        care: 'Dust gently with soft brush',
        installation: 'Wall hook included'
      }
    },
    {
      id: 4,
      title: 'Samsung Galaxy S24 Ultra',
      price: 124999,
      originalPrice: 134999,
      discount: 7,
      rating: 4.6,
      reviews: 1250,
      image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop',
      category: 'Electronics',
      brand: 'Samsung',
      description: 'Latest Samsung Galaxy S24 Ultra with advanced camera system and S Pen functionality.',
      features: ['200MP Camera', 'S Pen Included', '12GB RAM', '5000mAh Battery']
    },
    {
      id: 5,
      title: 'Macrame Table Runner - Boho Style',
      price: 1599,
      originalPrice: 2199,
      discount: 27,
      rating: 4.4,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&auto=format&q=80',
      images: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&auto=format&q=80&brightness=15',
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=500&fit=crop&auto=format&q=80'
      ],
      category: 'Home Decor',
      brand: 'TableCraft',
      description: 'Elegant macrame table runner that adds bohemian charm to your dining table. Perfect for special occasions.',
      features: ['Elegant Design', 'Machine Washable', 'Non-Slip Base', 'Versatile Use'],
      specifications: {
        material: '100% Cotton with Linen Blend',
        size: '180cm x 35cm',
        weight: '300g',
        color: 'Natural Beige',
        care: 'Machine wash cold, lay flat to dry',
        installation: 'Ready to use, no assembly required'
      }
    },
    {
      id: 6,
      title: 'Macrame Curtain Tiebacks - Pair',
      price: 799,
      originalPrice: 1099,
      discount: 27,
      rating: 4.2,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80&contrast=15',
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=500&fit=crop&auto=format&q=80'
      ],
      category: 'Home Decor',
      brand: 'WindowStyle',
      description: 'Pair of macrame curtain tiebacks that add a bohemian touch to your window treatments.',
      features: ['Set of 2', 'Adjustable Length', 'Easy Installation', 'Decorative'],
      specifications: {
        material: 'Braided Cotton Cord',
        length: 'Adjustable 30-50cm',
        weight: '100g per pair',
        color: 'Natural White',
        care: 'Hand wash gently, air dry',
        installation: 'Wall hooks included'
      }
    },
    {
      id: 7,
      title: 'MacBook Air M3',
      price: 114900,
      originalPrice: 119900,
      discount: 4,
      rating: 4.8,
      reviews: 892,
      image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop',
      category: 'Electronics',
      brand: 'Apple',
      description: 'New MacBook Air with M3 chip, featuring incredible performance and all-day battery life.',
      features: ['M3 Chip', '13.6" Display', '18hr Battery', 'Fanless Design']
    },
    {
      id: 8,
      title: 'Macrame Hanging Shelf - 3 Tier',
      price: 2299,
      originalPrice: 2999,
      discount: 23,
      rating: 4.6,
      reviews: 143,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80&warmth=20'
      ],
      category: 'Furniture',
      brand: 'ShelfCraft',
      description: '3-tier macrame hanging shelf perfect for displaying plants, books, or decorative items.',
      features: ['3 Wooden Shelves', 'Strong Rope Support', 'Space Saving', 'Rustic Design'],
      specifications: {
        material: 'Pine Wood Shelves with Jute Rope',
        size: 'Each shelf: 40cm x 15cm, Total height: 120cm',
        weight: '2.5kg',
        capacity: '5kg per shelf',
        care: 'Wipe shelves with damp cloth, rope spot clean only',
        installation: 'Ceiling mount hardware included'
      }
    },
    {
      id: 9,
      title: 'Macrame Keychain Set - Boho Collection',
      price: 399,
      originalPrice: 599,
      discount: 33,
      rating: 4.1,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80&hue=30'
      ],
      category: 'Accessories',
      brand: 'KeyBoho',
      description: 'Set of 5 mini macrame keychains with different patterns. Perfect as gifts or personal accessories.',
      features: ['Set of 5 Designs', 'Compact Size', 'Durable', 'Gift Ready'],
      specifications: {
        material: 'Cotton Cord with Metal Rings',
        size: '8cm x 3cm each',
        weight: '50g total',
        colors: 'Natural, Cream, Light Brown',
        care: 'Spot clean with damp cloth',
        installation: 'Ready to use'
      }
    },
    {
      id: 10,
      title: 'Macrame Wedding Backdrop - Large',
      price: 8999,
      originalPrice: 11999,
      discount: 25,
      rating: 4.8,
      reviews: 45,
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=500&fit=crop&auto=format&q=80',
      images: [
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=500&fit=crop&auto=format&q=80&brightness=10',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&auto=format&q=80'
      ],
      category: 'Wedding Decor',
      brand: 'WeddingCraft',
      description: 'Stunning large macrame backdrop perfect for weddings, photo shoots, and special events.',
      features: ['Extra Large Size', 'Professional Quality', 'Easy Setup', 'Reusable'],
      specifications: {
        material: 'Premium Cotton Cord with Wooden Frame',
        size: '300cm x 200cm',
        weight: '15kg',
        setup: 'Modular frame system',
        care: 'Professional cleaning recommended',
        installation: 'Assembly instructions included'
      }
    },
    {
      id: 11,
      title: 'Sony WH-1000XM5 Headphones',
      price: 29990,
      originalPrice: 34990,
      discount: 14,
      rating: 4.7,
      reviews: 567,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      category: 'Electronics',
      brand: 'Sony',
      description: 'Industry-leading noise canceling headphones with exceptional sound quality.',
      features: ['Noise Canceling', '30hr Battery', 'Quick Charge', 'Touch Controls']
    },
    {
      id: 12,
      title: 'Macrame Baby Mobile - Clouds & Stars',
      price: 1799,
      originalPrice: 2399,
      discount: 25,
      rating: 4.5,
      reviews: 76,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80&brightness=15',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&auto=format&q=80'
      ],
      category: 'Baby & Kids',
      brand: 'BabyBoho',
      description: 'Adorable macrame baby mobile with clouds and stars. Safe and soothing for nursery decoration.',
      features: ['Baby Safe Materials', 'Gentle Movement', 'Neutral Colors', 'Easy Installation'],
      specifications: {
        material: 'Organic Cotton Cord, Felt Decorations',
        size: '50cm diameter mobile',
        weight: '400g',
        colors: 'White, Cream, Light Gray',
        care: 'Spot clean only, keep dry',
        installation: 'Ceiling mount bracket included'
      }
    },
    // Additional Home Decor Products
    {
      id: 13,
      title: 'Macrame Mirror Frame - Round',
      price: 1899,
      originalPrice: 2599,
      discount: 27,
      rating: 4.6,
      reviews: 112,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop&auto=format&q=80',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80&contrast=20',
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=500&fit=crop&auto=format&q=80'
      ],
      category: 'Home Decor',
      brand: 'ReflectCraft',
      description: 'Beautiful round mirror with intricate macrame frame. Perfect statement piece for any room.',
      features: ['Round Mirror', 'Intricate Knotwork', 'Wall Mount', 'Boho Style'],
      specifications: {
        material: 'Cotton Cord with Glass Mirror',
        size: '60cm diameter',
        weight: '1.2kg',
        mirror: '30cm diameter',
        care: 'Dust frame gently, clean mirror with glass cleaner',
        installation: 'Wall mounting hardware included'
      }
    },
    {
      id: 14,
      title: 'Macrame Wall Shelf with Hooks',
      price: 1299,
      originalPrice: 1799,
      discount: 28,
      rating: 4.3,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Home Decor',
      brand: 'WallCraft',
      description: 'Functional macrame wall shelf with decorative hooks for keys and small items.',
      features: ['Wall Shelf', '3 Hooks', 'Storage Solution', 'Decorative'],
      specifications: {
        material: 'Pine Wood Shelf with Cotton Rope',
        size: '50cm x 15cm shelf',
        weight: '800g',
        capacity: '3kg shelf load',
        care: 'Wipe shelf clean, spot clean rope',
        installation: 'Wall screws included'
      }
    },
    {
      id: 15,
      title: 'Macrame Lampshade - Pendant',
      price: 2199,
      originalPrice: 2899,
      discount: 24,
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Home Decor',
      brand: 'LightWeave',
      description: 'Stunning macrame pendant lampshade that creates beautiful shadow patterns.',
      features: ['Pendant Style', 'Shadow Patterns', 'E27 Fitting', 'Handwoven'],
      specifications: {
        material: 'Natural Jute Cord',
        size: '40cm diameter x 35cm height',
        weight: '600g',
        fitting: 'Standard E27 bulb socket',
        care: 'Dust regularly with soft brush',
        installation: 'Ceiling hook and cord included'
      }
    },
    // Additional Garden & Plants Products
    {
      id: 16,
      title: 'Macrame Hanging Planter - Large',
      price: 1599,
      originalPrice: 2199,
      discount: 27,
      rating: 4.5,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Garden & Plants',
      brand: 'PlantHang',
      description: 'Large macrame hanging planter perfect for bigger plants and trailing varieties.',
      features: ['Large Size', 'Strong Support', 'Adjustable Height', 'Indoor/Outdoor'],
      specifications: {
        material: 'Weather-resistant Polypropylene Cord',
        size: '120cm total length',
        weight: '400g',
        capacity: 'Pots up to 25cm diameter',
        care: 'Machine washable, air dry',
        installation: 'Ceiling hook required'
      }
    },
    {
      id: 17,
      title: 'Macrame Garden Trellis',
      price: 1899,
      originalPrice: 2499,
      discount: 24,
      rating: 4.4,
      reviews: 87,
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Garden & Plants',
      brand: 'GardenWeave',
      description: 'Decorative macrame trellis for climbing plants and garden decoration.',
      features: ['Climbing Support', 'Decorative Pattern', 'Weather Resistant', 'Easy Install'],
      specifications: {
        material: 'UV-resistant Synthetic Cord',
        size: '150cm x 60cm',
        weight: '1.1kg',
        support: 'Up to 10kg plant weight',
        care: 'Rinse with water, air dry',
        installation: 'Ground stakes included'
      }
    },
    {
      id: 18,
      title: 'Macrame Planter Stand - Tiered',
      price: 2799,
      originalPrice: 3599,
      discount: 22,
      rating: 4.6,
      reviews: 134,
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Garden & Plants',
      brand: 'TierGarden',
      description: '3-tiered macrame plant stand for creating beautiful plant displays.',
      features: ['3 Tiers', 'Space Efficient', 'Stable Base', 'Multiple Plants'],
      specifications: {
        material: 'Cotton Cord with Metal Frame',
        size: '80cm height x 60cm width',
        weight: '3.2kg',
        capacity: '3 plants up to 20cm pots',
        care: 'Wipe frame, spot clean cord',
        installation: 'No assembly required'
      }
    },
    // Additional Furniture Products
    {
      id: 19,
      title: 'Macrame Swing Chair',
      price: 8999,
      originalPrice: 11999,
      discount: 25,
      rating: 4.8,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Furniture',
      brand: 'SwingCraft',
      description: 'Comfortable macrame swing chair perfect for indoor or covered outdoor use.',
      features: ['Comfortable Seating', 'Strong Support', 'Boho Style', 'Cushion Included'],
      specifications: {
        material: 'Premium Cotton Cord with Steel Ring',
        size: '80cm width x 120cm height',
        weight: '5kg',
        capacity: 'Up to 120kg weight limit',
        care: 'Spot clean, remove cushion for washing',
        installation: 'Ceiling mount hardware included'
      }
    },
    {
      id: 20,
      title: 'Macrame Room Divider Screen',
      price: 6999,
      originalPrice: 8999,
      discount: 22,
      rating: 4.5,
      reviews: 43,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Furniture',
      brand: 'DivideStyle',
      description: 'Elegant macrame room divider that adds privacy while maintaining an open feel.',
      features: ['Room Division', 'Portable', 'Elegant Design', 'Space Definition'],
      specifications: {
        material: 'Cotton Cord with Wooden Frame',
        size: '180cm height x 120cm width',
        weight: '8kg',
        panels: '3 foldable panels',
        care: 'Dust regularly, spot clean as needed',
        installation: 'Freestanding, no installation required'
      }
    },
    {
      id: 21,
      title: 'Macrame Ottoman Cover',
      price: 1499,
      originalPrice: 1999,
      discount: 25,
      rating: 4.2,
      reviews: 78,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Furniture',
      brand: 'SeatStyle',
      description: 'Removable macrame cover that transforms any ottoman into a boho statement piece.',
      features: ['Universal Fit', 'Removable', 'Machine Washable', 'Elastic Bottom'],
      specifications: {
        material: '100% Cotton Macrame with Elastic',
        size: 'Fits ottomans 40-50cm diameter',
        weight: '300g',
        fit: 'Stretchy elastic bottom',
        care: 'Machine wash cold, air dry',
        installation: 'Simply slip over existing ottoman'
      }
    },
    // Additional Wedding Decor Products
    {
      id: 22,
      title: 'Macrame Wedding Arch Decor',
      price: 5999,
      originalPrice: 7999,
      discount: 25,
      rating: 4.9,
      reviews: 34,
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Wedding Decor',
      brand: 'ArchCraft',
      description: 'Beautiful macrame arch decoration perfect for wedding ceremonies and photo shoots.',
      features: ['Arch Decoration', 'Photo Backdrop', 'Easy Setup', 'Reusable'],
      specifications: {
        material: 'Premium Cotton Cord',
        size: '200cm width x 180cm height',
        weight: '3.5kg',
        setup: 'Attaches to existing arch frame',
        care: 'Professional cleaning recommended',
        installation: 'Ties and clips included'
      }
    },
    {
      id: 23,
      title: 'Macrame Table Centerpiece Set',
      price: 2999,
      originalPrice: 3999,
      discount: 25,
      rating: 4.6,
      reviews: 56,
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Wedding Decor',
      brand: 'CenterCraft',
      description: 'Set of 6 macrame table centerpieces perfect for wedding receptions and events.',
      features: ['Set of 6', 'Table Centerpieces', 'Candle Holders', 'Event Ready'],
      specifications: {
        material: 'Cotton Cord with Glass Holders',
        size: '25cm height each',
        weight: '200g each',
        includes: '6 centerpieces with glass candle holders',
        care: 'Spot clean cord, wash glass separately',
        installation: 'Ready to use, no assembly'
      }
    },
    {
      id: 24,
      title: 'Macrame Aisle Runner Decor',
      price: 3999,
      originalPrice: 5299,
      discount: 25,
      rating: 4.7,
      reviews: 28,
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Wedding Decor',
      brand: 'AisleCraft',
      description: 'Elegant macrame aisle runner decoration that creates a beautiful ceremony walkway.',
      features: ['Aisle Decoration', 'Long Runner', 'Elegant Pattern', 'Photo Perfect'],
      specifications: {
        material: 'Natural Cotton Cord',
        size: '10 meters long x 50cm wide',
        weight: '2.8kg',
        pattern: 'Intricate geometric design',
        care: 'Professional cleaning recommended',
        installation: 'Ground stakes included'
      }
    },
    // Additional Baby & Kids Products
    {
      id: 25,
      title: 'Macrame Baby Swing - Indoor',
      price: 3999,
      originalPrice: 5299,
      discount: 25,
      rating: 4.8,
      reviews: 92,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Baby & Kids',
      brand: 'BabySwing',
      description: 'Safe and comfortable macrame baby swing for indoor use. Perfect for soothing babies.',
      features: ['Baby Safe', 'Comfortable', 'Soothing Motion', 'Safety Tested'],
      specifications: {
        material: 'Organic Cotton Cord with Safety Harness',
        size: '40cm seat width',
        weight: '1.5kg',
        capacity: 'Up to 15kg (0-18 months)',
        care: 'Machine wash harness, spot clean cord',
        installation: 'Ceiling mount with safety hardware'
      }
    },
    {
      id: 26,
      title: 'Macrame Toy Storage Basket',
      price: 1799,
      originalPrice: 2399,
      discount: 25,
      rating: 4.4,
      reviews: 118,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Baby & Kids',
      brand: 'ToyBasket',
      description: 'Large macrame storage basket perfect for organizing toys and nursery items.',
      features: ['Large Capacity', 'Soft Sides', 'Handles', 'Nursery Decor'],
      specifications: {
        material: 'Cotton Rope with Reinforced Base',
        size: '50cm diameter x 40cm height',
        weight: '800g',
        capacity: 'Large toy storage',
        care: 'Machine wash cold, reshape while damp',
        installation: 'No installation required'
      }
    },
    {
      id: 27,
      title: 'Macrame Growth Chart',
      price: 1299,
      originalPrice: 1699,
      discount: 24,
      rating: 4.5,
      reviews: 73,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Baby & Kids',
      brand: 'GrowChart',
      description: 'Adorable macrame growth chart to track your child\'s height in style.',
      features: ['Height Tracking', 'Decorative', 'Durable', 'Easy Reading'],
      specifications: {
        material: 'Cotton Cord with Wooden Ruler',
        size: '150cm height x 20cm width',
        weight: '400g',
        measurements: 'Marked in cm and inches',
        care: 'Dust gently, spot clean if needed',
        installation: 'Wall mounting hardware included'
      }
    },
    // Additional Accessories Products
    {
      id: 28,
      title: 'Macrame Handbag - Boho Tote',
      price: 2499,
      originalPrice: 3299,
      discount: 24,
      rating: 4.6,
      reviews: 145,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Accessories',
      brand: 'BohoBag',
      description: 'Stylish macrame tote bag perfect for beach trips, shopping, or everyday use.',
      features: ['Large Capacity', 'Comfortable Handles', 'Lined Interior', 'Boho Style'],
      specifications: {
        material: 'Cotton Cord with Canvas Lining',
        size: '40cm x 35cm x 15cm',
        weight: '600g',
        capacity: 'Large tote size',
        care: 'Spot clean exterior, hand wash lining',
        installation: 'Ready to use'
      }
    },
    {
      id: 29,
      title: 'Macrame Jewelry Set - Earrings & Necklace',
      price: 899,
      originalPrice: 1199,
      discount: 25,
      rating: 4.3,
      reviews: 167,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Accessories',
      brand: 'MacJewel',
      description: 'Elegant macrame jewelry set with matching earrings and necklace.',
      features: ['Matching Set', 'Lightweight', 'Hypoallergenic', 'Handcrafted'],
      specifications: {
        material: 'Cotton Thread with Stainless Steel Findings',
        size: 'Necklace: 45cm, Earrings: 6cm drop',
        weight: '25g total',
        color: 'Natural cream with gold accents',
        care: 'Keep dry, store in jewelry box',
        installation: 'Ready to wear'
      }
    },
    {
      id: 30,
      title: 'Macrame Phone Case - Universal',
      price: 699,
      originalPrice: 999,
      discount: 30,
      rating: 4.1,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop&auto=format&q=80',
      category: 'Accessories',
      brand: 'PhoneCraft',
      description: 'Unique macrame phone case with adjustable strap for hands-free carrying.',
      features: ['Universal Fit', 'Adjustable Strap', 'Crossbody Style', 'Phone Protection'],
      specifications: {
        material: 'Cotton Cord with Soft Lining',
        size: 'Fits phones up to 16cm x 8cm',
        weight: '100g',
        strap: 'Adjustable 60-120cm',
        care: 'Spot clean only',
        installation: 'Ready to use'
      }
    }
  ];

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  return (
    <Router>
      <div className="App">
        <Header cartItems={cartItems} />
        <main>
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  products={products} 
                  addToCart={addToCart} 
                />
              } 
            />
            <Route 
              path="/products" 
              element={
                <Products 
                  products={products} 
                  addToCart={addToCart} 
                />
              } 
            />
            <Route 
              path="/product/:id" 
              element={
                <ProductDetail 
                  products={products} 
                  addToCart={addToCart} 
                />
              } 
            />
            <Route 
              path="/cart" 
              element={
                <Cart 
                  cartItems={cartItems}
                  updateQuantity={updateQuantity}
                  removeFromCart={removeFromCart}
                />
              } 
            />
            <Route 
              path="/orders" 
              element={<Orders />} 
            />
            <Route 
              path="/checkout" 
              element={
                <Checkout 
                  cartItems={cartItems}
                  updateQuantity={updateQuantity}
                  removeFromCart={removeFromCart}
                />
              } 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
