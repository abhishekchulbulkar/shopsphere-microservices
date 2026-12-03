
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  Image as ImageIcon,
  RefreshCw
} from 'lucide-react';

import api from '../services/api';

function ManageProducts() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deletingId, setDeletingId] = useState(null);

 
const fetchProducts = async () => {
  try {
    setLoading(true);
    setError('');

    // Fetch products
    const response = await api.get('/api/products/getall');

    // Fetch actual inventory for each product
    const productsWithStock = await Promise.all(
      response.data.map(async (product) => {
        try {
          const inventoryResponse = await api.get(
            `/api/inventory/get/${product.id}`
          );

          return {
            ...product,
            inventoryQuantity: inventoryResponse.data.quantity
          };

        } catch (inventoryError) {
          console.error(
            `Inventory unavailable for product ${product.id}:`,
            inventoryError
          );

          return {
            ...product,
            inventoryQuantity: null
          };
        }
      })
    );

    setProducts(productsWithStock);

  } catch (err) {
    console.error('Failed to fetch products:', err);
    setError('Unable to load products. Please try again.');
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete product
  const handleDelete = async (product) => {

    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(product.id);
      setError('');
      setSuccess('');

      await api.delete(`/api/products/delete/${product.id}`);

      setProducts((previousProducts) =>
        previousProducts.filter((item) => item.id !== product.id)
      );

      setSuccess(`"${product.name}" deleted successfully.`);

    } catch (err) {
      console.error('Failed to delete product:', err);

      setError(
        err.response?.data?.message ||
        'Unable to delete product. Please try again.'
      );

    } finally {
      setDeletingId(null);
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-main manage-products-page">

      {/* Header */}
      <div className="manage-products-header">

        <div>
          <h2>Manage Products</h2>
          <p>View and manage all products in your ShopSphere store.</p>
        </div>

        <button
          className="add-product-action"
          onClick={() => navigate('/admin/products/add')}
        >
          <Plus size={18} />
          Add Product
        </button>

      </div>

      {/* Summary */}
      <div className="manage-products-summary">

        <div className="manage-summary-card">
          <Package size={25} />
          <div>
            <span>Total Products</span>
            <h3>{products.length}</h3>
          </div>
        </div>

      </div>

      {/* Product Table */}
      <section className="manage-products-card">

        <div className="manage-products-toolbar">

          <h3>All Products</h3>

          <div className="manage-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="refresh-products"
            onClick={fetchProducts}
            disabled={loading || deletingId !== null}
            title="Refresh products"
          >
            <RefreshCw size={18} />
          </button>

        </div>

        {/* Success Message */}
        {success && (
          <div className="products-success">
            {success}
          </div>
        )}

        {loading ? (

          <div className="products-loading">
            Loading products...
          </div>

        ) : error ? (

          <div className="products-error">
            {error}
            <button onClick={fetchProducts}>Retry</button>
          </div>

        ) : filteredProducts.length === 0 ? (

          <div className="products-empty">
            <Package size={35} />
            <h4>No products found</h4>
            <p>Try another search or add a new product.</p>
          </div>

        ) : (

          <div className="table-responsive">
            <table className="manage-products-table">

              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredProducts.map((product) => (

                  <tr key={product.id}>

                    <td>
                      <div className="manage-product-info">

                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="manage-product-image"
                          />
                        ) : (
                          <div className="manage-product-placeholder">
                            <ImageIcon size={23} />
                          </div>
                        )}

                        <div>
                          <strong>{product.name}</strong>
                          <small>Product ID: {product.id}</small>
                        </div>

                      </div>
                    </td>

                    <td className="manage-product-price">
                      ₹{Number(product.price).toLocaleString('en-IN')}
                    </td>

                    <td>
                      <span className={
  product.inventoryQuantity === null
    ? 'stock-out'
    : product.inventoryQuantity > 0
      ? 'stock-available'
      : 'stock-out'
}>
  {product.inventoryQuantity === null
    ? 'Inventory Not Configured'
    : product.inventoryQuantity > 0
      ? `${product.inventoryQuantity} Available`
      : 'Out of Stock'}
</span>
                    </td>

                    <td>
                      <div className="manage-product-actions">

                        <button
                          type="button"
                          className="edit-product-button"
                          title="Edit product"
                          onClick={() =>
                            navigate(`/admin/products/edit/${product.id}`)
                          }
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          className="delete-product-button"
                          title="Delete product"
                          disabled={deletingId === product.id}
                          onClick={() => handleDelete(product)}
                        >
                          {deletingId === product.id ? (
                            '...'
                          ) : (
                            <Trash2 size={17} />
                          )}
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>
          </div>

        )}

      </section>

    </div>
  );
}

export default ManageProducts;
