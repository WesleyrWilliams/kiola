import React from 'react';
import { Link } from 'react-router-dom';
import './FeatureSection2.css';
import './FeatureSection2.mobile.css';

const FeatureSection2 = () => {
  return (
    <div className="featuresec">
      <div className="feature-text">
        <h2>Cove Settee by KIOLA</h2>
        <p>
          A sculptural silhouette with organic elegance — hand-crafted with customizable materials,
          the Cove Settee invites effortless comfort and style into any space.
        </p>
        <Link to="/collection">
          <button>Shop Now</button>
        </Link>
      </div>
      <div className="feature-img"></div>
    </div>
  );
};

export default FeatureSection2;
