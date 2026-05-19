const express = require('express');
const router = express.Router();
const { getAllFood, getCategories, getFoodById, addFood, updateFood, deleteFood, getAllFoodAdmin } = require('../controllers/foodController');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.get('/', getAllFood);
router.get('/categories', getCategories);
router.get('/admin/all', verifyToken, isAdmin, getAllFoodAdmin);
router.get('/:id', getFoodById);
router.post('/', verifyToken, isAdmin, addFood);
router.put('/:id', verifyToken, isAdmin, updateFood);
router.delete('/:id', verifyToken, isAdmin, deleteFood);

module.exports = router;
