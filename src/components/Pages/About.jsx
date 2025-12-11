import React from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaTools, FaPalette, FaRecycle, FaAward, FaHeart } from 'react-icons/fa';
import './About.css';

const About = () => {
  const values = [
    {
      icon: <FaTools />,
      title: 'Craftsmanship',
      description: 'Handcrafted by skilled artisans using time-tested techniques and premium materials.',
    },
    {
      icon: <FaLeaf />,
      title: 'Nature-Inspired',
      description: 'Our pieces reflect the organic beauty of nature, bringing calm and warmth to your space.',
    },
    {
      icon: <FaPalette />,
      title: 'Customization',
      description: 'Tailor every detail to match your style and create furniture that truly belongs to you.',
    },
    {
      icon: <FaRecycle />,
      title: 'Sustainability',
      description: 'Committed to eco-friendly practices and responsible sourcing for a better future.',
    },
  ];

  const stats = [
    { number: '10K+', label: 'Happy Customers' },
    { number: '500+', label: 'Furniture Pieces' },
    { number: '15+', label: 'Years Experience' },
    { number: '98%', label: 'Satisfaction Rate' },
  ];

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <h1 className="about-title">About Kiola</h1>
          <p className="about-subtitle">
            We craft furniture that speaks to your soul, bringing elegance, comfort, and timeless beauty into your home.
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-content">
          <div className="story-text">
            <h2>Our Story</h2>
            <p>
              Founded with a passion for creating beautiful, functional spaces, Kiola has been transforming homes 
              across Nigeria for over a decade. We believe that furniture should be more than just functional—it 
              should inspire, comfort, and reflect your unique personality.
            </p>
            <p>
              Every piece in our collection is carefully curated and crafted with attention to detail, ensuring 
              that you receive not just furniture, but a work of art that will enhance your living space for years to come.
            </p>
          </div>
          <div className="story-image">
            <div className="story-image-placeholder">
              <FaHeart className="story-icon" />
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <h2 className="section-title">Our Values</h2>
        <div className="values-grid">
          {values.map((value, index) => (
            <div key={index} className="value-card">
              <div className="value-icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-stats">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <div className="cta-content">
          <h2>Ready to Transform Your Space?</h2>
          <p>Explore our collection and discover furniture that reflects your style and personality.</p>
          <Link to="/collection" className="cta-button">
            Shop Our Collection
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;

