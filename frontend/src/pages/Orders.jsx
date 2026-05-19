import { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { FiPackage } from 'react-icons/fi';
import '../styles/Orders.css';

const statusColors = {
  pending: '#fdcb6e',
  preparing: '#0984e3',
  delivered: '#00b894',
  cancelled: '#e74c3c'
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders/my-orders');
        setOrders(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <>
      <Navbar />
      <main className="orders-page">
        <div className="container">
          <h1 className="section-title">My <span>Orders</span></h1>

          {loading ? (
            <div className="page-loading"><div className="spinner"></div></div>
          ) : orders.length === 0 ? (
            <div className="empty-state">
              <FiPackage size={60} color="#ccc" />
              <h3>No orders yet</h3>
              <p>Place your first order from our menu!</p>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <span className="order-id">Order #{order.id}</span>
                    <span className="order-status" style={{ background: statusColors[order.status] }}>
                      {order.status}
                    </span>
                  </div>
                  <div className="order-items">
                    {order.items?.map(item => (
                      <div key={item.id} className="order-item-row">
                        <img src={item.image_url || 'https://via.placeholder.com/40'} alt={item.name} />
                        <span className="item-name">{item.name}</span>
                        <span className="item-qty">x{item.quantity}</span>
                        <span className="item-price">₹{(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="order-footer">
                    <span className="order-date">{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                    <span className="order-total">Total: ₹{parseFloat(order.total_amount).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Orders;
