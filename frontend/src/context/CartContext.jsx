import { createContext, useContext, useState, useCallback } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  const fetchCart = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const res = await api.get('/cart');
      setCartItems(res.data.data);
      setCartTotal(res.data.total);
      setCartCount(res.data.data.reduce((sum, item) => sum + item.quantity, 0));
    } catch (err) {
      // silent fail if not logged in
    }
  }, []);

  const addToCart = async (foodItemId) => {
    try {
      await api.post('/cart/add', { food_item_id: foodItemId, quantity: 1 });
      toast.success('Added to cart!');
      fetchCart();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add');
    }
  };

  const updateQuantity = async (cartId, quantity) => {
    try {
      await api.put(`/cart/update/${cartId}`, { quantity });
      fetchCart();
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  const removeItem = async (cartId) => {
    try {
      await api.delete(`/cart/remove/${cartId}`);
      toast.success('Removed from cart');
      fetchCart();
    } catch (err) {
      toast.error('Failed to remove');
    }
  };

  const clearCart = async () => {
    try {
      await api.delete('/cart/clear');
      setCartItems([]);
      setCartTotal(0);
      setCartCount(0);
    } catch (err) {
      toast.error('Failed to clear cart');
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, cartTotal, cartCount, fetchCart, addToCart, updateQuantity, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
