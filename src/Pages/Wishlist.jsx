import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [cartMessage, setCartMessage] = useState('');
  const navigate = useNavigate();

  // Load wishlist from localStorage
  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setWishlist(savedWishlist);
  }, []);

  const getImageUrl = (url) => {
    if (!url) return 'https://via.placeholder.com/300x300/FF6B6B/white?text=Product';
    if (url.includes('pinimg.com')) {
      return `https://images.weserv.nl/?url=${encodeURIComponent(url)}&w=300&h=300&fit=cover`;
    }
    return url;
  };

  const addToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingIndex = existingCart.findIndex(item => item.id === product.id);
    
    if (existingIndex >= 0) {
      existingCart[existingIndex].quantity = (existingCart[existingIndex].quantity || 1) + 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(existingCart));
    setCartMessage(`${product.name} added to cart! 🛒`);
    setTimeout(() => setCartMessage(''), 2000);
    
    // Trigger events to update navbar
    window.dispatchEvent(new Event('cartUpdated'));
    window.dispatchEvent(new Event('storage'));
  };

  const removeFromWishlist = (productId) => {
    const updatedWishlist = wishlist.filter(item => item.id !== productId);
    setWishlist(updatedWishlist);
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
    setCartMessage('Item removed from wishlist');
    setTimeout(() => setCartMessage(''), 2000);
  };

  if (wishlist.length === 0) {
    return (
      <>
        <div className="page-head">
          <div className="container">
            <h1>My Wishlist</h1>
            <p>Save your favorite items here</p>
          </div>
        </div>
        <section className="section">
          <div className="container text-center">
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>❤️</div>
            <h3>Your wishlist is empty</h3>
            <p className="text-muted mb-4">Start adding items you love to your wishlist!</p>
            <Link to="/products" className="btn btn-apricot">
              Browse Products →
            </Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>My Wishlist</h1>
          <p>{wishlist.length} items saved for later</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row g-4">
            {wishlist.map((product) => (
              <div className="col-lg-3 col-md-4 col-sm-6 reveal" key={product.id}>
                <div className="card-soft position-relative">
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="pet-heart"
                    style={{ background: '#E8613A', color: 'white', border: 'none' }}
                  >
                    ❌
                  </button>
                  <div 
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    <img 
                      src={getImageUrl(product.img)} 
                      alt={product.name}
                      style={{ 
                        width: '100%', 
                        height: '200px', 
                        objectFit: 'cover' 
                      }}
                    />
                    <div className="card-body-pad">
                      <h6 className="mt-2 text-moss">{product.name}</h6>
                      <p className="text-muted small mb-2">
                        {product.desc?.substring(0, 60)}...
                      </p>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="price">${product.price}</span>
                        <button 
                          className="btn btn-apricot btn-sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                          }}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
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