import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cartMessage, setCartMessage] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  // Get image URL
  const getImageUrl = (url) => {
    if (!url) return 'https://via.placeholder.com/300x300/FF6B6B/white?text=Product';
    if (url.includes('pinimg.com')) {
      return `https://images.weserv.nl/?url=${encodeURIComponent(url)}&w=300&h=300&fit=cover`;
    }
    return url;
  };

  // Get categories
  const categories = ['all', ...new Set(PRODUCTS.map(p => p.cat))];
  
  // Filter products
  const filteredProducts = selectedCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.cat === selectedCategory);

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
    
    // Dispatch BOTH events to ensure navbar updates
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new Event('cartUpdated'));
    
    console.log('Cart updated:', JSON.parse(localStorage.getItem('cart'))); // Debug log
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('cat');
    if (cat && categories.includes(cat)) {
      setSelectedCategory(cat);
    }
  }, [location]);

  // Inline styles for products grid
  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px'
    },
    filtersContainer: {
      textAlign: 'center',
      marginBottom: '40px'
    },
    filterBtn: {
      padding: '10px 24px',
      margin: '5px',
      border: 'none',
      borderRadius: '999px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      transition: 'all 0.3s'
    },
    activeFilter: {
      background: '#E8613A',
      color: 'white'
    },
    inactiveFilter: {
      background: '#f5f1f1',
      color: '#1A0B2E'
    },
    productsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '24px',
      marginTop: '20px'
    },
    productCard: {
      background: 'white',
      borderRadius: '24px',
      overflow: 'hidden',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      cursor: 'pointer',
      transition: 'transform 0.3s, box-shadow 0.3s'
    },
    productImage: {
      width: '100%',
      height: '220px',
      objectFit: 'cover',
      backgroundColor: '#f5f5f5'
    },
    productInfo: {
      padding: '16px'
    },
    categoryBadge: {
      display: 'inline-block',
      background: '#f1c397',
      padding: '4px 12px',
      borderRadius: '999px',
      fontSize: '12px',
      fontWeight: '600',
      textTransform: 'capitalize',
      marginBottom: '8px'
    },
    saleBadge: {
      display: 'inline-block',
      background: '#ffd500',
      padding: '4px 12px',
      borderRadius: '999px',
      fontSize: '12px',
      fontWeight: '700',
      marginLeft: '8px'
    },
    productName: {
      fontSize: '16px',
      fontWeight: '600',
      margin: '8px 0',
      color: '#1A0B2E',
      minHeight: '48px'
    },
    productDesc: {
      fontSize: '13px',
      color: '#6B6175',
      marginBottom: '12px',
      lineHeight: '1.4',
      minHeight: '54px'
    },
    priceContainer: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '12px'
    },
    currentPrice: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#E8613A'
    },
    oldPrice: {
      textDecoration: 'line-through',
      color: '#999',
      fontSize: '14px',
      marginLeft: '8px'
    },
    addToCartBtn: {
      background: '#E8613A',
      color: 'white',
      border: 'none',
      padding: '8px 16px',
      borderRadius: '999px',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '13px',
      transition: 'background 0.3s'
    },
    toast: {
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      background: '#1A0B2E',
      color: 'white',
      padding: '12px 24px',
      borderRadius: '12px',
      zIndex: 9999,
      animation: 'slideIn 0.3s ease',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
    },
    pageHead: {
      textAlign: 'center',
      padding: '80px 0 40px',
      background: 'linear-gradient(160deg, #FDE8D0 0%, #FAF4EE 60%)'
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div style={styles.pageHead}>
        <div style={styles.container}>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#1A0B2E', marginBottom: '10px' }}>
            Our Products
          </h1>
          <p style={{ color: '#6B6175' }}>Premium supplies for your furry family members</p>
          <p style={{ color: '#E8613A', fontWeight: '600', marginTop: '10px' }}>
            {filteredProducts.length} products found
          </p>
        </div>
      </div>

      {/* Products Section */}
      <div style={{ padding: '60px 0' }}>
        <div style={styles.container}>
          {/* Category Filters */}
          <div style={styles.filtersContainer}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  ...styles.filterBtn,
                  ...(selectedCategory === cat ? styles.activeFilter : styles.inactiveFilter)
                }}
                onMouseEnter={(e) => {
                  if (selectedCategory !== cat) {
                    e.target.style.background = '#f1c397';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedCategory !== cat) {
                    e.target.style.background = '#f5f1f1';
                  }
                }}
              >
                {cat === 'all' ? 'All Products' : cat}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div style={styles.productsGrid}>
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                style={styles.productCard}
                onClick={() => navigate(`/product/${product.id}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
                }}
              >
                <img 
                  src={getImageUrl(product.img)} 
                  alt={product.name}
                  style={styles.productImage}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x220/FF6B6B/white?text=Product';
                  }}
                />
                <div style={styles.productInfo}>
                  <div>
                    <span style={styles.categoryBadge}>{product.cat}</span>
                    {product.old && <span style={styles.saleBadge}>SALE</span>}
                  </div>
                  <h3 style={styles.productName}>{product.name}</h3>
                  <p style={styles.productDesc}>
                    {product.desc && product.desc.length > 80 
                      ? product.desc.substring(0, 80) + '...' 
                      : product.desc}
                  </p>
                  <div style={styles.priceContainer}>
                    <div>
                      <span style={styles.currentPrice}>${product.price}</span>
                      {product.old && (
                        <span style={styles.oldPrice}>${product.old}</span>
                      )}
                    </div>
                    <button
                      style={styles.addToCartBtn}
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      onMouseEnter={(e) => e.target.style.background = '#C94E2A'}
                      onMouseLeave={(e) => e.target.style.background = '#E8613A'}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Toast Message */}
      {cartMessage && (
        <div style={styles.toast}>
          {cartMessage}
        </div>
      )}

      {/* Add animation for toast */}
      <style>
        {`
          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}