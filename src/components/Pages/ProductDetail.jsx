import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Swal from 'sweetalert2';
import './ProductDetail.css';

const productData = {
  1: {
    name: 'Evalon Pierce & Ward Bentwood Chair - Kiola',
    image: 'https://woodenbazar.com/cdn/shop/files/pierce-ward-bentwood-chair-3-xl.jpg?v=1745060819',
    description: 'Handcrafted with precision and elegance, the Evalon Bentwood Chair is a fusion of classic design and modern comfort.',
    price: '₦45,000',
    stock: 23,
    color: 'Brown',
    reviews: [
      { name: 'Jane A.', rating: 5, comment: 'Absolutely love this chair, it\'s both stylish and comfortable!' },
      { name: 'David K.', rating: 5, comment: 'Quality exceeded expectations!' },
      { name: 'Ruth N.', rating: 5, comment: 'Best chair purchase ever. Blends with my space beautifully.' },
    ],
    features: [
      '🪑 Ergonomic curved seat design',
      '🛠️ Handcrafted wooden frame',
      '🧼 Easy to clean surface',
      '🌿 Eco-friendly materials',
      '💪 Durable & long-lasting',
    ],
  },
};

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = productData[parseInt(id)];
  const [quantity, setQuantity] = useState(1);

  const increaseQty = () => setQuantity((q) => q + 1);
  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  if (!product) return <h2 style={{ padding: '2rem' }}>Product not found</h2>;

  const handleAddToCart = () => {
    addToCart({
      id,
      name: product.name,
      quantity,
      image: product.image,
      price: product.price,
    });
    
    Swal.fire({
      icon: 'success',
      title: 'Added to Cart!',
      text: `${quantity} item(s) added successfully`,
      showConfirmButton: false,
      timer: 1500,
      toast: true,
      position: 'top-end'
    });
  };

  const handleBuyNow = () => {
    const item = {
      id,
      name: product.name,
      quantity,
      image: product.image,
      price: product.price,
    };
    localStorage.setItem('checkoutItems', JSON.stringify([item]));
    addToCart(item);
    navigate('/checkout');
  };

  return (
    <div className="product-detail-wrapper">
      <div className="top-section">
        <div className="product-image-container">
          <div className="product-image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="product-badge">
            <span className="badge-new">NEW ARRIVAL</span>
          </div>
        </div>

        <div className="product-info-box">
          <div className="review-badge">
            <span className="stars">★★★★★</span>
            <span className="review-text">Based on over 1000+ Reviews</span>
          </div>
          
          <h1 className="product-title">{product.name}</h1>
          
          <div className="stock-price-row">
            <p className="stock-status">
              <span className="status-icon">✓</span> IN STOCK, READY TO SHIP
            </p>
            <p className="price">{product.price}</p>
          </div>

          <p className="description">{product.description}</p>

          <div className="features-section">
            <h3>Key Features</h3>
            <ul className="feature-list">
              {product.features.map((f, idx) => (
                <li key={idx}>{f}</li>
              ))}
            </ul>
          </div>

          <div className="product-options">
            <div className="color-option">
              <label><strong>Color:</strong></label>
              <div className="color-selector">
                <span className="color-choice active">{product.color}</span>
              </div>
            </div>

            <div className="quantity-option">
              <label><strong>Quantity:</strong></label>
              <div className="quantity-selector">
                <button onClick={decreaseQty} className="qty-btn">-</button>
                <input type="text" readOnly value={quantity} className="qty-input" />
                <button onClick={increaseQty} className="qty-btn">+</button>
              </div>
            </div>
          </div>

          <div className="buy-buttons">
            <button className="buy-now" onClick={handleBuyNow}>
              <span>Buy it now</span>
            </button>
            <button className="add-to-cart" onClick={handleAddToCart}>
              <span>Add to cart</span>
            </button>
          </div>

          <div className="shipping-info">
            <div className="shipping-item">
              <span className="icon">🚚</span>
              <span>Free shipping over ₦20,000</span>
            </div>
            <div className="shipping-item">
              <span className="icon">🔒</span>
              <span>Secure checkout</span>
            </div>
            <div className="shipping-item">
              <span className="icon">↩️</span>
              <span>30-day returns</span>
            </div>
          </div>
        </div>
      </div>

      <div className="product-sections">
        <div className="product-tabs">
          <div className="tab-content">
            <h2>Product Details</h2>
            <div className="details-grid">
              <details className="detail-item">
                <summary>Where can I use this?</summary>
                <p>Perfect for dining rooms, reading nooks, or home offices. This versatile chair complements any space with its timeless design.</p>
              </details>
              <details className="detail-item">
                <summary>How does it work?</summary>
                <p>Ergonomic structure supports proper posture with bentwood technology, distributing weight evenly for maximum comfort.</p>
              </details>
              <details className="detail-item">
                <summary>Does it help reduce pain?</summary>
                <p>Yes, the curved design provides excellent lower back support, helping to reduce discomfort during extended sitting.</p>
              </details>
              <details className="detail-item">
                <summary>Shipping & Delivery</summary>
                <p>Standard delivery: 1–3 business days across Nigeria. Express shipping available at checkout.</p>
              </details>
              <details className="detail-item">
                <summary>Return & Refund Policy</summary>
                <p>30-day no-questions-asked return policy. Items must be in original condition for a full refund.</p>
              </details>
            </div>
          </div>
        </div>

        <div className="product-reviews-section">
          <h2>Customer Reviews</h2>
          <div className="reviews-summary">
            <div className="rating-overview">
              <span className="rating-number">5.0</span>
              <div className="stars-large">★★★★★</div>
              <p>Based on {product.reviews.length} reviews</p>
            </div>
          </div>
          <div className="reviews-list">
            {product.reviews.map((rev, i) => (
              <div key={i} className="review-card">
                <div className="review-header">
                  <div className="review-stars">{'★'.repeat(rev.rating)}</div>
                  <span className="review-author">{rev.name}</span>
                </div>
                <p className="review-comment">"{rev.comment}"</p>
              </div>
            ))}
          </div>
        </div>

        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <details className="faq-item">
              <summary>Is it pre-assembled?</summary>
              <p>The chair comes 90% assembled. Simple instructions included for final assembly (5-10 minutes).</p>
            </details>
            <details className="faq-item">
              <summary>Does it come with warranty?</summary>
              <p>Yes, includes a 1-year manufacturer warranty against defects.</p>
            </details>
            <details className="faq-item">
              <summary>What is the weight capacity?</summary>
              <p>Supports up to 150kg (330 lbs) with sturdy construction.</p>
            </details>
            <details className="faq-item">
              <summary>How do I contact support?</summary>
              <p>Reach us via email at support@kiola.com or through our contact form. We respond within 24 hours.</p>
            </details>
          </div>
        </div>

        <div className="brand-story">
          <h2>About Kiola</h2>
          <p>At <strong>Kiola</strong>, we're committed to sustainable craftsmanship and timeless design. Each piece is carefully selected and crafted to bring elegance and comfort to your home. Our furniture is built to last and leave a lasting impression.</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
