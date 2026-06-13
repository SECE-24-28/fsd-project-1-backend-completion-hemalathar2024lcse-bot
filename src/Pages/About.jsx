import React from 'react';

export default function About() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>About Pawfect</h1>
          <p>Our mission is to make every pet's life better</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 reveal">
              <h2 className="section-title">We love pets as much as you do</h2>
              <p className="lead">Founded in 2020, Pawfect has helped over 10,000 pets live happier, healthier lives.</p>
              <p>We carefully curate every product in our store, ensuring only the highest quality items make it to your doorstep. Our team includes veterinarians, pet nutritionists, and passionate pet parents who test everything before we offer it to you.</p>
              <div className="row mt-4">
                <div className="col-4">
                  <div className="display-font fs-2 text-moss fw-bold">10k+</div>
                  <div className="text-muted small">Happy Pets</div>
                </div>
                <div className="col-4">
                  <div className="display-font fs-2 text-moss fw-bold">200+</div>
                  <div className="text-muted small">Products</div>
                </div>
                <div className="col-4">
                  <div className="display-font fs-2 text-moss fw-bold">500+</div>
                  <div className="text-muted small">Adoptions</div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 reveal">
              <img 
                src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600" 
                alt="Happy dog" 
                className="img-fluid rounded-4 shadow"
                style={{ borderRadius: '24px' }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}