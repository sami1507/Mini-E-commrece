import React from 'react';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <article className="product-card fade-in">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        {product.discount > 0 && (
          <div className="discount-badge">-{product.discount}%</div>
        )}
        {product.stock === 0 && (
          <div className="out-of-stock-badge">Out of Stock</div>
        )}
      </div>

      <div className="product-info">
        <div className="product-category badge badge-primary">
          {product.category}
        </div>

        <h3 className="product-name">{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-rating">
          <FiStar className="star-icon filled" />
          <span className="rating-value">{product.rating}</span>
          <span className="rating-count">({product.numReviews})</span>
        </div>

        <div className="product-footer">
          <div className="product-price">
            <span className="current-price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="original-price">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            aria-label={'Add ' + product.name + ' to cart'}
            onClick={handleAddToCart}
            className="add-to-cart-btn"
            disabled={product.stock === 0}
          >
            <FiShoppingCart />
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
