
import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../services/api';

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

        <section className="admin-overview">

          <div className="admin-card">
            <Package size={25} />
            <h3>Products</h3>
            <p>Manage your store products</p>
          </div>

          <div className="admin-card">
            <ShoppingBag size={25} />
            <h3>Orders</h3>
            <p>Manage customer orders</p>
          </div>

          <div className="admin-card">
            <Users size={25} />
            <h3>Customers</h3>
            <p>Customer management</p>
          </div>

        </section>

      </main>

    </div>
  );
}

export default AdminDashboard;
