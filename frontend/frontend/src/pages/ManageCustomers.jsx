
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function ManageCustomers() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get('/auth/customers');
        setCustomers(response.data);
      } catch (err) {
        console.error('Failed to fetch customers:', err);
        setError(
          err.response?.data?.message ||
          'Unable to load customers. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  const filteredCustomers = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return customers.filter((customer) => {
      const matchesSearch =
        customer.fullName?.toLowerCase().includes(keyword) ||
        customer.username?.toLowerCase().includes(keyword) ||
        customer.email?.toLowerCase().includes(keyword);

      const matchesRole =
        roleFilter === 'ALL' || customer.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [customers, search, roleFilter]);

  const userCount = customers.filter(
    (customer) => customer.role === 'USER'
  ).length;

  const adminCount = customers.filter(
    (customer) => customer.role === 'ADMIN'
  ).length;

  return (
  <div className="admin-main manage-customers-page">

      

      <div className="customers-content">

        <header className="customers-header">
          <h1>Manage Customers</h1>
          <p>View and manage registered ShopSphere accounts.</p>
        </header>

        <section className="customers-summary-grid">

          <div className="customer-summary-card">
            <span>Total Customers</span>
            <h2>{customers.length}</h2>
          </div>

          <div className="customer-summary-card">
            <span>Regular Users</span>
            <h2>{userCount}</h2>
          </div>

          <div className="customer-summary-card">
            <span>Administrators</span>
            <h2>{adminCount}</h2>
          </div>

        </section>

        <section className="customers-content-card">

          <div className="customers-toolbar">

            <input
              className="customers-search"
              type="text"
              placeholder="Search name, username or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="customers-role-filter"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="ALL">All Roles</option>
              <option value="USER">Users</option>
              <option value="ADMIN">Administrators</option>
            </select>

          </div>

          {loading ? (
            <p className="customers-message">Loading customers...</p>
          ) : error ? (
            <p className="customers-error">{error}</p>
          ) : filteredCustomers.length === 0 ? (
            <p className="customers-message">No customers found.</p>
          ) : (
            <div className="customers-table-wrapper">

              <table className="customers-table">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td>#{customer.id}</td>
                      <td>{customer.fullName}</td>
                      <td>{customer.username}</td>
                      <td>{customer.email}</td>
                      <td>
                        <span className={`customer-role ${
                          customer.role === 'ADMIN'
                            ? 'customer-role-admin'
                            : 'customer-role-user'
                        }`}>
                          {customer.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>

            </div>
          )}

          {!loading && !error && (
            <p className="customer-results-count">
              Showing {filteredCustomers.length} of {customers.length} customers
            </p>
          )}

        </section>

      </div>
    </div>
  );
}

export default ManageCustomers;
