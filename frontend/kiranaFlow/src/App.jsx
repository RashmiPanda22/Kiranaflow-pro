 import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import axios from 'axios';
import AddProduct from './components/AddProduct';
import Contact from './pages/Contact'; // <-- YEH LINE SABSE ZAROORI HAI
import './index.css';

// --- Dashboard Component ---
const Dashboard = ({ products, fetchProducts }) => (
  <div className="fade-in">
    <AddProduct onProductAdded={fetchProducts} />
    <div className="stats-grid">
      <div className="stat-card" style={{ borderLeft: '4px solid #3b82f6' }}>
        <h3>TOTAL ITEMS</h3>
        <span className="value" style={{ color: '#3b82f6' }}>{products.length}</span>
      </div>
      <div className="stat-card" style={{ borderLeft: '4px solid #ef4444' }}>
        <h3>LOW STOCK</h3>
        <span className="value" style={{ color: '#ef4444' }}>
          {products.filter(p => p.quantity <= p.minStock).length}
        </span>
      </div>
    </div>
  </div>
);

// --- Inventory Table Component ---
const InventoryTable = ({ products, deleteProduct, updateStock }) => (
  <div className="fade-in">
    <h2 style={{textAlign: 'center', marginBottom: '20px', color: '#60a5fa'}}>📦 Inventory Stock Control</h2>
    <table>
      <thead>
        <tr>
          <th>Item Name</th>
          <th>Category</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p._id}>
            <td style={{ fontWeight: '600' }}>{p.name}</td>
            <td><span className="category-badge">{p.category}</span></td>
            <td>₹{p.price}</td>
            <td style={{ color: p.quantity <= p.minStock ? '#ff4d4d' : '#4ade80', fontWeight: 'bold' }}>
              {p.quantity} {p.quantity <= p.minStock && '⚠️'}
            </td>
            <td>
              <button onClick={() => updateStock(p._id, p.quantity)} className="btn-edit">Edit</button>
              <button onClick={() => deleteProduct(p._id)} className="btn-delete">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

function App() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('https://kiranaflow-backend.onrender.com/api/products');
      setProducts(res.data);
    } catch (err) { console.error("Backend connection issue", err); }
  };

  const deleteProduct = async (id) => {
    if(window.confirm("Are you sure?")) {
      await axios.delete(`https://kiranaflow-backend.onrender.com/api/products/delete/${id}`)
      fetchProducts();
    }
  };

  const updateStock = async (id, currentQty) => {
    const newQty = prompt("Enter new quantity:", currentQty);
    if (newQty !== null) {
      await axios.patch(`https://kiranaflow-backend.onrender.com/api/products/update/${id}`, { quantity: Number(newQty) });
      fetchProducts();
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  return (
    <Router>
      <div className="dashboard-container">
        {/* Navigation Bar - Sabse upar dikhega */}
        <nav className="navbar">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Dashboard
          </NavLink>
          <NavLink to="/inventory" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Stock List
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Contact
          </NavLink>
        </nav>

        <h1 className="main-header">KiranaFlow Pro</h1>
        
        {/* Routing Logic - Kaunsa link dabane par kya dikhega */}
        <Routes>
          <Route path="/" element={<Dashboard products={products} fetchProducts={fetchProducts} />} />
          <Route path="/inventory" element={<InventoryTable products={products} deleteProduct={deleteProduct} updateStock={updateStock} />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;