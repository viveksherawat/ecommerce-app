import './ProductCard.css';

function ProductCard({ product, onAddToCart, isInCart }) {
  const stock = Math.floor(product.stock || product.quantity || 100);
  const isOutOfStock = stock === 0;

  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={product.image || product.thumbnail}
          alt={product.title}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/200x200?text=Product';
          }}
        />
      </div>

      <div className="product-content">
        <h3 className="product-name">{product.title}</h3>

        <p className="product-category">{product.category}</p>

        <div className="product-price">
          <span className="price">${product.price.toFixed(2)}</span>
        </div>

        <div className="product-stock">
          <span className={`stock-status ${isOutOfStock ? 'out-of-stock' : 'in-stock'}`}>
            {isOutOfStock ? 'Out of stock' : 'In stock'}
          </span>
          {!isOutOfStock && <span className="stock-count">({stock} available)</span>}
        </div>

        <button
          className="add-to-cart-btn"
          onClick={() => onAddToCart(product)}
          disabled={isOutOfStock}
          title={isOutOfStock ? 'Product is out of stock' : 'Add to cart'}
        >
          {isInCart ? '✓ Added' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
