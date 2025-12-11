import { Link } from 'react-router-dom';
import './Collection.css';

const products = [
  {
    id: 1,
    name: 'Evalon Pierce & Ward Bentwood Chair - Kiola',
    image: 'https://woodenbazar.com/cdn/shop/files/pierce-ward-bentwood-chair-3-xl.jpg?v=1745060819',
    price: '₦45,000',
    category: 'Chairs',
  },
];

const Collection = () => {
  return (
    <div className="collection-page">
      <div className="collection-header">
        <h1 className="collection-title">Our Collection</h1>
        <p className="collection-subtitle">
          Discover beautifully crafted furniture that redefines your living space
        </p>
      </div>
      
      <div className="product-grid">
        {products.map((product) => (
          <Link 
            key={product.id} 
            to={`/product/${product.id}`} 
            className="product-card"
          >
            <div className="product-image-wrapper">
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <div className="product-overlay">
                <span className="view-details-btn">View Details</span>
              </div>
            </div>
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">{product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Collection;
