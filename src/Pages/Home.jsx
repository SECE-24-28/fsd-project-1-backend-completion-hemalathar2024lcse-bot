import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { TESTIMONIALS } from '../data/testimonials';

export default function Home() {
  const [showNewsletterToast, setShowNewsletterToast] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setShowNewsletterToast(true);
    setTimeout(() => setShowNewsletterToast(false), 3000);
    e.target.reset();
  };

  const addToCart = (productId, productName) => {
    console.log('Added to cart:', productId, productName);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredProducts = PRODUCTS.slice(0, 8);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 reveal">
              <div className="hero-eyebrow">★ Premium Pet Care</div>
              <h1 className="hero-title">
                Everything your <em>furry friend</em> deserves.
              </h1>
              <p className="lead text-muted" style={{ maxWidth: '480px' }}>
                Hand-picked food, toys, and accessories from brands that love pets as much as you do. 
                Free shipping on orders over $50.
              </p>
              <div className="d-flex gap-3 mt-4 flex-wrap">
                <Link to="/products" className="btn btn-apricot btn-lg">
                  Shop now →
                </Link>
                <Link to="/adoption" className="btn btn-outline-moss btn-lg">
                  Adopt a pet
                </Link>
              </div>
              <div className="row mt-5 g-3">
                <div className="col-4">
                  <div className="display-font fs-3 text-moss fw-bold">10k+</div>
                  <div className="text-muted small">Happy pets</div>
                </div>
                <div className="col-4">
                  <div className="display-font fs-3 text-moss fw-bold">200+</div>
                  <div className="text-muted small">Curated items</div>
                </div>
                <div className="col-4">
                  <div className="display-font fs-3 text-moss fw-bold">4.9★</div>
                  <div className="text-muted small">Reviews</div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 reveal">
              <div className="hero-img-wrap">
                <img 
                  className="hero-img" 
                  src="https://images.unsplash.com/photo-1633722715463-d30f4f325e24?q=80&w=687&auto=format&fit=crop" 
                  alt="Happy pet with owner"
                />
                <div className="hero-sticker s1">
                  <span className="dot"></span> Vet-approved
                </div>
                <div className="hero-sticker s2">
                  <span className="dot"></span> Free returns
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee">
        <div className="marquee-track">
          <span>🐾 Free shipping over $50</span>
          <span className="sep">✦</span>
          <span>30-day happy-pet guarantee</span>
          <span className="sep">✦</span>
          <span>Vet-formulated nutrition</span>
          <span className="sep">✦</span>
          <span>Adopt — don't shop alone</span>
          <span className="sep">✦</span>
          <span>Hand-picked by pet parents</span>
          <span className="sep">✦</span>
        </div>
      </div>

      {/* Categories Section */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <h2 className="section-title">Shop by category</h2>
            <p className="section-sub">Curated picks across every need</p>
          </div>
          <div className="row g-4">
            {CATEGORIES.map((category, index) => (
              <div className="col-md-6 col-lg-3 col-6 reveal" key={index}>
                <Link to={`/products?cat=${category.key}`} className="cat-card">
                  <img src={category.img} alt={category.label} />
                  <span className="cat-pill">Shop</span>
                  <div className="cat-card-body">
                    <h5>{category.label}</h5>
                    <small>{category.sub}</small>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className="section pt-0">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-5 reveal flex-wrap gap-2">
            <div>
              <h2 className="section-title">Bestsellers</h2>
              <p className="section-sub mb-0">What our pet parents love most</p>
            </div>
            <Link to="/products" className="btn btn-ghost">
              View all →
            </Link>
          </div>
          <div className="row g-4">
            {featuredProducts.map((product) => (
              <div className="col-lg-3 col-md-6 reveal" key={product.id}>
                <div className="card-soft">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    style={{ width: '100%', height: '200px', objectFit: 'cover' }} 
                  />
                  <div className="card-body-pad">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="badge-soft" style={{ textTransform: 'capitalize' }}>
                        {product.cat}
                      </span>
                      {product.old && <span className="badge-sun">SALE</span>}
                    </div>
                    <h6 className="mt-2 text-moss">{product.name}</h6>
                    <p className="text-muted small mb-2">{product.desc}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <span className="price">${product.price}</span>
                        {product.old && <span className="old-price">${product.old}</span>}
                      </div>
                      <button 
                        className="btn btn-apricot btn-sm" 
                        onClick={() => addToCart(product.id, product.name)}
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Pawfect Section */}
      <section className="section pt-0">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <span className="badge-soft">Why Pawfect</span>
            <h2 className="section-title mt-3">Built around your pet</h2>
          </div>
          <div className="row g-4">
            <div className="col-md-6 col-lg-3 reveal">
              <div className="trust-card">
                <h5 className="text-moss">Free fast shipping</h5>
                <p className="text-muted small mb-0">2-day delivery on orders over $50, every day.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 reveal">
              <div className="trust-card">
                <h5 className="text-moss">Vet-approved picks</h5>
                <p className="text-muted small mb-0">Every product reviewed by our in-house vet panel.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 reveal">
              <div className="trust-card">
                <h5 className="text-moss">30-day returns</h5>
                <p className="text-muted small mb-0">Pet didn't love it? Send it back — no questions.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 reveal">
              <div className="trust-card">
                <h5 className="text-moss">Shelters supported</h5>
                <p className="text-muted small mb-0">1% of every order funds local rescue partners.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Adoption Banner */}
      <section className="section pt-0">
        <div className="container">
          <div className="row align-items-center g-5 bg-sand p-4 p-md-5 rounded-4 reveal">
            <div className="col-md-6">
              <span className="badge-mint">Adoption</span>
              <h2 className="section-title mt-3">Find your new best friend</h2>
              <p className="text-muted">Meet 12+ pets looking for loving homes. Every adoption supports local shelters.</p>
              <Link to="/adoption" className="btn btn-moss">Browse pets →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section pt-0">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <span className="badge-sun">★ Reviews</span>
            <h2 className="section-title mt-3">Loved by 10,000+ pet parents</h2>
          </div>
          <div className="row g-4">
            {TESTIMONIALS.map((testimonial, index) => (
              <div className="col-md-4 reveal" key={index}>
                <div className="t-card">
                  <div className="t-stars">{'★'.repeat(testimonial.rating)}</div>
                  <p className="text-moss" style={{ lineHeight: '1.6' }}>"{testimonial.text}"</p>
                  <div className="t-meta">
                    <img src={testimonial.avatar} alt={testimonial.name} />
                    <div>
                      <div className="fw-bold text-moss">{testimonial.name}</div>
                      <small className="text-muted">{testimonial.pet}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section pt-0">
        <div className="container">
          <div className="newsletter reveal">
            <h2>Treats in your inbox</h2>
            <p className="mb-4" style={{ color: '#D9CCE8', maxWidth: '540px', margin: '0 auto' }}>
              Join 25,000 pet parents getting exclusive deals, new product drops, and adoption stories.
            </p>
            <form className="d-flex gap-2 justify-content-center flex-wrap" onSubmit={handleNewsletterSubmit}>
              <input type="email" required className="form-control" placeholder="your@email.com" style={{ maxWidth: '340px' }} />
              <button className="btn btn-apricot" type="submit">Subscribe →</button>
            </form>
          </div>
        </div>
      </section>

      {showNewsletterToast && (
        <div className="toast-stack">
          <div className="toast-pop"> Welcome to the pack! 🐾</div>
        </div>
      )}
    </>
  );
}