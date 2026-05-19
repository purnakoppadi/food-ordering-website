const express = require('express');
const router = express.Router();
const { placeOrder, getMyOrders, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.post('/place', verifyToken, placeOrder);
router.get('/my-orders', verifyToken, getMyOrders);
router.get('/all', verifyToken, isAdmin, getAllOrders);
router.put('/status/:id', verifyToken, isAdmin, updateOrderStatus);

module.exports = router;
