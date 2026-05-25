import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { CartItem } from './CartItem';
import '../styles/Cart.css';

export function Cart() {
  const { cartItems, getTotalPrice, getTotalItems, clearCart } = useContext(CartContext);

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  return (
    <div className="cart">
      <h2 className="cart-title">
        Shopping Cart
        <span className="cart-badge">{totalItems}</span>
      </h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>R{totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Total Items:</span>
              <span>{totalItems}</span>
            </div>
            <div className="summary-total">
              <span>Total:</span>
              <span className="total-amount">R{totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <button className="checkout-btn">Proceed to Checkout</button>
          <button className="clear-cart-btn" onClick={clearCart}>
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}
