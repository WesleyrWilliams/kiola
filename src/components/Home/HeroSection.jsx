import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; // ✅ Add this
import './HeroSection.css';
import './HeroSection.mobile.css';

const animatedWords = ['Comfort', 'Luxury', 'Style', 'Warmth'];

function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadeClass, setFadeClass] = useState('fade-in');

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeClass('fade-out');

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % animatedWords.length);
        setFadeClass('fade-in');
      }, 300);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className='herocontainer'>
      {/* Image Container */}
      <div className='heroimgcon'>
        <div className='heroimg1'></div>
        <div className='heroimg2'></div>
        <div className='heroimg3'></div>
      </div>

      <div className='herotext'>
        <h1 className='hero-title'>
          Design That Speaks{' '}
          <span className='word-container'>
            <span className={`animated-word ${fadeClass}`}>
              {animatedWords[currentIndex]}
            </span>
          </span>
        </h1>
        <p className='hero-subtitle'>
          Explore beautifully crafted furniture that redefines your living space.
        </p>

        {/* ✅ Link to collection */}
        <Link to="/collection">
          <button className='hero-cta'>SHOP NOW</button>
        </Link>
      </div>
    </div>
  );
}

export default HeroSection;
