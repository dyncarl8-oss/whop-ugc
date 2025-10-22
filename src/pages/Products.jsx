import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import './Products.css';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [detecting, setDetecting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await api.get('/ugc/products');
      setProducts(response.data.products || []);
    } catch (error) {
      console.error('Error loading products:', error);
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleDetectProducts = async () => {
    try {
      setDetecting(true);
      setError('');
      setSuccess('');

      const response = await api.post('/ugc/products/detect');
      setProducts(response.data.products || []);
      setSuccess(`Successfully detected ${response.data.count} product(s)`);
    } catch (error) {
      console.error('Error detecting products:', error);
      setError(error.response?.data?.error || 'Failed to detect products');
    } finally {
      setDetecting(false);
    }
  };

  const handleGenerateScripts = async (productId) => {
    try {
      setError('');
      setSuccess('');

      await api.post('/ugc/scripts/generate', { productId });
      setSuccess('Scripts generated successfully!');
    } catch (error) {
      console.error('Error generating scripts:', error);
      setError(error.response?.data?.error || 'Failed to generate scripts');
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="page-header">
        <div>
          <h1>Products</h1>
          <p>Manage your products and generate scripts</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={handleDetectProducts}
          disabled={detecting}
        >
          {detecting ? '🔄 Detecting...' : '🔍 Detect Products'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {products.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📦</span>
          <h2>No Products Found</h2>
          <p>Click "Detect Products" to auto-fetch your products from Whop</p>
          <button className="btn btn-primary" onClick={handleDetectProducts}>
            Detect Products
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div key={product._id} className="product-card">
              {product.imageUrl && (
                <div className="product-image">
                  <img src={product.imageUrl} alt={product.name} />
                </div>
              )}
              <div className="product-content">
                <h3>{product.name}</h3>
                <p className="product-description">
                  {product.description || 'No description available'}
                </p>
                <div className="product-meta">
                  <span className="product-price">${product.price}</span>
                  <span className="badge badge-info">{product.niche}</span>
                </div>
                <button 
                  className="btn btn-primary btn-block"
                  onClick={() => handleGenerateScripts(product._id)}
                >
                  ✨ Generate Scripts
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;

