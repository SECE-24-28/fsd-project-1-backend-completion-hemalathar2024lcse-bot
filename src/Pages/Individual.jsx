import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';

export default function Individual() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState('');

  useEffect(() => {
    const foundProduct = PRODUCTS.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      navigate('/products');
    }
  }, [id, navigate]);

  const getImageUrl = (url) => {
    if (!url) return 'https://via.placeholder.com/500x500/FF6B6B/white?text=Product';
    if (url.includes('pinimg.com')) {
      return `https://images.weserv.nl/?url=${encodeURIComponent(url)}&w=500&h=500&fit=cover`;
    }
    return url;
  };

  const addToCart = () => {
    if (!product) return;
    
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingIndex = existingCart.findIndex(item => item.id === product.id);
    
    if (existingIndex >= 0) {
      existingCart[existingIndex].quantity = (existingCart[existingIndex].quantity || 1) + quantity;
    } else {
      existingCart.push({ ...product, quantity: quantity });
    }
    
    localStorage.setItem('cart', JSON.stringify(existingCart));
    setCartMessage(`${product.name} added to cart! 🛒`);
    setTimeout(() => setCartMessage(''), 2000);
    
    // Trigger events to update navbar
    window.dispatchEvent(new Event('cartUpdated'));
    window.dispatchEvent(new Event('storage'));
  };

  if (!product) {
    return (
      <div className="page-head">
        <div className="container">
          <h1>Loading...</h1>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Product Details</h1>
          <p>View and customize your product</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row g-5">
            {/* Product Image */}
            <div className="col-lg-6 reveal">
              <div className="hero-img-wrap">
                <img 
                  src={getImageUrl(product.img)} 
                  alt={product.name}
                  className="hero-img"
                  style={{ width: '100%', borderRadius: '24px' }}
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="col-lg-6 reveal">
              <span className="badge-soft" style={{ textTransform: 'capitalize' }}>
                {product.cat}
              </span>
              <h1 className="hero-title" style={{ fontSize: '2.5rem', marginTop: '1rem' }}>
                {product.name}
              </h1>
              <p className="lead text-muted">{product.desc}</p>
              
              <div className="mt-4">
                <div className="d-flex align-items-center gap-3">
                  <span className="price" style={{ fontSize: '2rem', fontWeight: 'bold', color: '#E8613A' }}>
                    ${product.price}
                  </span>
                  {product.old && (
                    <span className="old-price" style={{ fontSize: '1.2rem', textDecoration: 'line-through', color: '#999' }}>
                      ${product.old}
                    </span>
                  )}
                  {product.old && (
                    <span className="badge-sun">
                      Save ${(product.old - product.price).toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mt-4">
                <label className="form-label fw-bold">Quantity:</label>
                <div className="d-flex align-items-center gap-2">
                  <button 
                    className="qty-btn"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </button>
                  <span style={{ width: '50px', textAlign: 'center', fontSize: '1.2rem' }}>
                    {quantity}
                  </span>
                  <button 
                    className="qty-btn"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 d-flex gap-3">
                <button className="btn btn-apricot btn-lg" onClick={addToCart}>
                  Add to Cart 🛒
                </button>
                <button className="btn btn-outline-moss btn-lg" onClick={() => navigate('/products')}>
                  Continue Shopping →
                </button>
              </div>

              {/* Features */}
              <div className="mt-5 pt-3">
                <h5>Features:</h5>
                <ul className="text-muted">
                  <li>Premium quality materials</li>
                  <li>Vet-approved design</li>
                  <li>30-day money-back guarantee</li>
                  <li>Free shipping on orders over $50</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {cartMessage && (
        <div className="toast-stack">
          <div className="toast-pop">{cartMessage}</div>
        </div>
      )}
    </>
  );
}