import React, { useState } from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Header from './components/Header';
import './styles.css'; // background and overlay styles

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="overlay">
      <Header cartCount={cart.length} />
      <Cart cart={cart} removeFromCart={removeFromCart} />
      <ProductList addToCart={addToCart} />
    </div>
  );
}

export default App;
