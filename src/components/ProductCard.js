import React from 'react';

export default function ProductCard({ product, addToCart }) {
  return (
    <div style={cardStyle}>
      <img src={product.image} alt={product.name} width="100" />
      <h4>{product.name}</h4>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

const cardStyle = {
  border: "1px solid #ddd",
  padding: "1rem",
  margin: "1rem",
  borderRadius: "8px",
  textAlign: "center"
};
