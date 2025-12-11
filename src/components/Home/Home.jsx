import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaTools, FaPalette, FaRecycle } from 'react-icons/fa';
import './Home.css';

// Hero Section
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
      <div className='heroimgcon'>
        <div className='heroimg1'></div>
        <div className='heroimg2'></div>
        <div className='heroimg3'></div>
      </div>
      <div className='herotext'>
        <h1 className='hero-title'>
          Design That Speaks{' '}
          <span className='word-container'>
            <span className={`animated-word ${fadeClass}`}>{animatedWords[currentIndex]}</span>
          </span>
        </h1>
        <p className='hero-subtitle'>
          Explore beautifully crafted furniture that redefines your living space.
        </p>
        <Link to="/collection">
          <button className='hero-cta'>SHOP NOW</button>
        </Link>
      </div>
    </div>
  );
}

// Feature Section
const FeatureSection = () => {
  function greet() {
    console.log('hello broooo');
  }
  return (
    <div className="feature-section">
      <div className="feature-image" />
      <div className="feature-text">
        <h2>Pierce & Ward Bentwood Chair</h2>
        <p>
          Handpicked for your space, this limited-edition chair combines the vintage charm of Pierce & Ward with everyday comfort. Wrapped in soft Coastal Linen and finished in Cool Walnut, it's where elegance meets relaxation — made just for you.
        </p>
        <Link to="/product/1">
          <button onClick={greet}>Shop Now</button>
        </Link>
      </div>
    </div>
  );
};

// Feature Section 2
const FeatureSection2 = () => {
  return (
    <div className="featuresec">
      <div className="feature-text">
        <h2>Cove Settee by KIOLA</h2>
        <p>
          A sculptural silhouette with organic elegance — hand-crafted with customizable materials, the Cove Settee invites effortless comfort and style into any space.
        </p>
        <Link to="/collection">
          <button>Shop Now</button>
        </Link>
      </div>
      <div className="feature-img"></div>
    </div>
  );
};

// Design Story Section
const DesignStorySection = () => {
  return (
    <section className="design-story">
      <div className='design-video'>
        <img
          src="/src/assets/PierceWardBentwoodChair-PerformanceCoastalLinenSand-ezgif.com-video-to-gif-converter (2).gif"
          className="design-gif"
          alt="Design Story"
        />
      </div>
      <h1 className='design-text'>
        <em>
          "True design flows like nature — effortless, organic, and quietly powerful. At Kiola, we craft pieces that echo the earth and speak to the soul."
        </em>
      </h1>
      <Link to="/collection">
        <button className='design-btn'>SHOP NOW</button>
      </Link>
    </section>
  );
};

// Logo Carousel
const logos = [
  { link: 'https://brand1.com', image: '/src/assets/ICON-Logo-Black.jpg' },
  { link: 'https://brand2.com', image: '/src/assets/fedlogo.png' },
  { link: 'https://brand3.com', image: '/src/assets/mclogo.jpeg' },
  { link: 'https://brand4.com', image: '/src/assets/starlogo.png' },
  { link: 'https://brand5.com', image: '/src/assets/image.png' },
  { link: 'https://brand6.com', image: '/src/assets/image copy.png' },
  { link: 'https://brand7.com', image: '/src/assets/image copy 2.png' },
  { link: 'https://brand4.com', image: '/src/assets/starlogo.png' },
  { link: 'https://brand2.com', image: '/src/assets/fedlogo.png' }
];

const LogoCarousel = () => {
  return (
    <div className="carousel-wrapper">
      <div className="carousel-track">
        {[...logos, ...logos].map((logo, index) => (
          <a
            key={index}
            href={logo.link}
            target="_blank"
            rel="noopener noreferrer"
            className="carousel-logo"
            style={{ backgroundImage: `url(${logo.image})` }}
          />
        ))}
      </div>
    </div>
  );
};

// Why Choose Us
const features = [
  {
    title: 'Craftsmanship That Lasts',
    icon: <FaTools />,
    content: 'Handcrafted by skilled artisans using time-tested techniques and premium materials for durability and elegance.',
  },
  {
    title: 'Inspired by Nature',
    icon: <FaLeaf />,
    content: 'Our pieces are deeply rooted in nature’s organic beauty, reflecting calm, warmth, and timeless simplicity.',
  },
  {
    title: 'Tailored to You',
    icon: <FaPalette />,
    content: 'Customize fabric, wood finishes, and sizes to create furniture that aligns perfectly with your space and style.',
  },
  {
    title: 'Eco-Conscious Values',
    icon: <FaRecycle />,
    content: 'We are committed to sustainability — from responsible sourcing to minimizing waste in our production.',
  },
];

const WhyChooseUs = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const toggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="why-choose-us">
      <h2>Why Choose Kiola</h2>
      <div className="accordion">
        {features.map((item, index) => (
          <div
            className={`accordion-item ${index === activeIndex ? 'active' : ''}`}
            key={index}
            onClick={() => toggle(index)}
          >
            <div className="accordion-header">
              <div className="icon">{item.icon}</div>
              <h3>{item.title}</h3>
            </div>
            <div className="accordion-body">
              <p>{item.content}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Unified Home
function Home() {
  return (
    <main className='mainbody'>
      <HeroSection />
      <FeatureSection />
      <FeatureSection2 />
      <DesignStorySection />
      <LogoCarousel />
      <WhyChooseUs />
    </main>
  );
}

export default Home;