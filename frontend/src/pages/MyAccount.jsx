
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Mail, ShieldCheck, Package,
  Heart, LogOut, ChevronRight
} from 'lucide-react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function MyAccount() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const token =
        localStorage.getItem('token') ||
        sessionStorage.getItem('token');

      if (!token) {
        navigate('/login');
        return;
      }

      const payload = JSON.parse(atob(token.split('.')[1]));

      setUser({
        name: payload.name || payload.username ||
              payload.sub || 'Customer',
        email: payload.email || 'Not available',
        role: payload.role || payload.roles?.[0] || 'USER'
      });

    } catch (error) {
      console.error('Unable to read user details:', error);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');

    window.dispatchEvent(new Event('shopsphere-auth-changed'));

    navigate('/login');
  };

  const accountLinks = [
    {
      title: 'My Orders',
      description: 'Track and manage your purchases',
      icon: Package,
      action: () => navigate('/my-orders')
    },
    {
      title: 'My Wishlist',
      description: 'View your saved favourite products',
      icon: Heart,
      action: () => navigate('/wishlist')
    }
  ];

  return (
    <>
      <Navbar />

      <main className="my-account-page">
        <div className="container">

          <div className="account-page-header">
            <span className="account-eyebrow">SHOPSPHERE CUSTOMER AREA</span>
            <h1>My Account</h1>
            <p>Manage your profile and shopping activities.</p>
          </div>

          <div className="row g-4">

            {/* Profile Section */}
            <div className="col-lg-5">
              <div className="account-profile-card">

                <div className="account-avatar">
                  <User size={48} />
                </div>

                <h3>{user?.name || 'Loading...'}</h3>

                <span className="account-role">
                  {user?.role || 'CUSTOMER'}
                </span>

                <div className="account-profile-divider"></div>

                <div className="account-info">
                  <Mail size={19} />
                  <div>
                    <small>Email Address</small>
                    <p>{user?.email || 'Not available'}</p>
                  </div>
                </div>

                <div className="account-info">
                  <ShieldCheck size={19} />
                  <div>
                    <small>Account Role</small>
                    <p>{user?.role || 'USER'}</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Account Navigation */}
            <div className="col-lg-7">
              <div className="account-options-card">

                <h3>Account Settings</h3>
                <p className="account-options-subtitle">
                  Manage your shopping activities.
                </p>

                {accountLinks.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={index}
                      className="account-option"
                      onClick={item.action}
                    >
                      <div className="account-option-icon">
                        <Icon size={24} />
                      </div>

                      <div className="account-option-text">
                        <h5>{item.title}</h5>
                        <p>{item.description}</p>
                      </div>

                      <ChevronRight size={21} />
                    </button>
                  );
                })}

                <button
                  className="account-logout-btn"
                  onClick={handleLogout}
                >
                  <LogOut size={20} />
                  Logout
                </button>

              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default MyAccount;
