import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';

function Header() {
  const totalQuantity = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header className="site-header">
      <NavLink to="/" className="brand">
        <span className="brand-mark">&#127807;</span>
        Paradise Nursery
      </NavLink>

      <nav className="site-nav" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
          Home
        </NavLink>
        <NavLink to="/products" className={({ isActive }) => (isActive ? 'active' : '')}>
          Plants
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active cart-link' : 'cart-link')}>
          <span className="cart-icon" role="img" aria-label="Shopping cart">
            &#128722;
          </span>
          <span className="cart-count" aria-live="polite">
            {totalQuantity}
          </span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
