 import React from 'react';

const Contact = () => {
  return (
    <div className="fade-in contact-card">
      <h2 style={{color: '#60a5fa', marginBottom: '15px'}}>📞 Support & Developer Info</h2>
      <p style={{color: '#94a3b8', fontSize: '0.9rem'}}>
        KiranaFlow is a custom MERN solution built for high-efficiency retail inventory management.
      </p>
      
      <div className="contact-details-box">
        <div className="detail-item">
          <strong>Developer:</strong> <span>Rashmi Panda</span>
        </div>
        <div className="detail-item">
          <strong>Version:</strong> <span>1.0.0 (Pro Edition)</span>
        </div>
        <div className="detail-item">
          <strong>Tech Stack:</strong> <span>MongoDB, Express, React, Node</span>
        </div>
        <div className="detail-item">
          <strong>Email:</strong> <span>rashmi.dev@example.com</span>
        </div>
      </div>

      <div className="category-badge" style={{marginTop: '30px', display: 'inline-block', background: 'rgba(96, 165, 250, 0.2)', color: '#60a5fa'}}>
        Status: Ready for Deployment 🚀
      </div>
    </div>
  );
};

export default Contact;