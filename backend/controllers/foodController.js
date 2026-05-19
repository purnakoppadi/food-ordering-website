// =============================================
// 📁 controllers/foodController.js
// =============================================
const db = require('../config/db');

// GET /api/food — Get all food items
const getAllFood = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = 'SELECT * FROM food_items WHERE is_available = TRUE';
    const params = [];
    if (category && category !== 'All') {
      query += ' AND category = ?';
      params.push(category);
    }
    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }
    query += ' ORDER BY created_at DESC';
    const [items] = await db.query(query, params);
    res.json({ success: true, data: items });
  } catch (error) {
    console.error('Get food error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// GET /api/food/categories
const getCategories = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT DISTINCT category FROM food_items ORDER BY category');
    const categories = rows.map(r => r.category);
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// GET /api/food/:id
const getFoodById = async (req, res) => {
  try {
    const [items] = await db.query('SELECT * FROM food_items WHERE id = ?', [req.params.id]);
    if (items.length === 0) return res.status(404).json({ success: false, message: 'Food item not found.' });
    res.json({ success: true, data: items[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// POST /api/food — Admin add food
const addFood = async (req, res) => {
  try {
    const { name, description, price, image_url, category } = req.body;
    if (!name || !price || !category) {
      return res.status(400).json({ success: false, message: 'Name, price, and category are required.' });
    }
    const [result] = await db.query(
      'INSERT INTO food_items (name, description, price, image_url, category) VALUES (?, ?, ?, ?, ?)',
      [name, description || '', price, image_url || '', category]
    );
    res.status(201).json({ success: true, message: 'Food item added!', id: result.insertId });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// PUT /api/food/:id — Admin update food
const updateFood = async (req, res) => {
  try {
    const { name, description, price, image_url, category, is_available } = req.body;
    await db.query(
      'UPDATE food_items SET name=?, description=?, price=?, image_url=?, category=?, is_available=? WHERE id=?',
      [name, description, price, image_url, category, is_available !== false, req.params.id]
    );
    res.json({ success: true, message: 'Food item updated!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// DELETE /api/food/:id — Admin delete food
const deleteFood = async (req, res) => {
  try {
    await db.query('DELETE FROM food_items WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Food item deleted!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// GET /api/food/admin/all — Admin get ALL food (including unavailable)
const getAllFoodAdmin = async (req, res) => {
  try {
    const [items] = await db.query('SELECT * FROM food_items ORDER BY created_at DESC');
    res.json({ success: true, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getAllFood, getCategories, getFoodById, addFood, updateFood, deleteFood, getAllFoodAdmin };
