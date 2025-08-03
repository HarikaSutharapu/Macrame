import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Truck, CheckCircle, Clock, XCircle, Eye, Download } from 'lucide-react';
import './Orders.css';

const Orders = () => {
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Mock orders data
  const mockOrders = [
    {
      id: 'ORD-2024-001',
      date: '2024-01-28',
      status: 'delivered',
      total: 4398,
      items: [
        {
          id: 1,
          title: 'Boho Macrame Wall Hanging - Large',
          price: 2499,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop'
        },
        {
          id: 2,
          title: 'Macrame Plant Hanger - Set of 3',
          price: 1899,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=100&h=100&fit=crop'
        }
      ],
      deliveryAddress: 'John Doe, 123 Main Street, Bangalore, Karnataka - 560001',
      trackingNumber: 'TRK123456789',
      deliveredDate: '2024-02-02'
    },
    {
      id: 'ORD-2024-002',
      date: '2024-01-30',
      status: 'shipped',
      total: 2299,
      items: [
        {
          id: 8,
          title: 'Macrame Hanging Shelf - 3 Tier',
          price: 2299,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop'
        }
      ],
      deliveryAddress: 'Jane Smith, 456 Oak Avenue, Mumbai, Maharashtra - 400001',
      trackingNumber: 'TRK987654321',
      estimatedDelivery: '2024-02-05'
    },
    {
      id: 'ORD-2024-003',
      date: '2024-02-01',
      status: 'processing',
      total: 1698,
      items: [
        {
          id: 5,
          title: 'Macrame Table Runner - Boho Style',
          price: 1599,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop'
        },
        {
          id: 9,
          title: 'Macrame Keychain Set - Boho Collection',
          price: 399,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop'
        }
      ],
      deliveryAddress: 'Mike Johnson, 789 Pine Road, Delhi, Delhi - 110001',
      estimatedDelivery: '2024-02-08'
    },
    {
      id: 'ORD-2024-004',
      date: '2024-02-02',
      status: 'cancelled',
      total: 8999,
      items: [
        {
          id: 10,
          title: 'Macrame Wedding Backdrop - Large',
          price: 8999,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop'
        }
      ],
      deliveryAddress: 'Sarah Wilson, 321 Cedar Lane, Chennai, Tamil Nadu - 600001',
      cancelReason: 'Customer requested cancellation'
    }
  ];

  const statusOptions = ['All', 'processing', 'shipped', 'delivered', 'cancelled'];

  const filteredOrders = selectedStatus === 'All' 
    ? mockOrders 
    : mockOrders.filter(order => order.status === selectedStatus);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing':
        return <Clock size={16} className="status-icon processing" />;
      case 'shipped':
        return <Truck size={16} className="status-icon shipped" />;
      case 'delivered':
        return <CheckCircle size={16} className="status-icon delivered" />;
      case 'cancelled':
        return <XCircle size={16} className="status-icon cancelled" />;
      default:
        return <Package size={16} className="status-icon" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'processing':
        return 'Order Processing';
      case 'shipped':
        return 'Shipped';
      case 'delivered':
        return 'Delivered';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  return (
    <div className="orders-page">
      <div className="container">
        {/* Page Header */}
        <div className="orders-header">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>My Orders</span>
          </div>
          <h1>My Orders</h1>
          <p>Track and manage your order history</p>
        </div>

        {/* Status Filter */}
        <div className="status-filter">
          {statusOptions.map(status => (
            <button
              key={status}
              className={`status-btn ${selectedStatus === status ? 'active' : ''}`}
              onClick={() => setSelectedStatus(status)}
            >
              {status === 'All' ? 'All Orders' : getStatusText(status)}
              <span className="count">
                ({status === 'All' ? mockOrders.length : mockOrders.filter(o => o.status === status).length})
              </span>
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="orders-list">
          {filteredOrders.length === 0 ? (
            <div className="no-orders">
              <Package size={64} className="no-orders-icon" />
              <h3>No orders found</h3>
              <p>You haven't placed any orders yet.</p>
              <Link to="/products" className="shop-now-btn">
                Start Shopping
              </Link>
            </div>
          ) : (
            filteredOrders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <h3>Order #{order.id}</h3>
                    <p>Placed on {formatDate(order.date)}</p>
                  </div>
                  <div className="order-status">
                    {getStatusIcon(order.status)}
                    <span className={`status-text ${order.status}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                </div>

                <div className="order-items">
                  {order.items.map(item => (
                    <div key={item.id} className="order-item">
                      <img src={item.image} alt={item.title} className="item-image" />
                      <div className="item-details">
                        <Link to={`/product/${item.id}`} className="item-title">
                          {item.title}
                        </Link>
                        <div className="item-meta">
                          <span>Qty: {item.quantity}</span>
                          <span>{formatPrice(item.price)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-summary">
                  <div className="delivery-address">
                    <strong>Delivery Address:</strong>
                    <p>{order.deliveryAddress}</p>
                  </div>
                  
                  <div className="order-total">
                    <strong>Total: {formatPrice(order.total)}</strong>
                  </div>
                </div>

                <div className="order-actions">
                  <div className="order-details">
                    {order.status === 'shipped' && (
                      <p><strong>Tracking:</strong> {order.trackingNumber}</p>
                    )}
                    {order.status === 'delivered' && (
                      <p><strong>Delivered on:</strong> {formatDate(order.deliveredDate)}</p>
                    )}
                    {order.status === 'cancelled' && (
                      <p><strong>Reason:</strong> {order.cancelReason}</p>
                    )}
                    {(order.status === 'processing' || order.status === 'shipped') && order.estimatedDelivery && (
                      <p><strong>Expected by:</strong> {formatDate(order.estimatedDelivery)}</p>
                    )}
                  </div>

                  <div className="action-buttons">
                    <button className="action-btn">
                      <Eye size={16} />
                      View Details
                    </button>
                    {order.status === 'shipped' && (
                      <button className="action-btn">
                        <Truck size={16} />
                        Track Order
                      </button>
                    )}
                    {order.status === 'delivered' && (
                      <button className="action-btn">
                        <Download size={16} />
                        Download Invoice
                      </button>
                    )}
                    {order.status === 'processing' && (
                      <button className="action-btn cancel">
                        <XCircle size={16} />
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
