import React from 'react';

export default function Sellers() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Become a Seller</h1>
          <p>Join our marketplace of trusted pet brands</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="trust-card text-start">
                <h3>Why Sell With Pawfect?</h3>
                <ul className="text-muted">
                  <li>Access to 50,000+ pet parents</li>
                  <li>Easy product listing management</li>
                  <li>Fast payment processing</li>
                  <li>Dedicated seller support</li>
                </ul>

                <h3 className="mt-4">Requirements</h3>
                <ul className="text-muted">
                  <li>Quality pet products only</li>
                  <li>Competitive pricing</li>
                  <li>Fast shipping capability</li>
                  <li>Excellent customer service</li>
                </ul>

                <button className="btn btn-apricot mt-3">Apply to Sell →</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}