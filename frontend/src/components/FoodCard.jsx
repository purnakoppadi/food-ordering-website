import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';
import toast from 'react-hot-toast';

const FoodCard = ({ item }) => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAdd = () => {
    if (!user) {
      toast.error('Please login first!');
      navigate('/login');
      return;
    }
    addToCart(item.id);
  };

  return (
    <div className="food-card">
      <div className="food-card-img">
        <img src={item.image_url || 'https://via.placeholder.com/300x200?text=Food'} alt={item.name} />
        <span className="food-category-badge">{item.category}</span>
      </div>
      <div className="food-card-info">
        <h3>{item.name}</h3>
        <p className="food-desc">{item.description}</p>
        <div className="food-card-bottom">
          <span className="food-price">₹{item.price}</span>
          <button className="add-to-cart-btn" onClick={handleAdd}>
            <FiPlus /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
