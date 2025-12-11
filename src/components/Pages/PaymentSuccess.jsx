import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './PaymentSuccess.css';

const PaymentSuccess = ({ clearCart }) => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(6);

  useEffect(() => {
    // Clear cart on success page load
    if (clearCart) clearCart();

    // Countdown timer
    const countdownInterval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    // Redirect after countdown
    const redirectTimer = setTimeout(() => {
      navigate('/collection');
    }, 6000);

    return () => {
      clearInterval(countdownInterval);
      clearTimeout(redirectTimer);
    };
  }, [clearCart, navigate]);

  return (
    <div className="payment-success-container">
      <div className="success-animation">
        <div className="success-checkmark"></div>
      </div>

      <div className="success-content">
        <h1 className="success-title">Payment Successful!</h1>
        <p className="success-message">
          Thank you for your purchase. Your order has been confirmed and will be processed shortly.
        </p>

        <div className="success-details">
          <h3>Order Confirmation</h3>
          <div className="detail-row">
            <span className="detail-label">Status:</span>
            <span className="detail-value" style={{ color: '#16a34a' }}>Confirmed</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Order ID:</span>
            <span className="detail-value">#{Date.now().toString().slice(-8)}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Estimated Delivery:</span>
            <span className="detail-value">1-3 Business Days</span>
          </div>
        </div>

        <div className="email-notification">
          <span className="icon">📧</span>
          <span>A confirmation email has been sent to your inbox</span>
        </div>

        <div className="success-actions">
          <Link to="/collection" className="btn-primary">
            Continue Shopping
          </Link>
          <Link to="/" className="btn-secondary">
            Back to Home
          </Link>
        </div>

        <div className="redirect-info">
          <span>Redirecting to collection in</span>
          <span className="redirect-timer">{countdown}s</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
