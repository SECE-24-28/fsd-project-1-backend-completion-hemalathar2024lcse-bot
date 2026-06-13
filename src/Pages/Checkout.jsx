import React from 'react';
import { Link } from 'react-router-dom';

export default function Checkout() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Checkout</h1>
          <p>Complete your purchase</p>
        </div>
      </div>
      <section className="section">
        <div className="container text-center">
          <p>Checkout functionality coming soon!</p>
          <Link to="/cart" className="btn btn-apricot">Back to Cart</Link>
        </div>
      </section>
    </>
  );
}