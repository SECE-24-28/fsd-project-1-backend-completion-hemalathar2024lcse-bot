import React, { useState, useEffect } from 'react';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';

export default function StorageTest() {
  const { cart, addToCart, clearCart, cartCount, cartTotal } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [testMessage, setTestMessage] = useState('');

  const testProduct = {
    id: 'test123',
    name: 'Test Product',
    price: 9.99,
    cat: 'test',
    img: 'https://via.placeholder.com/100',
    desc: 'This is a test product'
  };

  const checkStorage = () => {
    const storedCart = localStorage.getItem('cart');
    const storedWishlist = localStorage.getItem('wishlist');
    
    setTestMessage(`
      Cart in localStorage: ${storedCart ? '✓ Exists' : '✗ Not found'}
      Wishlist in localStorage: ${storedWishlist ? '✓ Exists' : '✗ Not found'}
      Cart items: ${cartCount}
      Cart total: $${cartTotal}
      Wishlist items: ${wishlist.length}
    `);
  };

  useEffect(() => {
    checkStorage();
  }, [cart, wishlist]);

  return (
    <div style={{
      position: 'fixed',
      bottom: '10px',
      left: '10px',
      background: 'rgba(0,0,0,0.8)',
      color: '#0f0',
      padding: '10px',
      borderRadius: '5px',
      fontSize: '12px',
      fontFamily: 'monospace',
      zIndex: 9998,
      maxWidth: '300px'
    }}>
      <strong>📊 Storage Status</strong>
      <pre style={{ fontSize: '10px', margin: '5px 0' }}>{testMessage}</pre>
      <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
        <button onClick={() => addToCart(testProduct, 1)} style={{ fontSize: '10px' }}>
          Add Test Item
        </button>
        <button onClick={clearCart} style={{ fontSize: '10px' }}>
          Clear Cart
        </button>
        <button onClick={checkStorage} style={{ fontSize: '10px' }}>
          Refresh
        </button>
      </div>
    </div>
  );
}