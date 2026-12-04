import { WishlistProvider } from './context/WishlistContext';
import Wishlist from './pages/Wishlist';
import { Routes, Route } from 'react-router-dom';
import ManageProducts from './pages/ManageProducts';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './components/AdminRoute';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import ManageOrders from './pages/ManageOrders';
import ManageCustomers from './pages/ManageCustomers';
import AdminLayout from './components/AdminLayout';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import CategoryProducts from './pages/CategoryProducts';
import Categories from './pages/Categories';
import Deals from './pages/Deals';
import AboutUs from './pages/AboutUs';
import MyAccount from './pages/MyAccount';
import MyOrders from './pages/MyOrders';

function App() {
return (
  <WishlistProvider>
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

 <Route element={<ProtectedRoute />}>
  <Route path="/" element={<Home />} />
  <Route path="/categories" element={<Categories />} />
  <Route path="/category/:categoryName" element={<CategoryProducts />} />
  <Route path="/product/:id" element={<ProductDetails />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/checkout" element={<Checkout />} />
  <Route path="/deals" element={<Deals />} />
  <Route path="/about" element={<AboutUs />} />
  <Route path="/account" element={<MyAccount />} />
  <Route path="/my-orders" element={<MyOrders />} />
  <Route path="/wishlist" element={<Wishlist />} />

</Route>



      {/* Admin-only routes */}
      <Route element={<AdminRoute />}>
<Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products/add" element={<AddProduct />} />
        <Route path="/admin/products" element={<ManageProducts />} />
        <Route path="/admin/products/edit/:id" element={<EditProduct />} />
        <Route path="/admin/orders" element={<ManageOrders />} />
        <Route path="/admin/customers" element={<ManageCustomers />} />
        
    </Route>
      </Route>
       </Routes>
  </WishlistProvider>
  );
}

export default App;
