import React from 'react';

export default function Cookies() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Cookie Policy</h1>
          <p>How we use cookies to improve your experience</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="trust-card text-start">
                <h3>What Are Cookies</h3>
                <p className="text-muted">Cookies are small text files stored on your device when you visit our website.</p>

                <h3 className="mt-4">How We Use Cookies</h3>
                <ul className="text-muted">
                  <li>Remember your shopping cart items</li>
                  <li>Keep you logged in</li>
                  <li>Analyze site traffic and usage</li>
                  <li>Personalize your experience</li>
                </ul>

                <h3 className="mt-4">Managing Cookies</h3>
                <p className="text-muted">You can control cookies through your browser settings. However, disabling cookies may affect site functionality.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}