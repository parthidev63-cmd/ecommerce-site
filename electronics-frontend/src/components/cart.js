import React from "react";
import "./cart.css";

function Cart({ cart, removeFromCart }) {

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="cart-box">
      <h3>🛒 Cart ({cart.length})</h3>

      {cart.length === 0 ? (
        <p className="empty">Cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="cart-item">
            <span>{item.name}</span>
            <span>₹{item.price}</span>

            <button 
              className="remove-btn"
              onClick={() => removeFromCart(index)}
            >
              ❌
            </button>
          </div>
        ))
      )}

      <h4 className="total">Total: ₹{totalPrice}</h4>
    </div>
  );
}

export default Cart;