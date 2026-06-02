import React, { useState, useEffect } from 'react';

export default function DebugPanel() {
  const [cartData, setCartData] = useState(null);
  const [wishlistData, setWishlistData] = useState(null);
  const [showDebug, setShowDebug] = useState(false);

  useEffect(() => {
    // Load data from localStorage
    const loadData = () => {
      const cart = localStorage.getItem('cart');
      const wishlist = localStorage.getItem('wishlist');
      
      setCartData(cart ? JSON.parse(cart) : []);
      setWishlistData(wishlist ? JSON.parse(wishlist) : []);
    };

    loadData();
    // Listen for storage changes
    window.addEventListener('storage', loadData);
    return () => window.removeEventListener('storage', loadData);
  }, []);

  if (!showDebug) {
    return (
      <button
        onClick={() => setShowDebug(true)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 9999,
          background: '#333',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '50px',
          height: '50px',
          cursor: 'pointer',
          fontSize: '20px'
        }}
      >
        🐛
      </button>
    );
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '80px',
      right: '20px',
      width: '350px',
      background: '#1a1a1a',
      color: '#0f0',
      padding: '15px',
      borderRadius: '10px',
      zIndex: 9999,
      fontFamily: 'monospace',
      fontSize: '12px',
      maxHeight: '500px',
      overflow: 'auto',
      boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        <strong>🔍 Local Storage Debugger</strong>
        <button 
          onClick={() => setShowDebug(false)}
          style={{ background: 'red', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          Close
        </button>
      </div>
      
      <hr style={{ borderColor: '#333' }} />
      
      <div>
        <strong>📦 Cart ({cartData?.length || 0} items)</strong>
        <pre style={{ fontSize: '10px', overflow: 'auto', maxHeight: '150px' }}>
          {JSON.stringify(cartData, null, 2)}
        </pre>
      </div>
      
      <hr style={{ borderColor: '#333' }} />
      
      <div>
        <strong>❤️ Wishlist ({wishlistData?.length || 0} items)</strong>
        <pre style={{ fontSize: '10px', overflow: 'auto', maxHeight: '150px' }}>
          {JSON.stringify(wishlistData, null, 2)}
        </pre>
      </div>
      
      <hr style={{ borderColor: '#333' }} />
      
      <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
        <button 
          onClick={() => {
            localStorage.clear();
            window.location.reload();
          }}
          style={{ background: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}
        >
          Clear All Storage
        </button>
        <button 
          onClick={() => {
            console.log('Cart:', JSON.parse(localStorage.getItem('cart') || '[]'));
            console.log('Wishlist:', JSON.parse(localStorage.getItem('wishlist') || '[]'));
          }}
          style={{ background: '#28a745', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}
        >
          Log to Console
        </button>
      </div>
    </div>
  );
}