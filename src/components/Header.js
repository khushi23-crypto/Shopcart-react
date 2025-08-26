import React from 'react';

export default function Header({ cartCount }) {
  return (
    <header style={headerStyle}>
      <h2>🛍️ ShopCart</h2>
      <div style={cartStyle}>
        <span role="img" aria-label="cart">🛒</span>
        <span style={countStyle}>{cartCount}</span>
      </div>
    </header>
  );
}

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "1rem 2rem",
  backgroundColor: "#3498db",
  color: "#fff",
  borderRadius: "0 0 12px 12px",
  marginBottom: "2rem"
};

const cartStyle = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  fontSize: "1.2rem"
};

const countStyle = {
  background: "#fff",
  color: "#3498db",
  borderRadius: "50%",
  padding: "4px 10px",
  fontWeight: "bold"
};
