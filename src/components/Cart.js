import React from "react";

export default function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((acc, item) => acc + item.price, 0);
  
  return (
    <div style={cartStyle}>
      <h2>🛒 Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price}
              <button
                onClick={() => removeFromCart(item.id)}
                className="delete-btn"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
      <h3>Total: ${total}</h3>
    </div>
  );
}

const cartStyle = {
  backgroundColor: "#f67867",
  padding: "1rem",
  margin: "1rem",
  borderRadius: "8px",
};
