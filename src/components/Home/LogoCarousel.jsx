import React from 'react';
import './LogoCarousel.css';

const logos = [
  {
    link: 'https://brand1.com',
    image: '/src/assets/ICON-Logo-Black.jpg'
  },
  {
    link: 'https://brand2.com',
    image: '/src/assets/fedlogo.png'
  },
  {
    link: 'https://brand3.com',
    image: '/src/assets/mclogo.jpeg'
  },
  {
    link: 'https://brand4.com',
    image: '/src/assets/starlogo.png'
  },
  {
    link: 'https://brand5.com',
    image: '/src/assets/image.png'
  },
  {
    link: 'https://brand6.com',
    image: '/src/assets/image copy.png'
  },
  {
    link: 'https://brand7.com',
    image: '/src/assets/image copy 2.png'
  },
  {
    link: 'https://brand4.com',
    image: '/src/assets/starlogo.png'
  },
  {
    link: 'https://brand2.com',
    image: '/src/assets/fedlogo.png'
  }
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

export default LogoCarousel;
