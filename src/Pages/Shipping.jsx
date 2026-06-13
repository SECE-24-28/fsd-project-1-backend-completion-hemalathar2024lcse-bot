import React from 'react';

export default function Shipping() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Shipping Information</h1>
          <p>Fast and reliable delivery for your pet supplies</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="trust-card text-start">
                <h3>Shipping Options</h3>
                <ul className="text-muted">
                  <li><strong>Standard Shipping:</strong> 3-5 business days - $5.99</li>
                  <li><strong>Express Shipping:</strong> 1-2 business days - $12.99</li>
                  <li><strong>Free Shipping:</strong> On orders over $50 (Standard shipping)</li>
                </ul>

                <h3 className="mt-4">Order Processing</h3>
                <p className="text-muted">Orders are processed within 24 hours on business days. You'll receive a confirmation email with tracking information once your order ships.</p>

                <h3 className="mt-4">Delivery Areas</h3>
                <p className="text-muted">We currently ship to all 50 US states. International shipping coming soon!</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}