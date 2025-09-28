import React from 'react';

const ProductShowcase = () => {
  const products = [
    {
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop',
      heading: 'isaii-Dialogue',
      para: 'TelephonyAI'
    },
    {
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=200&fit=crop',
      heading: 'isaii-WhatsApp',
      para: 'Chatbot integrated to WhatsApp'
    },
    {
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=300&h=200&fit=crop',
      heading: 'isaii-BuildBuddy',
      para: 'AI integrated self-building system'
    },
    {
      image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=300&h=200&fit=crop',
      heading: 'isaii-Whisper',
      para: 'VoiceAI that can be integrated wherever he want'
    },
    {
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d9?w=300&h=200&fit=crop',
      heading: 'isaii-Instagram',
      para: 'ChatGPT integrated to Instagram'
    },
    {
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=200&fit=crop',
      heading: 'isaii-DareKit',
      para: 'AI integrated product selling solution'
    },
    {
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop',
      heading: 'isaii-Assist',
      para: 'Chatbot that can be integrated to their website. Then one click'
    },
    {
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=200&fit=crop',
      heading: 'isaii-Direct',
      para: 'Directly access our API with key and can limit your access'
    },
    {
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=300&h=200&fit=crop',
      heading: 'isaii-Commerce',
      para: 'AI integrated e-commerce solution'
    }
  ];

  return (
    <section id="products" className="products">
      <h2>Building Digital Excellence<br />with Isaii.</h2>
      <p>Discover the innovative marketing strategies that set Isaii-Ai apart, driving success in the digital landscape.</p>
      <div className="products-list">
        {products.map((product, index) => (
          <div key={index} className="product-item">
            <img alt={product.heading} />
            <h3>{product.heading}</h3>
            <p>{product.para}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductShowcase;
