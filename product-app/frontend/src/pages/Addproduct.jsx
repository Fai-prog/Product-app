import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const AddProduct = () => {
  const [product, setProduct] = useState({ name: '', price: '', category: '', description: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/products', { ...product, price: parseFloat(product.price) });
    navigate('/products');
  };

  return (
    <div className="container">
      <div className="form-container">
        <h2>Add Product</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" value={product.name} onChange={(e) => setProduct({...product, name: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Price</label>
            <input type="number" value={product.price} onChange={(e) => setProduct({...product, price: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={product.category} onChange={(e) => setProduct({...product, category: e.target.value})} required>
              <option value="">Select</option>
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Books</option>
            </select>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={product.description} onChange={(e) => setProduct({...product, description: e.target.value})} required />
          </div>
          <button type="submit">Add Product</button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;