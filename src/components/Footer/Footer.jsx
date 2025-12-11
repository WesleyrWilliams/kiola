import './Footer.css';
import './Footer.mobile.css';
import { FaInstagram, FaPinterest, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h2 className="kiola-logo">KIOLA</h2>
          <p>Timeless furniture inspired by nature and grounded in design.</p>
        </div>

        <div className="footer-links">
          <a href="#collections">Collections</a>
          <a href="#about">Our Story</a>
          <a href="#contact">Contact</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="footer-social">
          <p>Follow us</p>
          <div className="icons">
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaPinterest /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>

        <div className="footer-newsletter">
          <p>Get updates & exclusive offers</p>
          <form>
            <input type="email" placeholder="Your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Kiola. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
