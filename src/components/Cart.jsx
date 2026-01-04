import CartItem from './CartItem';
import './Cart.css';

function Cart({ cart, onRemoveFromCart, onUpdateQuantity }) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="cart">
      <h2 className="cart-title">Shopping Cart</h2>

      <div className="cart-summary">
        <div className="summary-item">
          <span>Total Items:</span>
          <span className="summary-value">{totalItems}</span>
        </div>
        <div className="summary-item">
          <span>Total Price:</span>
          <span className="summary-value">${totalPrice.toFixed(2)}</span>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <p className="empty-message">Add products to get started!</p>
        </div>
      ) : (
        <div className="cart-items">
          {cart.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onRemove={() => onRemoveFromCart(item.id)}
              onUpdateQuantity={(quantity) => onUpdateQuantity(item.id, quantity)}
            />
          ))}
        </div>
      )}

      {cart.length > 0 && (
        <button className="checkout-btn">Proceed to Checkout</button>
      )}
    </div>
  );
}

export default Cart;
