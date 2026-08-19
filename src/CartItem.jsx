import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import Header from './Header';
import { increaseQuantity, decreaseQuantity, removeItem } from './CartSlice';
import './CartItem.css';

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const handleCheckout = () => {
    alert('Checkout coming soon! Thanks for shopping with Paradise Nursery.');
  };

  return (
    <div className="cart-page">
      <Header />

      <main className="cart-content">
        <h1 className="page-title">Your Shopping Cart</h1>

        <div className="cart-summary">
          <span>
            Total Items: <strong>{totalQuantity}</strong>
          </span>
          <span>
            Total Amount: <strong>${totalAmount.toFixed(2)}</strong>
          </span>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty. Time to find your next favorite plant!</p>
            <Link to="/products" className="continue-shopping-btn">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {cartItems.map((item) => (
                <li className="cart-item" key={item.name}>
                  <img src={item.image} alt={item.name} className="cart-item-thumb" />

                  <div className="cart-item-info">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-unit-price">${item.price.toFixed(2)} each</p>
                  </div>

                  <div className="quantity-controls">
                    <button
                      className="qty-btn"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => dispatch(decreaseQuantity(item.name))}
                    >
                      &minus;
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => dispatch(increaseQuantity(item.name))}
                    >
                      +
                    </button>
                  </div>

                  <p className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</p>

                  <button
                    className="delete-btn"
                    aria-label={`Remove ${item.name} from cart`}
                    onClick={() => dispatch(removeItem(item.name))}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>

            <div className="cart-actions">
              <Link to="/products" className="continue-shopping-btn">
                Continue Shopping
              </Link>
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout (Coming Soon)
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default CartItem;
