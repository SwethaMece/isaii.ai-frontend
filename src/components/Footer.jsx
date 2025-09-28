import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left"></div>
      <div className="footer-center">
        <div className="footer-logo">ISAI-AI</div>
        <div className="footer-copyright">Copyright © 2025 – Isaii-AI</div>
      </div>
      <div className="footer-right">
        <h3>Subscribe to Our Newsletter</h3>
        <div className="newsletter">
          <input type="email" placeholder="Enter your email" />
          <button></button>
        </div>
        <div className="social-icons">
          <a href="#" className="social-icon">👥</a>
          <a href="#" className="social-icon">🐦</a>
          <a href="#" className="social-icon">📷</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
