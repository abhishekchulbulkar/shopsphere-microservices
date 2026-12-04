
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { categories } from '../data/categories';
import {
  ArrowLeft,
  Package,
  FileText,
  IndianRupee,
  Boxes,
  Image as ImageIcon,
  Upload,
  X,
  Save
} from 'lucide-react';

import api from '../services/api';

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

const [formData, setFormData] = useState({
  name: '',
  description: '',
  price: '',
  quantity: '',
 category: ''
});

  const [inventoryId, setInventoryId] = useState(null);
const [inventoryExists, setInventoryExists] = useState(false);

  const [imageUrl, setImageUrl] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');

        const [productResponse, inventoryResponse] = await Promise.all([
  api.get(`/api/products/get/${id}`),
  api.get(`/api/inventory/get/${id}`)
]);

const product = productResponse.data;
const inventory = inventoryResponse.data;
setFormData({
  name: product.name || '',
  description: product.description || '',
  price: product.price ?? '',
  quantity: inventory.quantity ?? '',
  category: product.category || ''
});
        setImageUrl(product.imageUrl || '');

      } catch (err) {
        console.error('Failed to fetch product:', err);

        setError(
          err.response?.data?.message ||
          'Unable to load product details.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp'
    ];

    if (!allowedTypes.includes(file.type)) {
      setError('Only JPG, PNG and WebP images are allowed.');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5 MB.');
      e.target.value = '';
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setError('');
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeNewImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(null);
    setPreview('');

    const input = document.getElementById('editProductImage');

    if (input) {
      input.value = '';
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError('');

    try {
     const productRequest = {
  name: formData.name.trim(),
  description: formData.description.trim(),
  price: Number(formData.price),
  quantity: Number(formData.quantity),
  category: formData.category
};
      // Step 1: Update product details.
      await api.put(
        `/api/products/update/${id}`,
        productRequest
      );

      // Step 2: Replace image if a new image was selected.
      if (image) {
        const imageData = new FormData();
        imageData.append('file', image);

        await api.post(
          `/api/products/${id}/image`,
          imageData
        );
      }

      // Step 3: Return to Manage Products.
      navigate('/admin/products', {
        state: {
          successMessage: image
            ? 'Product details and image updated successfully!'
            : 'Product details updated successfully!'
        }
      });

    } catch (err) {
      console.error('Product update failed:', err);

      if (err.response) {
        setError(
          err.response.data?.message ||
          'Unable to update product. Please try again.'
        );
      } else {
        setError(
          'Unable to connect to the server. Please try again.'
        );
      }

    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-main">
        Loading product details...
      </div>
    );
  }

  if (error && !formData.name) {
    return (
      <div className="admin-main">
        <p className="text-danger">{error}</p>

        <button
          className="btn btn-secondary"
          onClick={() => navigate('/admin/products')}
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="admin-main add-product-page">

      <button
        type="button"
        className="back-dashboard-button"
        onClick={() => navigate('/admin/products')}
        disabled={saving}
      >
        <ArrowLeft size={18} />
        Back to Products
      </button>

      <div className="add-product-heading mb-4">

        <div className="add-product-heading-icon">
          <Package size={25} />
        </div>

        <div>
          <h2>Edit Product</h2>
          <p>Update your ShopSphere product information.</p>
        </div>

      </div>

      {error && (
        <div className="add-product-alert error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <div className="add-product-layout">

          {/* LEFT COLUMN */}
          <div className="add-product-left">

            <section className="product-form-card">

              <div className="product-form-section-title">
                <FileText size={20} />

                <div>
                  <h3>Product Information</h3>
                  <p>Update the product details.</p>
                </div>
              </div>

              <div className="product-form-field">
                <label htmlFor="editName">Product Name</label>

                <input
                  id="editName"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-form-field">
                <label htmlFor="editDescription">Description</label>

                <textarea
                  id="editDescription"
                  name="description"
                  rows="6"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>

            </section>

            <section className="product-form-card">

              <div className="product-form-section-title">
                <Boxes size={20} />

                <div>
                  <h3>Pricing & Inventory</h3>
                  <p>Update price and available stock.</p>
                </div>
              </div>

              <div className="product-form-grid">

                <div className="product-form-field">
                  <label htmlFor="editPrice">Product Price (₹)</label>

                  <div className="product-input-icon">
                    <IndianRupee size={18} />

                    <input
                      id="editPrice"
                      type="number"
                      name="price"
                      min="0.01"
                      step="0.01"
                      value={formData.price}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="product-form-field">
                  <label htmlFor="editQuantity">Available Quantity</label>

                  <div className="product-input-icon">
                    <Package size={18} />

                    <input
                      id="editQuantity"
                      type="number"
                      name="quantity"
                      min="0"
                      step="1"
                      value={formData.quantity}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

              </div>

            </section>

          </div>

          {/* RIGHT COLUMN */}
          <div className="add-product-right">

            <section className="product-form-card">

              <div className="product-form-section-title">
                <ImageIcon size={20} />

                <div>
                  <h3>Product Image</h3>
                  <p>View or replace the existing image.</p>
                </div>
              </div>

              <div className="product-upload-area new-upload-area">

                {preview ? (

                  <div className="product-image-preview new-image-preview">

                    <img src={preview} alt="New product preview" />

                    <button
                      type="button"
                      className="remove-image-button"
                      onClick={removeNewImage}
                      aria-label="Remove selected image"
                    >
                      <X size={18} />
                    </button>

                  </div>

                ) : imageUrl ? (

                  <div className="product-image-preview new-image-preview">
                    <img src={imageUrl} alt={formData.name} />
                  </div>

                ) : (

                  <div className="products-empty">
                    <ImageIcon size={35} />
                    <p>No product image uploaded.</p>
                  </div>

                )}

              </div>

              <label
                htmlFor="editProductImage"
                className="browse-image-button edit-browse-button"
              >
                <Upload size={16} />
                {image || imageUrl ? 'Replace Image' : 'Upload Image'}
              </label>

              <input
                id="editProductImage"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                hidden
              />

              <div className="image-requirements">
                <h4>Image Requirements</h4>
                <ul>
                  <li>JPG, PNG or WebP format</li>
                  <li>Maximum file size: 5 MB</li>
                </ul>
              </div>

            </section>

          </div>

        </div>

        {/* ACTIONS */}
        <div className="add-product-actions">

          <button
            type="button"
            className="cancel-product-button"
            onClick={() => navigate('/admin/products')}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="save-product-button"
            disabled={saving}
          >
            <Save size={18} />
            {saving ? 'Saving Changes...' : 'Save Changes'}
          </button>

        </div>

        <div className="product-form-field">
  <label>Product Category <span>*</span></label>

  <select
    name="category"
    value={formData.category}
    onChange={handleChange}
    required
  >
    <option value="">Select Category</option>
    {categories.map((category) => (
      <option key={category.id} value={category.name}>
        {category.name}
      </option>
    ))}
  </select>
</div>

      </form>

    </div>
  );
}

export default EditProduct;
