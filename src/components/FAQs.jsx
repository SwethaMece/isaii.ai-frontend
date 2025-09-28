import React from 'react';

const FAQs = () => {
  const faqs = [
    {
      question: 'Trial Period?',
      answer: 'We offer a risk-free trial period to allow you to experience the benefits of our AI solutions firsthand.'
    },
    {
      question: 'Customization Options?',
      answer: 'Our AI systems are fully customizable to align with your business goals, workflows, and branding requirements.'
    },
    {
      question: 'Performance Guarantees?',
      answer: 'We deliver performance benchmarks and provide ongoing optimization to ensure your AI systems operate at their best.'
    },
    {
      question: 'Data Security?',
      answer: 'We implement robust security measures, including encryption and compliance with GDPR and other data protection standards.'
    },
    {
      question: 'Customer Support?',
      answer: 'Dedicated 24/7 support is available through email, chat, and phone to assist with any questions or technical issues.'
    },
    {
      question: 'Updates and Maintenance?',
      answer: 'Regular updates are included to keep your AI solutions cutting-edge, along with maintenance to ensure smooth operation.'
    }
  ];

  return (
    <section className="faqs">
      <h2>Explore Our FAQs</h2>
      <p>Find quick answers to commonly asked questions about Isaii-AI.<br />Have a question not listed?</p>
      <div className="faqs-list">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQs;
