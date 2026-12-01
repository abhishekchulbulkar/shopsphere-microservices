
import { Navigate, Outlet } from 'react-router-dom';

function AdminRoute() {

  const token =
    localStorage.getItem('token') ||
    sessionStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const payload = JSON.parse(
      atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))
    );

    if (payload.role !== 'ADMIN') {
      return <Navigate to="/" replace />;
    }

    return <Outlet />;

  } catch (error) {
    return <Navigate to="/login" replace />;
  }
}

export default AdminRoute;
