import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);

  // Load cart from localStorage
  const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(cart);
    const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    setCartTotal(total);
  };

  useEffect(() => {
    loadCart();
    // Listen for storage changes
    window.addEventListener('storage', loadCart);
    return () => window.removeEventListener('storage', loadCart);
  }, []);

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(productId);
      return;
    }
    
    const updatedCart = cartItems.map(item => 
      item.id === productId ? { ...item, quantity: newQuantity } : item
    );
    
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    const total = updatedCart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    setCartTotal(total);
    
    // Trigger storage event
    window.dispatchEvent(new Event('storage'));
  };

  const removeItem = (productId) => {
    const updatedCart = cartItems.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    const total = updatedCart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    setCartTotal(total);
    window.dispatchEvent(new Event('storage'));
  };

  const clearCart = () => {
    localStorage.setItem('cart', '[]');
    setCartItems([]);
    setCartTotal(0);
    window.dispatchEvent(new Event('storage'));
  };

  const getImageUrl = (url) => {
    if (url && url.includes('pinimg.com')) {
      return `https://images.weserv.nl/?url=${encodeURIComponent(url)}&w=100&h=100&fit=cover`;
    }
    return url;
  };

  if (cartItems.length === 0) {
    return (
      <>
        <div className="page-head">
          <div className="container">
            <h1>Shopping Cart</h1>
            <p>Your cart is empty</p>
          </div>
        </div>
        <section className="section">
          <div className="container text-center">
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
            <h3>Your cart is waiting for some goodies!</h3>
            <p className="text-muted mb-4">Looks like you haven't added any items yet.</p>
            <Link to="/products" className="btn btn-apricot">Start Shopping →</Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Shopping Cart</h1>
          <p>{cartItems.length} items in your cart</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={getImageUrl(item.img)} alt={item.name} />
                  <div style={{ flex: 1 }}>
                    <h5 className="text-moss mb-1">{item.name}</h5>
                    <p className="text-muted small mb-2">{item.cat}</p>
                    <div className="d-flex align-items-center gap-3">
                      <div className="d-flex align-items-center gap-2">
                        <button 
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                        >
                          -
                        </button>
                        <span style={{ width: '30px', textAlign: 'center' }}>
                          {item.quantity || 1}
                        </span>
                        <button 
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button 
                        className="btn btn-sm btn-outline-moss"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="price">${(item.price * (item.quantity || 1)).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="col-lg-4">
              <div className="trust-card text-start">
                <h4>Order Summary</h4>
                <hr />
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping:</span>
                  <span>{cartTotal > 50 ? 'Free' : '$5.99'}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-3">
                  <strong>Total:</strong>
                  <strong>${(cartTotal + (cartTotal > 50 ? 0 : 5.99)).toFixed(2)}</strong>
                </div>
                <button className="btn btn-apricot w-100 mb-2">Proceed to Checkout →</button>
                <button className="btn btn-outline-moss w-100" onClick={clearCart}>
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}