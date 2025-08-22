import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function CartPage() {
  const { cart, removeFromCart, updateQty, clearCart } = useCart();
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('');
  const navigate = useNavigate();
  const taxRate = 0.05;

  const getPrice = (price) => parseFloat(price) || 0;
  const subTotal = cart.reduce((sum, item) => sum + getPrice(item.price) * item.qty, 0);
  const discountAmount = (subTotal * discount) / 100;
  const tax = (subTotal - discountAmount) * taxRate;
  const total = subTotal - discountAmount + tax;

  const handleCheckout = () => {
    if (!paymentMethod) {
      alert('Please select a payment method before proceeding.');
      return;
    }
    alert(`Transaction complete!\nPayment via: ${paymentMethod}\nTotal: $${total.toFixed(2)}`);
    clearCart();
    setDiscount(0);
    navigate('/'); // Redirect to homepage after checkout
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Shopping Cart</h2>
      <button className="back-button" onClick={() => navigate('/sales')}>
        ← Back to Shop
      </button>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="cart-layout">
          {/* LEFT - Cart Items */}
          <div className="cart-items">
            {cart.map(item => (
              <div className="cart-item-card" key={item.id}>
                <img
                  src={item.image || 'https://via.placeholder.com/100'}
                  alt={item.name}
                  className="cart-item-image"
                />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p className="price">${getPrice(item.price).toFixed(2)}</p>
                  <div className="qty-controls">
                    <label>Qty:</label>
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(e) => updateQty(item.id, parseInt(e.target.value))}
                    />
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </div>
                <div className="cart-item-subtotal">
                  ${(getPrice(item.price) * item.qty).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT - Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-line">
              <span>Subtotal</span>
              <span>${subTotal.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Discount</span>
              <span>- ${discountAmount.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Tax (5%)</span>
              <span>+ ${tax.toFixed(2)}</span>
            </div>
            <hr />
            <div className="summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="discount-input">
              <label>Discount %:</label>
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
              />
            </div>

            {/* Payment Methods */}
            <div className="payment-methods">
              <h4>Choose Payment Method:</h4>
              <div className="payment-options">
                <button
                  className={`payment-btn ${paymentMethod === 'Bkash' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('Bkash')}
                >
                  <img src="/images/bkash.png" alt="Bkash" />
                  Bkash
                </button>
                <button
                  className={`payment-btn ${paymentMethod === 'Visa' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('Visa')}
                >
                  <img src="/images/visa.png" alt="Visa" />
                  Visa
                </button>
                <button
                  className={`payment-btn ${paymentMethod === 'MasterCard' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('MasterCard')}
                >
                  <img src="/images/mastercard.png" alt="MasterCard" />
                  MasterCard
                </button>
              </div>
            </div>

            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
