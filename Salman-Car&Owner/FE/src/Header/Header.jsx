import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
    
    // Update cart count
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    setCartCount(count);
  }, []);

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="spacer"></div>
      
      <div className="logo-container">
        <h1 className="logo" onClick={handleLogoClick}>
          <span className="logo-black">Salman</span>
          <span className="logo-yellow"> Car&Owner</span>
        </h1>
      </div>
      
      <div className="auth-buttons">
        <button className="cart-btn" onClick={() => navigate('/cart')}>
          <span>Cart {cartCount > 0 && `(${cartCount})`}</span>
        </button>
        
        {isLoggedIn ? (
          <button className="logout-btn" onClick={handleLogout}>
            <span>Logout</span>
          </button>
        ) : (
          <button className="login-btn" onClick={() => navigate('/login')}>
            <span>Login</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
