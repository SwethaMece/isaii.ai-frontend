import React from 'react';
import pic1 from '../../assests/pic1.jpg';
import pic2 from '../../assests/pic2.jpg';
import pic3 from '../../assests/pic3.jpg';

const Services = () => {
  return (
    <section id="services" className="services">
      <button className="services-button">Our Services</button>
      <div className="services-header">
        <h2>Professional Services That Showcase Our Expertise.</h2>
        <p>From creative design to technical solutions, our services define industry excellence.</p>
      </div>
      <div className="services-columns">
        {/* Left Column */}
        <div className="service-column">
          <div className="service-card service-item-1">
            <img src={pic1} alt="SaaS Products" className="service-image" />
            <h3 className="service-title">SaaS Products</h3>
            <p className="service-desc">We offer scalable SaaS products that streamline operations, enhance user experience, and provide efficient solutions tailored to your business needs.</p>
          </div>
          <div className="service-card service-item-2">
            <h3 className="service-title">Designing</h3>
            <p className="service-desc">We provide expert design services that ensure your digital platforms are visually appealing, user-centric, and aligned with your brand's goals for optimal customer interaction.</p>
          </div>
        </div>
        {/* Center Column */}
        <div className="service-column">
          <div className="service-card service-item-3">
            <h3 className="service-title">Outstaffing of IT specialists and project teams</h3>
            <p className="service-desc">We select specialists and connect them to projects in 48 hours</p>
          </div>
          <div className="service-card service-item-4">
            <h3 className="service-title">Custom AI Solutions</h3>
            <p className="service-desc">Custom AI systems tailored to your business, driving innovation and efficiency.</p>
            <img src={pic2} alt="Custom AI Solutions" className="service-image" />
          </div>
        </div>
        {/* Right Column */}
        <div className="service-column">
          <div className="service-card service-item-5">
            <img src={pic3} alt="Web Application" className="service-image" />
            <h3 className="service-title">Web Application</h3>
            <p className="service-desc">We develop custom web applications designed to deliver seamless functionality, improve user engagement, and drive business growth through intuitive, responsive design.</p>
          </div>
          <div className="service-card service-item-6">
            <h3 className="service-title">Mobile Application</h3>
            <img src="https://via.placeholder.com/300x150?text=Mobile+Application" alt="Mobile Application" className="service-image" />
            <p className="service-desc">Our mobile app development services create user-friendly, high-performance apps that cater to your business goals, offering a superior mobile experience for customers.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
