import React from 'react';
import { Link } from 'react-router-dom';

export default function OrderSuccess() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="success-circle">✓</div>
          <h1>Order Confirmed!</h1>
          <p>Thank you for your purchase</p>
        </div>
      </div>
      <section className="section">
        <div className="container text-center">
          <p>You will receive a confirmation email shortly.</p>
          <Link to="/products" className="btn btn-apricot">Continue Shopping →</Link>
        </div>
      </section>
    </>
  );
}