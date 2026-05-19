// =============================================
// 📁 controllers/orderController.js
// =============================================
const db = require('../config/db');

// POST /api/orders/place — Place order from cart
const placeOrder = async (req, res) => {
  try {
    // Get cart items
    const [cartItems] = await db.query(
      `SELECT c.quantity, f.id as food_id, f.price
       FROM cart c JOIN food_items f ON c.food_item_id = f.id
       WHERE c.user_id = ?`, [req.user.id]
    );
    if (cartItems.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty!' });
    }
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    // Create order
    const [orderResult] = await db.query(
      'INSERT INTO orders (user_id, total_amount) VALUES (?, ?)',
      [req.user.id, total.toFixed(2)]
    );
    const orderId = orderResult.insertId;
    // Insert order items
    const orderItemValues = cartItems.map(item => [orderId, item.food_id, item.quantity, item.price]);
    await db.query(
      'INSERT INTO order_items (order_id, food_item_id, quantity, price) VALUES ?',
      [orderItemValues]
    );
    // Clear cart
    await db.query('DELETE FROM cart WHERE user_id = ?', [req.user.id]);
    res.status(201).json({ success: true, message: 'Order placed!', orderId });
  } catch (error) {
    console.error('Place order error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// GET /api/orders/my-orders
const getMyOrders = async (req, res) => {
  try {
    const [orders] = await db.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]
    );
    // Get items for each order
    for (let order of orders) {
      const [items] = await db.query(
        `SELECT oi.*, f.name, f.image_url FROM order_items oi
         JOIN food_items f ON oi.food_item_id = f.id WHERE oi.order_id = ?`, [order.id]
      );
      order.items = items;
    }
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// GET /api/orders/all — Admin get all orders
const getAllOrders = async (req, res) => {
  try {
    const [orders] = await db.query(
      `SELECT o.*, u.name as user_name, u.email as user_email
       FROM orders o JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC`
    );
    for (let order of orders) {
      const [items] = await db.query(
        `SELECT oi.*, f.name, f.image_url FROM order_items oi
         JOIN food_items f ON oi.food_item_id = f.id WHERE oi.order_id = ?`, [order.id]
      );
      order.items = items;
    }
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// PUT /api/orders/status/:id — Admin update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ success: true, message: 'Order status updated!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { placeOrder, getMyOrders, getAllOrders, updateOrderStatus };
