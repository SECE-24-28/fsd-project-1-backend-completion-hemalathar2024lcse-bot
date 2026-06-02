import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Home from './Pages/Home';
import Products from './Pages/Products';
import Adoption from './Pages/Adoption';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Cart from './Pages/Cart';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Faq from './Pages/Faq';
import Privacy from './Pages/Privacy';
import Terms from './Pages/Terms';
import Returns from './Pages/Returns';
import Shipping from './Pages/Shipping';
import Sellers from './Pages/Sellers';
import Checkout from './Pages/Checkout';
import Orders from './Pages/Orders';
import OrderSuccess from './Pages/OrderSuccess';
import Cookies from './Pages/Cookies';
import Individual from './Pages/Individual';
import Wishlist from './Pages/Wishlist';
import './Assets/Css/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Function to calculate total cart items
  const updateCartCount = () => {
    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const total = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
      setCartCount(total);
    } catch (error) {
      console.error('Error updating cart count:', error);
      setCartCount(0);
    }
  };

  // Function to check current user
  const updateCurrentUser = () => {
    try {
      const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
      setCurrentUser(user);
    } catch (error) {
      console.error('Error getting current user:', error);
      setCurrentUser(null);
    }
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    window.location.href = '/';
  };

  // Handle navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Load cart count and user on mount and listen for changes
  useEffect(() => {
    // Initial load
    updateCartCount();
    updateCurrentUser();
    
    // Listen for storage changes
    const handleStorageChange = (e) => {
      if (e.key === 'cart') {
        updateCartCount();
      }
      if (e.key === 'currentUser') {
        updateCurrentUser();
      }
    };
    
    // Listen for custom cartUpdated event
    const handleCartUpdate = () => {
      updateCartCount();
    };
    
    // Listen for user update event
    const handleUserUpdate = () => {
      updateCurrentUser();
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('cartUpdated', handleCartUpdate);
    window.addEventListener('userUpdated', handleUserUpdate);
    
    // Check every 2 seconds as fallback
    const interval = setInterval(() => {
      updateCartCount();
      updateCurrentUser();
    }, 2000);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cartUpdated', handleCartUpdate);
      window.removeEventListener('userUpdated', handleUserUpdate);
      clearInterval(interval);
    };
  }, []);

  // Initialize reveal animations
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
        }
      });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  return (
    <BrowserRouter>
      <div className="app">
        <div className="blob b1"></div>
        <div className="blob b2"></div>
        <div className="blob b3"></div>

        {/* Navigation Bar */}
        <nav className={`navbar navbar-expand-lg ${scrolled ? 'scrolled' : ''}`}>
          <div className="container">
            <Link className="navbar-brand" to="/">
              <span className="brand-mark">🐾</span>
              Pawfect
            </Link>
            <button 
              className="navbar-toggler" 
              type="button" 
              data-bs-toggle="collapse" 
              data-bs-target="#navbarNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/products">Products</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/adoption">Adoption</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about">About</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/contact">Contact</Link>
                </li>
                <li className="nav-item position-relative">
                  <Link className="nav-link" to="/cart">
                     Cart
                    {cartCount > 0 && (
                      <span className="cart-count">{cartCount}</span>
                    )}
                  </Link>
                </li>
                
                {/* Show different menu based on login status */}
                {currentUser ? (
                  <>
                    <li className="nav-item">
                      <span className="nav-link" style={{ color: '#E8613A' }}>
                         Hi!, {currentUser.name?.split(' ')[0]}
                      </span>
                    </li>
                    <li className="nav-item">
                      <button 
                        onClick={handleLogout}
                        className="nav-link" 
                        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        Logout
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/login">Login</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/signup">Signup</Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<Individual />} />
            <Route path="/adoption" element={<Adoption />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/returns" element={<Returns />} />
            <Route path="/shipping" element={<Shipping />} />
            <Route path="/sellers" element={<Sellers />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/cookies" element={<Cookies />} />
          </Routes>
        </main>

        <footer>
          <div className="container">
            <div className="row">
              <div className="col-md-4">
                <h5>Pawfect</h5>
                <p style={{ color: '#D9CCE8' }}>
                  Good stuff for great pets. Food, toys, comfort & adoption.
                </p>
              </div>
              <div className="col-md-4">
                <h5>Quick Links</h5>
                <Link to="/about">About Us</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/faq">FAQ</Link>
                <Link to="/sellers">Become a Seller</Link>
              </div>
              <div className="col-md-4">
                <h5>Legal</h5>
                <Link to="/privacy">Privacy Policy</Link>
                <Link to="/terms">Terms of Service</Link>
                <Link to="/returns">Return Policy</Link>
                <Link to="/shipping">Shipping Info</Link>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2024 Pawfect. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;