import { useState } from "react";
import "./App.css";

import dress from "./assets/dress.jpeg";
import bag from "./assets/bag.jpeg";
import shoes from "./assets/shoes.jpeg";
import watch from "./assets/watch.jpeg";
import sunglasses from "./assets/sunglasses.jpeg";
import perfume from "./assets/perfume.jpeg";

const products = [
  { id: 1, name: "Floral Dress", price: 999, image: dress },
  { id: 2, name: "Cute Handbag", price: 1299, image: bag },
  { id: 3, name: "Soft Shoes", price: 1499, image: shoes },
  { id: 4, name: "Elegant Watch", price: 1999, image: watch },
  { id: 5, name: "Trendy Shades", price: 899, image: sunglasses },
  { id: 6, name: "Sweet Perfume", price: 1599, image: perfume },
];

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(true); // 🔥 NEW

  const addToCart = (item) => {
    setCart([...cart, item]);
    setShowCart(true);
  };

  const removeFromCart = (index) => {
    const temp = [...cart];
    temp.splice(index, 1);
    setCart(temp);
  };

  // 🔐 LOGIN PAGE
  if (showLogin) {
    return (
      <div className="login-page">
        <div className="login-box">
          <h1>LuckyCart</h1>
          <p>Login to start shopping</p>

          <input type="text" placeholder="Email" />
          <input type="password" placeholder="Password" />

          <button onClick={() => setShowLogin(false)}>Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <h1>LuckyCart</h1>
        <p className="subtitle">Girly • Soft • Elegant</p>
        <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
          🛍 Cart ({cart.length})
        </button>
      </header>

      {/* PRODUCTS */}
      {!showCart && (
        <div className="products">
          {products.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              <button onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
          ))}
        </div>
      )}

      {/* CART */}
      {showCart && (
        <div className="cart">
          <h2>Your Shopping Bag</h2>

          {cart.length === 0 ? (
            <p className="empty">Your cart is empty 🧺</p>
          ) : (
            cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <img src={item.image} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </button>
              </div>
            ))
          )}

          <button className="back-btn" onClick={() => setShowCart(false)}>
            ← Continue Shopping
          </button>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 LuckyCart</p>
        <span>Made with 💜 for Shopping Lovers</span>
      </footer>
    </div>
  );
}

export default App;
