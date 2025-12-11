import { useState } from 'react';
import './WhyChooseUs.css';
import './WhyChooseUs.mobile.css';

import { FaLeaf, FaTools, FaPalette, FaRecycle } from 'react-icons/fa';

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
  }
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

export default WhyChooseUs;
