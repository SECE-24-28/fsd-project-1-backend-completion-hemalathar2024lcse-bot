import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5 reveal">
              <div className="trust-card text-start">
                <h3>Get in touch</h3>
                <p className="text-muted mt-4">📧 hello@pawfect.com</p>
                <p className="text-muted">📞 (555) 123-4567</p>
                <p className="text-muted">📍 New York, NY 10001</p>
                <hr />
                <h5>Hours</h5>
                <p className="text-muted">Mon-Fri: 9am - 6pm<br />Sat: 10am - 4pm<br />Sun: Closed</p>
              </div>
            </div>
            <div className="col-lg-7 reveal">
              <div className="trust-card text-start">
                <h3>Send us a message</h3>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      required 
                      value={formData.name} 
                      onChange={e => setFormData({...formData, name: e.target.value})} 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      required 
                      value={formData.email} 
                      onChange={e => setFormData({...formData, email: e.target.value})} 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Message</label>
                    <textarea 
                      className="form-control" 
                      rows="5" 
                      required 
                      value={formData.message} 
                      onChange={e => setFormData({...formData, message: e.target.value})}
                    />
                  </div>
                  <button type="submit" className="btn btn-apricot">Send Message →</button>
                </form>
                {submitted && (
                  <div className="alert alert-success mt-3">Message sent! We'll reply soon.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}