import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Innovations from './components/Innovations';
import Services from './components/Services';
import Tagline from './components/Tagline';
import ProductShowcase from './components/ProductShowcase';
import FAQs from './components/FAQs';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Innovations />
      <Services />
      <Tagline />
      <ProductShowcase />
      <FAQs />
      <Footer />
    </div>
  );
}

export default App;
