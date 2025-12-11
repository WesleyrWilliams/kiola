import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Evalon Pierce & Ward Bentwood Chair - Kiola',
    image: 'https://woodenbazar.com/cdn/shop/files/pierce-ward-bentwood-chair-3-xl.jpg?v=1745060819',
    price: '₦15',
  },
];

const Collection = () => {
  return (
    <div className="collection-page" style={{ padding: '2rem' }}>
      <h2>Our Products</h2>
      <div className="product-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: '8px',
              padding: '1rem',
              width: '300px',
              textAlign: 'center',
              background: '#fff',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: 'auto', borderRadius: '6px' }}
            />
            <h3 style={{ fontSize: '1.1rem', marginTop: '0.75rem' }}>{product.name}</h3>
            <p style={{ fontWeight: 'bold', color: '#d20000' }}>{product.price}</p>
            <Link
              to={`/product/${product.id}`}
              style={{
                display: 'inline-block',
                marginTop: '0.5rem',
                color: '#0070f3',
                textDecoration: 'underline',
              }}
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Collection;
