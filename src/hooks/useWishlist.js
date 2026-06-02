import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useWishlist } from '../hooks/useWishlist';
import { useCart } from '../hooks/useCart';
import { useToast } from '../hooks/useToast';

export default function Wishlist() {
  const { wishlist, removeFromWishlist, wishlistCount } = useWishlist();
  const { addToCart } = useCart();
  const { showToast, toast } = useToast();
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    showToast(`${product.name} added to cart!`, 'success');
  };

  const handleRemoveFromWishlist = (productId, productName) => {
    removeFromWishlist(productId);
    showToast(`${productName} removed from wishlist`, 'info');
  };

  const getImageUrl = (url) => {
    if (url && url.includes('pinimg.com')) {
      return `https://images.weserv.nl/?url=${encodeURIComponent(url)}&w=300&h=300&fit=cover`;
    }
    return url;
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
          <p>{wishlistCount} items saved for later</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row g-4">
            {wishlist.map((product) => (
              <div className="col-lg-3 col-md-4 col-sm-6 reveal" key={product.id}>
                <div className="card-soft position-relative">
                  <button
                    onClick={() => handleRemoveFromWishlist(product.id, product.name)}
                    className="pet-heart"
                    style={{ background: 'var(--coral)', color: 'white' }}
                  >
                    ❤️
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
                            handleAddToCart(product);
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

      {toast && (
        <div className="toast-stack">
          <div className={`toast-pop toast-${toast.type}`}>
            {toast.message}
          </div>
        </div>
      )}
    </>
  );
}