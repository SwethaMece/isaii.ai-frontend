import React, { useState } from 'react';

const Header = () => {
  const [activeLink, setActiveLink] = useState('');

  return (
    <header className="header">
      <nav className="nav">
        <div className="logo">Isa<span className="stylized-i">i</span><sup>Ai</sup></div>
        <ul className="nav-links">
          <li><a href="#home" className={activeLink === 'home' ? 'active' : ''} onClick={() => setActiveLink('home')}>Home</a></li>
          <li><a href="#products" className={activeLink === 'products' ? 'active' : ''} onClick={() => setActiveLink('products')}>Our Products</a></li>
          <li><a href="#services" className={activeLink === 'services' ? 'active' : ''} onClick={() => setActiveLink('services')}>Services</a></li>
          <li><a href="#contact" className={activeLink === 'contact' ? 'active' : ''} onClick={() => setActiveLink('contact')}>Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
