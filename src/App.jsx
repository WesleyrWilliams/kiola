import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Collection from './components/Pages/Collection.jsx';
import ProductDetail from './components/Pages/ProductDetail.jsx';
// import ProductEvalon from './components/Pages/ProductEvalon.jsx';
import Cart from './components/Pages/Cart.jsx';
import Checkout from './components/Pages/Checkout.jsx'; // ✅ Added
import PaymentSuccess from './components/Pages/PaymentSuccess.jsx'; // ✅
import Home from './components/Home/Home.jsx';
import About from './components/Pages/About.jsx';
import Contact from './components/Pages/Contact.jsx';

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
      } else {
        return [...prevItems, product];
      }
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className='app'>
      <Header cartCount={cartItemCount} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
        {/* <Route path="/product/evalon-chair" element={<ProductEvalon />} /> */}
        <Route path="/cart" element={<Cart items={cartItems} removeFromCart={removeFromCart} />} />
        <Route path="/checkout" element={<Checkout cartItems={cartItems} />} /> {/* ✅ */}
        <Route path="/payment-success" element={<PaymentSuccess clearCart={() => setCartItems([])} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
