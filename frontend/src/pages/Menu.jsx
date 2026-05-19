import { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import FoodCard from '../components/FoodCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import '../styles/Menu.css';

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
    fetchFoods();
  }, []);

  useEffect(() => {
    fetchFoods();
  }, [selectedCategory, searchTerm]);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/food/categories');
      setCategories(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchFoods = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (searchTerm) params.search = searchTerm;
      const res = await api.get('/food', { params });
      setFoods(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="menu-page">
        <div className="container">
          <h1 className="section-title">Our <span>Menu</span></h1>
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <CategoryFilter categories={categories} selected={selectedCategory} onSelect={setSelectedCategory} />

          {loading ? (
            <div className="page-loading"><div className="spinner"></div><p>Loading menu...</p></div>
          ) : foods.length === 0 ? (
            <div className="empty-state">
              <h3>No items found</h3>
              <p>Try a different search or category</p>
            </div>
          ) : (
            <div className="food-grid">
              {foods.map(item => <FoodCard key={item.id} item={item} />)}
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Menu;
