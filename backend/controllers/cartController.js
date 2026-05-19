// =============================================
// 📁 controllers/cartController.js
// =============================================
const db = require('../config/db');

// GET /api/cart
const getCart = async (req, res) => {
  try {
    const [items] = await db.query(
      `SELECT c.id, c.quantity, f.id as food_id, f.name, f.price, f.image_url, f.category
       FROM cart c JOIN food_items f ON c.food_item_id = f.id
       WHERE c.user_id = ?`, [req.user.id]
    );
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    res.json({ success: true, data: items, total: parseFloat(total.toFixed(2)) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// POST /api/cart/add
const addToCart = async (req, res) => {
  try {
    const { food_item_id, quantity } = req.body;
    // Check if already in cart
    const [existing] = await db.query(
      'SELECT id, quantity FROM cart WHERE user_id = ? AND food_item_id = ?',
      [req.user.id, food_item_id]
    );
    if (existing.length > 0) {
      await db.query('UPDATE cart SET quantity = quantity + ? WHERE id = ?',
        [quantity || 1, existing[0].id]);
    } else {
      await db.query('INSERT INTO cart (user_id, food_item_id, quantity) VALUES (?, ?, ?)',
        [req.user.id, food_item_id, quantity || 1]);
    }
    res.json({ success: true, message: 'Added to cart!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// PUT /api/cart/update/:id
const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    if (quantity <= 0) {
      await db.query('DELETE FROM cart WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    } else {
      await db.query('UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?',
        [quantity, req.params.id, req.user.id]);
    }
    res.json({ success: true, message: 'Cart updated!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// DELETE /api/cart/remove/:id
const removeFromCart = async (req, res) => {
  try {
    await db.query('DELETE FROM cart WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    res.json({ success: true, message: 'Removed from cart!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// DELETE /api/cart/clear
const clearCart = async (req, res) => {
  try {
    await db.query('DELETE FROM cart WHERE user_id = ?', [req.user.id]);
    res.json({ success: true, message: 'Cart cleared!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };
