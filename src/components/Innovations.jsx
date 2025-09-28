import React from 'react';

const Innovations = () => {
  const innovations = [
    {
      name: 'Products',
      description: 'Explore our suite of advanced AI solutions crafted to optimize workflows, elevate user experiences, and foster innovation across diverse industries and platforms.'
    },
    {
      name: 'Design',
      description: 'Redefine digital experiences with our dynamic design expertise, crafted to engage users through visually compelling and purpose-driven creations.'
    },
    {
      name: 'Customised Products',
      description: 'Experience our tailored AI services designed to automate processes, improve decision-making, and deliver transformative results for businesses across various domains.'
    }
  ];

  return (
    <section className="innovations">
      <h2>Unleash the Power of Our AI Innovations</h2>
      <p>From data processing to intelligent automation, our AI solutions seamlessly integrate into your existing infrastructure, empowering you to make smarter, faster decisions.</p>
      <div className="innovations-list">
        {innovations.map((item, index) => (
          <div key={index} className="innovation-item">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Innovations;
