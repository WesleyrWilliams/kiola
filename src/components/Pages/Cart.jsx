import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = ({ items, removeFromCart }) => {
  const navigate = useNavigate();

  const total = items.reduce(
    (sum, item) => sum + item.quantity * parseInt(item.price.replace(/[^\d]/g, '')),
    0
  );

  const handleCheckout = () => {
    localStorage.setItem('checkoutItems', JSON.stringify(items));
    navigate('/checkout');
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Cart</h2>

      {items.length === 0 ? (
        <p className="cart-empty">
          Your cart is empty. <Link to="/collection">Start Shopping →</Link>
        </p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p>Quantity: {item.quantity}</p>
                  <p>Price: {item.price}</p>
                  <button onClick={() => removeFromCart(item.id)} className="remove-btn">
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-summary">
            <h3>Total: ₦{total.toLocaleString()}</h3>
            <button className="checkout-btn" onClick={handleCheckout}>Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
