import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FiShoppingBag, FiTrendingUp, FiStar, FiArrowRight } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/products?featured=true&limit=6');
      setFeaturedProducts(response.data.products);
    } catch (error) {
      console.error('Error fetching featured products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title fade-in">
              Discover Amazing Products
              <span className="gradient-text"> at Great Prices</span>
            </h1>
            <p className="hero-subtitle fade-in">
              Shop the latest trends in electronics, fashion, home & garden, and more.
              Quality products with fast shipping.
            </p>
            <div className="hero-actions fade-in">
              <Link to="/products" className="btn btn-primary btn-lg">
                <FiShoppingBag /> Shop Now
              </Link>
              <Link to="/products?featured=true" className="btn btn-secondary btn-lg">
                <FiTrendingUp /> Featured Deals
              </Link>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-icon">🛍️</div>
              <div className="stat-value">500+</div>
              <div className="stat-label">Products</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⭐</div>
              <div className="stat-value">4.8</div>
              <div className="stat-label">Rating</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🚚</div>
              <div className="stat-value">Fast</div>
              <div className="stat-label">Shipping</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="categories-grid">
            {[
              { name: 'Electronics', icon: '💻', color: '#4F46E5' },
              { name: 'Clothing', icon: '👕', color: '#10B981' },
              { name: 'Books', icon: '📚', color: '#F59E0B' },
              { name: 'Home & Garden', icon: '🏡', color: '#EF4444' },
              { name: 'Sports', icon: '⚽', color: '#8B5CF6' },
              { name: 'Beauty', icon: '💄', color: '#EC4899' }
            ].map((category) => (
              <Link
                key={category.name}
                to={`/products?category=${category.name}`}
                className="category-card"
                style={{ '--category-color': category.color }}
              >
                <div className="category-icon">{category.icon}</div>
                <div className="category-name">{category.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                <FiStar className="title-icon" />
                Featured Products
              </h2>
              <p className="section-subtitle">Handpicked deals just for you</p>
            </div>
            <Link to="/products?featured=true" className="view-all-link">
              View All <FiArrowRight />
            </Link>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="grid grid-3">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Free Shipping</h3>
              <p>On orders over $50</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Payment</h3>
              <p>100% secure transactions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">↩️</div>
              <h3>Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>24/7 Support</h3>
              <p>Dedicated customer service</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
