import React from 'react';
import { Link } from 'react-router-dom';

export default function Orders() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>My Orders</h1>
          <p>Track your purchase history</p>
        </div>
      </div>
      <section className="section">
        <div className="container text-center">
          <p>You haven't placed any orders yet.</p>
          <Link to="/products" className="btn btn-apricot">Start Shopping →</Link>
        </div>
      </section>
    </>
  );
}