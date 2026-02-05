 import React, { useState } from 'react';
import axios from 'axios';

function AddProduct({ onProductAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
    minStock: 10
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Backend API call to add product
      await axios.post('https://kiranaflow-backend.onrender.com/api/products/add', formData);
      alert("Item Added Successfully!");
      setFormData({ name: '', category: '', price: '', quantity: '', minStock: 10 });
      onProductAdded(); // List refresh karne ke liye
    } catch (err) {
      console.error("Error adding product", err);
    }
  };

  return (
    <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '10px', marginBottom: '20px', border: '1px solid #ddd' }}>
      <h3>➕ Add New Item</h3>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <input type="text" placeholder="Item Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
        <input type="text" placeholder="Category" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} required />
        <input type="number" placeholder="Price" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />
        <input type="number" placeholder="Quantity" value={formData.quantity} onChange={(e) => setFormData({...formData, quantity: e.target.value})} required />
        <button type="submit" style={{ gridColumn: 'span 2', background: '#28a745', color: 'white', border: 'none', padding: '10px', cursor: 'pointer', borderRadius: '5px' }}>
          Add to Inventory
        </button>
      </form>
    </div>
  );
}

export default AddProduct;