
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/categories';

import {
  ArrowLeft,
  PackagePlus,
  Upload,
  X,
  Image as ImageIcon,
  IndianRupee,
  Boxes,
  FileText,
  Package
} from 'lucide-react';

import api from '../services/api';

function AddProduct() {
  const navigate = useNavigate();

const [formData, setFormData] = useState({
  name: '',
  description: '',
  price: '',
  quantity: '',
  category: ''
});
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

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

    if (preview) URL.revokeObjectURL(preview);

    setError('');
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview);

    setImage(null);
    setPreview('');

    const input = document.getElementById('productImage');
    if (input) input.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage('');
    setError('');

    try {
      const productRequest = {
  name: formData.name.trim(),
  description: formData.description.trim(),
  price: Number(formData.price),
  quantity: Number(formData.quantity),
  category: formData.category
};
      // Step 1: Create product.
      const response = await api.post(
        '/api/products/create',
        productRequest
      );
      

      const createdProduct = response.data;

      // Step 2: Upload product image.
      if (image) {
        const imageData = new FormData();
        imageData.append('file', image);

        await api.post(
          `/api/products/${createdProduct.id}/image`,
          imageData
        );
      }

      setMessage(
        image
          ? 'Product and image uploaded successfully!'
          : 'Product added successfully!'
      );

      setFormData({
  name: '',
  description: '',
  price: '',
  quantity: '',
  category: ''
});

      removeImage();

    } catch (err) {
      console.error('Product creation failed:', err);

      setError(
        err.response?.data?.message ||
        'Unable to complete product creation. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-main add-product-page">

      {/* Page Header */}
      <div className="add-product-topbar">

        <button
          type="button"
          className="back-dashboard-button"
          onClick={() => navigate('/admin')}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="add-product-heading">
          <div className="add-product-heading-icon">
            <PackagePlus size={25} />
          </div>

          <div>
            <h2>Add New Product</h2>
            <p>Create and publish a new product in your store.</p>
          </div>
        </div>

      </div>

      {/* Feedback */}
      {message && (
        <div className="add-product-alert success">
          {message}
        </div>
      )}

      {error && (
        <div className="add-product-alert error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <div className="add-product-layout">

          {/* LEFT COLUMN */}
          <div className="add-product-left">

            {/* Product Information */}
            <section className="product-form-card">

              <div className="product-form-section-title">
                <FileText size={20} />
                <div>
                  <h3>Product Information</h3>
                  <p>Enter the basic details of your product.</p>
                </div>
              </div>

              <div className="product-form-field">
                <label htmlFor="productName">
                  Product Name <span>*</span>
                </label>

                <input
                  id="productName"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Samsung Galaxy S25"
                  required
                />
              </div>

              <div className="product-form-field">
                <label htmlFor="productDescription">
                  Description <span>*</span>
                </label>

                <textarea
                  id="productDescription"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your product, its features and specifications..."
                  rows="6"
                  required
                />
              </div>

            </section>

            {/* Pricing and Inventory */}
            <section className="product-form-card">

              <div className="product-form-section-title">
                <Boxes size={20} />
                <div>
                  <h3>Pricing & Inventory</h3>
                  <p>Set the selling price and available stock.</p>
                </div>
              </div>

              <div className="product-form-grid">

                <div className="product-form-field">
                  <label htmlFor="productPrice">
                    Product Price <span>*</span>
                  </label>

                  <div className="product-input-icon">
                    <IndianRupee size={18} />

                    <input
                      id="productPrice"
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="80000"
                      min="0.01"
                      step="0.01"
                      required
                    />
                  </div>
                </div>

                <div className="product-form-field">
                  <label htmlFor="productQuantity">
                    Available Quantity <span>*</span>
                  </label>

<div className="product-form-field">
  <label htmlFor="productCategory">
    Product Category <span>*</span>
  </label>

  <select
    id="productCategory"
    name="category"
    value={formData.category}
    onChange={(e) =>
      setFormData({
        ...formData,
        category: e.target.value
      })
    }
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

                  <div className="product-input-icon">
                    <Package size={18} />

                    <input
                      id="productQuantity"
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      placeholder="50"
                      min="0"
                      step="1"
                      required
                    />
                  </div>
                </div>

              </div>

            </section>

          </div>

          {/* RIGHT COLUMN */}
          <div className="add-product-right">

            <section className="product-form-card image-form-card">

              <div className="product-form-section-title">
                <ImageIcon size={20} />

                <div>
                  <h3>Product Image</h3>
                  <p>Upload a high-quality product image.</p>
                </div>
              </div>

              <div className="product-upload-area new-upload-area">

                {preview ? (

                  <div className="product-image-preview new-image-preview">

                    <img
                      src={preview}
                      alt="Product preview"
                    />

                    <button
                      type="button"
                      className="remove-image-button"
                      onClick={removeImage}
                      aria-label="Remove image"
                    >
                      <X size={18} />
                    </button>

                  </div>

                ) : (

                  <label
                    htmlFor="productImage"
                    className="product-upload-label new-upload-label"
                  >
                    <div className="upload-icon-circle">
                      <Upload size={28} />
                    </div>

                    <strong>Upload Product Image</strong>

                    <span>Drag and drop or click to browse</span>

                    <small>Choose an image from your computer</small>

                    <div className="browse-image-button">
                      Browse Images
                    </div>

                  </label>

                )}

                <input
                  id="productImage"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  hidden
                />

              </div>

              <div className="image-requirements">
                <h4>Image Requirements</h4>

                <ul>
                  <li>JPG, PNG or WebP format</li>
                  <li>Maximum file size: 5 MB</li>
                  <li>Use clear, high-quality images</li>
                  <li>Product should be clearly visible</li>
                </ul>
              </div>

            </section>

            {/* Product Publishing Information */}
            <section className="product-publish-card">
              <div className="publish-icon">
                <PackagePlus size={22} />
              </div>

              <h4>Ready to add your product?</h4>

              <p>
                Review your product information before saving it
                to your ShopSphere store.
              </p>

            </section>

          </div>

        </div>

        {/* FORM ACTIONS */}
        <div className="add-product-actions">

          <button
            type="button"
            className="cancel-product-button"
            onClick={() => navigate('/admin')}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="save-product-button"
            disabled={loading}
          >
            <PackagePlus size={18} />

            {loading ? 'Saving Product...' : 'Save Product'}
          </button>

        </div>

      </form>

    </div>
  );
}

export default AddProduct;
