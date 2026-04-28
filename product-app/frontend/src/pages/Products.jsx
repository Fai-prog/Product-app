import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this product?')) {
      await api.delete(`/products/${id}`);
      fetchProducts();
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <>
      <div className="navbar">
        <div className="container">
          <h2>Products</h2>
          <div className="nav-links">
            <span>Welcome, {user?.name}!</span>
            <button onClick={() => navigate('/add-product')}>Add Product</button>
            <button onClick={logout}>Logout</button>
          </div>
        </div>
      </div>
      <div className="container">
        {products.map(product => (
          <div key={product._id} className="product-card">
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
            <p>Category: {product.category}</p>
            <p>{product.description}</p>
            <div className="product-actions">
              <button className="edit-btn" onClick={() => navigate(`/edit-product/${product._id}`)}>Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(product._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Products;