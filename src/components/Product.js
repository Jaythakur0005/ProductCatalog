import React, { useState, useEffect } from 'react';
import { API_BASE_URL, ENDPOINTS } from '../config/api';
import './Product.css';

const Product = ({ productId = 1 }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`${API_BASE_URL}${ENDPOINTS.PRODUCT_BY_ID(productId)}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(`Failed to fetch product: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <div className="product-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-container">
        <div className="error">No product found</div>
      </div>
    );
  }

  return (
    <div className="product-container">
      <div className="product-card">
        <div className="product-image-container">
          <img 
            src={product.thumbnail || product.images?.[0]} 
            alt={product.title}
            className="product-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
            }}
          />
        </div>
        
        <div className="product-details">
          <h1 className="product-title">{product.title}</h1>
          
          <div className="product-price">
            <span className="price">${product.price}</span>
            {product.discountPercentage && (
              <span className="discount">-{product.discountPercentage}%</span>
            )}
          </div>
          
          <div className="product-rating">
            <span className="rating">★ {product.rating}</span>
            <span className="stock">Stock: {product.stock}</span>
          </div>
          
          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>
          
          {product.brand && (
            <div className="product-brand">
              <strong>Brand:</strong> {product.brand}
            </div>
          )}
          
          {product.category && (
            <div className="product-category">
              <strong>Category:</strong> {product.category}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Product;
