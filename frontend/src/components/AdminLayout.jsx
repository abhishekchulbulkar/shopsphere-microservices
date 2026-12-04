
import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation
} from 'react-router-dom';
import { useEffect } from 'react';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  LogOut,
  House
} from 'lucide-react';

function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    navigate('/login', { replace: true });
  };

  const location = useLocation();

useEffect(() => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'instant'
  });
}, [location.pathname]);

  const getNavClass = ({ isActive }) =>
    isActive ? 'active' : '';

  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">

      <h3>ShopSphere</h3>

        <nav className="admin-navigation">

          <NavLink to="/" end className={getNavClass}>
            <House size={19} />
            Home
          </NavLink>

          <NavLink to="/admin" end className={getNavClass}>
            <LayoutDashboard size={19} />
            Dashboard
          </NavLink>

          <NavLink to="/admin/products" className={getNavClass}>
            <Package size={19} />
            Products
          </NavLink>

          <NavLink to="/admin/orders" className={getNavClass}>
            <ShoppingBag size={19} />
            Orders
          </NavLink>

          <NavLink to="/admin/customers" className={getNavClass}>
            <Users size={19} />
            Customers
          </NavLink>

        </nav>

        <button
          type="button"
          className="admin-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      <Outlet />

    </div>
  );
}

export default AdminLayout;
