import React from 'react';
import { products } from '../data';
import ProductCard from './ProductCard';

export default function ProductList({ addToCart }) {
  return (
    <div style={listStyle}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
  );
}

const listStyle = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center"
};
