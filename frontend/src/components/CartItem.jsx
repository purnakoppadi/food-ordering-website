import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image_url || 'https://via.placeholder.com/80'} alt={item.name} className="cart-item-img" />
      <div className="cart-item-info">
        <h4>{item.name}</h4>
        <p className="cart-item-price">₹{item.price}</p>
      </div>
      <div className="cart-item-actions">
        <div className="quantity-controls">
          <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><FiMinus /></button>
          <span>{item.quantity}</span>
          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><FiPlus /></button>
        </div>
        <p className="cart-item-subtotal">₹{(item.price * item.quantity).toFixed(2)}</p>
        <button className="remove-btn" onClick={() => removeItem(item.id)}><FiTrash2 /></button>
      </div>
    </div>
  );
};

export default CartItem;
