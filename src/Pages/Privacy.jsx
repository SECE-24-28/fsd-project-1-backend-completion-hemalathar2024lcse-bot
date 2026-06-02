// Privacy.jsx
import React from 'react';
export default function Privacy() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>How we protect your information</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h3>Information We Collect</h3>
              <p>We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us.</p>
              <h3>How We Use Your Information</h3>
              <p>We use your information to process orders, communicate with you, and improve our services.</p>
              <h3>Information Sharing</h3>
              <p>We do not sell your personal information to third parties.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}