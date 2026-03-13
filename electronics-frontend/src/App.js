import React, { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/cart.js";

import Navbar from "./components/navbar.js";

function App() {

  const [cart, setCart] = useState([]);

  const [darkMode, setDarkMode] = useState(false);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(product.name + " added to cart");
  };

  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
  };



  return (
    <div className={darkMode ? "app dark" : "app"}>

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <ProductList addToCart={addToCart} />
      <Cart cart={cart} removeFromCart={removeFromCart} />

    </div>
  );
}

export default App;