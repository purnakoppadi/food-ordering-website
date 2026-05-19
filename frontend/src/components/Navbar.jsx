import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiLogOut, FiMenu, FiX, FiUser } from 'react-icons/fi';
import { MdRestaurantMenu, MdDashboard } from 'react-icons/md';
import { useState } from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          🍔 <span>FoodieExpress</span>
        </Link>

        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/menu" onClick={() => setMenuOpen(false)}><MdRestaurantMenu /> Menu</Link></li>

          {user ? (
            <>
              <li>
                <Link to="/cart" className="cart-link" onClick={() => setMenuOpen(false)}>
                  <FiShoppingCart /> Cart
                  {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </Link>
              </li>
              <li><Link to="/orders" onClick={() => setMenuOpen(false)}>My Orders</Link></li>
              {isAdmin && (
                <li><Link to="/admin" onClick={() => setMenuOpen(false)}><MdDashboard /> Admin</Link></li>
              )}
              <li className="user-info">
                <FiUser /> <span>{user.name}</span>
              </li>
              <li>
                <button className="logout-btn" onClick={handleLogout}><FiLogOut /> Logout</button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/login" className="btn-login" onClick={() => setMenuOpen(false)}>Login</Link></li>
              <li><Link to="/signup" className="btn-signup" onClick={() => setMenuOpen(false)}>Sign Up</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
