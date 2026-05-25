import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import '../styles/CartItem.css';

export function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useContext(CartContext);

  const handleIncrement = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrement = () => {
    updateQuantity(item.id, item.quantity - 1);
  };

  const itemTotal = (item.price * item.quantity).toFixed(2);

  return (
    <div className="cart-item">
      <div className="item-image">
        <img src={item.image} alt={item.title} />
      </div>

      <div className="item-details">
        <h4 className="item-title">{item.title}</h4>
        <p className="item-price">R{item.price.toFixed(2)}</p>
      </div>

      <div className="item-quantity">
        <button onClick={handleDecrement} className="qty-btn">
          −
        </button>
        <input type="number" value={item.quantity} readOnly />
        <button onClick={handleIncrement} className="qty-btn">
          +
        </button>
      </div>

      <div className="item-total">
        R{itemTotal}
      </div>

      <button
        className="remove-btn"
        onClick={() => removeFromCart(item.id)}
        aria-label={`Remove R{item.title} from cart`}
      >
        ×
      </button>
    </div>
  );
}
