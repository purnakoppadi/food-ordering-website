import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import '../styles/Admin.css';

const AdminDashboard = () => {
  const [tab, setTab] = useState('food');
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (tab === 'food') fetchFoods();
    else fetchOrders();
  }, [tab]);

  const fetchFoods = async () => {
    setLoading(true);
    try {
      const res = await api.get('/food/admin/all');
      setFoods(res.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get('/orders/all');
      setOrders(res.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const deleteFood = async (id) => {
    if (!window.confirm('Delete this food item?')) return;
    try {
      await api.delete(`/food/${id}`);
      toast.success('Deleted!');
      fetchFoods();
    } catch (err) { toast.error('Failed to delete'); }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/status/${id}`, { status });
      toast.success('Status updated!');
      fetchOrders();
    } catch (err) { toast.error('Failed to update'); }
  };

  return (
    <>
      <Navbar />
      <main className="admin-page">
        <div className="container">
          <h1 className="section-title">Admin <span>Dashboard</span></h1>

          <div className="admin-tabs">
            <button className={`tab-btn ${tab === 'food' ? 'active' : ''}`} onClick={() => setTab('food')}>
              Manage Food
            </button>
            <button className={`tab-btn ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}>
              Manage Orders
            </button>
          </div>

          {tab === 'food' && (
            <>
              <Link to="/admin/add-food" className="btn-primary add-food-btn"><FiPlus /> Add New Food</Link>
              {loading ? <div className="page-loading"><div className="spinner"></div></div> : (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Available</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                      {foods.map(f => (
                        <tr key={f.id}>
                          <td><img src={f.image_url || 'https://via.placeholder.com/50'} alt={f.name} className="table-img" /></td>
                          <td>{f.name}</td>
                          <td>{f.category}</td>
                          <td>₹{f.price}</td>
                          <td><span className={`avail-badge ${f.is_available ? 'yes' : 'no'}`}>{f.is_available ? 'Yes' : 'No'}</span></td>
                          <td className="action-btns">
                            <Link to={`/admin/edit-food/${f.id}`} className="edit-btn"><FiEdit2 /></Link>
                            <button onClick={() => deleteFood(f.id)} className="delete-btn"><FiTrash2 /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}

          {tab === 'orders' && (
            loading ? <div className="page-loading"><div className="spinner"></div></div> : (
              <div className="admin-orders">
                {orders.map(order => (
                  <div key={order.id} className="admin-order-card">
                    <div className="admin-order-header">
                      <div>
                        <strong>Order #{order.id}</strong>
                        <span className="admin-order-user">{order.user_name} ({order.user_email})</span>
                      </div>
                      <span className="order-total-badge">₹{parseFloat(order.total_amount).toFixed(2)}</span>
                    </div>
                    <div className="order-items-mini">
                      {order.items?.map(item => (
                        <span key={item.id} className="mini-item">{item.name} x{item.quantity}</span>
                      ))}
                    </div>
                    <div className="admin-order-footer">
                      <span className="order-date">{new Date(order.created_at).toLocaleDateString('en-IN')}</span>
                      <select value={order.status} onChange={e => updateStatus(order.id, e.target.value)} className="status-select">
                        <option value="pending">Pending</option>
                        <option value="preparing">Preparing</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </main>
    </>
  );
};

export default AdminDashboard;
