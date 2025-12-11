import React, { useEffect, useState } from 'react';
import { FlutterWaveButton, closePaymentModal } from 'flutterwave-react-v3';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import './Checkout.css';

const Checkout = ({ cartItems, setCartItems }) => {
  const [items, setItems] = useState(cartItems || []);
  const [customerEmail, setCustomerEmail] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!cartItems?.length) {
      const stored = localStorage.getItem('checkoutItems');
      if (stored) setItems(JSON.parse(stored));
    }
  }, [cartItems]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * parseInt(item.price.replace(/[^\d]/g, '')),
    0
  );

  const shippingCost = subtotal >= 20000 ? 0 : 2000;
  const totalAmount = subtotal + shippingCost;

  const tx_ref = Date.now().toString();

  const config = {
    public_key: 'FLWPUBK-dc640182039d6936f786b37eb107fb31-X',
    tx_ref,
    amount: totalAmount,
    currency: 'NGN',
    payment_options: 'card,mobilemoney,ussd',
    customer: {
      email: customerEmail,
      phone_number: '08100000000',
      name: customerEmail || 'KIOLA Shopper',
    },
    customizations: {
      title: 'Kiola Furniture Payment',
      description: 'Checkout for your elegant items',
      logo: 'https://woodenbazar.com/cdn/shop/files/pierce-ward-bentwood-chair-3-xl.jpg?v=1745060819',
    },
  };

  const verifyTransaction = async (transaction_id) => {
    try {
      const res = await axios.get(`https://api.flutterwave.com/v3/transactions/${transaction_id}/verify`, {
        headers: {
          Authorization: 'Bearer FLWSECK_TEST-xxxxxxxxxxxxxxxxxxxxxxxxxxx',
        },
      });

      const data = res.data?.data;

      if (res.data.status === 'success' && data.status === 'successful') {
        Swal.fire({
          icon: 'success',
          title: 'Payment Successful! 🎉',
          html: `
            <p style="font-size: 1.1rem; margin: 1rem 0;">Thank you for your order!</p>
            <p style="color: #666;">A receipt has been sent to your email.</p>
          `,
          confirmButtonText: 'View Order',
          confirmButtonColor: '#111',
          showCancelButton: false,
        }).then(() => {
          localStorage.removeItem('checkoutItems');
          if (setCartItems) setCartItems([]);
          navigate('/payment-success');
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Verification Failed',
          text: 'Transaction could not be verified. Please contact support.',
          confirmButtonColor: '#111',
        });
      }
    } catch (err) {
      console.error('Verification error:', err);
      Swal.fire({
        icon: 'error',
        title: 'Verification Error',
        text: 'Could not verify payment. Please contact support.',
      });
    }
  };

  const fwConfig = {
    ...config,
    text: 'Pay Now',
    callback: (response) => {
      closePaymentModal();

      if (response.status === 'successful') {
        verifyTransaction(response.transaction_id);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Payment Failed',
          text: 'Transaction was not successful. Please try again.',
          confirmButtonColor: '#111',
        });
      }
    },
    onClose: () => {
      console.log('Payment modal closed');
    },
  };

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h2>Checkout</h2>
        <p>Review your order and complete payment</p>
      </div>

      {items.length === 0 ? (
        <div className="checkout-empty">
          <p>No items in your cart</p>
          <Link to="/collection">Continue Shopping →</Link>
        </div>
      ) : (
        <>
          <div className="order-items">
            <h3>Order Summary</h3>
            <ul className="checkout-items-list">
              {items.map((item) => (
                <li key={item.id} className="checkout-item">
                  <div className="checkout-item-info">
                    <div className="checkout-item-name">{item.name}</div>
                    <div className="checkout-item-quantity">Quantity: {item.quantity}</div>
                  </div>
                  <div className="checkout-item-price">{item.price}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-summary">
            <h3>Order Total</h3>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₦{subtotal.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>{shippingCost === 0 ? 'Free' : `₦${shippingCost.toLocaleString()}`}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>₦{totalAmount.toLocaleString()}</span>
            </div>
          </div>

          <div className="customer-form">
            <h3>Contact Information</h3>
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="payment-button-container">
            <div className="payment-button-wrapper">
              <FlutterWaveButton {...fwConfig} disabled={!customerEmail} />
            </div>
          </div>

          <div className="security-info">
            <span className="icon">🔒</span>
            <p>Your payment information is secure and encrypted</p>
          </div>
        </>
      )}
    </div>
  );
};

export default Checkout;
