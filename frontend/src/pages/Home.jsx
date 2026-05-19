import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { FiArrowRight, FiShield, FiClock, FiTruck } from 'react-icons/fi';
import '../styles/Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <h1>Delicious Food,<br /><span>Delivered Fast</span></h1>
            <p>Browse our menu, order your favorites, and enjoy fresh meals delivered right to your doorstep.</p>
            <div className="hero-buttons">
              <Link to="/menu" className="btn-primary"><FiArrowRight /> Explore Menu</Link>
              {!user && <Link to="/signup" className="btn-secondary">Create Account</Link>}
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600" alt="Delicious Food" />
          </div>
        </section>

        {/* Features Section */}
        <section className="features">
          <div className="container">
            <h2 className="section-title">Why Choose <span>FoodieExpress</span>?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon"><FiClock /></div>
                <h3>Fast Delivery</h3>
                <p>Get your food delivered in under 30 minutes</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><FiShield /></div>
                <h3>Fresh & Hygienic</h3>
                <p>We ensure the highest quality and hygiene standards</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><FiTruck /></div>
                <h3>Easy Ordering</h3>
                <p>Simple and intuitive ordering process</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <h2>Ready to Order?</h2>
            <p>Browse our wide selection of delicious dishes</p>
            <Link to="/menu" className="btn-primary">View Full Menu <FiArrowRight /></Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <p>© 2024 FoodieExpress. Made with ❤️</p>
          </div>
        </footer>
      </main>
    </>
  );
};

export default Home;
