
import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../services/api';
import { IndianRupee } from 'lucide-react';

import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
 // LogOut,
  //House
} from 'lucide-react';

function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [analytics, setAnalytics] = useState({
  totalProducts: 0,
  totalOrders: 0,
  totalCustomers: 0,
  totalRevenue: 0,
  orderStatuses: {},
  recentOrders: []
});

const [loading, setLoading] = useState(true);
const [error, setError] = useState('');
/*
  const handleLogout = () => {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    navigate('/login');
  };

  */

  const isActive = (path) => location.pathname === path;


useEffect(() => {
  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError('');

      const [productsResponse, ordersResponse, customersResponse] =
        await Promise.all([
          api.get('/api/products/getall'),
          api.get('/api/order/getall'),
          api.get('/auth/customers')
        ]);

      const products = productsResponse.data;
      const orders = ordersResponse.data;
      const customers = customersResponse.data;

      // Normalize historical status spelling.
      const normalizeStatus = (status) => {
        const value = (status || '').trim().toUpperCase();
        return value === 'CANCLED' ? 'CANCELLED' : value;
      };

      // Calculate order counts.
      const orderStatuses = {};

      orders.forEach((order) => {
        const status = normalizeStatus(order.status);
        orderStatuses[status] = (orderStatuses[status] || 0) + 1;
      });

      // Revenue includes DELIVERED orders only.
      const totalRevenue = orders
        .filter((order) => normalizeStatus(order.status) === 'DELIVERED')
        .reduce(
          (total, order) => total + Number(order.totalPrice || 0),
          0
        );

      // Get five most recent orders.
      const recentOrders = [...orders]
        .sort(
          (a, b) =>
            new Date(b.orderDate) - new Date(a.orderDate)
        )
        .slice(0, 5);

      setAnalytics({
        totalProducts: products.length,
        totalOrders: orders.length,
        totalCustomers: customers.length,
        totalRevenue,
        orderStatuses,
        recentOrders
      });

    } catch (err) {
      console.error('Dashboard analytics error:', err);
      setError('Unable to load dashboard analytics.');
    } finally {
      setLoading(false);
    }
  };

  fetchAnalytics();
}, []);


  return (
   <div className="admin-main">
 
      {/* Sidebar */}
      
      

      

      {/* Main Content */}
      <main className="admin-main">

        <header className="admin-header">
          <div>
            <h2>Admin Dashboard</h2>
            <p>Welcome to ShopSphere administration</p>
          </div>
        </header>

        
<section className="dashboard-analytics">

  {loading ? (
    <p className="analytics-message">Loading dashboard analytics...</p>
  ) : error ? (
    <p className="analytics-error">{error}</p>
  ) : (
    <>
      {/* Overview Cards */}
      <div className="analytics-cards">

        <div className="analytics-card">
          <Package size={25} />
          <div>
            <span>Total Products</span>
            <h2>{analytics.totalProducts}</h2>
          </div>
        </div>

        <div className="analytics-card">
          <ShoppingBag size={25} />
          <div>
            <span>Total Orders</span>
            <h2>{analytics.totalOrders}</h2>
          </div>
        </div>

        <div className="analytics-card">
          <Users size={25} />
          <div>
            <span>Total Customers</span>
            <h2>{analytics.totalCustomers}</h2>
          </div>
        </div>

        <div className="analytics-card">
          <IndianRupee size={25} />
          <div>
            <span>Delivered Revenue</span>
            <h2>
              ₹{analytics.totalRevenue.toLocaleString('en-IN')}
            </h2>
          </div>
        </div>

      </div>

      {/* Order Status Breakdown */}
      <section className="analytics-section">
        <h3>Order Status Overview</h3>

        <div className="analytics-status-grid">
          {Object.entries(analytics.orderStatuses).map(
            ([status, count]) => (
              <div className="analytics-status-card" key={status}>
                <span>{status}</span>
                <strong>{count}</strong>
              </div>
            )
          )}
        </div>
      </section>

      {/* Recent Orders */}
      <section className="analytics-section">
        <h3>Recent Orders</h3>

        {analytics.recentOrders.length === 0 ? (
          <p>No orders available.</p>
        ) : (
          <div className="table-responsive">
            <table className="analytics-recent-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {analytics.recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.username || 'Unknown customer'}</td>
                    <td>
                      ₹{Number(order.totalPrice).toLocaleString('en-IN')}
                    </td>
                    <td>
                      {order.orderDate
                        ? new Date(order.orderDate).toLocaleDateString('en-IN')
                        : 'N/A'}
                    </td>
                    <td>{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )}

</section>


      </main>

    </div>
  );
}

export default AdminDashboard;
