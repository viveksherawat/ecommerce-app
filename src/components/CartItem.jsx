import './CartItem.css';

function CartItem({ item, onRemove, onUpdateQuantity }) {
  const stock = Math.floor(item.stock || item.quantity || 100);

  const handleIncrement = () => {
    if (item.quantity < stock) {
      onUpdateQuantity(item.quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      onUpdateQuantity(item.quantity - 1);
    } else {
      onRemove();
    }
  };

  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value, 10);
    if (!isNaN(newQuantity) && newQuantity > 0) {
      onUpdateQuantity(newQuantity);
    }
  };

  return (
    <div className="cart-item">
      <div className="item-image">
        <img
          src={item.image || item.thumbnail}
          alt={item.title}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/60x60?text=Product';
          }}
        />
      </div>

      <div className="item-details">
        <h4 className="item-name">{item.title}</h4>
        <p className="item-price">${item.price.toFixed(2)}</p>
      </div>

      <div className="item-quantity">
        <button
          className="qty-btn"
          onClick={handleDecrement}
          title={item.quantity === 1 ? 'Remove item' : 'Decrease quantity'}
        >
          {item.quantity === 1 ? '🗑' : '−'}
        </button>
        <input
          type="number"
          min="1"
          max={stock}
          value={item.quantity}
          onChange={handleQuantityChange}
          className="qty-input"
        />
        <button
          className="qty-btn"
          onClick={handleIncrement}
          disabled={item.quantity >= stock}
          title={item.quantity >= stock ? 'Maximum stock reached' : 'Increase quantity'}
        >
          +
        </button>
      </div>

      <div className="item-total">
        ${(item.price * item.quantity).toFixed(2)}
      </div>

      <button
        className="remove-btn"
        onClick={onRemove}
        title="Remove from cart"
      >
        ✕
      </button>
    </div>
  );
}

export default CartItem;
