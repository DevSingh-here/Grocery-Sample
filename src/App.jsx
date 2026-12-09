
import React, { useState } from "react";
import { useSelector } from "react-redux";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Contact from "./Contact";
import Cart from "./Cart";

import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const cartCount = cartItems.length;

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          🛒 Fresh<span>Mart</span>
        </div>

        <nav>
          <button onClick={() => setPage("home")}>
            Home
          </button>

          <button onClick={() => setPage("veg")}>
            Vegetables
          </button>

          <button onClick={() => setPage("nonveg")}>
            Non-Veg
          </button>

          <button onClick={() => setPage("contact")}>
            Contact
          </button>
        </nav>

        <button
          className="cart"
          onClick={() => setPage("cart")}
        >
          🛒 Cart ({cartCount})
        </button>
      </header>

      <main>
        {page === "home" && <Home setPage={setPage} />}
        {page === "veg" && <Veg />}
        {page === "nonveg" && <Nonveg />}
        {page === "contact" && <Contact />}
        {page === "cart" && <Cart />}
      </main>

      <footer className="footer">
        <h2>FreshMart</h2>
        <p>Freshness delivered to your doorstep.</p>
        <p>© 2026 FreshMart. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
