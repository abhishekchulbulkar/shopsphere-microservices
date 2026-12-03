
import { useEffect, useState } from 'react';

import {
  ShoppingBag,
  Clock,
  CheckCircle,
  Truck,
  PackageCheck,
  Search,
  RefreshCw
} from 'lucide-react';

import api from '../services/api';

function ManageOrders() {

  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState({});
const [updatingId, setUpdatingId] = useState(null);
const [cancellingId, setCancellingId] = useState(null);
const [success, setSuccess] = useState('');
const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/api/order/getall');

      setOrders(response.data);

    } catch (err) {
      console.error('Failed to fetch orders:', err);
      setError('Unable to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };


const getNextStatuses = (status) => {
  switch (normalizedStatus(status)) {
    case 'CREATED':
      return ['CONFIRMED'];

    case 'CONFIRMED':
      return ['SHIPPED'];

    case 'SHIPPED':
      return ['DELIVERED'];

    default:
      return [];
  }
};

const handleStatusUpdate = async (order) => {
  const newStatus = selectedStatuses[order.id];

  if (!newStatus || newStatus === normalizedStatus(order.status)) {
    return;
  }

  try {
    setUpdatingId(order.id);
    setError('');

    const response = await api.put(
      `/api/order/update/${order.id}?status=${encodeURIComponent(newStatus)}`
    );

    setOrders((previous) =>
      previous.map((item) =>
        item.id === order.id ? response.data : item
      )
    );

    setSuccess(`Order #${order.id} updated to ${newStatus}.`);

  } catch (err) {
    console.error('Status update failed:', err);
    setError(
      err.response?.data?.message ||
      'Unable to update order status.'
    );
  } finally {
    setUpdatingId(null);
  }
};

const handleCancelOrder = async (order) => {
  const confirmed = window.confirm(
    `Are you sure you want to cancel Order #${order.id}?`
  );

  if (!confirmed) return;

  try {
    setCancellingId(order.id);
    setError('');

    const response = await api.put(
      `/api/order/cancel/${order.id}`
    );

    setOrders((previous) =>
      previous.map((item) =>
        item.id === order.id ? response.data : item
      )
    );

    setSuccess(`Order #${order.id} cancelled successfully.`);

  } catch (err) {
    console.error('Order cancellation failed:', err);
    setError(
      err.response?.data?.message ||
      'Unable to cancel this order.'
    );
  } finally {
    setCancellingId(null);
  }
};


  useEffect(() => {
    fetchOrders();
  }, []);

  const normalizedStatus = (status) => {
    const value = (status || '').trim().toUpperCase();

    // Display older misspelled records consistently.
    if (value === 'CANCLED') return 'CANCELLED';

    return value;
  };

  const countByStatus = (status) =>
    orders.filter(
      (order) => normalizedStatus(order.status) === status
    ).length;

  const filteredOrders = orders.filter((order) => {

    const searchValue = search.toLowerCase();

    const matchesSearch =
      String(order.id).includes(searchValue) ||
      (order.username || '').toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === 'ALL' ||
      normalizedStatus(order.status) === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const formatDate = (date) => {
    if (!date) return 'N/A';

    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatStatus = (status) => {
    const value = normalizedStatus(status);

    return value || 'UNKNOWN';
  };

  return (
    <div className="admin-main manage-orders-page">

      {/* Header */}
      <div className="manage-orders-header">

        <div>
          <h2>Manage Orders</h2>
          <p>View and manage all customer orders.</p>
        </div>

        <button
          type="button"
          className="refresh-products"
          onClick={fetchOrders}
          disabled={loading}
          title="Refresh orders"
        >
          <RefreshCw size={18} />
        </button>

      </div>

      {/* Summary Cards */}
      <div className="orders-summary-grid">

        <div className="order-summary-card">
          <ShoppingBag size={24} />
          <div>
            <span>Total Orders</span>
            <h3>{orders.length}</h3>
          </div>
        </div>

        <div className="order-summary-card">
          <Clock size={24} />
          <div>
            <span>Created</span>
            <h3>{countByStatus('CREATED')}</h3>
          </div>
        </div>

        <div className="order-summary-card">
          <CheckCircle size={24} />
          <div>
            <span>Confirmed</span>
            <h3>{countByStatus('CONFIRMED')}</h3>
          </div>
        </div>

        <div className="order-summary-card">
          <Truck size={24} />
          <div>
            <span>Shipped</span>
            <h3>{countByStatus('SHIPPED')}</h3>
          </div>
        </div>

        <div className="order-summary-card">
          <PackageCheck size={24} />
          <div>
            <span>Delivered</span>
            <h3>{countByStatus('DELIVERED')}</h3>
          </div>
        </div>

        <div className="order-summary-card">
          <ShoppingBag size={24} />
          <div>
            <span>Cancelled</span>
            <h3>{countByStatus('CANCELLED')}</h3>
          </div>
        </div>

      </div>

      {/* Orders Table */}
      <section className="manage-orders-card">

        <div className="manage-orders-toolbar">

          <h3>All Orders</h3>

          <div className="manage-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search order ID or customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="order-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="CREATED">Created</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="SHIPPED">Shipped</option>
            <option value="DELIVERED">Delivered</option>
            <option value="CANCELLED">Cancelled</option>
          </select>

        </div>

        {loading ? (

          <div className="products-loading">
            Loading orders...
          </div>

        ) : error ? (

          <div className="products-error">
            {error}
            <button onClick={fetchOrders}>Retry</button>
          </div>

        ) : filteredOrders.length === 0 ? (

          <div className="products-empty">
            <ShoppingBag size={35} />
            <h4>No orders found</h4>
            <p>Try changing your search or status filter.</p>
          </div>

        ) : (

          <div className="table-responsive">

            <table className="manage-orders-table">

              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Total Amount</th>
                  <th>Order Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredOrders.map((order) => (

                  <tr key={order.id}>

                    <td>
                      <strong>#{order.id}</strong>
                    </td>

                    <td>
                      {order.username || 'Unknown customer'}
                    </td>

                    <td>
                      Product #{order.productId}
                    </td>

                    <td>
                      {order.quantity}
                    </td>

                    <td className="order-total-price">
                      ₹{Number(order.totalPrice).toLocaleString('en-IN')}
                    </td>

                    <td>
                      {formatDate(order.orderDate)}
                    </td>

                    <td>
                      <span className={`order-status-badge status-${formatStatus(order.status).toLowerCase()}`}>
                        {formatStatus(order.status)}
                      </span>
                    </td>

<td>
  <div className="order-actions">

<button
  type="button"
  className="order-view-button"
  onClick={() => setSelectedOrder(order)}
>
  View
</button>

    {/* Status selection */}
    {getNextStatuses(order.status).length > 0 && (
      <>
        <select
          className="order-action-select"
          value={selectedStatuses[order.id] || ''}
          onChange={(e) =>
            setSelectedStatuses((previous) => ({
              ...previous,
              [order.id]: e.target.value
            }))
          }
          disabled={updatingId === order.id}
        >
          <option value="">Update status</option>

          {getNextStatuses(order.status).map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <button
          type="button"
          className="order-update-button"
          disabled={
            !selectedStatuses[order.id] ||
            updatingId === order.id
          }
          onClick={() => handleStatusUpdate(order)}
        >
          {updatingId === order.id ? 'Updating...' : 'Update'}
        </button>
      </>
    )}

    {/* Cancel order */}
    {['CREATED', 'CONFIRMED'].includes(
      normalizedStatus(order.status)
    ) && (
      <button
        type="button"
        className="order-cancel-button"
        disabled={cancellingId === order.id}
        onClick={() => handleCancelOrder(order)}
      >
        {cancellingId === order.id ? 'Cancelling...' : 'Cancel'}
      </button>
    )}

  </div>
</td>


                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>



{/* Order Details Modal */}
{selectedOrder && (
  <div className="order-modal-overlay">

    <div className="order-modal">

      <div className="order-modal-header">
        <div>
          <h3>Order Details</h3>
          <p>Order #{selectedOrder.id}</p>
        </div>

        <button
          type="button"
          className="order-modal-close"
          onClick={() => setSelectedOrder(null)}
        >
          &times;
        </button>
      </div>

      <div className="order-modal-body">

        <div className="order-detail-item">
          <span>Customer</span>
          <strong>
            {selectedOrder.username || 
            'Unknown customer'}
          </strong>
        </div>

        <div className="order-detail-item">
          <span>Product ID</span>
          <strong>#{selectedOrder.productId}</strong>
        </div>

        <div className="order-detail-item">
          <span>Quantity</span>
          <strong>{selectedOrder.quantity}</strong>
        </div>

        <div className="order-detail-item">
          <span>Total Amount</span>
          <strong>
            ₹{Number(selectedOrder.totalPrice).toLocaleString('en-IN')}
          </strong>
        </div>

        <div className="order-detail-item">
          <span>Order Date</span>
          <strong>
            {formatDate(selectedOrder.orderDate)}
          </strong>
        </div>

        <div className="order-detail-item">
          <span>Current Status</span>
          <strong>
            <span className={`order-status-badge status-${formatStatus(selectedOrder.status).toLowerCase()}`}>
              {formatStatus(selectedOrder.status)}
            </span>
          </strong>
        </div>

      </div>

      <div className="order-modal-footer">
        <button
          type="button"
          onClick={() => setSelectedOrder(null)}
        >
          Close
        </button>
      </div>

    </div>

  </div>
)}





    </div>
  );
}

export default ManageOrders;
