import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import CartItem from '../components/CartItem';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FiShoppingBag, FiTrash2 } from 'react-icons/fi';
import '../styles/Cart.css';

const Cart = () => {
  const { cartItems, cartTotal, fetchCart, clearCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const handlePlaceOrder = async () => {
    try {
      await api.post('/orders/place');
      toast.success('Order placed successfully! 🎉');
      fetchCart();
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    }
  };

  return (
    <>
      <Navbar />
      <main className="cart-page">
        <div className="container">
          <h1 className="section-title">Your <span>Cart</span></h1>

          {cartItems.length === 0 ? (
            <div className="empty-state">
              <FiShoppingBag size={60} color="#ccc" />
              <h3>Your cart is empty</h3>
              <p>Add some delicious items from our menu!</p>
              <button className="btn-primary" onClick={() => navigate('/menu')}>Browse Menu</button>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items-list">
                {cartItems.map(item => <CartItem key={item.id} item={item} />)}
                <button className="clear-cart-btn" onClick={clearCart}><FiTrash2 /> Clear Cart</button>
              </div>
              <div className="cart-summary">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Items ({cartItems.reduce((s, i) => s + i.quantity, 0)})</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery</span>
                  <span className="free-delivery">FREE</span>
                </div>
                <hr />
                <div className="summary-row total">
                  <span>Total</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
                <button className="btn-primary place-order-btn" onClick={handlePlaceOrder}>
                  Place Order
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Cart;
