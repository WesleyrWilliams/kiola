import React from 'react';
import { Link } from 'react-router-dom'; // ✅ Add this
import './FeatureSection.css';
import './FeatureSection.mobile.css';

const FeatureSection = () => {
  function greet(){
    console.log("hello broooo")
  }
  return (
    <div className="feature-section">
      <div className="feature-image" />
      <div className="feature-text">
        <h2>Pierce & Ward Bentwood Chair</h2>
        <p>
          Handpicked for your space, this limited-edition chair combines the
          vintage charm of Pierce & Ward with everyday comfort. Wrapped in soft
          Coastal Linen and finished in Cool Walnut, it's where elegance meets
          relaxation — made just for you.
        </p>

        {/* ✅ Link to product detail */}
        <Link to="/product/1">
          <button onClick={greet}>Shop Now</button>
        </Link>
      </div>
    </div>
  );
};

export default FeatureSection;
