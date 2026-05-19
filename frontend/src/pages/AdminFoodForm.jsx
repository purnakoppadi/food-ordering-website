import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';
import { FiSave } from 'react-icons/fi';
import '../styles/Admin.css';

const AdminFoodForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    name: '', description: '', price: '', image_url: '', category: '', is_available: true
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      api.get(`/food/${id}`).then(res => setForm(res.data.data)).catch(() => toast.error('Item not found'));
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEdit) {
        await api.put(`/food/${id}`, form);
        toast.success('Updated!');
      } else {
        await api.post('/food', form);
        toast.success('Added!');
      }
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally { setLoading(false); }
  };

  return (
    <>
      <Navbar />
      <main className="admin-page">
        <div className="container">
          <h1 className="section-title">{isEdit ? 'Edit' : 'Add'} <span>Food Item</span></h1>
          <form onSubmit={handleSubmit} className="food-form">
            <div className="form-grid">
              <div className="form-group">
                <label>Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required className="input-field" />
              </div>
              <div className="form-group">
                <label>Category *</label>
                <input name="category" value={form.category} onChange={handleChange} required className="input-field" placeholder="e.g., Pizza, Burger, Indian" />
              </div>
              <div className="form-group">
                <label>Price (₹) *</label>
                <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} required className="input-field" />
              </div>
              <div className="form-group">
                <label>Image URL</label>
                <input name="image_url" value={form.image_url} onChange={handleChange} className="input-field" placeholder="https://..." />
              </div>
              <div className="form-group full-width">
                <label>Description</label>
                <textarea name="description" value={form.description} onChange={handleChange} className="input-field" rows="3" />
              </div>
              <div className="form-group">
                <label className="checkbox-label">
                  <input type="checkbox" name="is_available" checked={form.is_available} onChange={handleChange} />
                  Available for ordering
                </label>
              </div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={() => navigate('/admin')}>Cancel</button>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Saving...' : <><FiSave /> {isEdit ? 'Update' : 'Add'} Item</>}
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
};

export default AdminFoodForm;
