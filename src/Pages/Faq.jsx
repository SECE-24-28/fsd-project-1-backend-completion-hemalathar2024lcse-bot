import React, { useState } from 'react';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { q: 'How long does shipping take?', a: 'Standard shipping takes 3-5 business days. Express shipping takes 1-2 business days.' },
    { q: 'What is your return policy?', a: 'We offer 30-day returns on all unused products in original packaging.' },
    { q: 'Do you ship internationally?', a: 'Currently we only ship within the United States.' },
    { q: 'How do I track my order?', a: 'You will receive a tracking number via email once your order ships.' },
  ];

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              {faqs.map((faq, index) => (
                <div key={index} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
                  <div className="faq-q" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                    <span>{faq.q}</span>
                    <span className="chev">+</span>
                  </div>
                  <div className="faq-a">
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}