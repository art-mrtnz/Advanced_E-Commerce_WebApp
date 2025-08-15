import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Home from './pages/Home';
import Cart from './pages/Cart';
import CartConfirmation from './pages/CartConfirmation';
import { useCartSessionSync } from './redux/useCartSessionSync';
function App() {
  useCartSessionSync();
  const location = useLocation();
  const cartItems = useSelector(state => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', marginRight: 32 }}>
            <span style={{ fontWeight: 800, fontSize: 22, color: '#ef8354', marginRight: 12, letterSpacing: 1 }}>🛒</span>
            <span style={{ fontWeight: 700, fontSize: 20, color: '#fff', fontFamily: 'Montserrat, Segoe UI, Arial, sans-serif' }}>E-Shop</span>
          </div>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/cart" className={location.pathname === '/cart' ? 'active' : ''}>Cart</Link>
          <div style={{ marginLeft: 'auto', color: '#fff', fontWeight: 600, fontSize: 16, display: 'flex', alignItems: 'center', gap: 16 }} aria-label={`Cart: ${cartCount} items, $${cartTotal}`}>
            <span style={{ background: '#ef8354', color: '#22223b', borderRadius: 12, padding: '4px 12px', marginRight: 8 }}>
              {cartCount} item{cartCount !== 1 ? 's' : ''}
            </span>
            <span style={{ color: '#f9dc5c' }}>${cartTotal}</span>
          </div>
        </div>
      </nav>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 16 }}>
        <Routes location={location}>
          <Route path="/" element={<Home key={location.key} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/cart-confirmation" element={<CartConfirmation />} />
        </Routes>
      </div>
    </>
  );
}

function AppWithRouter() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default AppWithRouter;
