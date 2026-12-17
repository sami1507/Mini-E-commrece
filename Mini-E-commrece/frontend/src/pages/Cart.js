import React, { useRef, useState } from 'react';
import axios from '../api';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { toast } from 'react-toastify';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { isAuthenticated, user, loading } = useAuth();
  const sending = useRef(false);
  const [busy, setBusy] = useState(false);
  const subtotal = cartItems.reduce((sum, p) => sum + Math.round(p.price * 100) * p.quantity, 0);
  const tax = Math.round(subtotal / 10);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (sending.current) return;
    if (!isAuthenticated) {
      toast.info('Please login to checkout');
      navigate('/login');
      return;
    }

    sending.current = true;
    setBusy(true);
    try {
      const items = cartItems.map(({ _id: id, quantity }) => ({ id, quantity }));
      const body = { items, expectedTotalCents: subtotal + tax };
      const storageKey = 'checkout:' + user.id + ':' + JSON.stringify(body);
      const key = localStorage.getItem(storageKey) || crypto.randomUUID();
      localStorage.setItem(storageKey, key);
      const { data } = await axios.post('/api/orders', body, {
        headers: { 'Idempotency-Key': key }, timeout: 15000
      });
      if (!data.orderId || data.totalCents !== body.expectedTotalCents) throw new Error('Missing receipt');
      if (JSON.stringify(cartItems) === localStorage.getItem('cart')) {
        localStorage.setItem('cart', '[]');
        clearCart();
        localStorage.removeItem(storageKey);
      }
      toast.success('Order recorded: ' + data.orderId);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not confirm your order. Your cart is saved. Retry to check.');
    } finally {
      sending.current = false;
      setBusy(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some products to get started!</p>
            <Link to="/products" className="btn btn-primary btn-lg">
              <FiShoppingBag /> Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1 className="page-title">Shopping Cart</h1>
          <p className="page-subtitle">{cartItems.length} items in your cart</p>
        </div>

        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item._id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />

                <div className="cart-item-details">
                  <Link to="/products" className="cart-item-name">
                    {item.name}
                  </Link>
                  <div className="cart-item-category badge badge-primary">
                    {item.category}
                  </div>
                  <div className="cart-item-price">
                    ${item.price.toFixed(2)} each
                  </div>
                </div>

                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="quantity-btn"
                      aria-label={'Decrease quantity of ' + item.name} disabled={busy || item.quantity <= 1}
                    >
                      <FiMinus />
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="quantity-btn"
                      aria-label={'Increase quantity of ' + item.name} disabled={busy || item.quantity >= item.stock}
                    >
                      <FiPlus />
                    </button>
                  </div>

                  <div className="cart-item-total">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>

                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="remove-btn"
                    disabled={busy} aria-label={'Remove ' + item.name} title="Remove from cart"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3 className="summary-title">Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-shipping">FREE</span>
            </div>

            <div className="summary-row">
              <span>Tax (10%)</span>
              <span>${(tax / 100).toFixed(2)}</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row summary-total">
              <span>Total</span>
              <span>${((subtotal + tax) / 100).toFixed(2)}</span>
            </div>

            <button disabled={busy || loading} onClick={handleCheckout} className="btn btn-primary btn-lg checkout-btn">
              {busy ? 'Submitting…' : 'Place order'} <FiArrowRight />
            </button>

            <Link to="/products" className="continue-shopping">
              Continue Shopping
            </Link>

            <p>Orders are recorded here. No payment is collected.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
