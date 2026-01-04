import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products, cart, onAddToCart }) {
  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          isInCart={cart.some(item => item.id === product.id)}
        />
      ))}
    </div>
  );
}

export default ProductList;
