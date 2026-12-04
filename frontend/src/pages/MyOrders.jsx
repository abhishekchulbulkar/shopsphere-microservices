
import { useEffect, useState } from 'react';
import {
  RefreshCw,
  Package,
  CalendarDays,
  ShoppingBag,
  IndianRupee,
  Hash
} from 'lucide-react';

import api from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchMyOrders = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      const response = await api.get('/api/order/getall');
      const orderData = response.data;

      setOrders(orderData);

      const productIds = [
        ...new Set(orderData.map(order => order.productId))
      ];

      const productResults = await Promise.all(
        productIds.map(async id => {
          try {
            const result = await api.get(`/api/products/get/${id}`);
            return [id, result.data];
          } catch (error) {
            console.error(`Failed to fetch product ${id}`, error);
            return [id, null];
          }
        })
      );

      setProducts(Object.fromEntries(productResults));

    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel Order #${orderId}?`
    );

    if (!confirmed) return;

    try {
      await api.put(`/api/order/cancel/${orderId}`);
      alert('Order cancelled successfully!');
      await fetchMyOrders(true);
    } catch (error) {
      console.error('Order cancellation failed:', error);
      alert(
        error.response?.data?.message ||
        'Unable to cancel this order.'
      );
    }
  };

  const formatDate = (date) => {
    if (!date) return 'Not available';

    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusClass = (status) => {
    switch (status?.toUpperCase()) {
      case 'CREATED': return 'order-status-created';
      case 'CONFIRMED': return 'order-status-confirmed';
      case 'SHIPPED': return 'order-status-shipped';
      case 'DELIVERED': return 'order-status-delivered';
      case 'CANCELLED': return 'order-status-cancelled';
      default: return 'order-status-default';
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="orders-loading">
          <RefreshCw className="orders-spin" size={30} />
          <p>Loading your orders...</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="my-orders-page">
        <div className="container">

          {/* Page Header */}
          <div className="orders-header">
            <div>
              <span className="orders-eyebrow">YOUR SHOPPING ACTIVITY</span>
              <h1>My Orders</h1>
              <p>Track, manage and view your purchases.</p>
            </div>

            <button
              className="orders-refresh-btn"
              onClick={() => fetchMyOrders(true)}
              disabled={refreshing}
            >
              <RefreshCw
                size={17}
                className={refreshing ? 'orders-spin' : ''}
              />
              {refreshing ? 'Refreshing...' : 'Refresh Orders'}
            </button>
          </div>

          {/* Order Summary */}
          <div className="orders-summary">
            <div className="orders-summary-icon">
              <ShoppingBag size={24} />
            </div>
            <div>
              <span>Total Orders</span>
              <h3>{orders.length}</h3>
            </div>
          </div>

          {/* Orders List */}
          {orders.length === 0 ? (
            <div className="orders-empty">
              <Package size={65} />
              <h3>No Orders Yet!</h3>
              <p>Your shopping journey starts here.</p>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map(order => {
                const product = products[order.productId];

                return (
                  <article className="order-card" key={order.id}>

                    {/* Card Header */}
                    <div className="order-card-header">
                      <div>
                        <span className="order-label">ORDER ID</span>
                        <h3>#{order.id}</h3>
                      </div>

                      <span className={`order-status ${getStatusClass(order.status)}`}>
                        {order.status}
                      </span>
                    </div>

                    {/* Product Information */}
                    <div className="order-product-section">
                    <div className="order-product-image">
  {product?.imageUrl ? (
    <img
      src={product.imageUrl}
      alt={product.name || 'Product'}
      onError={(e) => {
        e.currentTarget.style.display = 'none';
      }}
    />
  ) : (
    <Package size={30} />
  )}
</div>
                      <div className="order-product-info">
                        <h4>
                          {product?.name || `Product #${order.productId}`}
                        </h4>
                        <span>
                          Product ID: {order.productId}
                        </span>
                      </div>
                    </div>

                    {/* Order Details */}
                    <div className="order-details-grid">

                      <div className="order-detail">
                        <span><Hash size={14} /> Quantity</span>
                        <strong>{order.quantity}</strong>
                      </div>

                      <div className="order-detail">
                        <span><IndianRupee size={14} /> Total Amount</span>
                        <strong>
                          ₹{Number(order.totalPrice).toLocaleString('en-IN')}
                        </strong>
                      </div>

                      <div className="order-detail">
                        <span><CalendarDays size={14} /> Order Date</span>
                        <strong>{formatDate(order.orderDate)}</strong>
                      </div>

                    </div>

                    {/* Card Footer */}
                    {['CREATED', 'CONFIRMED'].includes(
                      order.status?.toUpperCase()
                    ) && (
                      <div className="order-card-footer">
                        <button
                          className="order-cancel-btn"
                          onClick={() => handleCancelOrder(order.id)}
                        >
                          Cancel Order
                        </button>
                      </div>
                    )}

                  </article>
                );
              })}
            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}

export default MyOrders;
